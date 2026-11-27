const T = {
  id: {
    title: "Foto asli atau buatan AI?", h1a: "Foto asli atau", h1b: "buatan AI?", langL: "Bahasa",
    intro: "Pilih gambar untuk melihat prediksi dan peluang tiap kelas. Gambar diproses di perangkat Anda.",
    toolL: "Prediksi gambar", pick: "Pilih gambar", previewL: "Pratinjau gambar pilihan", submit: "Prediksi gambar",
    retry: "Muat ulang model", pReal: "Peluang foto asli", pAi: "Peluang buatan AI",
    note: "Model memilih buatan AI jika peluangnya melebihi 32%.", labAi: "Buatan AI", labReal: "Foto asli",
    loading: "Memuat model…", ready: "Model siap.", reading: "Membaca gambar…", computing: "Menghitung prediksi…",
    readFail: "Gambar gagal dibaca. Periksa format, memori perangkat, dan koneksi untuk dekoder tambahan.",
    loadFail: "Gagal memuat file model.", localMissing: "Letakkan model-local.js di sebelah index.html.",
    localBad: "Salinan model lokal tidak dapat dibaca.", tfFail: "Browser gagal memuat TensorFlow.js.",
    hashBad: "Isi model tidak cocok dengan checkpoint halaman ini.", layerUnknown: "Lapisan model tidak dikenali: ",
    computeFail: "Perangkat gagal menghitung prediksi."
  },
  en: {
    title: "Real photo or AI-generated?", h1a: "Real photo or", h1b: "AI-generated?", langL: "Language",
    intro: "Choose an image to see the prediction and the probability of each class. The image is processed on your device.",
    toolL: "Image prediction", pick: "Choose an image", previewL: "Preview of the chosen image", submit: "Predict image",
    retry: "Reload model", pReal: "Probability of a real photo", pAi: "Probability of AI-generated",
    note: "The model picks AI-generated when that probability is above 32%.", labAi: "AI-generated", labReal: "Real photo",
    loading: "Loading model…", ready: "Model ready.", reading: "Reading image…", computing: "Computing prediction…",
    readFail: "The image could not be read. Check the format, device memory, and the connection for the extra decoder.",
    loadFail: "The model file could not be loaded.", localMissing: "Put model-local.js next to index.html.",
    localBad: "The local model copy could not be read.", tfFail: "The browser could not load TensorFlow.js.",
    hashBad: "The model file does not match this page's checkpoint.", layerUnknown: "Unknown model layer: ",
    computeFail: "The device could not compute the prediction."
  }
};
let lang;
try { lang = localStorage.getItem("lang"); } catch {}
if (!T[lang]) lang = /^id/i.test(navigator.language) ? "id" : "en";
const t = key => T[lang][key] ?? key;
const byId = id => document.getElementById(id);
const photo = byId("photo");
const retry = byId("retry");
const submit = byId("submit");
const preview = byId("preview");
const statusText = byId("status");
const result = byId("result");
let weights;
let decoder;
let statusKey = "loading";
let lastAi = null;

function setStatus(key) {
  statusKey = key;
  statusText.textContent = key ? t(key) : "";
}

function showResult() {
  const percent = new Intl.NumberFormat(lang === "id" ? "id-ID" : "en-US", { style: "percent", minimumFractionDigits: 2 });
  byId("label").textContent = t(lastAi > 0.320 ? "labAi" : "labReal");
  byId("real").textContent = percent.format(1 - lastAi);
  byId("ai").textContent = percent.format(lastAi);
}

function applyLanguage() {
  document.documentElement.lang = lang;
  document.title = t("title");
  document.querySelectorAll("[data-t]").forEach(el => el.textContent = t(el.dataset.t));
  document.querySelectorAll("[data-ta]").forEach(el => el.setAttribute("aria-label", t(el.dataset.ta)));
  document.querySelectorAll(".lang button").forEach(b => b.setAttribute("aria-pressed", b.dataset.l === lang));
  setStatus(statusKey);
  if (lastAi !== null) showResult();
}

document.querySelector(".lang").onclick = event => {
  const button = event.target.closest("button");
  if (!button) return;
  lang = button.dataset.l;
  try { localStorage.setItem("lang", lang); } catch {}
  applyLanguage();
};
applyLanguage();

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
    catch { throw Error("readFail"); }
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
  setStatus("loading");
  try {
    weights = await loadWeights();
    setStatus("ready");
    submit.disabled = !photo.files.length;
  } catch (error) {
    setStatus(error.message);
    retry.hidden = false;
  }
}
retry.onclick = initializeModel;
photo.onchange = () => {
  result.hidden = preview.hidden = true;
  lastAi = null;
  if (weights) setStatus("ready");
  submit.disabled = !weights || !photo.files.length;
};

submit.onclick = async () => {
  submit.disabled = photo.disabled = true;
  result.hidden = preview.hidden = true;
  lastAi = null;
  try {
    setStatus("reading");
    const pixels = await readPixels(photo.files[0]);
    showPreview(pixels);
    setStatus("computing");
    await tf.nextFrame();
    lastAi = await predict(resizeRGB(pixels), weights);
    showResult();
    result.hidden = false;
    setStatus("");
  } catch (error) {
    setStatus(error.message);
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
