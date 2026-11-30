# Animasi 26 metode: status produksi

Diperbarui 2026-11-16 oleh Farid dengan bantuan Claude Code. Proyek di `animasi-26-metode/` (tidak di Atlas). Lihat `animasi-26-metode/README.md` untuk cara membuat ulang.

## Sudah selesai dan terverifikasi
- **Tahap 1–2:** daftar 26 keluarga dikonfirmasi sama dengan gambar acuan; riset konsep dan koreksi data (Swin-Unet, ViT/Mean Teacher, alur teks→kotak→mask, Mamba, DG) di `catatan-kerja/…-tahap1-audit.md` dan `…-tahap2-riset-konsep.md`.
- **Tahap 4 (naskah):** g1–g7 semua tertulis (`…-naskah-g1.md` … `g7.md`), termasuk penutup serial. Setiap segmen memuat pertanyaan, definisi awam, analogi + makna teknis, visual, teks layar, narasi, contoh, "jangan disimpulkan", perbandingan, dan catatan sumber.
- **Suara dan subtitle (edge-tts, id-ID-ArdiNeural):** dibuat untuk g1–g7; total narasi sekitar 15 menit (g1 148 dtk, g2 122, g3 66, g4 177, g5 150, g6 159, g7 80). Belum didengarkan oleh manusia; pelafalan istilah (mask, piksel, Transformer, SAM, Mamba) belum diperiksa.
- **g1 dirender:** `out/g1.mp4` (10,1 MB, 1280×720, 30 fps) dan `out/g1.srt` (30 cue). Tujuh bingkai uji g1 diperiksa visual dan diperbaiki (pola, outline, posisi catatan). Video g1 utuh belum ditonton; bingkai yang sudah ada belum mencakup semua detik.

## Sudah ditulis tetapi BELUM diuji
- Kode adegan g2–g7 (`src/scenes2.tsx`, `src/scenes3.tsx`, `src/Groups.tsx`, `src/Root.tsx`, `src/kit.tsx`): 23 adegan metode + 5 transisi + penutup serial. **Belum dikompilasi (tsc), belum dirender, bingkainya belum dilihat.** Kemungkinan ada galat tipe atau tata letak (tumpang tindih teks, elemen di luar bingkai).
- Dua file bantu `tools/srt.cjs` dan `tools/stills.cjs` sudah ada; `srt.cjs` baru dijalankan untuk g1.

## Belum dikerjakan
1. `npx tsc --noEmit -p .` lalu perbaiki galat.
2. Bingkai uji tiap adegan g2–g7: `node tools/stills.cjs g2 clu:10 gra:12 act:20 …` dan periksa (terutama Clu, Gra, Act, Crf, Trf, Unet, Sp, Morf).
3. Render per kelompok G2–G7 lalu `SEMUA` (≈17 menit video; waktu render belum diukur untuk durasi ini, perkiraan puluhan menit sampai lebih dari satu jam). Subtitle gabungan: `node tools/srt.cjs g2` dst.
4. Storyboard tabel formal (Tahap 5) per adegan: sebagian tercakup di naskah (visual dan teks layar) tetapi belum dalam tabel waktu per adegan.
5. Pemeriksaan akhir (Tahap 8): kelengkapan 26 metode, sinkron subtitle, keterbacaan di layar kecil, volume, label simulasi.
6. Versi 1080p dan versi ringan; berkas musik/efek **tidak** dibuat (tanpa musik).
7. Dokumen lisensi dan biaya: aset semua buatan sendiri (vektor SVG di kode); suara edge-tts memakai layanan daring tidak berbayar sejauh diketahui (tanpa kunci API; ketentuan layanan tidak diperiksa); Remotion berlisensi sendiri (periksa ketentuan penggunaan komersial bila akan dipakai berbayar).

## Catatan
- Pada pekerjaan ini alat Bash/PowerShell sempat gagal berulang (verifikasi keamanan alat bersifat sementara), sehingga kompilasi dan render g2–g7 tertunda. Tidak ada klaim bahwa g2–g7 sudah berjalan.
- `atlas/index.html` terdeteksi berubah di disk di luar tindakan saya pada sesi ini; belum diperiksa isinya.
- Tidak ada commit atau push yang dilakukan.

## Pembaruan: render serial selesai (2026-11-16, 15:29)
- `animasi-26-metode/out/semua.mp4`: seluruh serial (7 kelompok, 28 segmen, durasi komposisi sekitar 15,6 menit), 1280×720, 30 fps, H.264 CRF 26, **52,7 MB**. Waktu render terukur **sekitar 42,6 menit** (14:46–15:29, Edge, tanpa GPU khusus). Subtitle: `out/semua.srt` (169 cue). Storyboard: `…-storyboard.md`.
- Render tuntas tanpa galat di log. **Belum diverifikasi:** video belum diputar utuh oleh manusia, audio belum didengarkan (pelafalan, volume, sinkron dengan gambar), dan hanya satu bingkai per adegan yang pernah dilihat. Durasi dan keberadaan trek suara pada berkas belum diperiksa dengan alat (ffprobe tidak terpasang).
- Belum dibuat: versi 1080p, versi ringan terpisah (52,7 MB sudah ringan), render per kelompok, dan pemeriksaan akhir Tahap 8 oleh manusia.

## Pembaruan: tinjauan pengguna (2026-11-16)
Farid menonton `semua.mp4` dan menilainya "sudah sangat baik". Tidak ada segmen bermasalah yang dilaporkan. Catatan: ini penilaian pengguna atas video secara umum; pemeriksaan rinci per segmen (pelafalan, sinkron subtitle, keterbacaan di layar kecil) tidak dirinci pengguna dan tidak saya klaim sudah dilakukan. Status: video serial dianggap selesai untuk versi 720p. Belum dibuat: versi 1080p dan render per kelompok (opsional).
