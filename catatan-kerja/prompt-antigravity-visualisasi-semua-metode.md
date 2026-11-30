# Prompt serah-terima untuk Antigravity: visualisasi semua metode

Dibuat oleh Claude Code, 2026-11-16, atas permintaan Farid. Saya tidak punya jalur langsung ke Antigravity, jadi berkas ini ditempel manual oleh Farid. Hasilnya nanti saya periksa seperti pemeriksaan sebelumnya.

## Konteks singkat
Atlas Segmentasi ada di `peta segmentasi/atlas/`. Bagian "Lab" di halaman itu menjalankan Otsu, Sobel, dan K-Means sungguhan pada citra sintetis (`atlas/lab.js`), sedangkan mode semantic/instance/panoptic hanya ilustrasi tugas. Farid ingin gaya yang sama untuk **semua 26 keluarga metode** di `taksonomi-segmentasi/data.js` (`window.TAKSO.N`), jika memungkinkan.

## Aturan keras (dari AGENTS.md dan Farid)
- Bekerja **hanya** di dalam `peta segmentasi/`. Jangan menyentuh folder lain.
- Jangan commit atau push. Jangan tindakan eksternal. Jangan menyimpan PDF berlisensi, token, atau data pribadi.
- Tulis berkas baru di `peta segmentasi/atlas/metode/`. Jangan mengubah `atlas.js`, `lab.js`, `pohon.js`, `index.html`, atau `data.js`; kirim usulan perubahan sebagai catatan teks.
- Tanpa CDN dan tanpa dependensi. JS murni; teks dipasang lewat `textContent`.
- Label klaim: [Fakta bersumber] / [Interpretasi] / [Dugaan] / [Usulan]. Jangan mengarang sumber.

## Batas kejujuran (wajib dipatuhi)
Pisahkan dua jenis tampilan dan beri lencana yang jelas pada tiap kartu:
1. **Dijalankan sungguhan** (algoritma ringan yang memang bisa dihitung di browser pada citra sintetis 320×200): ambang (global, adaptif Sauvola/Niblack), tepi (Sobel/Canny sederhana), wilayah (region growing, split-merge), clustering (K-Means, Mean Shift ringan, GMM/EM), graph (Felzenszwalb versi sederhana), active contour (snake sederhana), MRF/CRF (ICM pada peta label), superpixel (SLIC sederhana), morfologi (erosi, dilasi, watershed sederhana). Nama lencana: `dijalankan`.
2. **Ilustrasi konsep** untuk metode yang butuh model terlatih (CNN, U-Net, Transformer, Hibrida, Mamba, SAM dan turunannya, strategi pelatihan, domain adaptation): diagram arsitektur atau alur data **tanpa** keluaran segmentasi yang seolah-olah dari model. Nama lencana: `ilustrasi`. Dilarang menampilkan mask buatan sebagai "hasil SAM" atau "hasil U-Net".
3. Jika ragu apakah suatu metode bisa dijalankan jujur, pilih `ilustrasi` dan tulis alasannya.

## Keluaran yang diminta
- `atlas/metode/index.html` + `metode.js` + `metode.css`: galeri 26 kartu (satu per keluarga), dikelompokkan per kelompok g1..g7 dengan warna yang sama dengan Atlas (`--c1..--c7`), mendukung tema terang/gelap lewat `data-theme`.
- Tiap kartu: kanvas atau SVG kecil, kontrol (maksimal dua slider), lencana `dijalankan`/`ilustrasi`, satu kalimat "apa yang dilihat", dan tautan `../index.html#n=<id>` ke laci rincian.
- Tautan data: baca nama dan id dari `../../taksonomi-segmentasi/data.js`; jangan menyalin teks rincian.
- Aksesibilitas: dapat dioperasikan keyboard, `aria-label` pada kanvas, `prefers-reduced-motion` dihormati.
- Satu catatan hasil di `catatan-kerja/` (nama berkas bertanggal) berisi: daftar mana yang `dijalankan` dan mana yang `ilustrasi` beserta alasan, apa yang diuji (render headless, galat skrip), dan apa yang **belum** diuji.

## Pemeriksaan sebelum menyerahkan
- `node --check` pada semua JS.
- Render headless tanpa galat skrip.
- Jangan menulis "terverifikasi" atau "sudah diuji" untuk hal yang tidak benar-benar dijalankan.

## 26 keluarga yang harus tercakup
g1 thr, edge, reg · g2 clu, gra, act · g3 mlf, crf · g4 cnn, unet, trf, hyb, mam, inst · g5 sam, samv, sam2, sam3, gdsam · g6 semi, weak, unsup, uda, dg · g7 morf, sp
