# Cakupan peta lama vs peta baru, dan tabel SLR

Tanggal: 2026-11-16. Pemeriksa: Claude Code. Label: [Fakta bersumber] = dihitung dari berkas; [Interpretasi]/[Usulan] = penilaian saya.

## 1. Apakah isi `index (2).html` sudah termuat di peta baru?
`index (2).html` identik byte demi byte dengan `index.html` (juga `index (1).html`); isinya "Peta Evolusi Segmentasi Citra" dengan `script.js` (2401 baris) dan `styles.css`. [Fakta bersumber: cmp]

**Belum semuanya termuat.** Peta baru (Atlas + `taksonomi-segmentasi/data.js`) adalah rancangan ulang, bukan salinan.

| Isi peta lama | Peta lama | Di peta baru |
|---|---|---|
| Keluarga metode | 16 keluarga | 26 keluarga (menambah Mamba, turunan SAM, SAM 2/3, strategi pelatihan, komponen); semua 16 lama punya padanan |
| Bidang rincian keluarga | pengusul, gagasan, asumsi, input, masalah, baseline, contoh, detail, peringkat F1 (`f1`), turunan | `idea`, `how`, `pros`, `cons`, `lahir`, `ex`, `algos`, `refs`; **tidak ada**: pengusul, asumsi, input, baseline, `f1` |
| Referensi | 126 entri (status berbayar/terbuka/pra-cetak/metadata/verifikasi, DOI diperiksa) | 91 entri; DOI/arXiv identik hanya 24, kecocokan judul ±68; **sekitar 58–102 referensi lama belum masuk** (terbanyak: DA/DG 12, semi/weak 12, CNN 10, U-Net 8, Transformer 8, Hybrid 8) |
| Timeline | 39 butir (metode, pengusul, tahun, ide) | tujuh babak dengan algoritma kunci; butir rinci sebagian ada |
| Silsilah | 33 simpul, 27 sisi (`LIN_*`) | 26 relasi `from` |
| Kuadran | 12 titik (`QUAD_POINTS`) | tidak ada |
| Tabel perbandingan | 10 kolom (karakter, paradigma, input, asumsi, kekuatan, kelemahan, komputasi, baseline, relevansi, contoh) | matriks keluarga × tantangan saja |
| Implikasi | sumbu, tab, celah (6), novelty (5), posisi (3) | 9 hipotesis [Dugaan] |
| Pergeseran paradigma | 8 butir (judul halaman menulis "Sembilan": tidak konsisten) | tidak ada |
| Glosarium | 17 istilah (6 tidak ada di data baru) | tidak ada |
| Paper kunci + jejak validasi | bagian "paper" dan "validasi" | status s: v/r/u |

Catatan: butir "tidak ditemukan namanya" pada pencocokan timeline tidak dapat dipercaya (pencocokan nama sederhana), jadi timeline perlu dibandingkan manual.

## 2. Detail lain yang perlu dikumpulkan [Usulan]
1. Jalur akses PDF artikel berikut (tautan di bagian 4).
2. Isi PDF yang belum dibaca: MFHIST hlm. 9–10, 13–14; Yu hlm. 4–24; Ranjbarzadeh hlm. 7+.
3. Dari peta lama: bidang pengusul, asumsi, input, baseline; referensi yang belum masuk; kuadran; tabel perbandingan 10 kolom; glosarium; kebijakan "periksa tahun" pada timeline.
4. Delapan sumber klasik tanpa DOI (Roberts 1963, Sobel–Feldman 1968, dst.).
5. Untuk SLR kita: string pencarian, database, kriteria inklusi/eksklusi, alur PRISMA, dan skema ekstraksi (lihat `atlas/slr/index.html#skema`).
6. Fokus longsor hibrida: dataset longsor (CAS Landslide, Landslide4Sense, dll. [belum diverifikasi]), sensor (optik, SAR, LiDAR), metrik, dan tinjauan khusus longsor (Akosah 2024; Agboola 2026).

## 3. Pencarian SLR (OpenAlex, Crossref, Semantic Scholar; bukan SLR terprotokol)
Tabel interaktif: `atlas/slr/index.html` (19 artikel). Temuan penting [Interpretasi]:
- Hanya **1 dari 7** artikel berlabel SLR yang abstraknya memuat protokol, jumlah studi, dan database sekaligus (Akosah 2024: 186 artikel, WoS + Scopus, 2011–2024). Agboola 2026 (152 studi, 23 jurnal) memuat protokol dan jumlah studi, database belum terbaca.
- Beberapa artikel berjudul "systematic" tidak menyebut PRISMA/database di abstrak (Urrea 2025, Md Jelas 2024). Perlu diperiksa di PDF sebelum dipakai sebagai teladan metodologi.
- Untuk longsor ada tiga acuan (Akosah 2024, Zhang & Wang 2024, Agboola 2026). Belum ditemukan SLR yang menggabungkan segmentasi hibrida + longsor secara khusus [Dugaan; pencarian terbatas].
- Pencarian OpenAlex untuk "systematic review + segmentation" terkena batas laju; ulangi bila perlu.
- Scite MCP tidak dapat dipakai (perlu langganan).

## 4. Tautan yang saya perlukan (Farid mengunduh; PDF jangan disimpan di repo bila berlisensi)
| Artikel | Tautan | Keterangan |
|---|---|---|
| Sohail dkk. 2022, IEEE Access 10 (SLR semantik) | https://doi.org/10.1109/ACCESS.2022.3230983 | akses terbuka |
| Gupta & Mishra 2024, Artif. Intell. Rev. 57 (SLR polip) | https://link.springer.com/content/pdf/10.1007/s10462-023-10621-1.pdf | PDF terbuka menurut Semantic Scholar |
| Agboola dkk. 2026, Geosci. Front. (SLR longsor 152 studi) | https://www.sciencedirect.com/science/article/pii/S1674987126002550/pdf | mungkin perlu akses institusi |
| Akosah dkk. 2024, Remote Sens. 16 (SLR longsor 186 artikel) | https://doi.org/10.3390/rs16162947 | MDPI terbuka |
| Brar dkk. 2025, Information Fusion 114 | https://doi.org/10.1016/j.inffus.2024.102608 | kemungkinan perlu akses institusi |
| Urrea & Vélez 2025, Sensors 25 | https://doi.org/10.3390/s25072043 | MDPI terbuka |
| Zhang & Wang 2024, Remote Sens. 16 | https://doi.org/10.3390/rs16081344 | MDPI terbuka |

## 5. Pembaruan: dibawa dari peta lama dan PDF SLR yang dibaca (2026-11-16, lanjutan)
**Dibawa ke peta baru** (`taksonomi-segmentasi/data.js`; isi lama belum diverifikasi ulang kecuali status referensi):
- 58 referensi lama yang belum ada (kunci `L001–L058`; 23 metadata cocok di Crossref/arXiv, 32 register lama, 3 tanpa DOI). Total sumber kini 149 (95 cocok, 43 register, 11 belum diverifikasi). Tertaut ke keluarga terkait.
- Bidang per keluarga (`OLDF`): pengusul, asumsi, input, masalah, baseline, turunan, relevansi, contoh, profil 5 kolom (label, data, noise, konsep, komputasi). Tampil di tab "Dari peta lama" pada laci.
- Kuadran (12 titik), glosarium (17 istilah), dan sumbu tugas (`TUGAS`): tab "Menurut tugas" dan "Kuadran" di bagian Pohon.
- Belum dibawa: tabel perbandingan 10 kolom penuh, silsilah 33 simpul, timeline 39 butir rinci, butir implikasi (celah/novelty).

**Segmentasi semantik:** adalah *tugas* (nama kelas per piksel), bukan keluarga metode; di peta kita ia tersebar pada keluarga ML klasik, deep learning, dan strategi pelatihan. Sebelumnya tidak punya sumbu sendiri; kini ada pada `TUGAS` [Interpretasi].

**PDF yang dibaca (hlm. disebut) [Fakta bersumber]:**
- Sohail dkk. 2022 (hlm. 1–3): 44 studi dari 1.172 artikel, tujuh sumber, 2015/2016–2021, RQ1–RQ8, PRISMA. Angka alur tidak menjumlah (1.172−659−352=161 ≠ 83). Temuan: ResNet dominan; tak ada ensemble.
- Akosah dkk. 2024 (hlm. 2–4): PRISMA konsisten; 1.328 → 425 → 300 → 225 → 186; Scopus + WoS; Covidence; VOSviewer.
- Agboola dkk. 2026 (hlm. 2–4, pra-terbit): WoS Core Collection 2018–2025; 152 publikasi di 23 jurnal; U-Net dominan; evaluasi komparatif jarang.
- Belum dibaca: Gupta & Mishra 2024 (polip), Brar 2025 (Information Fusion).

## 6. Pembaruan lanjutan: sisa peta lama dan empat PDF lagi
**Sisa peta lama yang kini dibawa** (`data.js`: `OLDF` diperluas, `LIN`, `TL`, `IMP`): tabel perbandingan 16 keluarga (di Taksonomi), linimasa 39 butir (di Sejarah), silsilah 33 simpul/27 sisi (tab "Silsilah algoritma"), celah 6 / tangga novelty 5 / cara menempatkan metode 3 (di Peluang, berlabel [Dugaan]). Isi lama belum diverifikasi ulang. Yang tetap tidak dibawa: peringkat F1 sebagai heatmap tersendiri dan butir "paradigma" (8, dengan inkonsistensi "sembilan" di judul lama).

**PDF yang dibaca [Fakta bersumber]:**
- Gupta & Mishra 2024 (hlm. 1–3): berjudul "systematic review", namun protokol pencarian tidak terbaca di bagian itu; lima keluarga model (CNN, encoder–decoder, RNN, atensi, generatif).
- Brar dkk. 2025 (hlm. 1–2): tinjauan naratif (klaim >300 makalah), bukan SLR. **Peringatan [Interpretasi]:** abstrak memuat frasa janggal ("image refining", "mechanized perception") yang lazim pada teks parafrase otomatis; jangan dijadikan otoritas.
- Rafi dkk. 2024, Artif. Intell. Rev. 57:247 (hlm. 1–2): survei DG untuk segmentasi semantik, mengaku yang pertama.
- Schwonberg & Gottschalk 2025, arXiv 2510.03540 (hlm. 1–2): >40 pendekatan DG, taksonomi klasik vs foundation-model (ruang input/fitur/keluaran), menunjuk pergeseran paradigma ke foundation model dan membandingkan kinerja. **Implikasi bagi H4 [Dugaan]:** pertanyaan "foundation model lebih tahan domain shift" sudah dibahas survei ini; periksa sebelum menyebutnya celah.
Total sumber: 156 (101 cocok metadata, 44 register, 11 belum diverifikasi). Tabel SLR: 21 artikel.

## 7. Pembaruan: Gupta & Mishra (hlm. 1–8) dan Schwonberg & Gottschalk (hlm. 1–2, 6–8) [Fakta bersumber, kecuali bertanda]
**Gupta & Mishra 2024 (polip):** protokol terlapor. Empat tahap (acuan Chu dkk. 2020; Patel & Tyagi 2022), 2018–2023, kata kunci "Polyp Segmentation", "Deep Learning", "Review study", Google Scholar + portal terindeks. Alur: 1.210 rekaman → 834 → 420 → 132 terpilih, 117 ditinjau (Fig. 1 menjumlah 117). Tidak memakai label PRISMA dan tidak ada alat penilaian risiko bias di hlm. 1–8. Selisih satu angka di tahap akhir (420−200−42−45=133, ditulis 132); rincian 200 = 72+63+65 cocok. Bagian hlm. 9+ (hasil, perbandingan model) belum dibaca.

**Schwonberg & Gottschalk 2025 (DG segmentasi semantik):** taksonomi klasik (input/fitur/keluaran) vs berbasis foundation model (fine-tuning efisien, penyelarasan vision-language). Tabel 1 (sumber GTA5/Synthia → Cityscapes/BDD100k/Mapillary): mIoU rata-rata ResNet-101+ImageNet ≤48,0%; CLIP 54,7%; MiT-B5 ≤59,7%; ViT-L DinoV2 ≤68,3%. Catatan mutu: backbone dan pra-latihan tercampur; semua tolok ukur pemandangan jalan kota; angka teks 57,8 ≠ puncak MiT-B5 di tabel 59,7. Hlm. 3–5 (kategori ruang fitur) belum dibaca.

**Implikasi H4 [Dugaan]:** sudah diperbarui di `data.js`. Pertanyaan "apakah foundation model lebih tahan pergeseran domain" sebagian dibahas survei ini; celah yang tersisa kemungkinan: (a) evaluasi terkontrol (backbone/pra-latihan setara) dan (b) domain non-jalan seperti penginderaan jauh dan longsor.

## 8. Pembacaan lanjutan sampai selesai (teks diekstrak dengan pypdf, dibaca bagian utama)
Alat: `pypdf` dipasang di Python conda (di luar repo) untuk menghindari membaca 53 halaman sebagai gambar.

**Schwonberg & Gottschalk 2025:** isi utama selesai (hlm. 1–8; hlm. 9–12 daftar pustaka dilewati). Ruang fitur: seleksi fitur (langsung/tak langsung), regularisasi (instance normalization/whitening, regularisasi memakai fitur ImageNet, model soups), augmentasi fitur, kontrastif; ruang keluaran: konsistensi. Foundation model: fine-tuning efisien (adapter, LoRA) dan penyelarasan vision-language; MFuser memakai blok Mamba.

**Gupta & Mishra 2024:** dibaca hlm. 1–8 dan bagian 7–9 (hlm. 38–46). **Belum dibaca:** bagian 3–6 (teknik segmentasi, model, dataset, metrik; hlm. 9–37) dan daftar pustaka.
- Dataset tersering: CVC-ColonDB, CVC-ClinicDB, Kvasir-SEG, ETIS-Larib; metrik tersering: Dice.
- Angka Dice dikutip dari makalah lain (ColonDB: SegNet-VGG 95,9%; ClinicDB: Faster R-CNN 99,6%; Kvasir-SEG: SwinE-Net 92%; ETIS: SegNet-VGG 96,3%; terendah ResUNet++ CRF+TTA 39,97–67,12%). [Interpretasi] Perbandingan lintas makalah tanpa protokol seragam tidak sebanding; ini pelajaran untuk kolom "perbandingan kuantitatif" SLR kita.
- Penulis mengklaim belum ada riset model hibrida ML+DL untuk polip dan menyebut transformer, SAM, dan difusi sebagai tren; klaim "belum ada" perlu diperiksa [Dugaan].

## 9. MFHIST dan Yu dibaca sampai isi utama selesai (teks diekstrak dengan pypdf)
**MFHIST (Goswami dkk. 2021), hlm. 1–12 (13–14 daftar pustaka dilewati) [Fakta bersumber]:**
- Studi kasus (Bagian IV) hanya region-based: MRF, graf spektral, active contour berbasis wilayah, mean shift; penulis menyebut pilihannya tidak menyeluruh.
- Alasan taksonomi: taksonomi yang ada berfokus pada kategori teknik, bukan tujuan dan aspek proses. Hierarkinya "bukan piramida, melainkan bertingkat".
- Keterbatasan menurut penulis: kualitatif; evaluasi kuantitatif (metrik, kompleksitas waktu) ditunda; bila isi artikel kurang, metadata faset tidak terbentuk (jurang informasi); pengguna awam mungkin tak dapat mengisi faset. Menyebut tren menuju metode reinforcement.

**Yu dkk. 2023, hlm. 1–20 (21–24 daftar pustaka dilewati) [Fakta bersumber]:**
- Bukan SLR: tidak ada protokol pencarian/database (0 kemunculan "PRISMA/Scopus/Web of Science/search strategy"). Tidak menyebut SAM atau foundation model (0 kemunculan); transformer disebut 31 kali (Swin sebagai awal tahap transformer).
- Kesimpulan: kasar → halus, fitur manual → belajar adaptif, citra tunggal → fitur umum data besar. Empat tantangan: panoptic; segmentasi 3D (RGB-D, point cloud, voxel, mesh); data berlabel langka (reinforcement learning "jarang diteliti"); komputasi dan real-time (≥25 fps).

**Bahan gap untuk peta kita [Interpretasi/Dugaan; belum diputuskan menjadi hipotesis]:**
1. Segmentasi 3D (point cloud, voxel, RGB-D) belum ada di peta (peta kita 2D). Perlu keputusan lingkup.
2. Reinforcement learning/umpan balik untuk segmentasi: disebut jarang diteliti (Yu) dan tren (MFHIST); belum ada keluarga di peta. Kandidat H10 bila Farid setuju.
3. Co-segmentation (banyak citra sekaligus) belum ada di peta.
4. Faset MFHIST yang belum ada di peta: Requirement (presisi), Feature, Image representation.
5. Real-time/efisiensi disebut Yu dan Cărunta; di peta hanya muncul sebagai kolom komputasi lama.

## 10. Tanya Atlas tingkat A dan animasi ilustrasi (dibangun subagen, diperiksa Claude utama)
- `atlas/tanya/`: tanya jawab tanpa AI generatif; 932 potongan data berlabel; BM25 + kamus entitas + deteksi maksud (definisi, kelebihan/kelemahan, perbandingan, sumber, SLR, gap, hipotesis, klaim ya/tidak, statistik). Menolak bila data tidak ada. Uji Node 48/48 (sebagian kasus ditulis setelah melihat kegagalan, jadi bukan uji buta).
- Uji buta kedua (12 pertanyaan baru, Claude utama): 9 dapat diterima, 2 meleset: (a) "Foundation model lebih tahan domain shift?" tanpa kata "apakah" tetap dijawab sebagai definisi (koreksi ditaruh di atas, hipotesis H4 tak terambil); (b) "Benarkah U-Net masih dipakai untuk deteksi longsor?" tidak menemukan bukti Agboola 2026 (U-Net dominan) yang ada di tabel SLR. Pertanyaan meta tentang aplikasi (mis. "apa itu kuadran") ditolak.
- `atlas/metode/`: 16 kartu ilustrasi kini beranimasi SVG (SMIL), bukan keluaran model; gerak belum dilihat sebagai animasi berjalan.
- Catatan: perubahan `taksonomi-segmentasi/app.js` (09.55) dan `styles.css` (09.48) bukan dari sesi utama; asal belum diketahui.

## 11. Gap penelitian segmentasi dari artikel (putaran kedua, 2026-11-16)
Tambahan di kolom "Gap / future works" (gap yang dinyatakan penulis tentang segmentasi, bukan kelemahan metodologi tinjauan). Dari PDF lokal (bagian kesimpulan/future directions dibaca): Akosah 2024 (6 butir kesimpulan), Rafi 2024 (Bagian 8.1-8.8), Ranjbarzadeh 2023 (kesimpulan; hanya satu gap umum), Gupta & Bhadauria 2022 (artikel metode; 7.1). Dari web: Minaee 2021 (Bagian VI), Garcia-Garcia 2017 (Bagian V), Md Jelas 2024 (Bagian 5) — ketiganya lewat ringkasan model sehingga ditandai "[dari ringkasan model]", perlu dicek ke teks asli sebelum dikutip. Sekarang 15 dari 21 artikel punya gap terbaca. Enam belum (diblokir 403/kosong): Urrea & Vélez 2025 (MDPI 10.3390/s25072043), Abueed 2025 (Wiley 10.1049/ipr2.70203), Hoeser 2020 (MDPI 10.3390/rs12183053), Ulku & Akagündüz 2022 (T&F 10.1080/08839514.2022.2032924), Cărunta 2025 (IEEE Access 10.1109/ACCESS.2025.3529812), Ramadan 2020 (Springer 10.1007/s41095-020-0177-5). Zhang & Wang 2024 (MDPI 10.3390/rs16081344) juga tak bisa diambil ulang; gap-nya berasal dari pembacaan sebelumnya.

## 12. Gap dari PDF baru (2026-11-16, setelah unduhan Farid)
PDF baru dibaca (bagian gap/arah riset): Zhang & Wang 2024 (Bagian 5; isi 5.1.2-5.1.5 hanya judul), Urrea & Vélez 2025 (Bagian 8), Abueed 2025 (Bagian 8), Hoeser 2020 (4.2), Cărunta 2025 (Bagian V). Gap Minaee, Garcia-Garcia, Md Jelas yang tadinya dari ringkasan model tetap bertanda demikian (PDF-nya belum ada di folder). Artikel baru ditambahkan sebagai baris a22: Keshavarzi dkk. 2025, Computers and Electronics in Agriculture 237:110531, DOI 10.1016/j.compag.2025.110531 (PDF 1-s2.0-S0168169925006374; penyakit apel; punya subbagian "Gaps" eksplisit 4.1.3 dan 4.3.3). Peringatan mutu: menyebut SLR tetapi di bagian terbaca tidak ada PRISMA atau tanggal pencarian. Sekarang 20 dari 22 baris punya gap terbaca; belum: Ulku & Akagündüz 2022 dan Ramadan 2020 (PDF belum ada). `sensors-25-02043 (1).pdf` adalah duplikat persis.

## 13. Dua PDF terakhir (2026-11-16)
Ulku & Akagündüz 2022: bagian "Future Scope and Potential Research Directions" dan "Conclusions" dibaca (label piksel mahal, supervisi lemah/CAM, few-shot satu kelas tak terlihat, zero-shot bias ke kelas terlihat, adaptasi domain, real-time menurunkan batas objek, konteks global vs lokalisasi halus). Ramadan 2020 (segmentasi interaktif): tidak ada bagian arah riset; hanya dicatat bahwa perbandingan langsung metode DL tak dapat dilakukan (kerangka, dataset, perangkat keras berbeda) dan keterbatasan per metode di Tabel 3. Semua 22 baris tabel kini punya entri gap, tetapi kedalaman bacaan berbeda: Minaee, Garcia-Garcia, Md Jelas masih dari ringkasan model; Zhang & Wang 5.1.2-5.1.5 hanya judul; Ramadan tanpa gap eksplisit dari penulis.
