# Catatan Perubahan

[English](CHANGELOG.md) · **Bahasa Indonesia**

Riwayat perubahan per commit beserta daftar berkas yang berubah di repositori ini (terbaru di atas).

Keterangan status: `A` Ditambahkan · `M` Diubah · `D` Dihapus · `R` Diganti nama

## Daftar Isi

- [2026-12-07 — Menyeragamkan kapsul pengalih bahasa dan memperbarui catatan perubahan dwibahasa](#2026-12-07-menyeragamkan-kapsul-pengalih-bahasa-dan-memperbarui-catatan-perubahan-dwibahasa)
- [`f184435` · 2026-12-06 — Menambahkan catatan perubahan dwibahasa per commit dan tautan dari README](#f184435-2026-12-06-menambahkan-catatan-perubahan-dwibahasa-per-commit-dan-tautan-dari-readme)
- [`7feee41` · 2026-11-27 — Menambahkan pengalih bahasa ID dan EN serta README dwibahasa](#7feee41-2026-11-27-menambahkan-pengalih-bahasa-id-dan-en-serta-readme-dwibahasa)
- [`a6c7aba` · 2026-11-26 — Menambahkan daftar kontributor ke README](#a6c7aba-2026-11-26-menambahkan-daftar-kontributor-ke-readme)
- [`1aaa1e2` · 2026-11-26 — Membuat README awal](#1aaa1e2-2026-11-26-membuat-readme-awal)
- [`76c3b7f` · 2026-11-24 — Mengunggah bobot model Keras terlatih](#76c3b7f-2026-11-24-mengunggah-bobot-model-keras-terlatih)
- [`7d12df5` · 2026-11-24 — Memperbarui tata letak dan gaya halaman pada index html](#7d12df5-2026-11-24-memperbarui-tata-letak-dan-gaya-halaman-pada-index-html)
- [`d38edf6` · 2026-11-24 — Mengunggah aplikasi web, skrip inferensi, runtime TensorFlow js, dan font](#d38edf6-2026-11-24-mengunggah-aplikasi-web-skrip-inferensi-runtime-tensorflow-js-dan-font)

---

## 2026-12-07: Menyeragamkan kapsul pengalih bahasa dan memperbarui catatan perubahan dwibahasa

Menyeragamkan tombol pengalih bahasa ID/EN pada `index.html` ke gaya kapsul frosted membulat seperti pada `ind-flood-vuln`, serta memperbarui kedua catatan perubahan dengan daftar isi interaktif dan penjelasan tiap berkas.

### Ringkasan perubahan

- **Kapsul pengalih bahasa frosted (`index.html`):** Membungkus tombol `ID` dan `EN` ke dalam kontainer `.control-pill` dan `.seg` bergaya kapsul membulat dengan border halus, bayangan, inversi kontras tombol aktif, dan dukungan `prefers-reduced-motion`.
- **Pembaruan catatan perubahan dwibahasa (`CHANGELOG.md`, `CHANGELOG.id.md`):** Menambahkan tautan Daftar Isi yang dapat diklik, ringkasan naratif, poin `Ringkasan perubahan` untuk commit multi-berkas, serta catatan singkat per berkas.

### Berkas berubah (3)

- `M` `CHANGELOG.id.md` — Memperbarui catatan perubahan Indonesia dengan Daftar Isi, ringkasan naratif, dan penjelasan per berkas
- `M` `CHANGELOG.md` — Memperbarui catatan perubahan Inggris dengan Table of Contents, ringkasan naratif, dan penjelasan per berkas
- `M` `index.html` — Mengubah gaya pengalih bahasa `ID / EN` menjadi kontainer `.control-pill` frosted membulat

---

## `f184435` (2026-12-06): Menambahkan catatan perubahan dwibahasa per commit dan tautan dari README

Membuat catatan perubahan per commit dalam bahasa Inggris dan Indonesia yang merangkum seluruh commit sebelumnya serta menautkannya dari kedua berkas README.

### Ringkasan perubahan

- **Catatan perubahan dwibahasa (`CHANGELOG.md`, `CHANGELOG.id.md`):** Mencatat keenam commit terdahulu secara kronologis beserta daftar berkas berstatus `A`/`M`/`D`/`R`.
- **Tautan di README (`README.md`, `README.id.md`):** Menambahkan referensi catatan perubahan pada struktur repositori dan bagian tautan bawah.

### Berkas berubah (4)

- `A` `CHANGELOG.id.md` — Membuat catatan perubahan awal per commit berbahasa Indonesia
- `A` `CHANGELOG.md` — Membuat catatan perubahan awal per commit berbahasa Inggris
- `M` `README.id.md` — Menautkan `CHANGELOG.id.md` dari README Indonesia
- `M` `README.md` — Menautkan `CHANGELOG.md` dari README Inggris

---

## `7feee41` (2026-11-27): Menambahkan pengalih bahasa ID dan EN serta README dwibahasa

Menjadikan aplikasi web detektor gambar AI dan dokumentasinya dwibahasa dengan pengalih `ID / EN`, pesan status dan galat terlokalisasi, serta pasangan README Inggris dan Indonesia.

### Ringkasan perubahan

- **Antarmuka dwibahasa & penyimpanan preferensi (`index.html`, `upload.js`):** Menambahkan tombol `ID / EN` di kanan atas, atribut terjemahan `data-t`/`data-ta`, penyimpanan preferensi di browser, serta teks hasil prediksi dwibahasa.
- **Kunci galat terstruktur (`inference.js`):** Mengganti string galat bahasa Indonesia yang tertanam dengan kunci galat (`loadFail`, `localMissing`, `localBad`) agar `upload.js` dapat menampilkannya sesuai bahasa aktif.
- **README dwibahasa (`README.md`, `README.id.md`):** Menulis ulang `README.md` dengan panduan penggunaan, cara kerja EfficientNetV2-B0, dan keterbatasan model, serta membuat `README.id.md`.

### Berkas berubah (5)

- `A` `README.id.md` — Menambahkan dokumentasi lengkap berbahasa Indonesia tentang cara pakai, alur model, keterbatasan, dan server lokal
- `M` `README.md` — Mengganti draf daftar kontributor dengan dokumentasi lengkap berbahasa Inggris dan tautan versi Indonesia
- `M` `index.html` — Menambahkan tombol bahasa `ID / EN` di kanan atas serta atribut `data-t` / `data-ta`
- `M` `inference.js` — Mengubah pesan galat pemuatan model menjadi kunci galat netral-bahasa
- `M` `upload.js` — Menambahkan kamus ID/EN, logika pengalih bahasa, dan tampilan status/hasil terlokalisasi

---

## `a6c7aba` (2026-11-26): Menambahkan daftar kontributor ke README

Memperbarui `README.md` untuk mencantumkan ketiga kontributor proyek beserta tautan profil GitHub masing-masing.

### Berkas berubah (1)

- `M` `README.md` — Menambahkan nama kontributor dan tautan profil GitHub

---

## `1aaa1e2` (2026-11-26): Membuat README awal

Membuat berkas `README.md` awal sebagai pengantar singkat repositori `ai-image-detector`.

### Berkas berubah (1)

- `A` `README.md` — Membuat berkas `README.md` awal satu baris

---

## `76c3b7f` (2026-11-24): Mengunggah bobot model Keras terlatih

Mengunggah berkas bobot model Keras EfficientNetV2-B0 terlatih (`model_real_or_ai.h5`, ~24 MB) untuk inferensi langsung di browser.

### Berkas berubah (1)

- `A` `model_real_or_ai.h5` — Menambahkan berkas bobot terlatih EfficientNetV2-B0 Keras (~24 MB)

---

## `7d12df5` (2026-11-24): Memperbarui tata letak dan gaya halaman pada index html

Menyempurnakan variabel CSS tema gelap, tata letak grid dua kolom responsif, dan aturan tipografi di `index.html`.

### Berkas berubah (1)

- `M` `index.html` — Memperbarui struktur halaman, tata letak grid responsif, dan token tema gelap

---

## `d38edf6` (2026-11-24): Mengunggah aplikasi web, skrip inferensi, runtime TensorFlow js, dan font

Mengunggah aplikasi detektor gambar AI berbasis browser versi awal, termasuk eksekusi TensorFlow.js WASM sisi klien, indeks bobot `.h5`, skrip unggah/pratinjau gambar, dan aset font lokal beserta lisensinya.

### Ringkasan perubahan

- **Antarmuka & penanganan gambar (`index.html`, `upload.js`):** Membangun halaman detektor, alur pilih/pratinjau berkas, serta dekoder cadangan ImageMagick WASM.
- **Mesin inferensi browser (`inference.js`, `model-index.js`):** Menambahkan pemuatan checkpoint `.h5`, verifikasi SHA-256, resize bilinear antialiased 320x320, dan offset byte bobot tiap lapisan.
- **Runtime lokal & font (`tf.min.js`, `tf-wasm.js`, `tensorflowjs-LICENSE.txt`, `fonts/*`):** Menyertakan bundel TensorFlow.js + WASM lokal serta font Space Grotesk, Open Sans, dan IBM Plex Mono beserta lisensinya.

<details>
<summary>Berkas berubah (13)</summary>

- `A` `fonts/LICENSE-ibm-plex-mono.txt` — Menambahkan lisensi SIL Open Font untuk IBM Plex Mono
- `A` `fonts/LICENSE-open-sans.txt` — Menambahkan lisensi SIL Open Font untuk Open Sans
- `A` `fonts/LICENSE-space-grotesk.txt` — Menambahkan lisensi SIL Open Font untuk Space Grotesk
- `A` `fonts/ibm-plex-mono-400.ttf` — Menambahkan berkas font lokal IBM Plex Mono ketebalan 400
- `A` `fonts/open-sans-400.ttf` — Menambahkan berkas font lokal Open Sans ketebalan 400
- `A` `fonts/space-grotesk-700.ttf` — Menambahkan berkas font lokal Space Grotesk ketebalan 700
- `A` `index.html` — Menambahkan halaman HTML detektor awal beserta gaya tema gelap
- `A` `inference.js` — Menambahkan pemuat model TensorFlow.js, cek SHA-256, resize, dan eksekusi inferensi di browser
- `A` `model-index.js` — Menambahkan graf lapisan EfficientNetV2-B0 dan indeks offset byte berkas `.h5`
- `A` `tensorflowjs-LICENSE.txt` — Menambahkan berkas lisensi Apache 2.0 untuk TensorFlow.js
- `A` `tf-wasm.js` — Menambahkan bundel backend WebAssembly TensorFlow.js
- `A` `tf.min.js` — Menambahkan runtime inti TensorFlow.js versi minified
- `A` `upload.js` — Menambahkan logika unggah berkas, pratinjau gambar, dekoder cadangan, dan tampilan hasil prediksi

</details>
