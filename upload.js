const byId = id => document.getElementById(id);
const photo = byId("photo");
const retry = byId("retry");
const submit = byId("submit");
const preview = byId("preview");
const statusText = byId("status");
const result = byId("result");
let weights;
let decoder;

async function extendedDecode(file) {
  if (!decoder) {
    const base = "https://cdn.jsdelivr.net/npm/@imagemagick/magick-wasm@0.0.46/dist/";
    decoder = import(base + "index.js").then(async api => {
      await api.initializeImageMagick(new URL(base + "x86/magick.wasm"));
      return api;
    }).catch(error => { decoder = null; throw error; });
  }
  const { ImageMagick, ColorSpace } = await decoder;
  return ImageMagick.read(new Uint8Array(await file.arrayBuffer()), image => {
    image.autoOrient();
    image.colorSpace = ColorSpace.sRGB;
    return image.getPixels(pixels => {
      const rgba = pixels.toByteArray(0, 0, image.width, image.height, "RGBA");
      return new ImageData(new Uint8ClampedArray(rgba), image.width, image.height);
    });
  });
}

async function readPixels(file) {
  let bitmap;
  try {
    bitmap = await createImageBitmap(file);
    const canvas = document.createElement("canvas");
    canvas.width = bitmap.width;
    canvas.height = bitmap.height;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    ctx.drawImage(bitmap, 0, 0);
    const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height);
    // Canvas premultiplies alpha. Recover original RGB for transparent inputs.
    for (let i = 3; i < pixels.data.length; i += 4) {
      if (pixels.data[i] !== 255) return await extendedDecode(file);
    }
    return pixels;
  } catch {
    try { return await extendedDecode(file); }
    catch { throw Error("Gambar gagal dibaca. Periksa format, memori perangkat, dan koneksi untuk dekoder tambahan."); }
  } finally {
    bitmap?.close();
  }
}

function showPreview(pixels) {
  const source = document.createElement("canvas");
  source.width = pixels.width;
  source.height = pixels.height;
  source.getContext("2d").putImageData(pixels, 0, 0);
  const scale = Math.min(1, 640 / Math.max(source.width, source.height));
  preview.width = Math.max(1, Math.round(source.width * scale));
  preview.height = Math.max(1, Math.round(source.height * scale));
  preview.getContext("2d").drawImage(source, 0, 0, preview.width, preview.height);
  preview.hidden = false;
}

async function initializeModel() {
  retry.hidden = true;
  statusText.textContent = "Memuat model…";
  try {
    weights = await loadWeights();
    statusText.textContent = "Model siap.";
    submit.disabled = !photo.files.length;
  } catch (error) {
    statusText.textContent = error.message;
    retry.hidden = false;
  }
}
retry.onclick = initializeModel;
photo.onchange = () => {
  result.hidden = preview.hidden = true;
  if (weights) statusText.textContent = "Model siap.";
  submit.disabled = !weights || !photo.files.length;
};

submit.onclick = async () => {
  submit.disabled = photo.disabled = true;
  result.hidden = preview.hidden = true;
  try {
    statusText.textContent = "Membaca gambar…";
    const pixels = await readPixels(photo.files[0]);
    showPreview(pixels);
    statusText.textContent = "Menghitung prediksi…";
    await tf.nextFrame();
    const ai = await predict(resizeRGB(pixels), weights);
    const percent = new Intl.NumberFormat("id-ID", { style: "percent", minimumFractionDigits: 2 });
    byId("label").textContent = ai > 0.320 ? "Buatan AI" : "Foto asli";
    byId("real").textContent = percent.format(1 - ai);
    byId("ai").textContent = percent.format(ai);
    result.hidden = false;
    statusText.textContent = "";
  } catch (error) {
    statusText.textContent = error.message;
  } finally {
    photo.disabled = false;
    submit.disabled = !photo.files.length;
  }
};

initializeModel();

const cursorGlow = document.querySelector(".cursor-glow");
const cursorEffects = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
let cursorFrame = 0;
let cursorX = 0;
let cursorY = 0;

function hideCursorGlow() {
  cancelAnimationFrame(cursorFrame);
  cursorFrame = 0;
  cursorGlow.classList.remove("is-visible");
}
document.addEventListener("pointermove", event => {
  if (!cursorEffects.matches || event.pointerType !== "mouse") return;
  cursorX = event.clientX;
  cursorY = event.clientY;
  if (cursorFrame) return;
  cursorFrame = requestAnimationFrame(() => {
    cursorGlow.style.transform = `translate3d(${cursorX - 300}px, ${cursorY - 300}px, 0)`;
    cursorGlow.classList.add("is-visible");
    cursorFrame = 0;
  });
}, { passive: true });
document.documentElement.addEventListener("pointerleave", hideCursorGlow);
window.addEventListener("blur", hideCursorGlow);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) hideCursorGlow();
});
cursorEffects.addEventListener("change", hideCursorGlow);
