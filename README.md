# AI Image Detector: Real Photo or AI-Generated?

**English** · [Bahasa Indonesia](README.id.md)

A web page that estimates whether an image is a real photo or AI-generated. It runs a fine-tuned EfficientNetV2-B0 classifier fully in the browser with TensorFlow.js, so the chosen image never leaves the device.

**[Open the detector](https://rayyanif.github.io/ai-image-detector/index.html)**

## How to use it

1. Wait until the status under the buttons reads **Model ready.** (Indonesian: **Model siap.**). The model is about 24 MB and loads once.
2. Under **Choose an image**, drop a file on the framed box (**Drop an image here**), click the box to browse, or paste an image with Ctrl+V. A preview appears right away.
3. Press **Predict image**. **Change image** clears the box so you can try another one.
4. Read the result:
   - The heading shows the verdict: **AI-generated** or **Real photo**.
   - The bar under the verdict runs from **Real photo** (left) to **AI-generated** (right); the white mark is the **32% cut-off**.
   - **Probability of a real photo** and **Probability of AI-generated** add up to 100%.
   - The verdict is **AI-generated** when that probability is above **32%**. The threshold is lower than 50%, so borderline images lean towards AI-generated.
5. **ID / EN** at the top right switches the language. The choice is remembered in the browser.

If the model fails to load, the status shows the reason and a **Reload model** button appears.

## How it works

| Part | Detail |
| --- | --- |
| Model | EfficientNetV2-B0, fine-tuned for two classes, one sigmoid output (the AI-generated probability) |
| Input | 320 × 320 RGB. The image is resized in the browser with the same antialiased bilinear resize TensorFlow uses |
| Weights | `model_real_or_ai.h5`, read directly in the browser. `model-index.js` holds the layer graph and the byte offset of every weight |
| Integrity check | The page computes the SHA-256 of the model file and refuses to run if it does not match the checkpoint in `model-index.js` |
| Runtime | TensorFlow.js with the WebAssembly backend, falling back to the CPU backend |
| Image decoding | The browser decoder first. Images with transparency or formats the browser cannot read go through ImageMagick (WebAssembly), loaded from jsDelivr only when needed |

The training data and training script are not part of this repository.

## Known limitations

- **Flat graphics tend to score as AI.** In a small check (12 images: 4 photos and 8 simple graphics drawn with code), every flat poster, gradient banner and flat illustration scored 0.99 to 1.00 AI. Two of the four real photos also scored above 0.97.
- **Real photos are sensitive to small edits.** In the same check, a horizontal flip or a light blur moved some photo scores by more than 0.3.
- The check is far too small to give an accuracy figure. Treat a single score as a hint, not proof.

## Run it locally

From the repository root:

```bash
python -m http.server 8000
```

Then open http://localhost:8000. Use a local server rather than opening `index.html` directly: the page fetches the model file, which browsers block on `file://`.

## Repository structure

```
.
├── index.html             # page layout and styles
├── upload.js              # file input, preview, result display, ID/EN text
├── inference.js           # model loading, SHA-256 check, forward pass, resize
├── model-index.js         # layer graph and weight offsets for the .h5 file
├── model_real_or_ai.h5    # trained weights (about 24 MB)
├── tf.min.js, tf-wasm.js  # TensorFlow.js and its WebAssembly backend
├── fonts/                 # Space Grotesk, Open Sans, IBM Plex Mono (with licenses)
├── README.md              # English
├── README.id.md           # Bahasa Indonesia
├── CHANGELOG.md           # Change log (English)
└── CHANGELOG.id.md        # Change log (Bahasa Indonesia)
```

See [`CHANGELOG.md`](CHANGELOG.md) for the commit-by-commit change history.

## Contributors

- Rayyan Ilyas Fadani ([@rayyanif](https://github.com/rayyanif))
- Gregorius Adiyatma Pradana ([@gregopradana-ship-it](https://github.com/gregopradana-ship-it))
- Febrianggi Caesar Immanuel ([@Febrianggi](https://github.com/Febrianggi))
