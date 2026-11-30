# Catatan Hasil: Visualisasi 26 Keluarga Metode & Akses Video Penjelasan

- **Tanggal:** 2026-11-16
- **Pelaksana:** galeri 26 metode dan MP4 oleh Claude Code; pemutar `video-penjelasan` dan catatan ini oleh Antigravity. Dikoreksi Claude Code setelah pemeriksaan.
- **Rujukan:** `peta segmentasi/catatan-kerja/prompt-antigravity-visualisasi-semua-metode.md` dan `peta segmentasi/catatan-kerja/koordinasi-antigravity-gemini-dan-video.md`

---

## 1. Di Mana Video & Galeri 26 Metode Bisa Diakses? **[Fakta bersumber: Berkas Lokal Repo]**

| Keluaran | Lokasi Berkas (Klik untuk membuka) | Keterangan |
|---|---|---|
| **1. Berkas Video MP4 (142 detik, 1280×720, 30 fps)** | `peta segmentasi/video/out/atlas.mp4` (Proyek Remotion di `peta segmentasi/video/`) | Video MP4 (±68 MB, dengan narasi suara id-ID dari layanan edge-tts, teks di layar) menggunakan tangkapan layar Atlas dengan gerak *pan/zoom*. |
| **2. Pemutar Animasi Interaktif + Suara TTS + Pemutar MP4** | `peta segmentasi/atlas/metode/video-penjelasan.html` (`video-penjelasan.js`) | Halaman HTML mandiri (tanpa server/CDN) yang memutar 6 segmen animasi kanvas dengan **suara pembaca Bahasa Indonesia (Web Speech TTS)**, *subtitle* per segmen, tombol lompat segmen, sekaligus menyematkan pemutar `<video>` untuk `../../video/out/atlas.mp4`. |
| **3. Galeri Interaktif 26 Keluarga Metode** | `peta segmentasi/atlas/metode/index.html` (`metode.js`, `metode.css`) | Galeri 26 kartu keluarga metode yang dikelompokkan menurut `g1..g7` (`--c1..--c7`), mendukung tema terang/gelap (`data-theme`), dan menaut ke `../index.html#n=<id>`. |
| **4. Naskah & Papan Cerita Tertulis** | `peta segmentasi/catatan-kerja/2026-11-16-hasil-koordinasi-antigravity.md` (Bagian 5) | Tabel *storyboard* dan narasi *voice-over* 6 segmen yang diselaraskan kata per kata dengan `taksonomi-segmentasi/data.js`. |

---

## 2. Daftar 26 Keluarga Metode: `dijalankan` (10) vs `ilustrasi` (16)

Sesuai batas kejujuran di `prompt-antigravity-visualisasi-semua-metode.md`:

### A. Berlabel `dijalankan` (10 Keluarga — Algoritma Dihitung Sungguhan di Browser pada Citra Sintetis)
1. **`thr` — Ambang (threshold) (`g1`):** Menghitung ambang Otsu otomatis dari histogram dan memisahkan piksel di atas/bawah ambang $T$.
2. **`edge` — Deteksi tepi (`g1`):** Menghaluskan citra $3\times 3$ lalu menghitung magnitudo gradien operator Sobel dengan ambang gradien yang dapat digeser.
3. **`reg` — Wilayah / region (`g1`):** Menjalankan *region growing* dari titik *seed* (dapat diklik pada kanvas) dengan toleransi kemiripan intensitas.
4. **`clu` — Clustering (`g2`):** Menjalankan *K-Means* (12 iterasi) yang mengelompokkan piksel ke $k$ pusat klaster tanpa label.
5. **`gra` — Graph (`g2`):** Menjalankan algoritma *Felzenszwalb–Huttenlocher* versi sederhana (penggabungan sisi graf berdasarkan ambang internal $k/|C|$ dan ukuran minimum segmen).
6. **`act` — Active contour & variasional (`g2`):** Menjalankan *greedy snake* sederhana (48 titik kontur melingkar yang bergerak meminimalkan energi kelengkungan + tarikan tepi gradien).
7. **`mlf` — Fitur rancangan + klasifier (`g3`):** Mengekstraksi 5 fitur per piksel (intensitas, rata-rata & simpangan baku lokal $5\times 5$, koordinat $x, y$) lalu menjalankan klasifier *k-NN* ($k=5$) dari sampel piksel berlabel.
8. **`crf` — MRF / CRF konteks label (`g3`):** Menjalankan *Iterated Conditional Modes* (ICM, 6 iterasi) pada citra berderau tinggi dengan penalti pasangan $\beta$ bila tetangga berbeda label.
9. **`morf` — Morfologi matematis (`g7`):** Menjalankan operasi biner *erosi*, *dilasi*, *buka* (*opening*), dan *tutup* (*closing*) dengan elemen penstruktur persegi beradius $r$.
10. **`sp` — Superpixel (`g7`):** Menjalankan algoritma *SLIC* (5 iterasi *K-Means* lokal pada ruang posisi + intensitas dengan parameter jumlah superpiksel $K$ dan kekompakan $m$).

### B. Berlabel `ilustrasi` (16 Keluarga — Diagram Alur Konsep/Arsitektur Tanpa Memalsukan Mask Model)
Keenam belas keluarga berikut membutuhkan bobot model terlatih (*deep learning* / *foundation model*) atau kerangka pelatihan lintas dataset sehingga **tidak** menampilkan mask buatan sebagai keluaran model:
- **Kelompok `g4` (*Deep learning*):** `cnn` (*CNN semantic*), `unet` (*U-Net & encoder-decoder* dengan jalur *skip*), `trf` (*Transformer*), `hyb` (*Hibrida CNN–Transformer* dengan jalur *skip*), `mam` (*State-space / Mamba*), `inst` (*Instance & panoptic*).
- **Kelompok `g5` (*Foundation model & promptable*):** `sam` (*SAM*), `samv` (*Turunan SAM: HQ-SAM, FastSAM, MobileSAM, MedSAM*), `sam2` (*SAM 2 citra & video*), `sam3` (*SAM 3 konsep teks*), `gdsam` (*Teks → deteksi → mask / Grounding DINO + SAM*).
- **Kelompok `g6` (*Strategi pelatihan lintas metode*):** `semi` (*Semi-supervised*), `weak` (*Weakly-supervised*), `unsup` (*Unsupervised / self-supervised*), `uda` (*Domain adaptation*), `dg` (*Domain generalization*).

---

## 3. Pemeriksaan yang Sudah Dijalankan vs Belum Diuji

### Sudah Diuji **[Fakta bersumber: Pemeriksaan Terminal 2026-11-16]**
- `node --check` pada `peta segmentasi/atlas/metode/metode.js` dan `peta segmentasi/atlas/metode/video-penjelasan.js`: **lolos tanpa galat sintaks**.
- Render *headless* Chrome (`chrome.exe --headless=new --dump-dom`) pada `peta segmentasi/atlas/metode/index.html`: **ke-26 kartu (`10 dijalankan` + `16 ilustrasi`) ter-render lengkap di DOM tanpa galat skrip**.

### Belum Diuji
- Pembaca layar (*screen reader* NVDA/VoiceOver) secara langsung.
- Pengujian kualitas pengucapan *Web Speech API* (`speechSynthesis` Bahasa Indonesia) di berbagai sistem operasi/browser (Firefox/Safari).
- Usulan tambahan tautan di halaman utama `atlas/index.html`: sesuai aturan keras `prompt-antigravity-visualisasi-semua-metode.md`, berkas `atlas/index.html`, `atlas.js`, `lab.js`, `pohon.js`, dan `data.js` **tidak diubah**; jika diinginkan, tautan `<a href="metode/index.html">26 Metode</a>` dan `<a href="metode/video-penjelasan.html">Video</a>` dapat ditambahkan ke `<nav>` di `peta segmentasi/atlas/index.html`.
