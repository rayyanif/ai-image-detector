# Changelog

**English** · [Bahasa Indonesia](CHANGELOG.id.md)

Commit-by-commit change history and modified files in this repository (newest first).

Status legend: `A` Added · `M` Modified · `D` Deleted · `R` Renamed

## Contents

- [2026-12-08 — Add viewfinder drop zone, probability bar, reticle cursor and favicon](#2026-12-08-add-viewfinder-drop-zone-probability-bar-reticle-cursor-and-favicon)
- [`325bd6d` · 2026-12-07 — Standardize language pill and overhaul bilingual changelogs](#325bd6d-2026-12-07-standardize-language-pill-and-overhaul-bilingual-changelogs)
- [`f184435` · 2026-12-06 — Add bilingual per-commit changelogs and link from READMEs](#f184435-2026-12-06-add-bilingual-per-commit-changelogs-and-link-from-readmes)
- [`7feee41` · 2026-11-27 — Add ID and EN language switch and bilingual README](#7feee41-2026-11-27-add-id-and-en-language-switch-and-bilingual-readme)
- [`a6c7aba` · 2026-11-26 — Add contributor list to README](#a6c7aba-2026-11-26-add-contributor-list-to-readme)
- [`1aaa1e2` · 2026-11-26 — Create initial README](#1aaa1e2-2026-11-26-create-initial-readme)
- [`76c3b7f` · 2026-11-24 — Upload trained Keras model weights](#76c3b7f-2026-11-24-upload-trained-keras-model-weights)
- [`7d12df5` · 2026-11-24 — Update page layout and styling in index html](#7d12df5-2026-11-24-update-page-layout-and-styling-in-index-html)
- [`d38edf6` · 2026-11-24 — Upload web app, inference scripts, TensorFlow js runtime, and fonts](#d38edf6-2026-11-24-upload-web-app-inference-scripts-tensorflow-js-runtime-and-fonts)

---

## 2026-12-08: Add viewfinder drop zone, probability bar, reticle cursor and favicon

Reworked the upload step so an image can be dropped, clicked or pasted and is previewed at once, added a probability bar with the 32% cut-off, replaced the blue mouse-following glow with an amber viewfinder identity, and added the missing favicon.

### What changed

- **Drop zone (`index.html`, `upload.js`):** the native file input sits inside a framed box that accepts drag and drop, a click, or Ctrl+V; the preview shows before prediction and **Change image** resets it. A race where a slow first image overwrote a newer one is guarded.
- **Probability bar (`index.html`, `upload.js`):** a bar from real photo to AI-generated with a marker at the 32% decision threshold; the verdict heading is amber only for AI-generated.
- **Palette (`index.html`):** accent moved from #8bb4ff blue to #f2c14e amber (viewfinder corners, cursor and favicon share the motif); the radial blue cursor glow was removed.
- **Custom cursor (`index.html`):** SVG data-URI cursor with a hover variant for links and buttons; text fields keep the text cursor and touch screens never show it.
- **Favicon (`favicon.svg`):** new file; the page previously requested `/favicon.ico` and got a 404.
- **Docs (`README.md`, `README.id.md`):** usage steps describe the drop box, **Change image** and the bar.

### Changed files (7)

- `M` `CHANGELOG.md` — Backfilled the previous commit hash and added this entry
- `M` `CHANGELOG.id.md` — Backfilled the previous commit hash and added this entry (Indonesian)
- `A` `favicon.svg` — Viewfinder favicon (amber corner brackets)
- `M` `index.html` — Drop zone, probability bar, amber accent, cursor, favicon link; removed cursor glow
- `M` `README.id.md` — Usage steps for the drop box and the probability bar
- `M` `README.md` — Usage steps for the drop box and the probability bar
- `M` `upload.js` — Drag, drop and paste handling, instant preview, clear button, bar width, race guard; removed glow script

---

## `325bd6d` (2026-12-07): Standardize language pill and overhaul bilingual changelogs

Standardized the ID/EN language switcher in `index.html` to match the rounded frosted pill pattern used in `ind-flood-vuln`, and overhauled both changelogs with clickable navigation and annotated file lists.

### What changed

- **Frosted language switcher pill (`index.html`):** Wrapped the `ID` and `EN` buttons inside `.control-pill` and `.seg` containers with rounded pill styling, subtle border/shadow, active pill contrast inversion, and `prefers-reduced-motion` support.
- **Bilingual changelog overhaul (`CHANGELOG.md`, `CHANGELOG.id.md`):** Added clickable Table of Contents links, narrative summaries, `What changed` / `Ringkasan perubahan` breakdowns for multi-file commits, and per-file notes.

### Changed files (3)

- `M` `CHANGELOG.id.md` — Overhauled Indonesian changelog with Table of Contents, narrative summaries, and per-file annotations
- `M` `CHANGELOG.md` — Overhauled English changelog with Table of Contents, narrative summaries, and per-file annotations
- `M` `index.html` — Restyled the `ID / EN` language switcher into the rounded frosted `.control-pill` container

---

## `f184435` (2026-12-06): Add bilingual per-commit changelogs and link from READMEs

Created English and Indonesian per-commit changelogs covering all prior commits and linked them from both repository READMEs.

### What changed

- **Bilingual changelogs (`CHANGELOG.md`, `CHANGELOG.id.md`):** Documented the six existing commits chronologically with `A`/`M`/`D`/`R` changed-file lists.
- **README integration (`README.md`, `README.id.md`):** Added changelog entries to the repository structure tree and bottom navigation links.

### Changed files (4)

- `A` `CHANGELOG.id.md` — Created initial per-commit Indonesian changelog
- `A` `CHANGELOG.md` — Created initial per-commit English changelog
- `M` `README.id.md` — Linked `CHANGELOG.id.md` from Indonesian README
- `M` `README.md` — Linked `CHANGELOG.md` from English README

---

## `7feee41` (2026-11-27): Add ID and EN language switch and bilingual README

Made the browser-based AI image detector and documentation bilingual by adding an `ID / EN` toggle, localized status and error messages, and English/Indonesian READMEs.

### What changed

- **Bilingual UI & state persistence (`index.html`, `upload.js`):** Added the top-right `ID / EN` navigation controls, `data-t`/`data-ta` translation attributes, browser storage persistence, and translated verdict/probability labels.
- **Structured inference error keys (`inference.js`):** Replaced hardcoded Indonesian error strings with keys (`loadFail`, `localMissing`, `localBad`) so `upload.js` formats errors in the selected language.
- **Bilingual READMEs (`README.md`, `README.id.md`):** Rewrote `README.md` with usage instructions, EfficientNetV2-B0 pipeline details, and known limitations, and added `README.id.md`.

### Changed files (5)

- `A` `README.id.md` — Added full Indonesian documentation covering usage, model pipeline, limitations, and local server setup
- `M` `README.md` — Replaced contributor-only stub with comprehensive English documentation and Indonesian link
- `M` `index.html` — Added top-right `ID / EN` language buttons and `data-t` / `data-ta` translation attributes
- `M` `inference.js` — Switched model-loading error throws to language-neutral error keys
- `M` `upload.js` — Added bilingual ID/EN dictionary, language switching logic, and localized status/result rendering

---

## `a6c7aba` (2026-11-26): Add contributor list to README

Updated `README.md` to list all three project contributors and their GitHub profile URLs.

### Changed files (1)

- `M` `README.md` — Added contributor names and GitHub profile links

---

## `1aaa1e2` (2026-11-26): Create initial README

Created the initial `README.md` stub introducing the `ai-image-detector` repository.

### Changed files (1)

- `A` `README.md` — Created initial one-line repository README

---

## `76c3b7f` (2026-11-24): Upload trained Keras model weights

Uploaded the trained EfficientNetV2-B0 Keras model weights (`model_real_or_ai.h5`, ~24 MB) for in-browser client-side classification.

### Changed files (1)

- `A` `model_real_or_ai.h5` — Added ~24 MB trained EfficientNetV2-B0 Keras weight file

---

## `7d12df5` (2026-11-24): Update page layout and styling in index html

Refined the dark-theme CSS variables, responsive two-column grid layout, and font styling across `index.html`.

### Changed files (1)

- `M` `index.html` — Updated page structure, responsive grid styling, and dark-theme tokens

---

## `d38edf6` (2026-11-24): Upload web app, inference scripts, TensorFlow js runtime, and fonts

Uploaded the initial browser inference application, including client-side TensorFlow.js WASM execution, `.h5` weight indexing, image upload/preview logic, and bundled local fonts with licenses.

### What changed

- **Frontend & image handling (`index.html`, `upload.js`):** Built the detector web page, file selection/preview workflow, and optional ImageMagick WASM decoding fallback.
- **Browser inference engine (`inference.js`, `model-index.js`):** Added `.h5` checkpoint loading, SHA-256 verification, 320x320 antialiased bilinear resizing, and layer weight byte offsets.
- **Bundled runtime & fonts (`tf.min.js`, `tf-wasm.js`, `tensorflowjs-LICENSE.txt`, `fonts/*`):** Included self-hosted TensorFlow.js + WASM runtime files and Space Grotesk, Open Sans, and IBM Plex Mono fonts with licenses.

<details>
<summary>Changed files (13)</summary>

- `A` `fonts/LICENSE-ibm-plex-mono.txt` — Added SIL Open Font License for IBM Plex Mono
- `A` `fonts/LICENSE-open-sans.txt` — Added SIL Open Font License for Open Sans
- `A` `fonts/LICENSE-space-grotesk.txt` — Added SIL Open Font License for Space Grotesk
- `A` `fonts/ibm-plex-mono-400.ttf` — Added local IBM Plex Mono 400 weight font file
- `A` `fonts/open-sans-400.ttf` — Added local Open Sans 400 weight font file
- `A` `fonts/space-grotesk-700.ttf` — Added local Space Grotesk 700 weight font file
- `A` `index.html` — Added initial detector HTML page and dark-mode styles
- `A` `inference.js` — Added browser TensorFlow.js model loader, SHA-256 check, resize, and inference runner
- `A` `model-index.js` — Added EfficientNetV2-B0 layer graph and `.h5` weight byte-offset index
- `A` `tensorflowjs-LICENSE.txt` — Added Apache 2.0 license notice for bundled TensorFlow.js
- `A` `tf-wasm.js` — Added TensorFlow.js WebAssembly backend bundle
- `A` `tf.min.js` — Added minified TensorFlow.js core runtime
- `A` `upload.js` — Added file upload, image preview, fallback decoding, and prediction output logic

</details>
