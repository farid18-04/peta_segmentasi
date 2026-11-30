# Audit sumber daya dan rencana video 26 metode

Disusun 2026-11-16 oleh Farid dengan bantuan Claude Code. Fakta perangkat diukur pada hari ini; angka lain berlabel perkiraan.

## A. Sumber daya yang benar-benar terlihat
**Kuota AI.** Jumlah token absolut dan persentase sisa kuota **tidak dapat saya lihat** dari lingkungan ini; "90%" tidak saya jadikan angka. Estimasi di bawah hanya relatif (rendah/sedang/tinggi), bukan jumlah token. Model sesi ini: Sonnet 5.5; subagen yang pernah dipakai: Fable (animasi), Opus (Tanya Atlas).

**Perangkat (terukur).** Windows 11 Home; AMD Ryzen 7 7435HS (8 inti, 16 utas); RAM 15,8 GB; NVIDIA RTX 2050 (sekitar 4 GB VRAM menurut Windows; angka ini bisa tidak akurat); ruang kosong disk C 64 GB. Terpasang: Node 24.16, npm, git, Remotion 4.0.250 (proyek `video/`), Microsoft Edge. **Tidak terpasang:** ffmpeg/ffprobe sendiri (Remotion membawa kompositor sendiri untuk encoding, jadi tidak wajib).

**Render (terukur sekali).** Uji 90 frame (3 detik, 1280×720, 30 fps) memakan sekitar 19 detik termasuk waktu mulai dan penyatuan, hasil 1,8 MB. Ekstrapolasi kasar untuk 142 detik (4.260 frame): sekitar 7–15 menit [perkiraan dari satu sampel; angka sampel sudah memuat overhead awal sehingga cenderung berlebih].
**Temuan masalah:** Chrome headless shell yang diunduh Remotion gagal dijalankan (galat `spawn EFTYPE`). Render berhasil bila memakai Edge: `--browser-executable "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"`. Catat bila render macet.

**Sumber eksternal.** Suara: edge-tts (suara id-ID-ArdiNeural) memakai layanan daring Microsoft tanpa kunci API, tidak berbayar sejauh yang saya tahu; risiko: layanan tak resmi dan dapat berubah atau dibatasi; biaya berulang tidak diketahui. Tidak ada kredensial yang dipakai atau disimpan. Opsi lokal bila daring gagal: suara bawaan Windows (SAPI) dengan mutu lebih rendah, belum diuji.

**Aset yang sudah ada.** Video 142 detik bersuara (`video/out/atlas.mp4`, sekitar 65 MB; 8 adegan: ikhtisar Atlas, galeri, dll.) dan 8 berkas suara `s1..s8.mp3`. Galeri 26 kartu (10 menjalankan algoritma sungguhan pada citra sintetis; 16 ilustrasi animasi SVG berkode) di `atlas/metode/`. Data metode (idea, cara kerja, kelebihan, kelemahan) di `taksonomi-segmentasi/data.js`.

## B. Audit awal daftar metode (siap diproses)
- 26 keluarga di 7 kelompok: g1 thr, edge, reg; g2 clu, gra, act; g3 mlf, crf; g4 cnn, unet, trf, hyb, mam, inst; g5 sam, samv, sam2, sam3, gdsam; g6 semi, weak, unsup, uda, dg; g7 morf, sp.
- Video 142 detik yang ada **belum menerangkan tiap metode satu per satu**; ia hanya memperlihatkan galeri dan Atlas. Jadi "video 26 metode" adalah pekerjaan baru, bukan revisi.
- Celah data: keluarga **dg (domain generalization) tidak punya entri algoritma** di `data.js` (0). Animasi *samv* menggabungkan FastSAM ke MobileSAM (penyederhanaan). Hitungan "156 sumber" di video lama sudah usang (kini 168).
- Audit gambar (apakah tiap kartu galeri benar menjelaskan konsepnya, keterbacaan, mode gelap, ponsel) **belum dilakukan**; itu paket 1 di bawah.

## C. Estimasi produksi (relatif; ketidakpastian tinggi)
Asumsi: tiap metode 15–25 detik; narasi dihasilkan dari kolom idea/cara kerja/kelebihan/kelemahan di `data.js` (bukan ditulis ulang dari nol); satu komponen adegan berparameter dipakai untuk 26 metode, dengan adegan khusus hanya untuk metode yang butuh peragaan; animasi memakai ulang kode adegan galeri.

| Tahap | Pekerjaan | Token/kuota (relatif) | Waktu kerja (perkiraan) | Beban komputasi | Penyimpanan | Risiko |
|---|---|---|---|---|---|---|
| Audit daftar metode & gambar | cek 26 kartu, celah data (dg, samv), keterbacaan | Sedang | 0,5–1 sesi | Rendah (tangkapan layar Edge) | <50 MB | Audit visual butuh banyak tangkapan layar |
| Verifikasi konsep & sumber | cocokkan klaim tiap keluarga dengan `data.js` dan sumber | Sedang | 0,5–1 sesi | Rendah | – | Sebagian sumber hanya metadata cocok |
| Naskah | 26 segmen dari data, label klaim dipertahankan | Sedang | 0,5 sesi | Rendah | <1 MB | Narasi terlalu padat bila tak dipangkas |
| Storyboard | satu templat adegan + daftar peragaan | Rendah–sedang | 0,5 sesi | Rendah | <1 MB | – |
| Aset visual | gunakan ulang SVG/kanvas galeri | Sedang–tinggi | 1–2 sesi | Rendah | <100 MB | Adegan khusus bisa membengkak |
| Animasi 26 metode | komponen Remotion berparameter + adegan khusus | Tinggi | 1–3 sesi | Sedang | – | Konsistensi antar-adegan |
| Narasi suara | edge-tts per segmen | Rendah | 0,25 sesi | Rendah (daring) | ~3 MB | Layanan daring tak resmi |
| Subtitle & penyuntingan | subtitle dari naskah | Rendah | 0,25 sesi | Rendah | – | Sinkronisasi durasi suara |
| Render & mutu | render per paket, periksa tiap adegan | Sedang | 0,5–1 sesi + waktu render | Sedang–tinggi | 150–300 MB [perkiraan, 0,45 MB/dtk x ~9 menit] | Browser headless bermasalah; durasi render |
| Revisi | perbaikan konsep/naskah | Sedang (cadangan) | 0,5–1 sesi | Sedang | – | Tergantung temuan audit |

**Tiga tingkat**
- **Minimum layak:** satu templat adegan untuk 26 metode (ide, cara kerja, kelebihan/kelemahan, satu animasi sederhana per metode), 1280×720, 30 fps, suara edge-tts, subtitle. Sekitar 7–9 menit video.
- **Standar disarankan:** minimum + 10–12 metode dengan peragaan algoritma sungguhan (dari galeri), transisi per kelompok, revisi memadai.
- **Ambisius:** semua 26 dengan peragaan khusus, ilustrasi berlapis, dua suara; sebaiknya tidak diambil sebelum paket 1–3 selesai.

## D. Alur produksi
- **Utama:** Remotion 4.0.250 (sudah terpasang) dengan satu komponen adegan berparameter yang membaca `data.js` dan memakai ulang adegan galeri; suara edge-tts; subtitle dari naskah; render dipaketkan per kelompok (7 paket) dengan Edge sebagai peramban; H.264 MP4, 1280×720, 30 fps.
- **Cadangan:** tanpa render video. Perluas pemutar HTML (`atlas/metode/video-penjelasan.html`) dan galeri beranimasi, dengan berkas suara per metode; ukuran kecil dan revisi mudah, tetapi bukan berkas video.
- **Kompromi kualitas:** adegan khusus hanya untuk metode yang butuh peragaan; sisanya templat; resolusi 720p; hindari video 1080p.

## E. Gerbang keputusan
- **Realistis?** Ya untuk tingkat minimum dan standar bila dipecah menjadi paket per kelompok; tidak realistis sebagai satu langkah panjang.
- **Paling berisiko:** token dan waktu pada animasi khusus; waktu render dan keandalan peramban headless; ketergantungan edge-tts daring.
- **Pengurangan beban:** narasi dari data yang ada; satu komponen untuk 26 metode; pakai ulang kode galeri; render per paket.
- **Langkah pertama:** audit gambar 26 kartu galeri, memperbaiki celah data (dg, samv), lalu naskah paket 1 (g1–g2, enam keluarga).
- **Belum dikerjakan:** audit gambar, naskah, storyboard, animasi, suara, render video 26 metode.
