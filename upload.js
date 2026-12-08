const T = {
  id: {
    title: "Foto asli atau buatan AI?", h1a: "Foto asli atau", h1b: "buatan AI?", langL: "Bahasa",
    intro: "Pilih gambar untuk melihat prediksi dan peluang tiap kelas. Gambar diproses di perangkat Anda.",
    toolL: "Prediksi gambar", pick: "Pilih gambar", pickL: "Pilih file gambar",
    dropTitle: "Seret gambar ke sini", dropHint: "atau klik untuk memilih, atau tempel dengan Ctrl+V",
    clear: "Ganti gambar", axisReal: "Foto asli", axisCut: "batas 32%", axisAi: "Buatan AI", notImage: "File itu bukan gambar.", previewL: "Pratinjau gambar pilihan", submit: "Prediksi gambar",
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
    toolL: "Image prediction", pick: "Choose an image", pickL: "Choose an image file",
    dropTitle: "Drop an image here", dropHint: "or click to browse, or paste with Ctrl+V",
    clear: "Change image", axisReal: "Real photo", axisCut: "32% cut-off", axisAi: "AI-generated", notImage: "That file is not an image.", previewL: "Preview of the chosen image", submit: "Predict image",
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
const drop = byId("drop");
const clear = byId("clear");
const fileName = byId("fileName");
let current = null;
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
  byId("label").toggleAttribute("data-real", lastAi <= 0.320);
  byId("real").textContent = percent.format(1 - lastAi);
  byId("ai").textContent = percent.format(lastAi);
  byId("meterFill").style.width = (lastAi * 100).toFixed(1) + "%";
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
    submit.disabled = !current?.pixels;
  } catch (error) {
    setStatus(error.message);
    retry.hidden = false;
  }
}
retry.onclick = initializeModel;
// One entry point for picking, dropping and pasting: show the image at once, predict on demand.
async function useFile(file) {
  result.hidden = true;
  lastAi = null;
  byId("meterFill").style.width = "0";
  if (!file) return;
  if (!file.type.startsWith("image/") && !/\.(heic|heif|avif|tiff?|bmp|webp)$/i.test(file.name)) { setStatus("notImage"); return; }
  current = file;
  fileName.textContent = file.name || "clipboard image";
  fileName.hidden = false;
  clear.hidden = false;
  drop.classList.add("has-image");
  try {
    setStatus("reading");
    const pixels = await readPixels(file);
    if (current !== file) return;
    file.pixels = pixels;
    showPreview(pixels);
    if (weights) setStatus("ready");
    else if (retry.hidden) setStatus("loading");
  } catch (error) {
    if (current !== file) return;
    setStatus(error.message);
  }
  submit.disabled = !weights || !current?.pixels;
  if (!submit.disabled) submit.focus();
}

function clearImage() {
  current = null;
  photo.value = "";
  preview.hidden = fileName.hidden = clear.hidden = result.hidden = true;
  drop.classList.remove("has-image");
  lastAi = null;
  submit.disabled = true;
  if (weights) setStatus("ready");
  photo.focus();
}

photo.onchange = () => useFile(photo.files[0]);
clear.onclick = clearImage;
["dragenter", "dragover"].forEach(type => drop.addEventListener(type, event => { event.preventDefault(); drop.classList.add("is-over"); }));
["dragleave", "drop"].forEach(type => drop.addEventListener(type, () => drop.classList.remove("is-over")));
drop.addEventListener("drop", event => { event.preventDefault(); useFile(event.dataTransfer.files[0]); });
document.addEventListener("paste", event => {
  const item = [...(event.clipboardData?.items || [])].find(i => i.kind === "file" && i.type.startsWith("image/"));
  if (item) { event.preventDefault(); useFile(item.getAsFile()); }
});

submit.onclick = async () => {
  if (!current?.pixels) return;
  submit.disabled = photo.disabled = true;
  result.hidden = true;
  lastAi = null;
  const pixels = current.pixels;
  try {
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
    submit.disabled = !current?.pixels;
  }
};

initializeModel();
