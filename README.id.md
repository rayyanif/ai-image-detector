# AI Image Detector: Foto Asli atau Buatan AI?

[English](README.md) · **Bahasa Indonesia**

Halaman web yang memperkirakan apakah sebuah gambar adalah foto asli atau buatan AI. Halaman ini menjalankan klasifikasi EfficientNetV2-B0 hasil fine-tuning sepenuhnya di browser dengan TensorFlow.js, jadi gambar yang dipilih tidak pernah keluar dari perangkat.

**[Buka detektor](https://rayyanif.github.io/ai-image-detector/index.html)**

## Cara memakai

1. Tunggu sampai status di bawah tombol-tombol bertuliskan **Model siap.** (bahasa Inggris: **Model ready.**). Model berukuran sekitar 24 MB dan hanya dimuat sekali.
2. Di bawah **Pilih gambar**, seret file ke kotak berbingkai (**Seret gambar ke sini**), klik kotaknya untuk memilih, atau tempel gambar dengan Ctrl+V. Pratinjau langsung muncul.
3. Tekan **Prediksi gambar**. **Ganti gambar** mengosongkan kotak supaya kamu bisa mencoba gambar lain.
4. Baca hasilnya:
   - Judul hasil menunjukkan putusan: **Buatan AI** atau **Foto asli**.
   - Batang di bawah putusan bergerak dari **Foto asli** (kiri) ke **Buatan AI** (kanan); garis putih adalah **batas 32%**.
   - **Peluang foto asli** dan **Peluang buatan AI** jumlahnya 100%.
   - Putusan menjadi **Buatan AI** jika peluangnya melebihi **32%**. Ambangnya di bawah 50%, jadi gambar yang meragukan condong ke buatan AI.
5. **ID / EN** di kanan atas mengganti bahasa. Pilihan disimpan di browser.

Jika model gagal dimuat, status menampilkan penyebabnya dan tombol **Muat ulang model** muncul.

## Cara kerja

| Bagian | Rincian |
| --- | --- |
| Model | EfficientNetV2-B0, fine-tuning untuk dua kelas, satu keluaran sigmoid (peluang buatan AI) |
| Input | RGB 320 × 320. Gambar diubah ukurannya di browser dengan resize bilinear antialias yang sama seperti TensorFlow |
| Bobot | `model_real_or_ai.h5`, dibaca langsung di browser. `model-index.js` menyimpan graf lapisan dan posisi byte setiap bobot |
| Pemeriksaan integritas | Halaman menghitung SHA-256 file model dan menolak berjalan jika tidak cocok dengan checkpoint di `model-index.js` |
| Runtime | TensorFlow.js dengan backend WebAssembly, beralih ke backend CPU jika perlu |
| Dekode gambar | Dekoder browser lebih dulu. Gambar transparan atau format yang tidak bisa dibaca browser diproses dengan ImageMagick (WebAssembly) yang dimuat dari jsDelivr hanya saat dibutuhkan |

Data dan skrip pelatihan tidak termasuk dalam repositori ini.

## Keterbatasan yang diketahui

- **Grafis datar cenderung dinilai buatan AI.** Pada pengecekan kecil (12 gambar: 4 foto dan 8 grafis sederhana yang digambar dengan kode), semua poster datar, banner gradien, dan ilustrasi datar mendapat skor AI 0,99 sampai 1,00. Dua dari empat foto asli juga mendapat skor di atas 0,97.
- **Foto asli peka terhadap perubahan kecil.** Pada pengecekan yang sama, flip horizontal atau blur ringan menggeser skor beberapa foto lebih dari 0,3.
- Pengecekan ini terlalu kecil untuk memberi angka akurasi. Anggap satu skor sebagai petunjuk, bukan bukti.

## Menjalankan di komputer sendiri

Dari folder utama repositori:

```bash
python -m http.server 8000
```

Lalu buka http://localhost:8000. Pakai server lokal, jangan membuka `index.html` langsung: halaman mengambil file model, dan browser memblokirnya lewat `file://`.

## Struktur repositori

```
.
├── index.html             # tata letak dan gaya halaman
├── upload.js              # input file, pratinjau, tampilan hasil, teks ID/EN
├── inference.js           # memuat model, cek SHA-256, forward pass, resize
├── model-index.js         # graf lapisan dan posisi bobot untuk file .h5
├── model_real_or_ai.h5    # bobot hasil pelatihan (sekitar 24 MB)
├── tf.min.js, tf-wasm.js  # TensorFlow.js dan backend WebAssembly-nya
├── fonts/                 # Space Grotesk, Open Sans, IBM Plex Mono (dengan lisensi)
├── README.md              # English
├── README.id.md           # Bahasa Indonesia
├── CHANGELOG.md           # Catatan perubahan (English)
└── CHANGELOG.id.md        # Catatan perubahan (Bahasa Indonesia)
```

Lihat [`CHANGELOG.id.md`](CHANGELOG.id.md) untuk riwayat perubahan per commit.

## Kontributor

- Rayyan Ilyas Fadani ([@rayyanif](https://github.com/rayyanif))
- Gregorius Adiyatma Pradana ([@gregopradana-ship-it](https://github.com/gregopradana-ship-it))
- Febrianggi Caesar Immanuel ([@Febrianggi](https://github.com/Febrianggi))
