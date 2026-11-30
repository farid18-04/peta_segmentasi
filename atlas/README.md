# Atlas Segmentasi (visualisasi web)

Status (2026-11-16): draf orientasi **[Usulan]/[Interpretasi]**. Bukan hasil SLR, bukan taksonomi final.

## Cara membuka
Buka `index.html` di browser (tanpa server, tanpa CDN, tanpa jaringan). Halaman memuat data dari `../taksonomi-segmentasi/data.js`, jadi **kedua folder harus tetap bersebelahan**. Satu sumber data: ubah `data.js`, kedua tampilan ikut berubah.

Tautan langsung: `index.html#n=cnn` (buka rincian metode), `index.html#lab=klaster` (mode lab).

## Bagian halaman
1. **Lab:** Otsu, Sobel, dan K-Means dijalankan sungguhan pada citra sintetis buatan sendiri, dengan slider noise. Mode Semantic/Instance/Panoptic memakai mask buatan dari definisi adegan: **ilustrasi tugas, bukan keluaran model**.
2. **Sejarah:** tujuh babak dengan metode kunci yang bisa diklik.
3. **Taksonomi:** sunburst 7 kelompok → 26 keluarga metode; klik membuka laci rincian (Pahami, Kelebihan & kelemahan, Silsilah & peluang, Sumber). Ada pencarian, penyaring kelompok, dan tampilan tabel.
4. **Pohon & mind map:** enam tampilan dari data yang sama. *Pohon* (kiri ke kanan, bisa dibuka/ditutup, sampai algoritma kunci), *Menurut tugas* (memisahkan wilayah tanpa kelas, biner, semantik, instance, panoptic, dan interaktif/promptable), *Mind map* (radial, 7 kelompok → 26 keluarga), *Pohon semantik* (cara survei Minaee 2021, Ulku & Akagündüz 2022, dan Cărunta 2025 membagi segmentasi semantik, ditautkan ke keluarga di peta; kategori tanpa padanan ditandai putus-putus [Interpretasi]), *Silsilah algoritma*, dan *Kuadran*. Pada layar ponsel (`<= 680px`), pohon otomatis disajikan sebagai kartu akordeon vertikal yang ramah sentuhan. Tautan langsung: `index.html#pohon=tugas`. Berkas: `pohon.js`.
5. **Pembanding:** empat taksonomi dari literatur (Gupta, Ranjbarzadeh, Yu, MFHIST) beserta keterbatasan dan pelajarannya.
6. **Peluang:** ringkasan 3 kandidat fokus SLR, matriks keluarga × tantangan, dan 9 hipotesis [Dugaan].
7. **Sumber:** 168 sumber dengan status verifikasi, plus koreksi terhadap peta lama.

**Galeri 26 metode** (`metode/index.html`, dibuat Claude): 10 keluarga dijalankan sungguhan pada citra sintetis 160×100 (ambang, tepi, region growing, K-Means, graph Felzenszwalb sederhana, snake, fitur+k-NN, MRF/ICM, SLIC, morfologi) dan 16 berupa diagram konsep tanpa keluaran model (deep learning, foundation model, strategi pelatihan). Kinerja pada citra mudah ini bukan bukti apa pun. Spesifikasinya dari `catatan-kerja/prompt-antigravity-visualisasi-semua-metode.md`.

**Tabel SLR** (`slr/index.html`): 21 artikel SLR/survei segmentasi dengan kolom penanda informasi penting (protokol, jumlah studi, database & tahun, taksonomi, perbandingan kuantitatif, celah) dan tingkat keterbacaan; dapat diurutkan, disaring, dan dibuka per baris. Dibuat dari abstrak (OpenAlex/Crossref/Semantic Scholar) dan PDF yang dibaca; "?" = belum diketahui. Ada pula skema ekstraksi untuk SLR kita.

## Desain
Palet kategorikal 7 warna divalidasi dengan skrip skill dataviz (lolos kedua mode; tiga warna terang di bawah kontras 3:1 sehingga teks memakai tinta, bukan warna seri, dan tersedia tampilan tabel). Tema terang/gelap mengikuti OS dan bisa diganti manual. Mendukung `prefers-reduced-motion`, navigasi keyboard, dan Esc untuk menutup laci.

## Batas
- Diuji: sintaks, render headless Chrome (hero, lab, sejarah, sunburst, peluang, sumber, laci rincian) tanpa galat skrip.
- Belum diuji: pembaca layar, Firefox/Safari, interaksi klik/hover secara otomatis, tampilan ponsel pada halaman Atlas ini.
- Tidak ada klaim kelengkapan atau novelty.

## Tema (diperbarui 2026-11-16)
Tema **cerah** menjadi bawaan (gelap hanya lewat tombol ◐). Warna antarmuka terinspirasi AMIKOM: ungu `#660066`, kuning `#FFCC00`, oranye `#FF7600`.
**Catatan:** nilai warna itu perkiraan dari situs pelacak logo pihak ketiga (Wikipedia hanya menyebut "ungu"); belum dicocokkan dengan pedoman identitas resmi. Logo AMIKOM sengaja **tidak** dipakai. Palet data (7 kelompok) tetap palet tervalidasi dan tidak diubah. Jika ada pedoman resmi, ganti tiga variabel `--brand`, `--brand-2`, `--brand-3` di `atlas.css`.
