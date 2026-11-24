async function readCheckpoint() {
  if (location.protocol !== "file:") {
    const response = await fetch(checkpoint.file);
    if (!response.ok) throw Error("Gagal memuat " + checkpoint.file + ".");
    return response.arrayBuffer();
  }

  // A classic script can load a sibling file when HTML is opened from disk.
  const script = document.createElement("script");
  script.src = "model-local.js";
  try {
    await new Promise((resolve, reject) => {
      script.onload = resolve;
      script.onerror = () => reject(Error("Letakkan model-local.js di sebelah index.html."));
      document.head.append(script);
    });
    const encoded = globalThis.localCheckpoint;
    if (typeof encoded !== "string") throw Error("Salinan model lokal tidak dapat dibaca.");
    if (Uint8Array.fromBase64) return Uint8Array.fromBase64(encoded).buffer;
    return Uint8Array.from(atob(encoded), char => char.charCodeAt(0)).buffer;
  } finally {
    delete globalThis.localCheckpoint;
    script.remove();
  }
}

async function loadWeights() {
  if (tf.getBackend() !== "wasm" && !await tf.setBackend("wasm")) {
    if (!await tf.setBackend("cpu")) throw Error("Browser gagal memuat TensorFlow.js.");
  }
  const bytes = await readCheckpoint();
  const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
  const hash = Array.from(digest, n => n.toString(16).padStart(2, "0")).join("");
  if (hash !== checkpoint.sha256) throw Error("Isi model tidak cocok dengan checkpoint halaman ini.");
  const weights = {};
  for (const layer of checkpoint.layers) {
    const tensors = {};
    for (const [key, [offset, shape]] of Object.entries(layer.weights || {})) {
      const length = shape.reduce((a, b) => a * b, 1);
      tensors[key] = tf.tensor(new Float32Array(bytes, offset, length), shape);
    }
    weights[layer.name] = tensors;
  }
  return weights;
}

function activate(x, activation) {
  if (activation === "swish") return x.mul(x.sigmoid());
  if (activation === "sigmoid") return x.sigmoid();
  return x;
}

function forward(layer, [x, y], w) {
  switch (layer.type) {
    case "Rescaling": return x.mul(layer.scale).add(layer.offset);
    case "Normalization": return x.sub(layer.mean).div(layer.variance.map(Math.sqrt));
    case "BatchNormalization":
      return tf.batchNorm(x, w.moving_mean, w.moving_variance, w.beta, w.gamma, layer.epsilon);
    case "Conv2D": {
      const conv = tf.conv2d(x, w.kernel, layer.strides, layer.padding);
      return activate(w.bias ? conv.add(w.bias) : conv, layer.activation);
    }
    case "DepthwiseConv2D": return tf.depthwiseConv2d(x, w.depthwise_kernel, layer.strides, layer.padding);
    case "Activation": return activate(x, layer.activation);
    case "Add": return x.add(y);
    case "Multiply": return x.mul(y);
    case "Reshape": return x.reshape([1, ...layer.target_shape]);
    case "GlobalAveragePooling2D": return x.mean([1, 2]);
    case "Dense": return activate(x.matMul(w.kernel).add(w.bias), layer.activation);
    default: throw Error("Lapisan model tidak dikenali: " + layer.type);
  }
}

async function predict(rgb, weights) {
  const size = checkpoint.size;
  const values = new Map([["input", tf.tensor4d(rgb, [1, size, size, 3])]]);
  const remaining = new Map();
  for (const layer of checkpoint.layers) {
    for (const name of layer.inputs) remaining.set(name, (remaining.get(name) || 0) + 1);
  }
  try {
    for (const layer of checkpoint.layers) {
      const inputs = layer.inputs.map(name => values.get(name));
      values.set(layer.name, tf.tidy(() => forward(layer, inputs, weights[layer.name])));
      for (const name of layer.inputs) {
        remaining.set(name, remaining.get(name) - 1);
        if (!remaining.get(name)) {
          values.get(name).dispose();
          values.delete(name);
        }
      }
    }
    const [ai] = await values.get(checkpoint.layers.at(-1).name).data();
    if (!Number.isFinite(ai)) throw Error("Perangkat gagal menghitung prediksi.");
    return ai;
  } finally {
    for (const tensor of values.values()) tensor.dispose();
  }
}

// TensorFlow's antialiased bilinear resize widens the triangle when shrinking.
function resizeWeights(source, target) {
  const scale = source / target;
  const radius = Math.max(1, scale);
  return Array.from({ length: target }, (_, i) => {
    const center = (i + 0.5) * scale - 0.5;
    const start = Math.max(0, Math.ceil(center - radius));
    const end = Math.min(source - 1, Math.floor(center + radius));
    const taps = Array.from({ length: end - start + 1 }, (_, j) => Math.max(0, 1 - Math.abs(start + j - center) / radius));
    const total = taps.reduce((a, b) => a + b, 0);
    return { start, taps: taps.map(w => w / total) };
  });
}

function resizeRGB({ data, width, height }) {
  const size = checkpoint.size;
  const horizontal = resizeWeights(width, size);
  const vertical = resizeWeights(height, size);
  const intermediate = new Float32Array(height * size * 3);
  const result = new Float32Array(size * size * 3);
  for (let y = 0; y < height; y++) {
    horizontal.forEach(({ start, taps }, x) => {
      const dst = (y * size + x) * 3;
      for (let j = 0; j < taps.length; j++) {
        const src = (y * width + start + j) * 4;
        for (let c = 0; c < 3; c++) intermediate[dst + c] += data[src + c] * taps[j];
      }
    });
  }
  vertical.forEach(({ start, taps }, y) => {
    for (let j = 0; j < taps.length; j++) {
      const src = (start + j) * size * 3;
      const dst = y * size * 3;
      for (let i = 0; i < size * 3; i++) result[dst + i] += intermediate[src + i] * taps[j];
    }
  });
  return result;
}
