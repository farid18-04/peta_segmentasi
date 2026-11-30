# SLR draf: segmentasi longsor hibrida CNN–OBIA untuk HAPO-Net

**SLR draf / seed set berbasis pencarian terbuka (bukan SLR PRISMA lengkap)**

Disusun 10 Oktober 2026 sebagai bagian dari tugas S3 Informatika. Dokumen ini berdiri sendiri dan menggantikan penilaian awal HAPO-Net di bagian yang bertentangan dengannya.

---

## Abstrak terstruktur

**Latar belakang.** HAPO-Net (Hybrid Adaptive Pixel–Object Network) mengusulkan CNN hibrida dengan fusi piksel–objek adaptif dan pembelajaran sadar-batas untuk segmentasi longsor pada dataset Landslide4Sense (L4S), dan sekaligus dipakai sebagai studi ablation. Tinjauan sistematis diperlukan untuk memetakan preseden, protokol evaluasi, dan celah riset sebelum klaim kontribusi dirumuskan.

**Tujuan.** Menyusun sintesis terstruktur gaya PRISMA 2020 atas enam pertanyaan riset (RQ1–RQ6; Bagian 2) tentang hibrida piksel–objek, fusi adaptif, pembelajaran sadar-batas, ketidakpastian, rigor evaluasi di L4S, serta celah riset.

**Metode.** Ini adalah **tahap pembangkitan kandidat berbasis pencarian web terbuka**. **Scopus, Web of Science, IEEE Xplore, dan ScienceDirect tidak dapat dicari** oleh peneliti. Pencarian dilakukan lewat mesin pencari web dan pembukaan halaman arXiv, MDPI, DOAJ, Springer, Frontiers, repositori universitas, dan ISPRS. Tidak ada dedup berbasis alat, tidak ada penyaringan ganda, dan sebagian besar ekstraksi berasal dari halaman abstrak atau ringkasan halaman, bukan dari teks lengkap. String Boolean yang dirancang (Lampiran B) **belum dijalankan** di basis data inti dan belum diuji sensitivitasnya.

**Hasil.** Empat aliran pencarian menghasilkan: 11 studi hibrida DL–OBIA yang lolos seleksi (3 inti longsor, 7 penginderaan jauh umum, ditambah satu entri SAM2; lihat catatan angka di Bagian 4.1); sekitar 14 studi dengan data terekstraksi terverifikasi untuk L4S dan sekitar 14 petunjuk yang belum terbaca; 19 kandidat fusi superpiksel–piksel (ditambah 3 pembanding); dan 36 baris kandidat untuk pembelajaran sadar-batas/ketidakpastian. Tidak ada angka PRISMA agregat yang dilaporkan karena aliran-aliran itu tumpang-tindih dan tidak dideduplikasi. Temuan sintesis: (1) **tidak ditemukan preseden langsung** studi terverifikasi yang menggabungkan unit superpiksel/segmen dengan gerbang berpandu ketidakpastian untuk segmentasi longsor (ini hasil pencarian negatif yang terbatas, bukan bukti kebaruan); (2) hibrida OBIA longsor diukur terhadap baseline ResU-Net yang lemah; (3) protokol L4S terfragmentasi dalam beberapa keluarga yang tidak dapat dibandingkan (F1 sekitar 46–84 tergantung protokol dan masukan); (4) pelaporan multi-seed, uji signifikansi, dan metrik batas jarang; (5) tidak ada kuantifikasi noise label batas untuk longsor.

**Kesimpulan.** Dokumen ini layak dipakai sebagai seed set dan kerangka protokol, bukan sebagai SLR final. Untuk menjadi SLR PRISMA penuh, penulis harus menjalankan ulang string di Lampiran B pada Scopus, Web of Science, dan IEEE Xplore, mengisi templat alur PRISMA (Bagian 4.1), menyaring ganda sampel, dan membaca teks lengkap.

**Kata kunci:** segmentasi longsor; Landslide4Sense; OBIA; superpiksel; fusi piksel–objek; pembelajaran sadar-batas; ketidakpastian; tinjauan sistematis; PRISMA 2020.

---

## 1. Pendahuluan dan justifikasi

Segmentasi longsor dari citra satelit adalah tugas dengan kelas positif yang sangat jarang dan batas objek yang ambigu. Pada L4S, piksel longsor hanya sekitar 2,2% dari seluruh piksel ([Li dkk., arXiv 2511.04474](https://arxiv.org/html/2511.04474v1)), dan dataset ini berisi 3.799 patch latih, 245 validasi, dan 800 uji berukuran 128×128 dengan 14 kanal (Sentinel-2 B1–B12 ditambah DEM dan kemiringan ALOS PALSAR) ([Ghorbanzadeh dkk., arXiv 2209.02556](https://arxiv.org/abs/2209.02556); [Zenodo 10463239](https://zenodo.org/records/10463239)). Dua tradisi bertemu di sini: segmentasi piksel berbasis CNN dan analisis citra berbasis objek (OBIA). Tinjauan terbaru memetakan lima strategi integrasi DL–OBIA ([Ma dkk., arXiv 2408.01607](https://arxiv.org/abs/2408.01607)), tetapi bukti spesifik longsor jauh lebih tipis daripada bukti penginderaan jauh umum.

Justifikasi SLR ini ada tiga. Pertama, tinjauan longsor berbasis AI yang ada sudah menggunakan PRISMA, tetapi cakupannya luas (deteksi dan prediksi) dan tidak berfokus pada hibrida piksel–objek, pembelajaran sadar-batas, atau rigor evaluasi ([Akosah dkk., Remote Sensing 16(16):2947](https://www.mdpi.com/2072-4292/16/16/2947)). Tinjauan DL longsor terbaru menyerukan protokol evaluasi baku ([Jiang, Ma, Mei, NHESS 26:487](https://nhess.copernicus.org/articles/26/487/2026/)), tetapi bagian evaluasinya terpotong saat dibaca sehingga perlakuannya atas kebocoran data dan model fondasi tidak dapat dipastikan. Kedua, tidak ditemukan tinjauan sistematis khusus DL+OBIA untuk longsor dalam pencarian ini; ini inferensi dari pencarian terbatas, dan beberapa petunjuk tinjauan belum dibuka (Lampiran F). Ketiga, HAPO-Net memerlukan peta preseden yang jujur sebelum klaim kontribusi ditulis. Kalimat yang dapat dipertanggungjawabkan adalah "tidak ditemukan preseden langsung", bukan "novel".

## 2. Pertanyaan riset

Keenam RQ berikut adalah **rancangan penulis (OWN DESIGN)** dari catatan metodologi dan perlu dikonfirmasi dengan pembimbing.

| RQ | Pertanyaan |
|---|---|
| RQ1 | Pendekatan apa yang menggabungkan DL berbasis piksel dengan informasi objek (OBIA/GEOBIA/superpiksel) untuk segmentasi longsor atau segmentasi penginderaan jauh sebanding, dan bagaimana informasi objek dipakai? |
| RQ2 | Bagaimana fusi piksel–objek diimplementasikan (tetap vs adaptif/gated/attention), dan adakah bukti bahwa fusi adaptif mengalahkan fusi tetap? |
| RQ3 | Teknik sadar-batas apa yang dipakai pada segmentasi longsor, dan dengan metrik batas apa dievaluasi? |
| RQ4 | Bagaimana ketidakpastian diestimasi dan dipakai untuk memandu fusi atau refinement, dan apakah divalidasi? |
| RQ5 | Dataset (termasuk L4S), split, metrik, baseline, dan praktik pelaporan apa yang dipakai, dan seberapa ketat (kebocoran, seed, kekuatan baseline)? |
| RQ6 | Celah dan trade-off apa yang tersisa (akurasi vs ukuran model), khususnya untuk model hibrida ringan? |

## 3. Metode

### 3.1 Protokol dan registrasi

Kerangka protokol mengikuti Kitchenham & Charters (perencanaan, pelaksanaan, pelaporan) dan pelaporan akhir mengikuti PRISMA 2020 dengan PRISMA-S untuk pelaporan pencarian ([Page dkk., BMJ 2021;372:n71](https://pmc.ncbi.nlm.nih.gov/articles/PMC8005924/); [Rethlefsen dkk., Syst Rev 2021;10:39](https://digital.library.adelaide.edu.au/items/7ae9b795-a6e3-42cb-9977-61205035f14d/full); [Kitchenham & Charters, EBSE-2007-01](https://gsort.ifba.edu.br/dl175)). **Draf ini belum diregistrasi** dan tidak ada protokol bertanggal yang dipublikasikan sebelum pencarian. Catatan metodologi menyarankan registrasi generik di OSF, tetapi ketersediaan formulir registrasi untuk tinjauan non-kesehatan belum diverifikasi. PROSPERO diperkirakan tidak menerima sebagian besar tinjauan non-kesehatan (tidak terverifikasi). Setiap penyimpangan dari protokol wajib dicatat sesuai butir PRISMA 24c.

### 3.2 Sumber informasi: apa yang benar-benar dilakukan

Pencarian dilakukan pada 10 Oktober 2026 dengan WebSearch dan WebFetch (satu mesin pencari web, bukan Google Scholar langsung). Halaman yang dibuka mencakup arXiv, MDPI, DOAJ, Springer, Frontiers, Nature, repositori universitas, ISPRS/Copernicus, dan Crossref sebagai pengambil abstrak. **Tidak dilakukan:** pencarian di Scopus, Web of Science, IEEE Xplore, dan ScienceDirect; ekspor basis data; deduplikasi berbasis alat; penyaringan oleh dua penilai; penelusuran sitasi maju/mundur secara sistematis. API arXiv dan Crossref diblokir oleh proksi sehingga tidak dipakai. Halaman PMC, ScienceDirect, SPIE, Taylor & Francis, dan sebagian Springer/IEEE tidak dapat dibuka atau terpotong. Karena halaman dibaca lewat alat peringkas, "terverifikasi" berarti angka dikembalikan dari halaman sumber pada sesi ini, bukan dicocokkan dengan gambar atau PDF.

Query yang dijalankan per aliran (daftar eksak ada di Lampiran G): 14 query untuk aliran hibrida DL–OBIA, 9 untuk L4S/DL longsor, 11 untuk fusi superpiksel–piksel, dan sekitar 10 kelompok query untuk sadar-batas/ketidakpastian. Query-query ini lebih sempit dan lebih beragam daripada string Boolean di Lampiran B; **string Boolean di Lampiran B belum dijalankan** dan tidak boleh dilaporkan sebagai telah dijalankan.

### 3.3 Kriteria inklusi dan eksklusi

Kriteria formal I1–I5 dan E1–E6 (Lampiran C) adalah rancangan penulis. Dalam praktik pencarian terbuka ini, tiap aliran menerapkan variasi yang disebutkan di catatannya: aliran hibrida dan L4S memakai rentang 2018 sampai Oktober 2026 dan menuntut hasil kuantitatif; aliran hibrida menyertakan studi penginderaan jauh umum sebagai "bukti yang dapat ditransfer"; susceptibility-only dikeluarkan dengan melihat judul. Tahun mulai dan pengecualian susceptibility adalah pilihan desain yang perlu dikonfirmasi dengan pembimbing.

### 3.4 Seleksi, ekstraksi, dan penilaian kualitas

Seleksi dilakukan oleh satu peneliti (pencarian), tanpa penyaringan ganda; kesepakatan antar-penilai tidak dapat dilaporkan. Ekstraksi dilakukan lewat alat peringkas halaman dengan bendera status: **VERIFIED** (halaman, abstrak, atau teks lengkap dibuka pada sesi ini), **VERIFIED-PRIOR** (dibuka pada sesi sebelumnya, angka belum dicek ulang), **UNVERIFIED** (hanya judul/cuplikan, angka dibawa dari catatan lama, atau halaman terblokir). Formulir ekstraksi dan rubrik kualitas 9 butir (Q1–Q9) adalah rancangan penulis (Lampiran A dan D). **Rubrik belum diterapkan secara formal pada studi mana pun**; Bagian 4.6 hanya memberi pengamatan indikatif per butir. Sintesis bersifat naratif dan tabular tanpa meta-analisis, karena split, dataset, dan ambang berbeda-beda.

## 4. Hasil

### 4.1 Alur seleksi: yang benar-benar dilakukan

Tabel berikut hanya memuat hitungan yang tercantum dalam catatan. **Tidak ada diagram alir PRISMA agregat yang dapat disusun**: aliran tumpang-tindih (misalnya Ghorbanzadeh dkk. 2019, Le dkk., Burange dkk., Tang dkk., Islam dkk. muncul di lebih dari satu aliran), tidak ada dedup, dan angka ringkasan beberapa catatan tidak cocok dengan tabelnya sendiri (kolom terakhir).

| Aliran | Query | Hit dipindai | Halaman dibuka | Lolos / masuk tabel | Dikeluarkan | Catatan kehati-hatian |
|---|---|---|---|---|---|---|
| Hibrida DL–OBIA | 14 | sekitar 140 (judul dan cuplikan; sekitar 10 per query) | sekitar 30 dibuka, 3 gagal/terblokir, ditambah 4 halaman sesi lama | **11** (catatan: 4 longsor, 7 umum; tabel memuat 3 studi inti longsor dan satu entri SAM2 umum) | catatan menyebut **9**; tabel eksklusi memuat **15** baris | 5 batas/petunjuk tidak dihitung; target 25–40 tidak tercapai; tidak ada teks lengkap yang dibaca |
| L4S dan DL longsor | 9 | tidak dihitung | sekitar 17 sumber primer difetch | **sekitar 14** studi dengan data terekstraksi terverifikasi | susceptibility-only dikeluarkan lewat judul, tanpa hitungan | **sekitar 14 petunjuk belum terbaca** (tanpa angka); target 30–45 tidak tercapai; sekitar 35 panggilan alat |
| Fusi superpiksel–piksel | 11 | sekitar 30 hit unik disaring | sekitar 25 halaman dibuka | **19** kandidat (A1–E3), ditambah 3 pembanding non-superpiksel (F1–F3) | 5 dibuka lalu dikeluarkan; 4 tidak dibuka | ringkasan catatan menyebut "16 + 3", tidak cocok dengan 19 entri di tabel; target 25–40 tidak tercapai; banyak verifikasi tingkat abstrak |
| Sadar-batas dan ketidakpastian | sekitar 10 kelompok query | tidak dihitung | tidak dihitung (sekitar 55 panggilan alat) | tabel 36 baris; ringkasan: 38 disaring, 31 masuk | ringkasan: 10 dikeluarkan | 38 − 31 = 7, bukan 10, dan tabel memiliki 36 baris: **angka ringkasan tidak konsisten**; banyak entri hanya tingkat abstrak |
| Metodologi (PRISMA, PRISMA-S, K&C, tinjauan model struktur) | tidak dicatat | tidak dicatat | tidak dicatat | bukan seleksi studi primer | tidak berlaku | halaman BMJ, BioMed Central, Springer, PMC sebagian terblokir |

**Templat alur untuk diisi penulis setelah menjalankan ulang pencarian** (semua `[___]` kosong secara sengaja; jangan diisi sebelum pencarian benar-benar dijalankan):

| Tahap PRISMA 2020 | Scopus | Web of Science | IEEE Xplore | ScienceDirect | Sumber terbuka (arXiv, Lens, OpenAlex, DOAJ) | Google Scholar (suplemen, N teratas per string) | Snowballing | Temuan alat AI (aliran terpisah) | Total |
|---|---|---|---|---|---|---|---|---|---|
| Rekaman teridentifikasi (per string S1–S8) | [___] | [___] | [___] | [___] | [___] | [___] | [___] | [___] | [___] |
| Duplikat dibuang (alat dan aturan) | [___] | [___] | [___] | [___] | [___] | [___] | [___] | [___] | [___] |
| Disaring judul/abstrak | [___] | | | | | | | | [___] |
| Dikeluarkan pada judul/abstrak | [___] | | | | | | | | [___] |
| Teks lengkap dicari / tidak dapat diakses (E5) | [___] / [___] | | | | | | | | [___] |
| Teks lengkap dinilai | [___] | | | | | | | | [___] |
| Dikeluarkan dengan alasan E1 / E2 / E3 / E4 / E5 / E6 | [___] / [___] / [___] / [___] / [___] / [___] | | | | | | | | [___] |
| Studi diikutkan (satu studi = satu unit analisis) | [___] | | | | | | | | [___] |
| Kappa Cohen pada sampel silang (pembimbing, 10–20%) | [___] | | | | | | | | |

Langkah yang harus dijalankan penulis agar ini menjadi SLR PRISMA penuh: (1) jalankan S1–S8 (Lampiran B) di Scopus dan WoS, dan adaptasikan sintaks untuk IEEE Xplore dan ScienceDirect; (2) uji string dengan gold set 8–10 makalah kunci; (3) catat tanggal, bidang, filter, dan string persis per PRISMA-S; (4) deduplikasi (DOI, lalu judul+tahun+penulis pertama); (5) saring ganda atau silang-periksa sampel dan laporkan kappa; (6) baca teks lengkap dan kerjakan ekstraksi serta rubrik; (7) ulangi pencarian menjelang submit; (8) catat setiap alat AI yang dipakai sebagai aliran terpisah, sesuai usulan PRISMA-trAIce yang belum divalidasi ([Holst dkk., JMIR AI 2025;4:e80247](https://pmc.ncbi.nlm.nih.gov/articles/PMC12694947)). Aliran pencarian ini sendiri termasuk "alat AI" dan harus dideklarasikan demikian.

### 4.2 Karakteristik studi

Keempat aliran menyaring kandidat dari kumpulan yang condong ke akses terbuka (MDPI, arXiv, DOAJ), sehingga bias publikasi terhadap venue terbuka mungkin ada. Banyak entri adalah preprint tanpa venue terkonfirmasi, dan beberapa makalah 2026 sangat baru. Berikut ringkasan per aliran. "A" berarti verifikasi tingkat abstrak.

**Tabel 1. Hibrida DL–OBIA yang lolos seleksi (n = 11)**

| # | Studi | Tugas / data | Strategi* | Hasil kunci | Status |
|---|---|---|---|---|---|
| 1 | [Ghorbanzadeh dkk., Landslides 19(4):929–939, 2022](https://link.springer.com/article/10.1007/S10346-021-01843-X) | Deteksi longsor, Sentinel-2 + kemiringan, Taiwan | S2/S4 | Presisi ResU-Net 61,29% vs hibrida 73,14%; aturan OBIA dituning manual | VERIFIED-PRIOR |
| 2 | [Big Earth Data, 2022 (penulis tidak tercatat)](https://doaj.org/article/eed90fc5fc6d41e39514ac5ea1781d62) | Deteksi longsor, Sentinel-2 multi-temporal | S2/S4 | mIoU lebih dari 22% di atas ResU-Net saja (angka catatan lama) | VERIFIED-PRIOR |
| 3 | [Lu dkk., Remote Sens. 12(5):752, 2020](https://www.mdpi.com/2072-4292/12/5/752) | Ekstraksi longsor, UAV Sichuan | S1 | "Lebih akurat" dari nearest-neighbour; tanpa angka | VERIFIED-PRIOR |
| 4 | [Zhang dkk., RSE 216:57–70, 2018](https://research-information.bris.ac.uk/en/publications/an-object-based-convolutional-neural-network-ocnn-for-urban-land-/) | Penggunaan lahan urban | S1 | Mengungguli CNN piksel, MRF, OBIA-SVM (tanpa angka di abstrak) | VERIFIED-PRIOR |
| 5 | [MLCG-OCNN, Int. J. Appl. Earth Obs. Geoinf., 2020](https://doaj.org/article/6ff5a9ecb10643d0805b19d145a53965) | Tutupan lahan VHR | S1→S4 | Kinerja di atas 80%; 4–5 kali lebih cepat dari DeepLabV3+ | VERIFIED (A) |
| 6 | [Li & Stein, Remote Sens. 12(24):4158, 2020](https://research.utwente.nl/en/publications/mapping-land-use-from-high-resolution-satellite-images-by-exploit/) | Penggunaan lahan dari objek tutupan lahan | S2+S5 | OA 0,8750 (GF-2) dan 0,8500 (ZY-3) | VERIFIED |
| 7 | [Huang dkk., Remote Sens. 14(12):2907, 2022](https://www.mdpi.com/2072-4292/14/12/2907) | Hiperspektral | S5 | Angka tidak dibaca | VERIFIED (A) |
| 8 | [Diao dkk., Remote Sens. 16(6), 2024](https://www.mdpi.com/2072-4292/16/6/937) | Hiperspektral | S5 | Angka tidak dibaca | VERIFIED (A) |
| 9 | [Wang, Nie, Geng, IEEE JSTARS 17:3727–3741, 2024](https://doaj.org/article/85ed3b75649642c79713d86a93e1ef4b) | PolSAR | S5 | Angka tidak dibaca | VERIFIED (A) |
| 10 | [Leonhardt, Gall, Roscher, arXiv 2509.15868](https://arxiv.org/abs/2509.15868) | Tutupan lahan, label jarang | S5/S4 | Berbasis objek dapat menyamai atau melampaui model piksel; preprint | VERIFIED (A) |
| 11 | [de Carvalho dkk., arXiv 2605.00256, 2026](https://www.alphaxiv.org/abs/2605.00256.md) | Superpiksel dari SAM2 | S3 | Cakupan 91–98%; batas 3–8 kali lebih presisi dari SLIC dan Felzenszwalb (angka catatan lama) | VERIFIED-PRIOR; preprint |

*S1 patch berpusat pada segmen; S2 keluaran CNN ke klasifikasi objek; S3 segmentasi (atau SAM) menghasilkan objek; S4 keluaran CNN diperhalus segmen; S5 jaringan graf atas segmen. Kode strategi mengikuti Ma dkk. ([arXiv 2408.01607](https://arxiv.org/abs/2408.01607)).

Penting untuk diingat: **catatan tema hibrida hanya mendaftar 11 studi**, dan klasifikasi strategi studi 1, 2, 5, dan 10 bertumpu pada abstrak. Kandidat tambahan yang tidak dihitung: Auto-Prompting SAM untuk longsor (arXiv 2501.13426; tanpa unit superpiksel) dan GNN longsor Luo dkk. (node adalah piksel, bukan superpiksel) ([HEP](https://journal.hep.com.cn/gsf/EN/1248033942222008872)); dua petunjuk lain (JARS 15(3):034511 dan DOI T&F 10.1080/19475705.2025.2471014) tidak dapat dibuka.

**Tabel 2. Fusi superpiksel–piksel (A–E, n = 19 entri; F, 3 pembanding)**

| Keluarga | Studi (kode) | Sifat adaptivitas | Catatan |
|---|---|---|---|
| Generator/pooling superpiksel | SSN (A1), Superpixel-FCN (A2), AINet (A3), Schuurmans dkk. (A4), Suzuki (A5) | Modul fusi SSN berbentuk tetap; sumber superpiksel dipelajari | A3 hanya generator; angka Schuurmans tidak terverifikasi ulang |
| Token superpiksel/atensi | Superpixel Transformers (B1), SPFormer (B2), Superpixel Tokenization (B3), SFCT-Net (B4) | Cross-attention belajar | B2 dan B3 klasifikasi (batas); tanpa angka segmentasi terbaca |
| Pooling superpiksel penginderaan jauh | SPMF-Net (C1), SDNF (C2), ESPNet (C3) | Pooling tetap + fusi multiskala (C1); modul superpiksel dapat dilatih (C2, C3) | C2 tidak punya ablation modul superpiksel; C3 abstrak saja |
| Graf atas superpiksel | SAGNN (D1), Attention GCN SAR (D2), MDGCN (D3), DeepMerge (D4) | Atensi atas tetangga graf | D3 dan D4 batas |
| Dua cabang piksel+superpiksel | CNN-Enhanced GCN (E1, UNVERIFIED), DFGCN (E2), MPAS (E3) | Atensi pada cabang piksel | E2 dan E3 hiperspektral |
| Pembanding non-superpiksel | PointRend (F1), Gated-SCNN (F2), CroBIM-U (F3) | Routing berdasar ketidakpastian / gerbang fitur | Tidak dihitung dalam set SLR; angka F1 dan F2 tidak terverifikasi ulang |

Rincian lengkap tiap entri (tugas, dataset, mekanisme, status) ada di catatan sumber; tautan: [SSN](https://arxiv.org/pdf/1807.10174), [SPMF-Net](https://www.mdpi.com/2072-4292/12/6/1049/html), [SDNF](https://www.mdpi.com/2072-4292/15/2/519), [ESPNet](https://doaj.org/article/be9861bbbdfb4f459468597028202d08), [SAGNN](https://research-information.bris.ac.uk/en/publications/superpixel-based-attention-graph-neural-network-for-semantic-segm/), [MPAS](https://doaj.org/article/8b79e8db46564eb79a157fb6b09d2760), [DFGCN](https://www.mdpi.com/1424-8220/24/14/4760).

**Tabel 3. Studi longsor sadar-batas/ketidakpastian dengan data kuantitatif terverifikasi**

| Studi | Data | Teknik | Hasil kunci | Seed | Status |
|---|---|---|---|---|---|
| [Jiang dkk., Remote Sens. 18(18):3220, 2026](https://www.mdpi.com/2072-4292/18/18/3220) | LRSTTC 924 pasang; Bijie | DeepLabV3+ + CBAM + boundary head (pita 5 px, bobot 0,2) | IoU 3-seed 0,3599±0,0275 menjadi 0,3876±0,0315; Boundary IoU 0,3320±0,0215; HD95 28,60±2,10 | 3 | VERIFIED; ada inkonsistensi (Bagian 4.7) |
| [Tang dkk., Sensors 26(13):4146, 2026](https://www.mdpi.com/1424-8220/26/13/4146) | L4S split proses internal 6.342/942 patch | Mamba, boundary head, SDF head, perbaikan medan | F1 0,673±0,003; Boundary-F1 0,466±0,002; HD95 3,45±0,13 px; tanpa SDF/HD95 BF1 0,447; 57,60 juta parameter, 52,3 GFLOPs | 5 | VERIFIED; label uji publik tidak ada, ambang dipilih pada split validasi yang sama |
| [Zhao dkk., Remote Sens. 17(6):995, 2025](https://www.mdpi.com/2072-4292/17/6/995) | 2.727 sampel Google Earth 1,06 m | Atensi berpandu tepi Canny, tanpa target batas terawasi | F1 +2,06, mIoU +1,44 atas terbaik kedua; F1 varian terbaik 78,18 | tidak ada | VERIFIED; penulis mengakui ketidakpastian anotasi |
| [Nagendra dkk., arXiv 2311.11138](https://arxiv.org/pdf/2311.11138v2) | 461 pasang Google Earth, 97 citra uji | Perbandingan estimator ketidakpastian | TTA terbaik (U-Net AUC 0,960 vs MC dropout 0,948 vs pra-ambang 0,951) | tidak ada | VERIFIED; preprint tanpa venue |
| [Du dkk., GCF-Net, Remote Sens. 18(4):635, 2026](https://www.mdpi.com/2072-4292/18/4/635) | Hybrid dan LMHLD | Modul kepercayaan tepi EDCI | OA 96,42% dan 96,71% | tidak terlihat | VERIFIED sebagian |

Entri tingkat abstrak yang angkanya tidak dipakai: LSL-SS-Net ([DOAJ](https://doaj.org/article/659d1295f5064d818515985937f6a364)), Islam dkk. ([SciOpen](https://www.sciopen.com/article/10.32604/cmc.2025.072550)), dan EGU26-6265 (abstrak konferensi, bukan telaah sejawat) ([EGU](https://meetingorganizer.copernicus.org/EGU26/EGU26-6265.html)).

### 4.3 Sintesis tematik per RQ

**RQ1: strategi hibrida piksel–objek.** Kelima strategi Ma dkk. punya contoh terverifikasi dalam sampel kecil ini, dan graf atas segmen adalah yang paling sering di penginderaan jauh umum (5 dari 11 studi). Di longsor, sampel didominasi dua pola: keluaran CNN yang disaring objek segmentasi multiresolusi dengan aturan NDVI, kemiringan, dan bentuk (studi 1 dan 2) serta patch berpusat pada objek (studi 3). Di antara studi inti longsor, 2 dari 3 memakai pola S2/S4 dan 1 dari 3 memakai S1. **Tidak ada studi terverifikasi dengan node superpiksel/segmen untuk longsor**; GNN longsor yang ditemukan memakai node piksel atau graf spasial non-DL ([Luo dkk.](https://journal.hep.com.cn/gsf/EN/1248033942222008872)). Metode graf/superpiksel dikembangkan terutama pada benchmark hiperspektral dan PolSAR. Frekuensi ini berasal dari sampel kecil nonsistematis dan hanya indikatif.

**RQ2: fusi tetap vs adaptif.** Adaptivitas hampir selalu digerakkan fitur (atensi atau asosiasi belajar). Modul fusi SSN meningkatkan IoU VOC2012 dari 68,9 (DeepLab) menjadi 74,1 dengan SLIC dan 75,3 dengan superpiksel terlatih; perbandingan ini memisahkan sumber superpiksel di dalam modul tetap, bukan efek fusi itu sendiri ([Jampani dkk., ECCV 2018](https://arxiv.org/pdf/1807.10174)). SPMF-Net menaikkan OA +1,34 dan mIoU +1,92 (Potsdam) dan +3,35 dan +4,33 (Vaihingen) dengan fusi multiskala dibanding pooling superpiksel saja, tetapi pada 17–20 patch latih tanpa variansi ([Chen dkk., Remote Sens. 12(6):1049](https://www.mdpi.com/2072-4292/12/6/1049/html)). **Tidak ada studi terbuka yang memiliki kontrol berparameter-setara atau partisi grid/acak**, sehingga kontribusi fusi tidak terpisah dari tambahan parameter. Untuk gerbang berpandu ketidakpastian atau batas, preseden terdekat berada di luar kerja superpiksel: Gated-SCNN (peningkatan sekitar 2% mask dan 4% boundary F pada Cityscapes menurut abstrak; [arXiv 1907.05740](https://arxiv.org/abs/1907.05740)), PointRend ([arXiv 1912.08193](https://arxiv.org/abs/1912.08193)), dan CroBIM-U, preprint untuk segmentasi rujukan penginderaan jauh ([arXiv 2601.03490](https://arxiv.org/abs/2601.03490)). Satu-satunya fusi longsor tergerbang yang ditemukan memakai kemiripan antar-cabang piksel tanpa superpiksel ([DEP-UNet, Sci Rep 15:11852](https://link.springer.com/10.1038/s41598-025-94039-5)).

**RQ3: teknik dan metrik sadar-batas.** Tujuh keluarga teknik terdokumentasi: surrogate tumpang-tindih, loss kontur/jarak, loss Hausdorff, arsitektur aliran-tepi, modul atensi batas, refinement pasca-hoc/titik, dan loss level-set/active-boundary. Pada benchmark umum dan medis, peningkatan metrik batas nyata dan lebih besar daripada peningkatan mIoU; loss Hausdorff menurunkan HD rata-rata sekitar 16–46% (hitung ulang dari tabel sumber) tanpa perbedaan Dice yang signifikan ([Karimi & Salcudean, arXiv 1904.10030](https://arxiv.org/abs/1904.10030); venue TMI 2020 berasal dari ingatan dan tidak terverifikasi). Di longsor, bukti 2024–2026 tipis: satu dataset per makalah, hanya Jiang dkk. (3 seed) dan Tang dkk. (5 seed) yang melaporkan variansi. Selisih IoU Jiang dkk. (sekitar 0,028) hampir sebesar satu simpangan baku, sehingga tanpa uji berpasangan tidak dapat dibedakan dari derau. Selisih Tang dkk. atas Attention U-Net (F1 0,673 vs 0,645; IoU 0,507 vs 0,471) jauh lebih besar daripada simpangan seed 0,003, sehingga kemungkinan nyata untuk split tersebut, tetapi modelnya 57,6 juta parameter dan splitnya internal. Modul atensi batas tanpa target batas terawasi (Zhao dkk., Du dkk.) tidak dapat dipisahkan dari tambahan kapasitas dalam bukti yang terlihat. **Metrik batas tidak konsisten**: Boundary IoU ([Cheng dkk., CVPR 2021](https://openaccess.thecvf.com/content/CVPR2021/papers/Cheng_Boundary_IoU_Improving_Object-Centric_Image_Segmentation_Evaluation_CVPR_2021_paper.pdf)), Boundary-F1 pada berbagai toleransi, Boundary Dice, HD, HD95, dan ASSD semuanya muncul. HD95 Jiang dkk. (28,60) dan Tang dkk. (3,45 px) tidak sebanding karena dataset dan resolusi berbeda.

**RQ4: ketidakpastian.** Bukti spesifik longsor adalah satu preprint: TTA sedikit lebih baik daripada MC dropout dan aktivasi pra-ambang, dengan perbedaan AUC sering di bawah 0,02, tanpa seed, dan tanpa analisis batas ([Nagendra dkk.](https://arxiv.org/pdf/2311.11138v2)). Tolok ukur observasi bumi lebih luas menemukan deteksi galat per piksel terbatas, max-prob mengalahkan entropi, dan arsitektur lebih berpengaruh daripada metode ketidakpastian ([Rey dkk., arXiv 2510.19586](https://arxiv.org/html/2510.19586v1)). Contoh paling jelas ketidakpastian yang memandu refinement batas bersifat biomedis dan preprint: peningkatan Boundary Dice 0,3448 menjadi 0,3611 dengan ECE yang memburuk dari 0,0079 menjadi 0,0145, tanpa seed ([Kujur, arXiv 2609.12892](https://www.alphaxiv.org/abs/2609.12892.md)). Klaim penginderaan jauh Mestre & Malafarina (+2–3 poin IoU) berasal dari abstrak jurnal kecil tanpa data atau ambang yang disebutkan, sehingga berkepercayaan rendah ([WISERPUB](https://ojs.wiserpub.com/index.php/EST/article/view/10368)). **Tidak ditemukan studi telaah sejawat yang tereplikasi tentang refinement batas berpandu ketidakpastian untuk penginderaan jauh atau longsor**, dan tidak ada studi yang mengukur keandalan estimator pada piksel batas atau kelas jarang. Inferensi catatan: ketidakpastian terkonsentrasi di dekat batas secara konstruksi, sehingga apakah peta ketidakpastian menambah informasi di luar prior jarak-ke-batas belum teruji.

**RQ5: dataset, split, dan rigor.** Lihat Bagian 4.4 untuk keluarga protokol. Dari sembilan makalah empiris terkait L4S yang diverifikasi (A1, A2, A3, B2, C1, C2, C3, C4, D1 pada catatan L4S), hanya satu (Ahmad dkk.) yang melaporkan banyak proses dengan dispersi (10 proses, SD sekitar 0,2–0,5 F1), tidak ada uji signifikansi, dan tidak ada metrik batas. **Koreksi lintas catatan:** Tang dkk. (Sensors 2026) adalah studi L4S kesepuluh yang melaporkan lima seed dan Boundary-F1/HD95 tetapi pada split internal yang diproses, sehingga angka yang tepat adalah seed dengan dispersi 2 dari 10, uji signifikansi 0 dari 10, metrik batas pada L4S 1 dari 10. Sampel ini dari pencarian mesin web, bukan acak, sehingga proporsinya indikatif, bukan estimasi populasi. Makalah dengan F1 tertinggi memakai protokol paling longgar. Inkonsistensi internal umum: RMAU-Net (11 kesalahan), Burange dkk. (dua split tak cocok), Sener & Ergen (set Kaggle RGB berlabel L4S), makalah kompetisi (74,54 vs 73,07), dan makalah Prithvi (teks vs tabel).

**RQ6: celah dan trade-off.** Bukti ringan pada L4S 14-kanal tipis. ResU-Net (13,06 juta parameter, F1 74,04) hampir menyamai CTDNet (50,36 juta, F1 74,71) pada split acak 3.040/759 tanpa seed ([Chen dkk., Front. Earth Sci. 11:1182145](https://www.frontiersin.org/journals/earth-science/articles/10.3389/feart.2023.1182145/full)). Pemilihan 8 kanal menurunkan 61,0 menjadi 57,8 GFLOPs dan menaikkan FPS dari 80,4 menjadi 119,8 pada F1 setara (78,02±0,32 vs 77,72±0,35) ([Ahmad dkk., Front. Remote Sens. 7:1877713](https://www.frontiersin.org/journals/remote-sensing/articles/10.3389/frsen.2026.1877713/pdf)). Satu-satunya model sub-1 juta parameter (LandslideSegNet, 648.457) dilatih pada set RGB Kaggle yang bukan L4S ([Sener & Ergen](https://link.springer.com/article/10.1007/s12145-024-01434-z)). Model fondasi (satu preprint, seed tunggal): Prithvi-EO-2.0-300M mengungguli U-Net sekitar 1 poin F1 pada 6 kanal (60,70 vs 59,66), model 600M lebih buruk (58,56), dan fine-tuning penuh 14 kanal mencapai F1 65,42 pada protokol resmi, dengan keunggulan terjelas pada label langka dan transfer lintas domain, dengan biaya 300–600 juta parameter ([Li dkk., arXiv 2511.04474](https://arxiv.org/html/2511.04474v1)). Pilihan kanal dapat menggeser hasil lebih besar daripada arsitektur: U-Net dengan 14 kanal mencapai F1 46,42 vs 59,66 dengan 6 kanal. Tidak ditemukan studi SAM atau model fondasi lain pada L4S, dan tidak ada kuantifikasi noise label batas longsor; asumsi bahwa noise batas spasial berkorelasi hanya didukung bukti umum non-longsor ([Yao dkk., arXiv 2308.02498](https://arxiv.org/pdf/2308.02498); [Kimhi dkk., arXiv 2406.10891](https://arxiv.org/html/2406.10891v3)).

### 4.4 Perbandingan keluarga protokol L4S

Angka antar-keluarga **tidak dapat dibandingkan**. Selisih F1 84 (split acak) vs 60 (test resmi) untuk keluarga U-Net serupa mencerminkan protokol, bukan model; pergeseran wilayah sebagai penyebab penurunan adalah inferensi yang tidak diuji ablation dalam makalah mana pun yang dibaca. Dataset: empat wilayah latih (Iburi, Kodagu, Gorkha/Rasuwa, Taiwan/Taitung), validasi dan uji dari lokasi lain; label uji tidak dipublikasikan ([Zenodo](https://zenodo.org/records/10463239)).

**Tabel 4. Keluarga protokol L4S** (F1 kelas longsor, persen; hanya angka terverifikasi)

| Keluarga | Definisi | Studi dan hasil terverifikasi | Seed | Kebocoran spasial | Catatan |
|---|---|---|---|---|---|
| A. Test resmi tersembunyi (800 patch) | Label uji dari server kompetisi | U-Net penyelenggara: test 59,92 (val 57,82). Pemenang 1 (Kingdrone, ensemble Swin+EfficientNetV2+SegFormer): test 74,54, val 80,41. Hadiah khusus Sklgp: 71,29. Seek (peringkat 2): F1 uji tidak pernah dinyatakan. Peringkat 3 (Tanmlh): 73,5 (tidak jelas val atau test) ([arXiv 2209.02556](https://arxiv.org/pdf/2209.02556)). Prithvi-300M 6 kanal 60,70; U-Net 6 kanal 59,66; U-Net 14 kanal 46,42; Prithvi-300M 14 kanal fine-tune penuh 65,42 ([arXiv 2511.04474](https://arxiv.org/html/2511.04474v1)) | tidak berlaku (kompetisi); satu proses (Prithvi) | situs uji berbeda dari latih secara desain | Makalah Prithvi menyatakan "test set L4S" tetapi tidak jelas apakah skor dari server atau label yang dirilis |
| B. Split kuartal (kuartal pertama tiap area latih, sisanya uji) | 959 latih / 2.840 uji | Ahmad dkk.: U-Net++ (ResNet-50) 8 kanal 78,02±0,32; 14 kanal 77,72±0,35; 30 kanal 77,30±0,46; DeepLabV3+ 74,90±0,41 (14 kanal) ([arXiv 2605.09746](https://arxiv.org/html/2605.09746v1)) | 10 | tidak dibahas; validasi dalam 80/20 tidak terpisah spasial | **Protokol ambigu:** halaman menyebut kuartal dan partisi uji resmi, tanpa menyebut mana yang dipakai Tabel 2. Angka dari makalah dataset sendiri tidak diverifikasi ulang dan tidak dipakai di sini |
| C. Split ulang acak dari patch berlabel | Acak | CTDNet 74,71 (50,36 juta); ResU-Net 74,04 (13,06 juta) ([Chen dkk.](https://www.frontiersin.org/journals/earth-science/articles/10.3389/feart.2023.1182145/full)); CV 5-fold 84,07, mIoU 76,07 ([Le dkk., arXiv 2312.16717](https://arxiv.org/html/2312.16717v1), venue belum terkonfirmasi); RMAU-Net 76,90 (Tabel XI) vs 74,63 (Tabel IX/X) ([arXiv 2507.11143](https://arxiv.org/html/2507.11143v1)); ResNet34-U-Net 74,70 ([Burange dkk., arXiv 2507.01123](https://arxiv.org/html/2507.01123v2)) | tidak dinyatakan atau satu proses | tidak dibahas | RMAU-Net: 11 inkonsistensi dan ambang disapu 0,4–0,99 tanpa pernyataan data pemilih; Burange: dua split bertentangan |
| D. Split internal terproses | 6.342 latih / 942 validasi | Tang dkk.: F1 0,673±0,003 (5 seed); label uji publik tidak ada, ambang dipilih pada validasi yang sama ([MDPI](https://www.mdpi.com/1424-8220/26/13/4146)) | 5 | tidak dibahas | Bukan dapat dibandingkan dengan keluarga lain; jumlah patch melampaui 3.799 (asal tidak dijelaskan dalam catatan) |
| E. Tidak L4S atau tidak dapat ditentukan | Berlabel L4S tetapi data atau split lain | Sener & Ergen: mIoU 73,65 (bukan IoU positif), Dice 66,46, pada 1.385 citra RGB Kaggle 256×256 ([Springer](https://link.springer.com/article/10.1007/s12145-024-01434-z)). Sci. Rep. 2024 UNet-Pyramid dan Islam dkk. (CMC 2026): UNVERIFIED, angka tidak dipakai | | | Islam dkk. menyebut "split resmi" padahal label uji tidak publik |

Dataset longsor lain yang muncul sebagai konteks: CAS Landslide Dataset (20.865 ubin RGB 512×512, split acak 7:3 per subset tanpa pembahasan kebocoran; [Xu dkk., Sci. Data 11:12](https://www.nature.com/articles/s41597-023-02847-z)) dan LMHLD (25.365 patch, 70/20/10; [arXiv 2502.19866](https://arxiv.org/pdf/2502.19866)); L4S hanya muncul sebagai baris metadata pada LMHLD tanpa hasil.

### 4.5 Penggunaan superpiksel/OBIA pada L4S

**Tidak ditemukan penggunaan superpiksel atau OBIA terpublikasi dan terverifikasi dalam model yang dievaluasi pada L4S.** Satu kandidat (Sci. Rep. 2024, UNet-Pyramid dengan fitur OBIA, mengklaim F1 87 di abstrak) tidak konsisten secara internal (mengklaim split resmi tetapi mendeskripsikan 80/10/10 dan resize 256×256) dan berstatus UNVERIFIED, sehingga angkanya tidak dipakai ([Nature](https://www.nature.com/articles/s41598-024-79266-6)). Query tertarget "superpixel OR object-based landslide deep learning Landslide4Sense" hanya mengembalikan makalah dataset dan kompetisi serta beberapa preprint tanpa komponen superpiksel. Ketiadaan dalam satu query terarah dengan cakupan terbatas bukan bukti ketiadaan. Pertimbangan penting: label L4S dibuat dengan alur OBIA (selisih citra, segmentasi multiresolusi, ambang aturan) diikuti koreksi manual ([arXiv 2206.00515](https://ar5iv.labs.arxiv.org/html/2206.00515); dibawa dari catatan lama, tidak dicek ulang), sehingga ada kemungkinan sirkularitas bagi metode berbasis objek. Ini inferensi, bukan hasil terukur.

### 4.6 Penilaian kualitas: pengamatan indikatif

Rubrik Q1–Q9 belum diterapkan secara formal. Pengamatan indikatif dari catatan:

| Butir rubrik | Pengamatan |
|---|---|
| Q1 Kebocoran dan split | Split acak tanpa pembahasan kebocoran pada CTDNet, RMAU-Net, Le dkk., CAS, LMHLD; ambang dipilih tidak jelas pada RMAU-Net dan Tang dkk. |
| Q3 Baseline | Hibrida OBIA longsor diukur terhadap ResU-Net polos; tidak ada perbandingan terverifikasi terhadap SegFormer, Swin, atau model fondasi pada data yang sama |
| Q4 Seed dan variansi | 2 dari 10 studi L4S (Ahmad, Tang); lainnya satu proses atau tidak dinyatakan |
| Q5 Metrik batas | 1 dari 10 pada L4S (Tang, split internal); MSCG-Net melaporkan Boundary IoU pada Bijie dan GVLM tetapi halaman terpotong dan UNVERIFIED |
| Q6 Ablation | Jiang dkk. tanpa ablasi komponen; SDNF tanpa ablasi modul superpiksel; Tang dkk. memiliki ablasi SDF/HD95 dan hard-negative |
| Q7 Reprodusibilitas | Banyak preprint dengan inkonsistensi internal |
| Q8 Dokumentasi OBIA | Parameter skala dituning manual (misalnya skala 60 dan 30 pada Li & Stein; SLICO lebih baik dari SLIC pada longsor kecil tersebar menurut Hashiba & Sonobe, tanpa metrik) |
| Q9 Validitas dan ancaman | Tidak ada kuantifikasi noise label batas longsor; umum non-longsor saja |

Studi dengan inkonsistensi internal terdokumentasi (RMAU-Net, Burange dkk., Jiang dkk., SDNF, Islam dkk., dan makalah Prithvi pada beberapa tabel) dicatat tetapi tidak dikeluarkan, sesuai saran K&C untuk tidak membobot hasil dengan skor kualitas.

### 4.7 Koreksi terhadap catatan sebelumnya (agar tidak merambat)

Koreksi berikut berlaku atas catatan dan penilaian awal; **catatan baru yang berlaku jika bertentangan**.

| Item | Tertulis sebelumnya | Koreksi |
|---|---|---|
| "Prithvi-EO-2.0-14B" | Model 14 miliar parameter dengan adaptor U-Net | "14B" pada arXiv 2511.04474 berarti **14 kanal masukan**; modelnya Prithvi-300M (300 juta parameter). Hasil terbaik: F1 65,42, mIoU 73,62 dengan 14 kanal, adaptor U-Net, fine-tuning penuh ([arXiv](https://arxiv.org/html/2511.04474v1)). Kalimat "model 14 miliar parameter" dalam penilaian awal harus diabaikan |
| LandslideSegNet 73,65 | IoU kelas positif | **mIoU**; Dice kelas positif 66,46; data adalah 1.385 citra RGB set Kaggle "landslide-divided", bukan L4S 14 kanal ([Springer](https://link.springer.com/article/10.1007/s12145-024-01434-z)) |
| Reduksi Hausdorff | 18–45% | Hitung ulang dari Tabel I sumber menghasilkan sekitar **16–46%** lintas loss dan dataset ([arXiv 1904.10030](https://arxiv.org/abs/1904.10030)) |
| Waktu SSNdeep | 101 ms | 101 ms adalah konfigurasi paling lambat (v=10, k=20); konfigurasi lain 71–90 ms; SLIC CPU 350 ms, GSLICR GPU 10 ms (1000 superpiksel, 512×1024) ([arXiv 1807.10174](https://arxiv.org/pdf/1807.10174)) |
| Skor pemenang kompetisi | 74,54 | Test 74,54, tetapi kesimpulan makalah menyebut 73,07 sebagai F1 tertinggi; teks dan gambar tidak sepakat soal papan peringkat mana yang dimiliki 73,07. F1 uji peringkat 2 (Seek) tidak pernah dinyatakan. Pakai kisaran dan catat inkonsistensi ([arXiv 2209.02556](https://arxiv.org/pdf/2209.02556)) |
| Jiang dkk. 2026 (Remote Sens. 18(18):3220) | Dipakai sebagai bukti boundary head | Terdapat inkonsistensi: lima vs tujuh model; Gated-SCNN tidak ada dalam daftar model padahal dibandingkan; "significantly" tanpa uji terlihat; tidak ada ablasi komponen; tidak ada pembahasan noise label; target batas langsung dari topeng manusia. Jangan campur dengan Jiang, Ma, Mei (NHESS 2026), yaitu tinjauan berbeda |
| Protokol Ahmad dkk. | Murni split kuartal | Halaman menyebut kuartal dan partisi uji resmi terpisah tanpa menyatakan mana yang dilaporkan di Tabel 2 |
| Nama lokasi L4S | Rasuwa | Halaman arXiv 2206.00515 menyebut Iburi, Kodagu, Gorkha, Taiwan; kompetisi menyebut Iburi-Tobu, Kodagu, Rasuwa, Taitung. Gorkha dan Rasuwa sama-sama distrik di Nepal; periksa teks makalah |
| Jumlah patch L4S | | 3.799+245+800 = 4.844 (Li dkk.) |
| Tema hibrida | Dipakai seolah cakupan memadai | Hanya **11** studi, bukan 25–40; klasifikasi strategi bersandar pada abstrak |
| Tema L4S | Dipakai seolah cakupan memadai | Hanya sekitar **14** studi dengan data terekstraksi; sekitar 14 petunjuk belum terbaca |
| Pernyataan "0 dari 9 metrik batas pada L4S" | | Tang dkk. (Sensors 2026) melaporkannya pada split internal; angka menjadi 1 dari 10 |
| Burange dkk. | Tanpa penulis | Penulis: Burange, Shinde, Mutyalwar (arXiv 2507.01123); OBIA hanya dalam alur anotasi dan "hibrida" adalah encoder-decoder biasa |
| Angka tidak terverifikasi ulang | Dipakai di penilaian awal | Angka Gated-SCNN (mIoU 80,8 vs 78,8; boundary F +3,9 pada 3 px), SegFix, PointRend, Schuurmans, dan F1 ResU-Net makalah dataset L4S **tidak terverifikasi ulang**; tidak dipakai sebagai temuan di sini |

## 5. Pembahasan

### 5.1 Celah riset

Pertama, **tidak ditemukan preseden langsung** untuk model yang menggabungkan unit superpiksel/segmen dengan gerbang berpandu ketidakpastian untuk segmentasi longsor. Superpiksel dapat dibuat terdiferensiasi, pooling superpiksel dan token superpiksel ada, dan routing berdasar ketidakpastian ada di PointRend, tetapi gabungan ketiganya tidak ada dalam himpunan terverifikasi. Pernyataan ini terbatas pada apa yang dapat dijangkau pencarian terbuka (tanpa Scopus, WoS, IEEE Xplore, ScienceDirect, dan tanpa teks lengkap ESPNet, SAGNN, SFCT-Net yang mungkin memuat gerbang), sehingga tidak dapat dibaca sebagai klaim kebaruan.

Kedua, hibrida OBIA longsor diukur terhadap baseline lemah. Peningkatan terkuat (presisi 61,29% ke 73,14%) berasal dari ResU-Net polos dan sebagian besar disumbang aturan rasio panjang–lebar yang membuang dasar sungai ([Ghorbanzadeh dkk. 2022](https://link.springer.com/article/10.1007/S10346-021-01843-X)); efeknya terkonsentrasi pada presisi. Sementara itu pemenang kompetisi mencapai F1 73–75 tanpa OBIA. Pada data yang berbeda, pembanding berbasis-objek tidak otomatis lebih baik: U-Net (MCC 0,495) mengungguli ANN berbasis unit lereng terbaik (MCC 0,472) ([Prakash dkk., Remote Sens. 12(3):346](https://doaj.org/article/0574c00606b54dd6b6a8458daf0a4f8c)).

Ketiga, fragmentasi protokol L4S (Bagian 4.4) membuat perbandingan lintas makalah tidak bermakna tanpa penyamaan split dan kanal. Keempat, pelaporan multi-seed, uji signifikansi, dan metrik batas langka. Kelima, **tidak ada kuantifikasi noise label batas** untuk inventaris longsor, padahal target batas (selisih dilatasi–erosi topeng pada Jiang dkk.; SDF pada Tang dkk.) diturunkan dari topeng yang sama dan mewarisi biasnya. Model noise dilatasi/erosi berbias dari Yao dkk. dapat ditransfer sebagai protokol simulasi, tetapi belum dipakai pada data longsor mana pun dalam yang ditemukan.

### 5.2 Implikasi untuk HAPO-Net

Pencarian ini tidak mendukung klaim kebaruan untuk "hibrida" atau "boundary-aware" secara umum: keduanya padat pendahulu, termasuk di L4S (Tang dkk.). Sudut yang dapat dipertahankan adalah hipotesis sempit dan dapat difalsifikasi bahwa ketidakpastian batas adalah sinyal yang baik untuk memutuskan seberapa besar informasi objek dipercaya, di dalam model ringan dan dengan evaluasi yang tahan noise label. Hipotesis itu harus divalidasi, bukan diasumsikan: bukti terverifikasi menunjukkan estimator sederhana (max-prob, entropi, variansi TTA) kompetitif dengan MC dropout dan ensemble, perbedaan kecil dan satu proses, dan tidak ada yang diukur pada piksel batas atau kelas langka.

Implikasi praktis lain: klaim "ringan" paling kuat dibandingkan dengan ResU-Net 13,06 juta parameter (split acak) atau dengan hasil Ahmad dkk. (57,8–61,0 GFLOPs) sebagai pembanding jujur. Perbandingan resmi memiliki U-Net 59,92 (penyelenggara) dan Prithvi-300M 60,70 (6 kanal) atau 65,42 (14 kanal, fine-tune penuh) sebagai titik acuan non-ensemble. Karena satu-satunya studi terbuka dengan lima seed dan metrik batas pada L4S bermodel 57,6 juta parameter pada split internal, ruang untuk model kecil dengan protokol terdokumentasi masih terbuka, tetapi ini juga harus dibaca bersama keterbatasan cakupan. Setiap pembanding ke Prithvi harus menyamakan jumlah kanal, karena pilihan kanal sendiri menggeser F1 lebih dari 13 poin pada U-Net.

### 5.3 Desain ablation HAPO-Net yang diturunkan dari celah

Desain di bawah adalah **usulan penulis** berdasarkan celah di atas, bukan standar komunitas.

| Pertanyaan yang dijawab | Perbandingan | Kriteria gugurnya klaim |
|---|---|---|
| Apakah gain berasal dari fusi, bukan parameter? | Backbone sama + blok tambahan berparameter setara tanpa masukan superpiksel | Blok setara menyamai model penuh |
| Apakah partisi objek bermakna? | SLIC beberapa skala vs partisi grid acak berukuran sama vs label superpiksel diacak (SSN memisahkan sumber superpiksel di dalam modul tetap; [Jampani dkk.](https://arxiv.org/pdf/1807.10174)) | Gain tetap pada grid acak atau label teracak |
| Apakah adaptif lebih baik daripada tetap? | Penjumlahan berbobot tetap, konkatenasi, pooling rata-rata vs gerbang belajar dari fitur tanpa ketidakpastian vs ambang ketidakpastian keras | Gerbang adaptif tidak melampaui fusi tetap melebihi simpangan seed |
| Apakah ketidakpastian benar-benar bekerja? | Gerbang acak dengan sparsitas sama; peta ketidakpastian diacak atau dibalik saat uji; beberapa estimator (entropi, margin, max-prob, kepala galat belajar) | Gerbang acak atau terbalik menyamai model penuh |
| Apakah OBIA masih membantu terhadap pembanding modern? | ResU-Net, segmenter transformer, CRF/morfologi pasca-proses, aturan OBIA ala Ghorbanzadeh, satu pembanding gaya PointRend/Gated-SCNN | Keunggulan hilang terhadap pembanding kuat |
| Apakah kontribusi sadar-batas terpisah dari kontribusi fusi? | Ablasi bergantian boundary head/loss dan gerbang | Efek tidak aditif atau salah satu tidak berkontribusi |
| Robustness label | Perturbasi batas topeng (dilatasi/erosi berbias) sebagai simulasi noise; metrik bertoleransi | Keunggulan batas hilang di bawah noise |

Protokol evaluasi yang diturunkan dari celah RQ5: tetapkan split sebelum tuning; pilih ambang di fold validasi; laporkan test resmi bila server masih menerima kiriman (status 2026 belum diverifikasi), ditambah split kuartal dan leave-one-region-out sebagai proksi lintas wilayah; minimal lima seed dengan rerata, SD, dan uji berpasangan; F1/IoU/presisi/recall kelas longsor, Boundary IoU dan Boundary-F1 pada toleransi 1–3 px, HD95, serta analisis berstrata menurut ukuran longsor dan wilayah; dan parameter, GFLOPs, latensi, serta waktu prapemrosesan SLIC. Studi kelayakan SLIC (leakage superpiksel per skala dan per citra) tetap menjadi titik putus pertama.

## 6. Keterbatasan

1. **Bukan SLR PRISMA penuh.** Scopus, Web of Science, IEEE Xplore, dan ScienceDirect tidak dapat dicari; string Boolean tidak dijalankan; tidak ada deduplikasi, penyaringan ganda, atau kappa. Hitungan Bagian 4.1 adalah apa yang dilakukan, bukan diagram PRISMA.
2. **Cakupan di bawah target.** Target 25–40 (hibrida, superpiksel, batas) dan 30–45 (L4S) tidak tercapai; hanya 11 studi hibrida dan sekitar 14 studi L4S yang diekstrak. Kandidat tambahan tidak terbaca (Lampiran F).
3. **Verifikasi dangkal.** Sebagian besar verifikasi hanya tingkat abstrak atau ringkasan halaman; tidak ada teks lengkap hibrida yang dibaca. Studi UNVERIFIED atau yang dikoreksi tidak dipakai sebagai temuan numerik.
4. **Bias.** Satu mesin pencari, bahasa Inggris saja, kecenderungan ke venue terbuka (MDPI, arXiv); banyak preprint tanpa telaah sejawat; hasil negatif jarang terbit; bias seleksi oleh satu peneliti.
5. **Tidak ada penilaian kualitas formal**, dan rubrik adalah rancangan penulis yang belum dipilot.
6. **Hitungan ringkasan catatan tidak konsisten** (Bagian 4.1) sehingga tidak ada total terdeduplikasi.
7. **Hasil pencarian negatif** (tidak ada preseden superpiksel+gerbang+longsor; tidak ada superpiksel pada L4S; tidak ada kuantifikasi noise label) adalah ketiadaan dalam pencarian terbatas, bukan bukti ketiadaan.
8. **Pencarian oleh alat AI** harus dideklarasikan sebagai sumber tersendiri; setiap referensi harus dicek DOI-nya karena model bahasa dapat mengarang sitasi, dan beberapa venue dalam daftar pustaka ditandai belum terkonfirmasi.
9. Kemungkinan pembaruan: ruang lingkup bergerak cepat (banyak makalah 2026); pencarian harus diulang menjelang pengiriman.

## 7. Kesimpulan

Pencarian terbuka ini menghasilkan peta awal yang jujur: komponen HAPO-Net (superpiksel terdiferensiasi, routing berpandu ketidakpastian, supervisi batas, model ringan) masing-masing punya pendahulu, sedangkan kombinasinya tidak ditemukan dalam himpunan terverifikasi. Nilai ilmiah yang paling dapat dipertahankan bukan klaim kebaruan, melainkan rancangan ablation yang memisahkan fusi, partisi, ketidakpastian, dan batas, dievaluasi dengan multi-seed, metrik batas bertoleransi, dan protokol L4S yang dinyatakan eksplisit. Hasil negatif dari ablation yang jujur tetap menjadi temuan yang sah untuk disertasi.

Langkah berikutnya dari draf ini: jalankan string S1–S8 pada Scopus, WoS, dan IEEE Xplore; isi templat alur; baca teks lengkap petunjuk prioritas (ESPNet, SAGNN, SFCT-Net, DFG-Net, LandslideNet, arXiv 2312.16717, tinjauan NHESS penuh); periksa tinjauan GEOBIA+DL yang sudah ada agar tidak menduplikasi; terapkan rubrik; dan baru kemudian merumuskan kata "novel" di naskah.

---

## Daftar pustaka

Hanya rujukan yang muncul pada catatan dengan detail yang tercantum. "Venue belum terkonfirmasi" berarti halaman sumber tidak menyatakan venue. DOI hanya dicantumkan bila ada pada catatan.

**Metodologi**
- Page MJ, McKenzie JE, Bossuyt PM, dkk. 2021. PRISMA 2020 statement. BMJ 372:n71. DOI 10.1136/bmj.n71. https://pmc.ncbi.nlm.nih.gov/articles/PMC8005924/
- Rethlefsen ML, Kirtley S, Waffenschmidt S, dkk. 2021. PRISMA-S. Systematic Reviews 10:39. DOI 10.1186/s13643-020-01542-z. https://digital.library.adelaide.edu.au/items/7ae9b795-a6e3-42cb-9977-61205035f14d/full
- Kitchenham B, Charters S. 2007. Guidelines for performing systematic literature reviews in software engineering. EBSE-2007-01, v2.3. https://gsort.ifba.edu.br/dl175
- Wohlin C. 2014. Guidelines for snowballing in systematic literature studies. EASE 2014. DOI 10.1145/2601248.2601268.
- Holst D, Moenck K, Koch J, Schmedemann O, Schüppstuhl T. 2025. PRISMA-trAIce (belum divalidasi). JMIR AI 4:e80247. DOI 10.2196/80247. https://pmc.ncbi.nlm.nih.gov/articles/PMC12694947
- Pineau J, dkk. 2021. Improving reproducibility in ML research. JMLR 22(164). https://jmlr.org/papers/v22/20-303.html (butir daftar periksa tidak diambil)
- Kapoor S, Narayanan A. Leakage and the reproducibility crisis in ML-based science. arXiv 2207.07048; versi jurnal Patterns 2023 tidak terverifikasi. https://arxiv.org/abs/2207.07048v1
- Gusenbauer M, Haddaway NR. Research Synthesis Methods. DOI 10.1002/jrsm.1378. https://www.sei.org/publications/academic-search-suitablesystematic-reviews-analyses-google-scholar-pubmed/
- Teke A, Kavzoğlu T. 2024. Springer. DOI 10.1007/978-3-031-56591-5_6. https://acikerisim.gtu.edu.tr/items/ee9bf33f-b1e9-4b7e-a527-525d5196a165/full

**Tinjauan**
- Akosah S, Gratchev I, Kim D-H, Ohn S-Y. 2024. Remote Sensing 16(16):2947. DOI 10.3390/rs16162947. https://www.mdpi.com/2072-4292/16/16/2947
- Jiang, Ma, Mei. 2026. Review article: DL for potential landslide identification. NHESS 26:487–529. https://nhess.copernicus.org/articles/26/487/2026/ (teks terpotong; inisial penulis tidak diambil)
- Zhang Q, Wang T. 2024. Remote Sensing 16(8):1344. DOI 10.3390/rs16081344. https://www.mdpi.com/2072-4292/16/8/1344
- Ma dkk. 2024. Deep Learning Meets OBIA. arXiv 2408.01607 (venue akhir belum terkonfirmasi). https://arxiv.org/abs/2408.01607
- Ma L, Liu Y, Zhang X, Ye Y, dkk. 2019. DL in remote sensing: meta-analysis. ISPRS JPRS 152:166–177 (daftar penulis pada halaman sumber tidak konsisten).
- Barcelos dkk. 2024. Review and taxonomy of superpixel segmentation. arXiv 2409.19179 (venue belum terkonfirmasi). https://arxiv.org/abs/2409.19179

**Benchmark dan studi L4S**
- Ghorbanzadeh O, Xu Y, Ghamisi P, Kopp M, Kreil D. 2022. Landslide4Sense. arXiv 2206.00515; DOI 10.1109/TGRS.2022.3215209. https://arxiv.org/abs/2206.00515
- Ghorbanzadeh O, dkk. 2022. Landslide4Sense 2022 competition outcome. arXiv 2209.02556 (tanpa venue telaah sejawat). https://arxiv.org/abs/2209.02556
- Li dkk. 2025. Prithvi-EO-2.0 untuk longsor. arXiv 2511.04474 (preprint). https://arxiv.org/html/2511.04474v1
- Ahmad, Karakus, Rosin. 2026. Front. Remote Sens. 7:1877713. DOI 10.3389/frsen.2026.1877713. https://www.frontiersin.org/journals/remote-sensing/articles/10.3389/frsen.2026.1877713/pdf (juga arXiv 2605.09746)
- Chen dkk. 2023. CTDNet. Front. Earth Sci. 11:1182145. DOI 10.3389/feart.2023.1182145.
- Le, Pham, Lampert, Schlögl, Schindler. arXiv 2312.16717 (venue belum terkonfirmasi).
- Pham dkk. RMAU-Net. arXiv 2507.11143 (preprint).
- Burange, Shinde, Mutyalwar. arXiv 2507.01123 (preprint).
- Sener, Ergen. 2024. LandslideSegNet. Earth Sci. Inform. 17(5):3963–3977. https://link.springer.com/article/10.1007/s12145-024-01434-z
- Islam dkk. 2026. Comput. Mater. Contin. 86(3). DOI 10.32604/cmc.2025.072550 (UNVERIFIED untuk angka).
- Sci. Rep. 2024, UNet-Pyramid. DOI-nya tidak dicatat; https://www.nature.com/articles/s41598-024-79266-6 (UNVERIFIED; penulis tidak tercatat).
- Xu dkk. 2024. CAS Landslide Dataset. Sci. Data 11:12. https://www.nature.com/articles/s41597-023-02847-z
- Liu dkk. LMHLD. arXiv 2502.19866 (preprint).
- Yang dkk. 2025. MSCG-Net. Appl. Sci. 15(18):10063 (UNVERIFIED).
- Yang dkk. 2025. SAMLS. Landslides 22:471–483 (UNVERIFIED, tingkat abstrak).
- Ghorbanzadeh dkk. 2019. Remote Sens. 11(2):196. DOI 10.3390/RS11020196.

**Hibrida OBIA dan superpiksel**
- Ghorbanzadeh dkk. 2022. Landslides 19(4):929–939. https://link.springer.com/article/10.1007/S10346-021-01843-X
- Lu dkk. 2020. Remote Sens. 12(5):752. https://www.mdpi.com/2072-4292/12/5/752
- Zhang dkk. 2018. RSE 216:57–70.
- Li, Stein. 2020. Remote Sens. 12(24):4158.
- Huang dkk. 2022. Remote Sens. 14(12):2907. Diao dkk. 2024. Remote Sens. 16(6). Wang, Nie, Geng. 2024. IEEE JSTARS 17:3727–3741.
- Leonhardt, Gall, Roscher. arXiv 2509.15868 (preprint). de Carvalho dkk. arXiv 2605.00256 (preprint).
- Prakash N, Manconi A, Loew S. 2020. Remote Sens. 12(3):346.
- Hashiba, Sonobe. 2020. ISPRS Arch. XLIII-B3:1213.
- Jampani V, Sun D, Liu M-Y, Yang M-H, Kautz J. 2018. Superpixel Sampling Networks. ECCV. arXiv 1807.10174.
- Chen dkk. 2020. SPMF-Net. Remote Sens. 12(6):1049.
- Liu dkk. 2023. SDNF. Remote Sens. 15(2):519. Ye dkk. 2024. ESPNet. Remote Sens. 16(20):3805. DOI 10.3390/rs16203805.
- Diao dkk. 2022. SAGNN. Remote Sens. 14(2):305. Yang, Zhang. 2024. DFGCN. Sensors 24(14):4760.
- Zhu dkk. 2023. Superpixel Transformers. arXiv 2309.16889 (preprint). Schuurmans dkk. 2018. arXiv 1806.02705.
- Li dkk. 2025. DEP-UNet. Sci. Rep. 15:11852.

**Sadar-batas dan ketidakpastian**
- Jiang dkk. 2026. Remote Sens. 18(18):3220. DOI 10.3390/rs18183220.
- Tang dkk. 2026. Sensors 26(13):4146. DOI 10.3390/s26134146.
- Zhao dkk. 2025. Remote Sens. 17(6):995. DOI 10.3390/rs17060995.
- Du dkk. 2026. GCF-Net. Remote Sens. 18(4):635. DOI 10.3390/rs18040635.
- Karimi, Salcudean. arXiv 1904.10030 (venue TMI 2020 tidak terverifikasi).
- Takikawa dkk. Gated-SCNN. arXiv 1907.05740. Kirillov dkk. PointRend. arXiv 1912.08193. Cheng dkk. Boundary IoU. CVPR 2021 (halaman CVF).
- Nagendra, Shen, Kifer. arXiv 2311.11138 (tanpa venue). Rey dkk. arXiv 2510.19586. Kujur. arXiv 2609.12892 (preprint). Yao dkk. arXiv 2308.02498. Kimhi dkk. arXiv 2406.10891.
- Mestre, Malafarina. 2026. Eng. Sci. Technol. 8(1):51–62 (kepercayaan rendah).

---

## Lampiran A. Rubrik penilaian kualitas (rancangan penulis)

Skor tiap butir 0 = tidak terpenuhi, 1 = sebagian, 2 = terpenuhi; maksimum 18. Seluruh rubrik adalah **rancangan penulis (OWN DESIGN)**; kolom dasar hanya menunjuk landasan konseptual. Tidak ada alat risiko-bias tervalidasi untuk makalah metode segmentasi longsor. Pilot pada 5 makalah sebelum dipakai. Gunakan pita (0–6 rendah, 7–12 sedang, 13–18 tinggi; ambang rancangan penulis) hanya untuk analisis sensitivitas, tidak untuk mengeluarkan studi dan tidak untuk membobot hasil (K&C).

| # | Butir | Kriteria skor 2 | Dasar |
|---|---|---|---|
| Q1 | Rigor split dan kontrol kebocoran | Split dijelaskan; tidak ada tumpang-tindih patch atau kebocoran kejadian/spasial; uji dipakai sekali; statistik normalisasi dari data latih saja | Kekhawatiran kebocoran (Kapoor & Narayanan); butir sendiri rancangan penulis |
| Q2 | Transparansi dataset dan label | Dataset publik bernama atau data dijelaskan; sumber dan kualitas label dinyatakan; split dapat direproduksi | Konsep ketersediaan data (Pineau); redaksi rancangan penulis |
| Q3 | Kekuatan dan keadilan baseline | Minimal 2 baseline relevan (keluarga U-Net/ResU-Net ditambah atensi/Transformer atau OBIA) dilatih dengan protokol sama dan upaya tuning sebanding | Rancangan penulis; dimotivasi temuan Teke & Kavzoğlu (64,32% studi memakai setelan bawaan) |
| Q4 | Variansi dan seed | Banyak proses/fold dengan rerata±SD atau CI, atau pernyataan eksplisit satu proses | Konsep pelaporan (Pineau); skor rancangan penulis |
| Q5 | Kecukupan metrik untuk segmentasi tak seimbang | IoU/F1 kelas longsor (bukan hanya akurasi keseluruhan), dan metrik batas bila ada klaim batas | Rancangan penulis |
| Q6 | Ablasi komponen yang diklaim | Setiap modul yang diklaim diisolasi ablasi | Rancangan penulis |
| Q7 | Artefak reprodusibilitas | Kode/bobot publik; hiperparameter, perangkat keras, versi framework dilaporkan | Konsep daftar periksa Pineau; skor rancangan penulis |
| Q8 | Dokumentasi langkah OBIA/segmentasi | Algoritma, parameter (skala, kekompakan, jumlah segmen), kanal masukan, cara fitur objek masuk jaringan, dan uji sensitivitas parameter | Rancangan penulis (khusus SLR ini) |
| Q9 | Validitas kesimpulan dan ancaman | Batas dan generalisasi (lintas wilayah, lintas sensor) dibahas atau diuji; klaim konsisten dengan bukti | K&C (dimensi kesimpulan); redaksi rancangan penulis |

## Lampiran B. String pencarian (belum dijalankan dan belum diuji)

Sintaks Scopus; untuk WoS ganti `TITLE-ABS-KEY(` dengan `TS=(` dan periksa operator kedekatan (W/n vs NEAR/n). IEEE Xplore dan ScienceDirect memiliki batas panjang dan sintaks yang berbeda sehingga perlu disesuaikan. Seluruh string adalah **rancangan penulis**.

- **S1 (inti: longsor + segmentasi + DL):**
  `TITLE-ABS-KEY(("landslide*" OR "landslip*" OR "slope failure*" OR "mass movement*") AND ("semantic segmentation" OR "image segmentation" OR "pixel-wise" OR "pixel-level" OR "landslide detection" OR "landslide mapping" OR "landslide extraction") AND ("deep learning" OR "convolutional neural network*" OR CNN OR "U-Net" OR "Transformer*" OR "neural network*"))`
- **S2 (OBIA/GEOBIA/superpiksel + longsor):**
  `TITLE-ABS-KEY(("landslide*" OR "slope failure*") AND ("object-based" OR OBIA OR GEOBIA OR "object based image analysis" OR "geographic object-based" OR "superpixel*" OR "super-pixel*" OR "segment-based" OR "region-based" OR SLIC OR "multiresolution segmentation"))`
- **S3 (CNN hibrida + berbasis objek):**
  `TITLE-ABS-KEY(("object-based" OR OBIA OR GEOBIA OR "superpixel*" OR "segment-based") AND ("deep learning" OR CNN OR "convolutional neural network*" OR "U-Net") AND ("landslide*" OR "geohazard*" OR "natural hazard*" OR "land cover" OR "remote sensing") AND (hybrid OR integrat* OR fusion OR combin* OR "pixel-object" OR "pixel and object"))`
- **S4 (batas/tepi):**
  `TITLE-ABS-KEY(("landslide*" OR "slope failure*") AND ("boundary-aware" OR "boundary aware" OR "edge-aware" OR "edge aware" OR "boundary refinement" OR "boundary loss" OR "edge detection" OR "contour*" OR "boundary-guided" OR "edge-guided" OR "boundary delineation") AND ("segmentation" OR "detection" OR "mapping"))`
- **S5 (ketidakpastian):**
  `TITLE-ABS-KEY(("landslide*" OR "slope failure*") AND ("uncertainty" OR "Monte Carlo dropout" OR "Bayesian" OR "evidential" OR "entropy" OR "confidence estimation" OR "calibration") AND ("deep learning" OR "neural network*" OR "segmentation"))`
- **S6 (benchmark L4S):**
  `TITLE-ABS-KEY("Landslide4Sense" OR "Landslide4Sense-2022" OR "L4S" OR ("Landslide4Sense" AND "competition"))`. "L4S" ambigu: pakai hanya dengan AND landslide di Scopus/WoS. Tambahkan pencarian teks lengkap "Landslide4Sense" di Google Scholar dan arXiv karena banyak makalah hanya menyebutnya di badan teks.
- **S7 (fusi adaptif/atensi piksel–objek):**
  `TITLE-ABS-KEY(("landslide*") AND ("adaptive fusion" OR "feature fusion" OR "attention" OR "gating" OR "multi-scale" OR "multiscale" OR "multi-branch" OR "dual-branch" OR "two-branch") AND ("object" OR "superpixel*" OR "segment*") AND ("deep learning" OR "CNN"))`
- **S8 (opsional, model ringan):**
  `TITLE-ABS-KEY(("landslide*") AND ("lightweight" OR "light-weight" OR "efficient" OR "compact network" OR "low-parameter" OR "real-time") AND ("segmentation" OR "detection"))`
- **Kombinasi dan perluasan:** laporkan rekaman per string dan setelah dedup. S3, S4, S7 kemungkinan menghasilkan sedikit makalah spesifik longsor; rencanakan aliran "domain terkait" (segmentasi penginderaan jauh umum: perubahan, bangunan, jalan) yang diberi label dan dipisah.
- **Tambahan untuk menutup celah pencarian:** `("superpixel" OR "SLIC" OR "object-based" OR "OBIA") AND "Landslide4Sense"` (catatan L4S); penelusuran sitasi maju dari makalah dataset L4S; pencarian bertarget jurnal (Landslides, Earth-Science Reviews, IEEE TGRS/JSTARS/GRSL, ISPRS JPRS, RSE, Geomorphology, Computers & Geosciences); pemeriksaan tinjauan GEOBIA+DL yang sudah ada.
- **Uji sensitivitas:** gold set 8–10 makalah kunci (misalnya makalah dataset L4S, laporan kompetisi, hibrida CNN–OBIA yang dikenal); laporkan apakah tiap string mengambilnya. Sumber gratis pengganti bila Scopus/WoS tak tersedia: Lens.org, OpenAlex, Semantic Scholar, Crossref, DOAJ, arXiv, pencarian MDPI, Google Scholar (suplemen, catat N teratas per string). Kemampuan ekspor sumber gratis belum diperiksa.

## Lampiran C. Kriteria inklusi dan eksklusi (rancangan penulis)

**Inklusi**
- I1: Artikel jurnal dan makalah konferensi telaah sejawat; preprint (arXiv) hanya bila belum ada versi telaah sejawat, dan diberi tanda.
- I2: Terbit 2015 (atau makalah DL segmentasi longsor pertama) sampai tanggal pencarian; justifikasi tahun mulai di protokol. (Dalam praktik aliran hibrida dan L4S, rentang 2018–Oktober 2026 dipakai.)
- I3: Mengusulkan, mengadaptasi, atau membandingkan metode segmentasi/deteksi longsor dari citra penginderaan jauh (optik, SAR, turunan DEM) pada tingkat piksel/objek. Aliran domain-terkait: metode segmentasi penginderaan jauh yang menggabungkan OBIA/superpiksel dengan CNN atau segmentasi sadar-batas, dipertahankan sebagai "bukti yang dapat ditransfer" dan dianalisis terpisah.
- I4: Evaluasi kuantitatif (IoU, F1, presisi/recall, atau setara).
- I5: Bahasa Inggris (catat keterbatasan bahasa Indonesia/Mandarin).

**Eksklusi**
- E1: Prediksi susceptibility/bahaya tanpa segmentasi tingkat piksel/objek atas longsor yang ada (pilihan desain; perlu justifikasi).
- E2: Tanpa komponen DL dan tanpa komponen OBIA (ambang klasik/ML klasik), kecuali sebagai baseline.
- E3: Tinjauan, editorial, tesis tanpa telaah sejawat (daftar pustakanya tetap disaring lewat snowballing).
- E4: Tanpa evaluasi kuantitatif; duplikat atau versi awal studi yang sama (simpan yang paling lengkap).
- E5: Teks lengkap tidak dapat diakses setelah upaya terdokumentasi.
- E6: Masukan bukan penginderaan jauh (misalnya hujan, sensor lapangan).

## Lampiran D. Formulir ekstraksi data (rancangan penulis; pilot pada 5 makalah)

1. Bibliografi: ID, penulis, tahun, venue, DOI, jenis publikasi (jurnal/konferensi/preprint), status telaah sejawat, negara penulis pertama.
2. Area studi dan data: wilayah, kejadian, sensor, resolusi, kanal, penggunaan DEM, nama dataset (misalnya L4S), ukuran patch, jumlah sampel, sumber label, protokol split (acak/spasial/berbasis kejadian), pengaman kebocoran.
3. Komponen objek (OBIA): algoritma segmentasi (SLIC, multiresolusi, dll.), parameter, kanal masukan, posisi dalam pipeline (pra/pasca/hibrida/graf), fitur objek.
4. Arsitektur CNN: backbone, keluarga, jumlah parameter, FLOPs, waktu inferensi.
5. Fusi: tipe (tidak ada/konkatenasi/atensi/gated/adaptif), level fusi, bobot belajar atau tetap, panduan ketidakpastian.
6. Pembelajaran sadar-batas: loss (boundary/Dice/Lovász), kepala tepi tambahan, refinement, metrik batas yang dilaporkan.
7. Ketidakpastian: metode (MC dropout, entropi, ensemble, evidential), penggunaan (memandu fusi, hanya dilaporkan), validasi.
8. Pelatihan/evaluasi: optimizer, epoch, augmentasi, perangkat keras, seed/jumlah proses, pelaporan variansi.
9. Hasil: metrik (IoU, F1, P, R, boundary-F), nilai metode usulan dan baseline, ablasi, uji statistik.
10. Reprodusibilitas: ketersediaan kode/data/bobot dan tautan.
11. Skor rubrik Q1–Q9, inisial penilai, tanggal.
12. Catatan peninjau dan penanda pemeriksaan ekstraktor-2 (sampel silang pembimbing).

Penerapan: karena penulis tunggal, ikuti opsi cadangan K&C (pembimbing memeriksa sampel acak 10–20% atau uji-ulang setelah jeda) dan laporkan kappa Cohen.

## Lampiran E. Catatan penanganan bias dan AI (rancangan penulis kecuali dinyatakan lain)

Bias publikasi (hasil positif mendominasi): masukkan preprint dan makalah konferensi, nyatakan ancaman; tanpa funnel plot (tidak ada efek gabungan). Preprint dan versi jurnal dihitung satu studi; catat versi yang diekstrak. Dedup: DOI, lalu judul+tahun+penulis pertama; tandai makalah dengan penulis tumpang-tindih pada benchmark sama. Catat log perubahan protokol bertanggal. Ulangi pencarian menjelang pengiriman. Untuk pencarian berbantuan AI: utamakan pencarian basis data yang dapat direproduksi, catat setiap alat (nama, versi, tanggal, prompt, keluaran), tempatkan temuan AI sebagai aliran terpisah, verifikasi keberadaan setiap rujukan (DOI), nyatakan langkah yang dilakukan manusia, dan rujuk PRISMA-trAIce sebagai panduan yang belum divalidasi.

## Lampiran F. Petunjuk belum terbaca atau tidak dapat dibuka (UNVERIFIED; tanpa angka)

Tema L4S (sekitar 14): Ji dkk. (Landslides, DOI 10.1007/s10346-020-01353-2; judul dan penulis tidak terkonfirmasi); EMR-HRNet (PMC11175317, terblokir); SCPDNet; "Deep hybrid vision transformers for improved landslide mapping" (ScienceDirect S2666544126000687); GeoNeXt (S2666544125000681, terblokir); YOLOv11-seg (Sci. Rep. 2025); LSL-SS-Net; DFG-Net; "Multi-scale differential network ... different scenarios" (T&F); bab Springer "Enhanced Landslide Segmentation with U-Net Variants on Using Multisource Remote Sensing Data"; "A comparative study of loss functions and attention mechanisms ... U-Net" (PMC12808770); Remote Sensing 17(6):995 (tercantum sebagai petunjuk di catatan L4S meski terbaca di catatan batas) dan "Multi-Layer Attention Boosted YOLOv10" (topik tidak diperiksa); bab LNCS "A Hybrid Deep Learning Framework for Landslide Detection and Severity Analysis". Tema hibrida: JARS 15(3):034511 (PSPNet+superpiksel); DOI T&F 10.1080/19475705.2025.2471014; ISPRS Annals XI-3-2026 (pada catatan batas dibaca sebagai Agboola dkk.); Filipponi 2025; arXiv 2408.01692; arXiv 2010.01499. Tema superpiksel: SPIE 11862 (SAR graf superpiksel); NWPU "SAM driven cross hierarchical fusion network"; RS16132328 dan RS16162942. Tema batas: DUDES, iSAGE (arXiv 2606.10136), CroBIM-U (detail), arXiv 2511.18058, arXiv 2405.06265. Tinjauan: "Review on remote sensing methods for landslide detection using ML and DL" (ResearchGate), bab "Deep Learning in Landslide Studies: A Review", EGUsphere egusphere-2025-2158, sumber survei superpiksel (Authorea, SOL/SBC), arXiv 2310.09994. Satu catatan konsistensi: Remote Sensing 17(6):995 tercantum sebagai petunjuk belum terbaca di catatan L4S tetapi dibaca penuh di catatan batas (Zhao dkk.) dan dipakai sebagai VERIFIED di sini.

## Lampiran G. Log query yang dijalankan (apa adanya)

**Aliran hibrida DL–OBIA (14):** (1) landslide mapping deep learning object-based image analysis OBIA hybrid; (2) review deep learning object-based image analysis remote sensing; (3) superpixel graph neural network landslide detection remote sensing; (4) review deep learning landslide detection mapping remote sensing systematic review; (5) Segment Anything Model landslide mapping OBIA superpixel; (6) object-based convolutional neural network segments patches land cover classification high resolution; (7) superpixel CNN hybrid remote sensing classification SLIC graph convolutional network hyperspectral; (8) landslide detection CNN multiresolution segmentation eCognition object-based; (9) landslide semantic segmentation SLIC superpixel post-processing deep learning; (10) deep learning object-based change detection landslide inventory very high resolution; (11) Ghorbanzadeh Evaluation of different machine learning methods and deep-learning convolutional neural networks for landslide detection; (12) Landslide mapping deep learning review OBIA integration Ghorbanzadeh review artificial intelligence landslide; (13) superpixel-based graph convolutional network land cover classification high-resolution remote sensing objects as nodes; (14) SAM segments object-based classification remote sensing deep learning landslide high-resolution Segment Anything OBIA. Tidak dicari: kueri khusus IEEE TGRS/GRSL/JSTARS, Geomorphology, Computers & Geosciences, daftar Landslides, ISPRS JPRS, RSE, penelusuran sitasi Google Scholar.

**Aliran L4S (9):** (1) Landslide4Sense deep learning segmentation Sentinel-2 F1 lightweight; (2) review deep learning landslide detection mapping remote sensing benchmark datasets reproducibility; (3) Segment Anything landslide segmentation remote sensing Bijie; (4) lightweight landslide segmentation network Bijie GVLM parameters FLOPs IoU; (5) superpixel OR object-based landslide deep learning Landslide4Sense; (6) review remote sensing landslide detection machine learning deep learning Landslides journal Mohan; (7) GVLM global very-high-resolution landslide mapping dataset Zhang ISPRS (makalah GVLM sendiri tidak diekstrak); (8) Ji Liu Zhang Luo attention mechanism Bijie landslide dataset Remote Sensing 2020 Res-UNet; (9) Ghorbanzadeh 2019 Evaluation of different machine learning methods and deep-learning CNNs. Tidak diperiksa: Papers with Code, papan peringkat CodaLab 2023–2026, IEEE Xplore, Google Scholar.

**Aliran fusi superpiksel (11):** (1) superpixel tokens transformer semantic segmentation pixel features fusion; (2) superpixel graph convolutional network remote sensing semantic segmentation pixel-level CNN fusion; (3) landslide segmentation superpixel deep learning pixel and object fusion; (4) review superpixel deep learning survey segmentation; (5) hyperspectral classification superpixel pixel dual-branch CNN GCN fusion; (6) differentiable superpixel pooling unpooling end-to-end segmentation network; (7) Mi Chen superpixel-enhanced deep neural forest remote sensing semantic segmentation ISPRS; (8) CNN-enhanced graph convolutional network hyperspectral superpixel pixel-level feature fusion Liu TGRS; (9) AINet association implantation superpixel segmentation ICCV 2021; (10) superpixel guided Segment Anything remote sensing segmentation region-pixel fusion 2025; (11) "CNN-Enhanced Graph Convolutional Network With Pixel- and Superpixel-Level Feature Fusion" hyperspectral abstract.

**Aliran batas/ketidakpastian (kelompok):** uncertainty estimation landslide segmentation Monte Carlo dropout; label noise landslide inventory deep learning segmentation boundary annotation; uncertainty-guided boundary refinement remote sensing semantic segmentation; evidential deep learning remote sensing semantic segmentation uncertainty (tidak ada makalah EDL segmentasi penginderaan jauh terverifikasi); uncertainty boundary errors calibration segmentation rare classes reliability; active learning remote sensing semantic segmentation uncertainty sampling; landslide inventory positional accuracy delineation uncertainty mapper variability polygons; pencarian venue untuk PointRend, Active Boundary Loss, Boundary IoU, Karimi & Salcudean; Bayesian deep learning landslide detection uncertainty Sentinel-2 Landslide4Sense calibration; noisy labels building footprint segmentation boundary misalignment remote sensing robust loss; edge-aware landslide segmentation boundary loss Landslide4Sense Bijie 2025 uncertainty pseudo-label; serta fetch verifikasi langsung untuk Jiang, Tang, GCF-Net, Hausdorff, GSCNN, SegFix, L4S, Jungo, Mehrtash, Mukhoti, Ding, Corbière, Kohl, Yu, Karimi 1912.02911.
