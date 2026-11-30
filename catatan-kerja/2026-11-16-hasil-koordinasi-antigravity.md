# Hasil Pelaksanaan Paket Koordinasi Antigravity/Gemini (Direvisi Pasca-Pemeriksaan Silang Claude Code)

- **Tanggal:** 2026-11-16 (Revisi penyelarasan pasca-audit `2026-11-16-pemeriksaan-claude-atas-hasil-antigravity.md`)
- **Pelaksana:** Antigravity (Gemini 4 Argon)
- **Pemeriksa Silang:** Claude Code (`2026-11-16-pemeriksaan-claude-atas-hasil-antigravity.md`)
- **Rujukan tugas:** `peta segmentasi/catatan-kerja/koordinasi-antigravity-gemini-dan-video.md`, `AGENTS.md`, dan `peta segmentasi/taksonomi-segmentasi/README.md`.

---

## 1. Batas Pembacaan yang Jujur (Diselaraskan dengan Pemeriksaan Claude Code & Pembacaan PDF Penuh)

Sesuai aturan kejujuran ilmiah di `AGENTS.md` dan hasil pemeriksaan di `2026-11-16-pemeriksaan-claude-atas-hasil-antigravity.md`:
1. **[Fakta bersumber: PDF penuh di `peta segmentasi/artikel/`]:** Empat artikel PDF yang diunduh Farid ke `peta segmentasi/artikel/` kini telah dibaca **seluruh halamannya dari awal sampai akhir**:
   - **Goswami, Agarwal & Chillarige (2021) — MFHIST** (`Multi-Faceted_Hierarchical_Image_Segmentation_Taxonomy_MFHIST.pdf`, *IEEE Access* 9, hlm. 33543–33556, **14 halaman penuh**).
   - **Yu dkk. (2023)** (`electronics-12-01199.pdf`, *Electronics* 12(5), 1199, **24 halaman penuh**).
   - **Ranjbarzadeh dkk. (2023)** (`1-s2.0-S0010482522011519-main.pdf`, *Computers in Biology and Medicine* 152, 106443, **20 halaman penuh**).
   - **Gupta & Bhadauria (2022)** (`Multi_Level_Approach_...pdf`, *Comput. Intell. Neurosci.* 2022, Art. 4431817, **seluruh halaman**).
2. **[Fakta bersumber: Crossref / Emerald]:** Metadata (judul, penulis pertama, tahun, nomor halaman, DOI) yang terbukti cocok di Crossref (14 sumber yang diperbarui/ditambahkan: `MARR`, `BRICE`, `HORO`, `CHV`, `BEZ`, `HARA`, `TEXTON`, `RENM`, `CAM`, `CANNY`, `GEMAN`, `MFHIST`, `KHAN`, `RANJ23`) serta isi abstrak resmi `KHAN` (Emerald).
3. **[Dugaan: dari ringkasan pencarian web, belum terbukti dari abstrak/PDF]:** Rincian *single-partition* vs *multiple-partition* dan pasangan atribut biner pada Khanykov dkk. (2020) berasal dari ringkasan terindeks pencarian web; karena PDF berbayarnya belum diunduh/dibaca langsung, rincian tersebut berstatus **[Dugaan]**.
4. **8 Sumber Klasik Tanpa DOI Crossref (`ROB`, `SOB`, `PRE`, `BEUCH`, `NIBL`, `MQ`, `LAFF`, `MATH`):** Tetap berstatus **belum diverifikasi (`s: 'u'`)** di `data.js` karena tidak memiliki entri DOI Crossref dan sumber primernya belum dapat dibuka langsung.

---

## 2. Tugas Baris 1: Struktur Taksonomi MFHIST (Goswami dkk., 2021), Yu dkk. (2023), dan Khanykov dkk. (2020)

### A. Goswami, Agarwal & Chillarige (2021) — *Multi-Faceted Hierarchical Image Segmentation Taxonomy (MFHIST)*
- **Identitas bibliografi [Fakta bersumber: PDF hlm. 1–14 & Crossref]:** Tilottama Goswami, Arun Agarwal, dan Raghavendra Rao Chillarige, "Multi-Faceted Hierarchical Image Segmentation Taxonomy (MFHIST)," *IEEE Access*, Vol. 9, hlm. 33543–33556, 2021. DOI: `https://doi.org/10.1109/ACCESS.2021.3055678`.
- **Kedalaman baca:** **Dibaca penuh hlm. 1–14 (hlm. 33543–33556)** dari berkas `peta segmentasi/artikel/Multi-Faceted_Hierarchical_Image_Segmentation_Taxonomy_MFHIST.pdf`.
- **Struktur Enam Faset Hierarkis [Fakta bersumber: PDF Fig. 1–3, Tabel 1–5, hlm. 3–8 / 33545–33550]:**
  1. **Category Level-1: Scope Specification (hlm. 3–4, Tabel 1):** Membagi tingkat analisis menjadi `Low-Level Analysis (Image Processing)`, `Mid-Level Analysis (Image Analysis)`, dan `High-Level Analysis (Image Understanding)`. *(Mengoreksi ringkasan pencarian web awal yang keliru menyebut Scope sebagai ranah aplikasi).*
  2. **Category Level-2: Requirement Specification (hlm. 4–5, Fig. 2):** Mencakup `Domain` (`Application Driven` vs `Generalized`), `Source` (`Dataset: Real-world / Synthetic`, `Image Modality`), dan `Precision Level` (`High` vs `Medium`). *(Mengoreksi ringkasan pencarian web awal yang menyebut Requirement sebagai kendala derau/batas).*
  3. **Category Level-3: Control Specification (hlm. 5–6, Tabel 2):** Membedakan arah kendali `Knowledge Driven: Top-down (Model-driven)` vs `Data Driven: Bottom-up (Image-driven)` vs `Hybrid Combination` (termasuk arsitektur *real-time* Blackboard/Whiteboard seperti CODGER, ARGUS, RBD), serta memisahkannya dari `User Interaction Aspect` (`Supervised`, `Semi-Supervised`, `Unsupervised`).
  4. **Category Level-4: Feature Specification (hlm. 6–7, Tabel 3):** Mencakup `Feature Type` (`Pixel based`, `Patch`, serta `SLIC Super-pixel` dan `Decoders`) dan `Feature Space` (`Grayscale`, `Color`, `Texture`, `Shape/Layout/Location/Edge/Topology`).
  5. **Category Level-5: Image Representation (hlm. 7, Tabel 4):** Mencakup `Image Transformation` dan `Image Data Structure` dalam konfigurasi *single-scale* maupun *multi-scale* (2D Gabor Wavelet, Binary Partition Tree, Bag-of-Visual-Word, Autocorrelation, Texel/Texem, L*a*b* Wavelet, Clifford Algebra, Graph-based, CNN, SegNet).
  6. **Category Level-6: Approach Specification (hlm. 7–8, Fig. 3 & Tabel 5):** Mengelompokkan metode ke dalam 4 tipe utama:
     - *Feature Space Based (Homogeneity based)*: `Clustering`, `Histogram Thresholding`.
     - *Image Domain Based (Spatial Coherence)*: `Region Split-and-Merge`, `Region Growing`, `Edge Based`, `Neural Network`, `Fuzzy Techniques`, `Graph Theoretical`, `Energy Based`, `Granular and Rough Computing`.
     - *Physics Based*: `Reflection Model`.
     - *Semantic Based Techniques*: diusulkan penulis sebagai tipe baru untuk menjembatani *semantic gap*.
- **Studi Kasus Populasi & Keterbatasan [Fakta bersumber: PDF Fig. 4–5 & Sec. IV, hlm. 9–14 / 33551–33556]:**
  - **Fig. 4 (hlm. 9) & Fig. 5 (hlm. 10)** memetakan 20 paper ke dalam matriks MFHIST untuk 4 keluarga *region-based*: *Modern Adaptations of MRF* (5 paper, 1993–2014), *Spectral Clustering* (6 paper, 2000–2017), *Region-Based ACM* (6 paper, 1996–2016), dan *Region-Based Mean Shift* (3 paper, 2002–2015).
  - Penulis menyatakan MFHIST bersifat **metadata kualitatif** untuk menyaring literatur; keterbatasannya adalah potensi *information gap* / *misfit* bila paper primer tidak merinci fasetnya, fokus studi kasus yang baru mencakup *region-based*, serta tidak dicakupnya evaluasi metrik performa kuantitatif (hlm. 11–12).
  - Dari 103 daftar pustaka (hlm. 12–14), referensi *deep learning* hanya mencakup **FCN (2017 `[72]`), SegNet (2017 `[44]`), survei Cao & Bao (2020 `[24]`), dan Minaee dkk. (2020 `[25]`)** — belum memuat U-Net, DeepLab, Mask R-CNN, Transformer, maupun *foundation model*.

### B. Yu dkk. (2023) — *Techniques and Challenges of Image Segmentation: A Review*
- **Identitas bibliografi [Fakta bersumber: PDF hlm. 1–24]:** Ying Yu, Chunping Wang, Qiang Fu, Renke Kou, Fuyu Huang, Boxiong Yang, Tingting Yang, dan Mingliang Gao, "Techniques and Challenges of Image Segmentation: A Review," *Electronics*, Vol. 12, No. 5, Art. 1199, 2023 (CC BY, diterima 7 Feb 2023, terbit 2 Mar 2023). DOI: `https://doi.org/10.3390/electronics12051199`.
- **Kedalaman baca:** **Dibaca penuh hlm. 1–24** dari berkas `peta segmentasi/artikel/electronics-12-01199.pdf`.
- **Struktur Taksonomi & Isi [Fakta bersumber: PDF Fig. 1, Tabel 1–2, hlm. 1–20]:**
  - **Fig. 1 (hlm. 2)** membagi metode segmentasi ke dalam 3 kelompok:
    1. **Classic Segmentation Methods (Sec. 2, hlm. 2–6):** *Edge Detection*, *Region Division* (*thresholding, region growing/merging, watershed, superpixel*), *Graph Theory* (MST Felzenszwalb–Huttenlocher, MRF, *spectral graph partitioning*), *Clustering* (K-Means, Mean-Shift, Spatial FCM, Spectral Clustering, SLIC, LSC), dan *Random Walks* (Grady 2006, *constrained random walks*, 3D mesh random walks).
    2. **Co-Segmentation Methods (Sec. 3, hlm. 6–11 & Tabel 1):** Segmentasi objek bersama pada banyak citra ($E = E_s + E_g$) dalam 7 sub-kategori: *MRF-based*, *Random Walks*, *Active Contours*, *Clustering-based*, *Graph Theory*, *Thermal/Anisotropic Diffusion*, dan *Object-based*.
    3. **Semantic Segmentation Based on Deep Learning (Sec. 4, hlm. 11–19 & Tabel 2):** Dikelompokkan menurut 5 mekanisme/komponen arsitektur: *Encoder–Decoder* (FCN, SegNet, DUC), *Skip Connections* (ResNet, DenseNet, U-Net), *Dilated Convolution* (DeepLabv1, DRN, HDC), *Multiscale Feature Extraction* (SPP-net, PSPNet, LRR, DeepLabv2/v3/v3+, FPN, APCNet, EFPN, FPANet), dan *Attention Mechanisms* (ReSeg, 2D/Graph LSTM, Attention U-Net, Attention UW-Net, PSANet, DANet, CARAFE/CARAFE++, ViT, Swin Transformer).
  - **Apakah Foundation Model dibahas? [Fakta bersumber: PDF hlm. 1–24]:** **Tidak dibahas sama sekali** (terbit Maret 2023 sebelum SAM rilis April 2023; model terbaru di paper ini adalah ViT/Swin 2021 serta Attention UW-Net & FPANet 2022).
  - **Empat Tantangan Masa Depan (Sec. 5, hlm. 19–20):** (1) penyatuan *semantic, instance, dan panoptic ("panoramic") segmentation*, (2) segmentasi 3D (RGB-D, LiDAR *point cloud*, *voxel*, *mesh*), (3) keterbatasan anotasi (*semi/unsupervised*, *transfer learning*, *reinforcement learning*, *few-shot*), dan (4) komputasi *real-time* ($\ge 25$ fps).

### C. Khanykov, Tolstoj & Levonevskiy (2020) — *The classification of the image segmentation algorithms*
- **Identitas bibliografi [Fakta bersumber: Crossref]:** Igor G. Khanykov, Ivan M. Tolstoj, dan Dmitriy K. Levonevskiy, "The classification of the image segmentation algorithms," *International Journal of Intelligent Unmanned Systems*, Vol. 8, No. 2, hlm. 115–127, 2020. DOI: `https://doi.org/10.1108/IJIUS-07-2019-0031`.
- **Yang terbukti dari abstrak & kata kunci [Fakta bersumber: Emerald]:**
  - Membahas skema klasifikasi dua tingkat (*two-tier classification scheme*) untuk algoritma segmentasi citra, memperkenalkan atribut klasifikasi baru yang menyingkap *"blank spots"*, serta memuat kata kunci *"Number of partitions"*.
- **Rincian atribut dari pencarian web [Dugaan — menunggu pembacaan PDF berbayar]:**
  - Pasangan atribut biner membentuk tingkat klasifikasi, dan atribut baru membedakan jumlah partisi keluaran menjadi *single-partition group* (jumlah segmen tetap) vs *multiple-partition group* (keluaran multi-partisi/hierarkis).

---

## 3. Tugas Baris 2: Identifikasi Kedua Gambar Referensi & `fig7_364641839`

- **Gambar 1 (`fig7_364641839`) = Figure 2 di Gupta & Bhadauria (2022) [Fakta bersumber: PDF Gupta & Bhadauria 2022]:**
  - Keterangan **Figure 2** di dalam PDF Gupta & Bhadauria 2022 (*"Classification Tree of image segmentation algorithms"*, DOI: `10.1155/2022/4431817`) **identik** dengan judul halaman gambar ResearchGate `fig7_364641839`.
- **Gambar 2 (Diagram ScienceDirect) = Figure 2 di Ranjbarzadeh dkk. (2023) [Fakta bersumber: PDF Ranjbarzadeh dkk. 2023 hlm. 1–20 penuh]:**
  - Berkas `peta segmentasi/artikel/1-s2.0-S0010482522011519-main.pdf` (Ranjbarzadeh dkk., *Computers in Biology and Medicine* 152, 106443, 2023, DOI: `10.1016/j.compbiomed.2022.106443`) memuat **Fig. 2 ("Segmentation methods", hlm. 5)** yang **identik** dengan Gambar 2 yang dikirim Farid (`Unsupervised` | `Deep learning` | `Supervised` dengan cabang `Regression: Linear Regression, SVR, GPR, ANN` dan `Deep learning: CNN, RNN, LSTM, GAN, RBFN, DBN`).
  - **Mengapa Gambar 2 memuat metode regresi dan tidak memuat U-Net/Transformer? [Fakta bersumber: PDF Ranjbarzadeh dkk. 2023 hlm. 6–13]:**
    1. Paper ini adalah tinjauan pembelajaran mesin pada **kanker payudara**, bukan survei taksonomi segmentasi citra umum.
    2. Pada Section 4.2 (*Regression methods*, hlm. 6–7) dan Section 5 (*Unsupervised*, hlm. 7–9), penulis memasukkan studi **prediksi klinis/kesintasan (*survival/recurrence prediction*), kepuasan bedah onkologi, imputasi data hilang, dan klaster gejala pasien dari media sosial** ke dalam subjudul dan grafik *"BC segmentation"* (mis. Veronesi dkk. 1983 `[92]`, Dunya dkk. `[94]`, Goli dkk. `[96]`, Ping dkk. `[125]`, Momenzadeh dkk. `[134]`).
    3. Pada Section 6 (*Deep learning*, hlm. 9–13), walaupun teks paragraf sempat menyebut SegNet, U-Net, DeepLab, dan Mask R-CNN (`[108]`, `[161]`, `[171]`), arsitektur segmentasi tersebut tidak dimasukkan ke pohon Fig. 2 maupun grafik Fig. 6.

---

## 4. Tugas Baris 3: Verifikasi 17 Sumber "Belum Diverifikasi" + 2 DOI Asli TPAMI

Total sumber di `taksonomi-segmentasi/data.js` kini berjumlah **88 sumber** (setelah penambahan `RANJ23`): **68 `metadata cocok` (`s: 'v'`)**, **12 `register repo` (`s: 'r'`)**, dan **8 `belum diverifikasi` (`s: 'u'`)**.

### A. 9 Sumber Lama + 2 Artikel TPAMI yang Terbukti Cocok di Crossref (`s: 'v'`) [Fakta bersumber: Crossref]

| Kunci `data.js` | Identitas Bibliografi Lengkap (Cocok di Crossref) | DOI Resmi |
|---|---|---|
| **MARR** | Marr, D., & Hildreth, E. (1980). *Theory of edge detection*. Proc. Royal Society of London B, 207(1167), 187–217. | https://doi.org/10.1098/rspb.1980.0020 |
| **BRICE** | Brice, C. R., & Fennema, C. L. (1970). *Scene analysis using regions*. Artificial Intelligence, 1(3–4), 205–226. | https://doi.org/10.1016/0004-3702(70)90008-1 |
| **HORO** | Horowitz, S. L., & Pavlidis, T. (1976). *Picture Segmentation by a Tree Traversal Algorithm*. Journal of the ACM (JACM), 23(2), 368–388. | https://doi.org/10.1145/321941.321956 |
| **CHV** | Chan, T. F., & Vese, L. A. (2001). *Active contours without edges*. IEEE Trans. Image Processing, 10(2), 266–277. | https://doi.org/10.1109/83.902291 |
| **BEZ** | Bezdek, J. C. (1981). *Pattern Recognition with Fuzzy Objective Function Algorithms*. Springer US (Plenum Press). | https://doi.org/10.1007/978-1-4757-0450-1 |
| **HARA** | Haralick, R. M., Shanmugam, K., & Dinstein, I. (1973). *Textural Features for Image Classification*. IEEE Trans. SMC, SMC-3(6), 610–621. | https://doi.org/10.1109/TSMC.1973.4309314 |
| **TEXTON** | Shotton, J., Winn, J., Rother, C., & Criminisi, A. (2006). *TextonBoost: Joint Appearance, Shape and Context Modeling for Multi-Class Object Recognition and Segmentation*. ECCV 2006, LNCS 3951, 1–15. | https://doi.org/10.1007/11744023_1 |
| **RENM** | Ren, X., & Malik, J. (2003). *Learning a classification model for segmentation*. IEEE ICCV 2003, Vol. 1, 10–17. | https://doi.org/10.1109/ICCV.2003.1238308 |
| **CAM** | Zhou, B., Khosla, A., Lapedriza, A., Oliva, A., & Torralba, A. (2016). *Learning Deep Features for Discriminative Localization*. IEEE CVPR 2016, 2921–2929. | https://doi.org/10.1109/CVPR.2016.319 |
| **CANNY** | Canny, J. (1986). *A Computational Approach to Edge Detection*. IEEE TPAMI, PAMI-8(6), 679–698. *(Menggantikan DOI cetak ulang 1987)*. | https://doi.org/10.1109/TPAMI.1986.4767851 |
| **GEMAN** | Geman, S., & Geman, D. (1984). *Stochastic Relaxation, Gibbs Distributions, and the Bayesian Restoration of Images*. IEEE TPAMI, PAMI-6(6), 721–741. *(Menggantikan DOI cetak ulang 1987)*. | https://doi.org/10.1109/TPAMI.1984.4767596 |

### B. 8 Sumber Klasik Tanpa DOI Crossref (Tetap `s: 'u'` — Belum Diverifikasi ke Sumber Primer)

| Kunci `data.js` | Rincian Bibliografi dari Pencarian Web | Alasan Tetap `s: 'u'` (Belum Diverifikasi) |
|---|---|---|
| **LAFF** | Lafferty, J., McCallum, A., & Pereira, F. C. N. (2001). *Conditional Random Fields: Probabilistic Models for Segmenting and Labeling Sequence Data*. Proc. 18th ICML, 282–289, Morgan Kaufmann (ISBN: 1-55860-778-1). | `10.5555/645530.655813` adalah handle ACM DL, bukan DOI Crossref (Crossref 404; halaman ACM 403). |
| **ROB** | Roberts, L. G. (1963). *Machine Perception of Three-Dimensional Solids*. Ph.D. Thesis, MIT (Lincoln Lab TR-315). | Tautan DSpace MIT (`dspace.mit.edu/handle/1721.1/11589`) mengembalikan 429 (firewall); cetak ulang Tippett dkk. (1965) belum diperiksa. |
| **BEUCH** | Beucher, S., & Lantuéjoul, C. (1979). *Use of watersheds in contour detection*. Int. Workshop on Image Processing, Rennes, 1979. | Tautan CMM mengembalikan halaman HTML, bukan PDF langsung; belum terbukti dari sumber primer. |
| **SOB** | Sobel, I., & Feldman, G. (1968). *A 3x3 Isotropic Gradient Operator for Image Processing*. Presentasi SAIL 1968; dikutip dalam Duda & Hart (1973), *Pattern Classification and Scene Analysis*, Wiley, hlm. 271–272. | Tidak terbit sebagai artikel ber-DOI; buku Duda & Hart (1973) belum dibuka langsung. |
| **PRE** | Prewitt, J. M. S. (1970). *Object Enhancement and Extraction*. Dalam B. S. Lipkin & A. Rosenfeld (Eds.), *Picture Processing and Psychopictorics*, Academic Press, hlm. 75–149. | Bab buku cetak 1970 tanpa DOI per-bab di Crossref; buku belum dibuka langsung. |
| **NIBL** | Niblack, W. (1986). *An Introduction to Digital Image Processing*, Strandberg / Prentice-Hall, hlm. 115–116 (ISBN: 978-0-13-480674-7). | Buku cetak tanpa DOI Crossref; buku belum dibuka langsung. |
| **MQ** | MacQueen, J. B. (1967). *Some Methods for Classification and Analysis of Multivariate Observations*. Proc. 5th Berkeley Symp. Math. Stat. Prob., Vol. 1, 281–297. | Prosiding 1967 tanpa DOI Crossref; teks asli belum dibuka langsung. |
| **MATH** | Matheron, G. & Serra, J. (kelahiran morfologi matematis 1964; monograf Matheron 1967/1975 dan Serra 1982). | Buku cetak tanpa DOI Crossref; buku asli belum dibuka langsung. |

---

## 5. Tugas Baris 4: Papan Cerita & Naskah Video Penjelasan (90–120 Detik) — Diselaraskan Kata per Kata dengan `data.js`

- **Judul:** Memahami Segmentasi Citra dalam Dua Menit
- **Durasi:** ~115 detik (sekitar 225 kata)
- **Bahasa:** Indonesia
- **Penyelarasan dengan `taksonomi-segmentasi/data.js`:**
  - Nama dan rentang tahun ketujuh babak sejarah di Segmen 3 kini **persis mengikuti `ERAS` di `data.js` (baris 433–441)** beserta pola *"pertanyaan/kelemahan babak sebelumnya → jawaban babak berikutnya"*.
  - Nama ketujuh kelompok di Segmen 4 **persis mengikuti `G` di `data.js` (baris 10–18)**.
  - Angka ringkasan sumber di Segmen 6 **persis mengikuti hitungan terbaru `data.js` (88 sumber: 68 metadata cocok, 12 register repo, 8 belum diverifikasi)**.

### Tabel Papan Cerita (*Storyboard*) & Narasi Suara (*Voice-Over*)

| Segmen & Waktu | Visual di Layar (Ilustrasi Sendiri / Tanpa Gambar Berhak Cipta) | Teks Layar (*On-Screen Text*) — Persis `data.js` | Narasi Suara (*Voice-Over*) |
|---|---|---|---|
| **1. Pertanyaan** (0:00–0:10) | Foto/ilustrasi jalan dengan dua mobil, badan jalan, dan langit; lalu tiap bagian diwarnai per piksel. | **Segmentasi Citra**<br>Memutuskan piksel ini milik bagian mana.<br>*(1) Membagi wilayah + (2) Memberi identitas kelas `[Interpretasi]`* | "Segmentasi citra berarti memutuskan: tiap piksel ini milik bagian mana? Prosesnya mencakup dua hal: membagi citra menjadi wilayah, dan memberi identitas kelas pada wilayah tersebut." |
| **2. Tiga Tugas** (0:10–0:30) | Tiga versi *mask* pada foto yang sama:<br>1) *Semantic* (mobil, mobil)<br>2) *Instance* (mobil-1, mobil-2)<br>3) *Panoptic* (mobil-1, mobil-2, ditambah jalan & langit). | **Tiga Tugas Segmentasi:**<br>• **Semantic:** mobil, mobil<br>• **Instance:** mobil-1, mobil-2<br>• **Panoptic:** tambah jalan & langit (Kirillov dkk., 2018) `[Fakta bersumber]` | "Ada tiga tugas utama. *Semantic segmentation* memberi label kelas yang sama untuk semua mobil. *Instance segmentation* membedakan mobil-satu dan mobil-dua. Sedangkan *panoptic segmentation* menyatukan objek individual tersebut dengan wilayah latar seperti jalan dan langit." |
| **3. Tujuh Babak Sejarah** (0:30–1:00) | Garis waktu tampilan `#hist` dengan 7 pita babak dan lencana besar: `[Interpretasi: Narasi Orientasi, Bukan Bukti Tren]`. | **7 Babak Sejarah (`#hist`) `[Interpretasi]`:**<br>1. **Piksel & gradien** (1960–1985): Ambang, tepi, wilayah<br>2. **Teori & energi** (1985–1995): Kontur aktif, Mumford–Shah, MRF<br>3. **Clustering & graph** (1995–2005): K-Means, Mean Shift, Graph Cut, N-Cut<br>4. **ML klasik & superpixel** (2005–2013): Fitur rancangan + SVM/RF + CRF; SLIC<br>5. **Revolusi CNN** (2013–2019): FCN, U-Net, DeepLab, Mask R-CNN<br>6. **Transformer & hibrida** (2019–2023): ViT, Swin, SegFormer, Mask2Former, TransUNet<br>7. **Foundation model** (2023–2026): SAM, MedSAM, SAM 2, SAM 3 | "Sebagai narasi orientasi di tampilan Sejarah, ada tujuh babak yang lahir dari kelemahan babak sebelumnya. Babak pertama, *Piksel dan gradien*, memisahkan objek secara otomatis lewat ambang, tepi, dan wilayah, tetapi mudah putus dan peka *noise*. Babak kedua, *Teori dan energi*, menjamin batas mulus lewat kontur aktif dan MRF, namun lambat dan sensitif inisialisasi. Babak ketiga, *Clustering dan graph*, mengelompokkan banyak kelas secara global, tetapi belum tahu makna kelas. Babak keempat, *ML klasik dan superpixel*, memberi nama kelas lewat fitur rancangan manual, namun sulit untuk adegan kompleks. Babak kelima, *Revolusi CNN* seperti FCN dan U-Net, mempelajari fitur otomatis, tetapi konteks globalnya terbatas. Babak keenam, *Transformer dan hibrida*, menambah konteks global meski haus data. Dan babak ketujuh, *Foundation model* seperti SAM, melayani banyak tugas lewat *prompt*, walau masih berat dan perlu adaptasi di domain khusus." |
| **4. Taksonomi** (1:00–1:25) | Pohon 7 kelompok (`#tree`) tampil berdampingan dengan catatan multi-sumbu (tugas, arsitektur, supervisi, ruang label, domain). | **7 Kelompok Peta Taksonomi `[Usulan]`:**<br>1. Klasik: aturan piksel & wilayah<br>2. Klasik: optimasi & energi<br>3. Pembelajaran mesin klasik<br>4. Deep learning<br>5. Foundation model & promptable<br>6. Strategi pelatihan (lintas)<br>7. Komponen pipeline | "Di peta ini, metode disusun ke dalam tujuh kelompok: dua kelompok klasik berbasis aturan dan energi, pembelajaran mesin klasik, *deep learning*, *foundation model*, strategi pelatihan lintas metode, serta komponen *pipeline*. Pembagian ini bersifat usulan karena satu metode dapat berada di beberapa sumbu sekaligus: tugas, arsitektur, supervisi, hingga domain." |
| **5. Peluang = Pertanyaan** (1:25–1:45) | Tampilan `#opp` menampilkan matriks keluarga × tantangan dan kartu hipotesis H1, H2, dan H4 berlabel `[Dugaan]`. | **Peluang = Pertanyaan, Bukan Temuan `[Dugaan]`:**<br>• **H1:** Adaptasi foundation model (SAM) ke domain khusus?<br>• **H2:** Foundation model sebagai pembuat pseudo-label?<br>• **H4:** Ketahanan foundation model terhadap pergeseran domain?<br>*(Perlu dibuktikan lewat SLR)* | "Bagian peluang riset di peta ini berisi pertanyaan, bukan klaim temuan. Tiga hipotesis berlabel dugaan di antaranya adalah: adaptasi *foundation model* seperti SAM ke domain khusus, pemanfaatannya sebagai pembuat *pseudo-label* untuk menghemat anotasi, serta ketahanannya terhadap pergeseran domain. Semuanya masih perlu dibuktikan lewat *Systematic Literature Review*." |
| **6. Batas & Sumber** (1:45–2:00) | Tampilan `#src` dengan ringkasan status verifikasi 88 sumber dan tautan DOI/arXiv. | **Batas Peta Saat Ini (2026-11-16):**<br>• Draf orientasi `[Usulan]/[Interpretasi]`, **belum hasil SLR**<br>• 88 Sumber: 68 metadata cocok (Crossref/arXiv), 12 register repo, 8 belum diverifikasi<br>• 4 artikel di `artikel/` telah dibaca penuh; sumber primer lainnya baru dicocokkan metadatanya | "Penting dicatat: peta ini belum merupakan hasil SLR. Dari delapan puluh delapan sumber yang tercatat, baru empat artikel pembanding yang dibaca penuh dan enam puluh delapan dicocokkan metadatanya ke Crossref dan arXiv, sementara isi penuh paper primer lainnya masih harus dibaca. Daftar sumber lengkap dapat diperiksa langsung pada tampilan Sumber." |

### Daftar Sumber Terverifikasi untuk Layar Akhir (*End-Screen Credits*) [Fakta bersumber: metadata cocok di Crossref/arXiv]
- Otsu (1979) — `https://doi.org/10.1109/TSMC.1979.4310076`
- Canny (1986) — `https://doi.org/10.1109/TPAMI.1986.4767851`
- Kass, Witkin & Terzopoulos (1988) — `https://doi.org/10.1007/BF00133570`
- Shi & Malik (2000) — `https://doi.org/10.1109/34.868688`
- Long, Shelhamer & Darrell / FCN (2014/2015) — `https://arxiv.org/abs/1411.4038`
- Ronneberger, Fischer & Brox / U-Net (2015) — `https://arxiv.org/abs/1505.04597`
- Kirillov dkk. / Panoptic Segmentation (2018/2019) — `https://arxiv.org/abs/1801.00868`
- Cheng dkk. / Mask2Former (2021/2022) — `https://arxiv.org/abs/2112.01527`
- Kirillov dkk. / Segment Anything (2023) — `https://arxiv.org/abs/2304.02643`
- Goswami, Agarwal & Rao / MFHIST (2021) — `https://doi.org/10.1109/ACCESS.2021.3055678`
