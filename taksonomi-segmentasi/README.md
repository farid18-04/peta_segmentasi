# Peta Taksonomi Segmentasi Citra

Status (2026-11-16): draf orientasi **[Usulan]/[Interpretasi]**. Bukan hasil SLR, bukan taksonomi final, belum divalidasi promotor/kopromotor.

## Cara membuka
Buka `index.html` langsung di browser (tanpa server, tanpa CDN, tanpa jaringan). Tampilan dapat dipilih lewat alamat, mis. `index.html#hist`.

## Tujuh tampilan
1. **Pohon taksonomi** (`#tree`): 7 kelompok → 26 keluarga metode → paper/metode kunci. Klik untuk buka/tutup dan membaca rincian.
2. **Menurut tugas** (`#tugas`): pengelompokan adaptif ke-26 keluarga metode menurut jenis keluaran tugasnya (*wilayah tanpa makna kelas*, *biner*, *semantik (kelas per piksel)*, *instance*, *panoptic*, dan *interaktif/promptable*).
3. **Pohon top-down** (`#top`): gaya gambar referensi (pembagian menurut kebutuhan label) dengan isi yang diperbarui, plus catatan perbandingan.
4. **Mind map** (`#mind`): radial.
5. **Sejarah & silsilah** (`#hist`): garis waktu per keluarga, titik = paper kunci, garis lengkung = "lahir dari", tujuh babak sejarah.
6. **Peluang riset** (`#opp`): matriks keluarga × tantangan (isi = jumlah sumber yang tertaut di repo; 0 = belum dipetakan, bukan belum diteliti) dan 9 hipotesis berformat lima kolom, semuanya **[Dugaan]**.
7. **Sumber & koreksi** (`#src`): 168 sumber beserta status verifikasi dan daftar koreksi terhadap peta lama.

## Status verifikasi sumber (diperiksa 2026-11-16)
- `metadata cocok` (101): judul, tahun, penulis pertama, dan DOI cocok di Crossref atau arXiv (termasuk 9 sumber klasik yang sebelumnya belum diverifikasi serta perbaikan DOI asli TPAMI untuk Canny 1986 dan Geman & Geman 1984). **Bukan berarti isi paper dibaca.**
- `register repo` (44): dari `catatan/slr/2026-11-15-register-sumber-taksonomi.md`.
- `belum diverifikasi` (11): karya klasik tanpa DOI Crossref (tesis MIT Roberts 1963, presentasi SAIL Sobel–Feldman 1968, bab buku Prewitt 1970, lokakarya Beucher–Lantuéjoul 1979, buku Niblack 1986, prosiding Berkeley MacQueen 1967, prosiding ICML Lafferty dkk. 2001, dan monograf Matheron–Serra 1964/1975/1982). Rincian bibliografi dari pencarian web telah dicatat, tetapi sumber primernya belum dapat dibuka/diverifikasi langsung.
- Scite MCP tidak dapat dipakai (perlu langganan), jadi verifikasi memakai API Crossref/arXiv yang terbuka.

## Batas
- Penjelasan cara kerja, analogi, kelebihan/kelemahan = pengetahuan umum penyusun + peta lama **[Interpretasi]**; sumber primer belum dibaca isi penuhnya.
- Tidak ada klaim kelengkapan, tren, atau novelty. Tidak ada keputusan topik/objek riset.
- Diuji: sintaks, integritas data (tanpa rujukan putus), render headless Chrome (6 tampilan, tanpa galat skrip), lebar 390 px. Belum diuji: pembaca layar, mode gelap secara visual, Firefox/Safari.
- Folder ini belum di-commit.
