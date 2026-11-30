# Animasi edukatif 26 metode segmentasi citra (Remotion)

Proyek ini **terpisah dari Atlas** (tidak diunggah ke `atlas/`). Penonton sasaran: awam. Semua visual adalah simulasi atau diagram konseptual buatan sendiri (bentuk vektor), **bukan keluaran model**; setiap adegan berlabel. Pemandu: Nara (tokoh orisinal buatan penyusun).

## Sumber tunggal
Naskah: `../catatan-kerja/2026-11-16-animasi-26-metode-naskah-g1.md` … `g7.md`. Baris berawalan `> ` dibacakan narator. Catatan sumber dan batas klaim ada di tiap segmen naskah.

## Alur membuat ulang
1. `node_modules/` tidak ada di sini; berisi tautan (junction) ke `../video/node_modules`. Bila hilang: `npm install` di folder ini (versi Remotion 4.0.250).
2. Suara dan subtitle (butuh internet; tanpa kunci API; layanan edge-tts, suara `id-ID-ArdiNeural`, tempo -5%):
   `EDGE_TTS="<jalur>/edge-tts.exe" node tools/tts.cjs g1` (ulangi untuk g2 … g7). Menghasilkan `public/audio/<g>-<id>.mp3`, `.srt`, dan `src/data/<g>.timing.json` (durasi dan batas kalimat yang menyetel animasi).
3. Pratinjau: `npx remotion studio src/index.ts`.
4. Bingkai uji: `node tools/stills.cjs g1 thr:12 edge:14` → `out/stills/`.
5. Render satu kelompok: `node node_modules/@remotion/cli/remotion-cli.js render src/index.ts G1 out/g1.mp4 --browser-executable="C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" --crf=26`. Komposisi: `G1`…`G7` dan `SEMUA` (seluruh serial).
6. Subtitle `.srt` gabungan: `node tools/srt.cjs g1` → `out/g1.srt`.

**Catatan lingkungan:** Chrome headless bawaan Remotion gagal dijalankan di mesin ini (`spawn EFTYPE`); render memakai Edge lewat `--browser-executable`.

## Format
MP4 H.264 (CRF 26), 1280×720, 30 fps, audio dari edge-tts. Resolusi 1920×1080 belum dibuat (waktu render dan ukuran berkas).

## Struktur
`src/common.tsx` (palet, bingkai, Nara, subtitle) · `src/scenes.tsx` (citra sintetis: lereng, rumah, buah) · `src/kit.tsx` (kotak, panah, kartu) · `src/G1.tsx`, `src/scenes2.tsx`, `src/scenes3.tsx` (adegan per metode) · `src/Groups.tsx` (perakitan) · `tools/` (suara, subtitle, bingkai uji).

## Batas
Lihat `../catatan-kerja/2026-11-16-animasi-26-metode-status.md`.
