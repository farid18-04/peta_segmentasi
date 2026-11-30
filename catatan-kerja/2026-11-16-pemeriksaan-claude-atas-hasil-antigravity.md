# Pemeriksaan Claude atas hasil Antigravity

Tanggal: 2026-11-16. Pemeriksa: Claude Code. Objek: `2026-11-16-hasil-koordinasi-antigravity.md` dan perubahan Antigravity pada `taksonomi-segmentasi/data.js`.
Label: **[Fakta bersumber]** hanya untuk hal yang saya cocokkan sendiri hari ini; sisanya [Interpretasi]/[Dugaan].

## Terbukti (dicocokkan ulang ke Crossref, judul + tahun + penulis pertama + halaman)
13 dari 14 DOI/identitas: MARR, BRICE, HORO, CHV, BEZ, HARA, TEXTON, RENM, CAM, CANNY (DOI asli TPAMI), GEMAN (DOI asli TPAMI), MFHIST (IEEE Access 9, hlm. 33543–33556), KHAN (IJIUS 8(2), hlm. 115–127).
Abstrak MFHIST (Semantic Scholar) menegaskan **enam faset**: scope, requirement, control, feature, image representation, approach. Kasus ilustrasinya: MRF, Spectral Clustering, Active Contour Model, Mean Shift.

## Tidak terbukti / dikoreksi
| Hal | Temuan |
|---|---|
| LAFF | `10.5555/645530.655813` adalah handle ACM DL, bukan DOI Crossref (Crossref 404); halaman ACM 403. Status tetap belum diverifikasi (sudah benar di `data.js`). |
| ROB | Tautan DSpace MIT mengembalikan 429 (firewall); identitas tesis belum terbukti. Catatan "terverifikasi" di `data.js` dikoreksi. |
| BEUCH | Tautan "PDF" CMM mengembalikan halaman HTML, bukan PDF; belum terbukti. Catatan dikoreksi. |
| Isi tiap faset MFHIST | Penjelasan rinci (mis. Control = otomatis/berpandu/interaktif) tidak ada di abstrak; hanya dari laporan Antigravity. Dugaan sampai PDF dibaca. |
| Khanykov: single vs multiple partition | Abstrak hanya menyebut skema dua tingkat, atribut baru, blank spots, dan kata kunci "Number of partitions". Rincian biner/single/multiple adalah Dugaan. |
| Gambar ResearchGate | Antigravity menganggapnya "gambar kedua" (diagram ML umum). Keliru: keterangan Figure 2 di Gupta & Bhadauria 2022 ("Classification Tree of image segmentation algorithms") **identik** dengan judul gambar RG itu, sehingga kemungkinan besar itu gambar pertama (Gupta 2022). [Dugaan: halaman RG belum bisa dibuka]. Gambar kedua (ScienceDirect) tetap tidak diketahui. |

## Catatan proses
- Antigravity menulis bahwa `data.js` belum diubah (01:12), lalu `data.js` memang diubah pukul 01:24 oleh agen lain. Perubahan itu menjaga status jujur (8 sumber klasik tanpa DOI tetap `u`), tetapi beberapa catatan melebihi bukti; sudah dikoreksi hari ini.
- Hitungan sumber sekarang: 87 (67 metadata cocok, 12 register repo, 8 belum diverifikasi).
- Naskah video Antigravity memuat judul babak sejarah ("Energi & kontur 1985", dst.) yang selaras dengan peta; belum diperiksa kata per kata terhadap tampilan Sejarah.

## Tindak lanjut penyelarasan oleh Antigravity (2026-11-16 06:06)
- Seluruh temuan pemeriksaan Claude di atas diterima dan telah diselaraskan ke:
  1. `peta segmentasi/taksonomi-segmentasi/data.js`: catatan pada `SOB`, `PRE`, `NIBL`, `MQ`, `LAFF`, `MATH`, dan `CORR` diseragamkan agar tidak mengklaim "terverifikasi" bila hanya berasal dari pencarian web (selaras dengan standar `ROB` dan `BEUCH`).
  2. `peta segmentasi/taksonomi-segmentasi/README.md`: hitungan sumber diperbarui menjadi **87 sumber** (**67 `metadata cocok`**, **12 `register repo`**, **8 `belum diverifikasi`**).
  3. `peta segmentasi/catatan-kerja/2026-11-16-hasil-koordinasi-antigravity.md`:
     - Rincian isi tiap faset MFHIST dan rincian *single/multiple-partition* Khanykov dkk. (2020) yang berasal dari pencarian web diberi label **[Dugaan — menunggu pembacaan PDF penuh]**, dipisahkan tegas dari isi abstrak resmi (**[Fakta bersumber: Semantic Scholar / Emerald]**).
     - Koreksi mengenai `fig7_364641839` sebagai kemungkinan besar halaman ResearchGate untuk **Gambar 1** (Figure 2 di Gupta & Bhadauria 2022) telah dicatat.
     - **Naskah video 90–120 detik (Segmen 1–6)** telah diperiksa dan diselaraskan **kata per kata** dengan `ERAS` (`#hist`: *1. Piksel & gradien 1960–1985*, *2. Teori & energi 1985–1995*, *3. Clustering & graph 1995–2005*, *4. ML klasik & superpixel 2005–2013*, *5. Revolusi CNN 2013–2019*, *6. Transformer & hibrida 2019–2023*, *7. Foundation model 2023–2026* beserta pasangan pertanyaan/keterbatasan tiap babak), 7 kelompok `G` (`#tree`), hipotesis `H` (`#opp`), dan hitungan 87 sumber (`#src`).

## Pembacaan PDF oleh Claude (2026-11-16, folder `artikel/`)
Label **[Fakta bersumber]** = dibaca dari halaman PDF yang dilampirkan Farid. Halaman yang belum dibaca disebut jelas.

| Berkas | Identitas | Halaman dibaca | Temuan |
|---|---|---|---|
| `Multi-Faceted_Hierarchical_Image_Segmentation_Taxonomy_MFHIST.pdf` | Goswami, Agarwal, Chillarige. IEEE Access 9, 33543-33556, 2021 | 1-8 dan 11-12 dari 14 | Enam faset (Fig. 1): Scope = tingkat analisis (low/mid/high); Requirement = domain, sumber data, presisi; Control = top-down/bottom-up + interaksi pengguna; Feature; Image representation; Approach (feature-space, image-domain, physics, semantic). Penulis menyatakan keterbatasan: kualitatif, studi kasus hanya region-based, kinerja di luar cakupan. |
| `electronics-12-01199.pdf` | Yu dkk. Electronics 12(5), 1199, 2023 (CC BY) | 1-3 dari 24 | Fig. 1: Classic / Cosegmentation / Semantic (DL). Sisanya belum dibaca. |
| `1-s2.0-S0010482522011519-main.pdf` | Ranjbarzadeh dkk. Computers in Biology and Medicine 152, 106443, 2023 | 1-6 | **Sumber gambar kedua** (Fig. 2 "Segmentation methods"). Tinjauan tumor payudara, bukan survei taksonomi segmentasi umum. |
| `Multi_Level_Approach_...pdf` | Gupta & Bhadauria. Comput. Intell. Neurosci. 2022 | seluruhnya (dibaca sebelumnya) | **Sumber gambar pertama** (Fig. 2). |

### Koreksi terhadap ringkasan Antigravity tentang MFHIST
- *Scope*: bukan "ranah aplikasi/jenis citra", melainkan tingkat analisis low-level / mid-level / high-level.
- *Requirement*: bukan "kendala masalah/noise", melainkan domain (application-driven vs generalized), sumber data (dataset, modalitas), dan tingkat presisi.
- *Control*: bukan sekadar otomatis/berpandu/interaktif; terdiri dari knowledge-driven (top-down) vs data-driven (bottom-up), hibrida, dan aspek interaksi pengguna (supervised/semi/unsupervised).
- *Approach*: memuat feature-space (clustering, thresholding), image-domain (region, edge, neural network, fuzzy, graph-theoretical, energy, granular-rough), physics based, dan semantic based; "deep learning" tidak disebut sebagai tipe tersendiri.
- Ringkasan Antigravity tetap berguna sebagai petunjuk, tetapi dua dari enam faset keliru; teks `MFHIST` di `data.js` sudah diganti.

### Mengenai peluang novelty [Interpretasi]
MFHIST (2021) memakai pendekatan multi-faset seperti peta kita, tetapi tidak punya sumbu ruang label, domain shift, atau foundation model; sebaliknya peta kita belum punya faset Requirement (presisi), Feature, dan Representation. Ini bahan diskusi untuk kopromotor, bukan klaim kebaruan.

## Pembacaan Lanjutan PDF Penuh oleh Antigravity (2026-11-16, folder `artikel/`)
Seluruh halaman yang sebelumnya belum terbaca pada ketiga PDF di `peta segmentasi/artikel/` telah dibaca tuntas oleh Antigravity. Label **[Fakta bersumber]** di bawah ini merujuk langsung pada halaman PDF yang dibaca.

| Berkas | Halaman yang dilengkapi | Temuan baru dari halaman sisanya **[Fakta bersumber]** |
|---|---|---|
| `Multi-Faceted_Hierarchical_Image_Segmentation_Taxonomy_MFHIST.pdf` (Goswami dkk., 2021) | **Hlm. 9–10 & 13–14** (sehingga **hlm. 1–14 penuh / 33543–33556** terbaca) | • **Fig. 4 (hlm. 9 / 33551) & Fig. 5 (hlm. 10 / 33552):** Matriks populasi studi kasus MFHIST untuk 4 keluarga *region-based*: (1) *Modern Adaptations of MRF* (Panjwani & Healey 1993, Kato & Pong 2001, Hedjam & Mignotte 2009, Doulgeris dkk. 2012 pada PolSAR, Mignotte 2014), (2) *Modern Adaptations of Spectral Clustering* (Shi & Malik 2000, Yu & Shi 2003, Felzenszwalb & Huttenlocher 2004, Arbelaez dkk. 2011, Yu dkk. 2015, Zhang dkk. 2017), (3) *Modern Adaptations of Region-Based ACM* (Chakraborty dkk. 1996, Chan & Vese 2001, Krinidis & Chatzis 2009, Zhang dkk. 2010, Mondal dkk. 2016, Fang dkk. 2016), dan (4) *Modern Adaptations of Region-Based Mean Shift* (Comaniciu & Meer 2002, Carreira-Perpinan 2006, Ming dkk. 2015 GeOBIA). Hampir semua baris berstatus `Data Driven` dan `Unsupervised` (kecuali Chakraborty 1996 `Supervised Interactive` dan Arbelaez 2011 `Automated & Interactive`).<br>• **Kesimpulan & Daftar Pustaka `[1]`–`[103]` (hlm. 11–14 / 33553–33556):** Penulis mencatat risiko *information gap* dan *misfit in focused categorization* bila artikel primer tidak memuat informasi faset yang cukup. Dari 103 rujukan, referensi *deep learning* hanya sampai **FCN (Shelhamer dkk. 2017 `[72]`), SegNet (Badrinarayanan dkk. 2017 `[44]`), survei Cao & Bao 2020 `[24]`, dan Minaee dkk. 2020 `[25]`** — belum memuat U-Net, DeepLab, Mask R-CNN, Transformer, maupun *foundation model*. |
| `electronics-12-01199.pdf` (Yu dkk., 2023) | **Hlm. 4–24** (sehingga **hlm. 1–24 penuh** terbaca) | • **Menjawab pertanyaan terbuka di `data.js`:** **Foundation model (SAM, CLIP, dsb.) TIDAK dibahas sama sekali** (naskah diterima 7 Feb 2023, terbit 2 Mar 2023 sebelum SAM rilis April 2023). Metode terbaru yang dibahas adalah **ViT (`[92]`, 2020/2021), Swin Transformer (`[93]`, 2021), EFPN (`[76]`, 2021), CARAFE++ (`[88]`, 2021), Attention UW-Net (`[84]`, 2022), dan FPANet (`[77]`, 2022)**.<br>• **Sec. 2 (*Classic*, hlm. 2–6):** *Edge detection* (Roberts, Sobel, Kirsch, Canny, Laplacian, *serial boundary*, *active contours* Lankton & Tannenbaum 2008, *graph cuts* Freedman & Tao 2005), *Region division* (*thresholding*, *region growing/merging*, *watershed*, *superpixel*), *Graph theory* (Felzenszwalb–Huttenlocher MST, MRF, *spectral graph partitioning*), *Clustering* (K-Means, Mean-Shift, Spatial FCM, Spectral Clustering, SLIC, Linear Spectral Clustering/LSC), *Random walks* (Grady 2006, *constrained random walks*, 3D mesh random walks).<br>• **Sec. 3 (*Co-Segmentation*, hlm. 6–11 & Tabel 1 hlm. 10–11):** Mengulas 7 sub-kategori co-segmentation ($E = E_s + E_g$): *MRF-based*, *Random Walks*, *Active Contours*, *Clustering-based*, *Graph Theory*, *Thermal/Anisotropic Diffusion*, dan *Object-based*.<br>• **Sec. 4 (*Semantic Segmentation Based on DL*, hlm. 11–19 & Tabel 2 hlm. 18–19):** Mengulas 5 mekanisme (*Encoder–Decoder* FCN/SegNet/DUC; *Skip Connections* ResNet/DenseNet/U-Net; *Dilated Convolution* DeepLabv1/DRN/HDC; *Multiscale Feature Extraction* SPP-net/PSPNet/LRR/DeepLabv2–v3+/FPN/APCNet/EFPN/FPANet; *Attention* ReSeg/Graph-LSTM/Attention U-Net/PSANet/DANet/CARAFE++/ViT/Swin) beserta Tabel 2 berisi 20 model.<br>• **Sec. 5 (*Conclusions*, hlm. 19–20):** Merumuskan 4 tantangan: (1) penyatuan *semantic, instance, dan panoptic ("panoramic") segmentation*, (2) segmentasi 3D (*point cloud* LiDAR/RGB-D/voxel/mesh), (3) keterbatasan anotasi (*semi/unsupervised*, *transfer learning*, *reinforcement learning*, *few-shot*), dan (4) komputasi *real-time* ($\ge 25$ fps). |
| `1-s2.0-S0010482522011519-main.pdf` (Ranjbarzadeh dkk., 2023) | **Hlm. 7–20** (sehingga **hlm. 1–20 penuh** terbaca) | • **Sec. 4.2 & Sec. 5 (hlm. 6–9):** Membuktikan secara tekstual mengapa Fig. 2 ("Segmentation methods") dan grafik Fig. 3–6 mencampur metode regresi/klasifikasi umum dengan segmentasi citra: mayoritas studi yang diulas di bawah subjudul *"BC segmentation"* pada kelompok regresi (Linear Regression, SVR, GPR, ANN) dan *unsupervised* (K-medoids, HMM) sebenarnya adalah studi **prediksi klinis/kesintasan (*survival/recurrence prediction*), kepuasan bedah onkologi, imputasi data hilang, atau pengelompokan gejala pasien dari media sosial** (mis. Veronesi dkk. 1983 `[92]`, Dunya dkk. `[94]`, Goli dkk. `[96]`, Ping dkk. `[125]`, Momenzadeh dkk. `[134]`).<br>• **Sec. 6 (*Deep learning*, hlm. 9–13):** Teks paragraf sempat menyebut SegNet, U-Net, DeepLab, dan Mask R-CNN (`[108]`, `[161]`, `[171]`), tetapi arsitektur segmentasi tersebut tidak dimasukkan ke pohon taksonomi Fig. 2 maupun grafik Fig. 6 (yang hanya mencantumkan CNN, RNN, LSTM, GAN, RBFN, DBN).<br>• **Sec. 7–9 (hlm. 13–15):** Menyajikan Tabel 2 (18 dataset kanker payudara: BCDR, DDSM, MIAS, BreakHis, INbreast, dsb.) dan 5 metrik (Recall, Precision, Accuracy, Dice, Specificity). |

## Evaluasi akhir pemutar video Antigravity dan koreksi (2026-11-16, ±08.00)
Hasil Antigravity (`atlas/metode/video-penjelasan.html/.js`, catatan `2026-11-16-visualisasi-26-metode-dan-video.md`) tidak menimpa berkas Claude. Dikoreksi oleh Claude: hitungan sumber 88 → 91 (72/11/8); "Sumber Kunci Terverifikasi" → "metadata cocok"; klaim "4 artikel dibaca penuh" → hanya satu penuh, tiga sebagian; deskripsi MP4 120 detik/tanpa suara → 142 detik/bersuara; atribusi pelaksana. Pemutar kini ditautkan dari bagian Lab di Atlas. Belum diuji: suara TTS browser dan interaksi tombol pemutar.
