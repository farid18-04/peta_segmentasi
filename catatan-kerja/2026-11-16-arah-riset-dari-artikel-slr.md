# Arah riset dan gap penelitian segmentasi, menurut artikel SLR/tinjauan

Disusun 2026-11-16 oleh Farid dengan bantuan Claude Code, dari kolom "Gap / future works" tabel SLR di Atlas (`atlas/slr/slr.js`). 82 butir, 9 tema, 22 artikel.

**Cara membaca.** Setiap butir adalah gap atau arah riset *yang dinyatakan penulis artikel*, bukan celah yang saya temukan sendiri dan bukan kelemahan metodologi tinjauan. Pengelompokan ke tema adalah [Interpretasi] penyusun. Butir bertanda "[dari ringkasan model]" belum dicek ke teks asli. Pernyataan penulis bertanggal artikelnya; arah yang disebut "belum ada" pada 2017–2024 bisa sudah terisi pada 2026 (lihat catatan pencarian 2025–2026).

## A. Menurut tema

### Data & label (17 butir)
- **Zhang & Wang 2024:** Perolehan label berkualitas tinggi sulit: inventaris longsor tak lengkap dan ditandai manual (5.1.1)
- **Urrea & Vélez 2025:** Dataset citra kontras rendah yang beragam, berskala besar, dan beranotasi masih terbatas; perlu augmentasi sintetis (Bagian 5.3, 8)
- **Urrea & Vélez 2025:** Pembelajaran self-supervised dan few-shot untuk mengurangi label (Bagian 8)
- **Hoeser dkk. 2020:** Pelabelan dataset mahal: perlu supervisi lemah dan data sintetis (hanya sekali dipakai dalam studi yang ditinjau) (4.2)
- **Md Jelas dkk. 2024:** Dataset berskala besar masih menjadi hambatan utama pelatihan arsitektur deep learning [dari ringkasan model]
- **Gupta & Mishra 2024:** Dataset kecil dan mirip tekstur kulit; model umumnya hanya diuji pada satu dataset, perlu multi-dataset
- **Minaee dkk. 2021:** Dataset segmentasi yang lebih menantang dan untuk jenis citra berbeda masih dibutuhkan (Bagian VI-A) [dari ringkasan model]
- **Minaee dkk. 2021:** Label segmentasi sulit dikumpulkan; supervisi lemah atau tanpa label perlu dikembangkan; reinforcement learning hampir tak diteliti untuk segmentasi (VI-C) [pernyataan 2021]
- **Ulku & Akagündüz 2022:** Anotasi tingkat piksel mahal dan memakan waktu; generalisasi ke domain dan kelas baru lemah; butuh real-time dengan akurasi tinggi (Future Scope)
- **Ulku & Akagündüz 2022:** Supervisi lemah: peta aktivasi kelas (CAM) hanya menandai area diskriminatif kecil dan kurang cocok untuk objek besar
- **Cărunta dkk. 2025:** Supervisi lemah untuk mengurangi biaya label tingkat piksel (V-B)
- **Cărunta dkk. 2025:** Zero/one/few-shot lebih diuji pada Pascal VOC dan Context daripada adegan jalan kota (V-C)
- **Brar dkk. 2025:** Menambah sumber data selain citra mentah (mis. kedalaman); anotasi lebih baik
- **Yu dkk. 2023:** Data berlabel langka: transfer learning, semi/tak-terawasi, few-shot; reinforcement learning jarang diteliti
- **Keshavarzi dkk. 2025:** Penyakit pada buah dan batang (bukan hanya daun) perlu segmentasi per piksel; dataset gabungan terkendali dan lapangan, berbagai cahaya (4.1.3)
- **Keshavarzi dkk. 2025:** Tahap awal sampai parah dan beberapa penyakit sekaligus kurang diteliti; pengaruh metode anotasi belum dikaji (4.1.3)
- **Keshavarzi dkk. 2025:** Augmentasi realistis untuk kondisi lapangan (cahaya, debu, hujan, bayangan) dan dampak GAN pada tiap penyakit perlu diuji (4.1.3)

### Efisiensi & real-time (13 butir)
- **Akosah dkk. 2024:** Pemantauan longsor waktu nyata untuk sistem peringatan dini perlu diteliti
- **Urrea & Vélez 2025:** Transformer ringan dan hemat energi (kuantisasi, distilasi, pruning) untuk penerapan waktu nyata dan perangkat seluler (Bagian 8)
- **Abueed dkk. 2025:** Metaheuristik butuh komputasi besar sehingga sulit untuk waktu nyata; model perlu dikompresi, backbone ringan, dan alur kasar-ke-halus untuk latensi rendah (Bagian 8)
- **Abueed dkk. 2025:** Integrasi model ke praktik klinis dan solusi waktu nyata masih menjadi tantangan (Bagian 8)
- **Hoeser dkk. 2020:** Arsitektur efisien parameter (MobileNet, NAS) dan khusus observasi bumi; loss yang memuat pengetahuan pakar (4.2)
- **Md Jelas dkk. 2024:** Efisiensi komputasi dan kebutuhan sumber daya untuk penerapan nyata [dari ringkasan model, belum dicek ke teks asli]
- **Minaee dkk. 2021:** Sebagian besar model belum real-time dan butuh memori besar saat inferensi (VI-D/E)
- **Ulku & Akagündüz 2022:** Strategi real-time cenderung menurunkan daya pembeda dan menghilangkan batas objek atau objek kecil
- **Cărunta dkk. 2025:** Model real-time yang sekaligus akurat dan cepat: Transformer ringan dengan akurasi tinggi masih tantangan serius (V-A)
- **Yu dkk. 2023:** Komputasi besar dan kebutuhan real-time (>=25 fps); jaringan ringan belum cukup
- **Ranjbarzadeh dkk. 2023:** Meski banyak karya DL untuk segmentasi tumor payudara, akurasi dan waktu eksekusi masih perlu ditingkatkan agar mencapai potensi penuh (kesimpulan; rumusan umum)
- **Garcia-Garcia dkk. 2017:** Waktu eksekusi dan memori hampir tidak pernah dilaporkan (V-C)
- **Keshavarzi dkk. 2025:** Kompleksitas vision transformer dan waktu latih CNN perlu dikurangi untuk waktu nyata; interpretabilitas model (Bagian 8)

### Model baru (transformer, SAM, difusi, foundation) (13 butir)
- **Zhang & Wang 2024:** Peluang: jaringan saraf berbasis fisika (PINN), model pralatih besar, dan pembelajaran kontrastif untuk longsor (5.2)
- **Abueed dkk. 2025:** Penyempurnaan batas tumor adalah tantangan utama untuk sebagian besar penerapan (Bagian 8)
- **Abueed dkk. 2025:** State space model (SSM) dan arsitektur adaptif-mandiri (nnU-Net, Auto U-Net, NAS-UNet) belum terintegrasi ke U-Net untuk tumor, terutama kasus rumit dan 3D (Bagian 8)
- **Md Jelas dkk. 2024:** U-Net, DeepLabV3, SegNet, FCN dinilai masih kehilangan informasi spasial dan lemah dalam representasi fitur; penempatan unit SPP pada U-Net belum dioptimalkan [dari ringkasan model]
- **Gupta & Mishra 2024:** Transformer, SAM, dan model difusi untuk segmentasi polip
- **Ulku & Akagündüz 2022:** Penggabungan informasi konteks global dengan lokalisasi piksel yang halus tetap tantangan utama (Conclusions)
- **Cărunta dkk. 2025:** State space model (Vision Mamba) belum dipakai untuk dataset mengemudi otonom; baru di penginderaan jauh dan medis (V-F) [pernyataan 2025]
- **Ramadan dkk. 2020:** Keterbatasan per metode dicatat di Tabel 3 (mis. butuh penyetelan banyak parameter, bergantung kualitas proposal objek); tidak ada bagian arah riset tersendiri di bagian yang dibaca
- **Goswami dkk. 2021 (MFHIST):** Tren menuju metode reinforcement (umpan balik pada segmen)
- **Gupta & Bhadauria 2022:** Algoritma usulan semi-otomatis: pengguna harus menunjuk klaster objek dan jumlah klaster yang digabung (keterbatasan penulis; ini artikel metode, bukan tinjauan)
- **Rafi dkk. 2024:** Belum ada karya yang memanfaatkan vision transformer pada domain generalization segmentasi; ViT perlu diteliti sebagai backbone (8.1)
- **Rafi dkk. 2024:** Model bahasa-visi, open vocabulary, dan MLLM belum dispesialisasikan untuk DG segmentasi (8.6–8.8)
- **Schwonberg & Gottschalk 2025:** DG dengan foundation model: arah menjanjikan, riset masih tahap awal

### Generalisasi domain/geografi (10 butir)
- **Akosah dkk. 2024:** Algoritma dan teknik penginderaan jauh yang ada belum dapat digeneralisasi ke seluruh dunia; perlu teknologi dan rentang metrik akurasi standar yang diterima bersama (sudut pandang deteksi longsor, bukan segmentasi umum)
- **Akosah dkk. 2024:** Banyak model dibangun untuk satu studi kasus dan belum tentu berlaku di tempat lain; sebagian punya keterbatasan signifikan
- **Akosah dkk. 2024:** Kekurangan studi di Afrika, Amerika Selatan, dan Eropa Timur
- **Agboola dkk. 2026:** Cakupan geografis lebih luas (Eropa, Afrika, Amerika Utara kurang terwakili)
- **Zhang & Wang 2024:** Generalisasi model, integrasi data multi-sumber, interpretabilitas, dan kebutuhan komputasi disebut sebagai tantangan (judul 5.1.2-5.1.5; isi belum dibaca)
- **Hoeser dkk. 2020:** Dataset berskala global dibutuhkan agar model transferabel antar-wilayah dan tidak overfit (4.2)
- **Ulku & Akagündüz 2022:** Few-shot hanya menangani satu kelas tak terlihat; zero-shot sulit membedakan kelas terlihat dan tak terlihat (bias ke kelas terlihat) sehingga kinerja turun
- **Ulku & Akagündüz 2022:** Citra sintetis menurunkan biaya label tetapi menimbulkan pergeseran domain; adaptasi domain diperlukan
- **Cărunta dkk. 2025:** Domain adaptation sintetis-ke-nyata tanpa label target dan incremental learning (lupa katastrofik) layak diteliti lebih lanjut (V-D, V-E)
- **Rafi dkk. 2024:** Continual domain generalization: penulis menyatakan belum ada karya (8.2); generalisasi saat uji (test-time) belum banyak dijelajahi (8.3)

### Modalitas (3D, multi-sumber) (9 butir)
- **Akosah dkk. 2024:** Teknologi penginderaan jauh lain (UAV resolusi tinggi, Sentinel-1/2, ASTER) lebih baik tetapi kurang dipakai dibanding Landsat dan DEM
- **Urrea & Vélez 2025:** Fusi data multimodal (LiDAR, termal, hiperspektral) untuk kondisi sulit (Bagian 8)
- **Hoeser dkk. 2020:** Aplikasi multi-temporal masih jarang; kombinasi CNN dengan LSTM untuk dinamika objek dan prediksi (4.2)
- **Minaee dkk. 2021:** Cara terbaik menerapkan CNN pada point cloud 3D belum jelas (VI-F)
- **Yu dkk. 2023:** Segmentasi 3D (RGB-D, point cloud, voxel, mesh); data tak terstruktur dan tak merata
- **Garcia-Garcia dkk. 2017:** Dataset 3D semantik berskala besar sangat dibutuhkan; segmentasi point cloud belum terpecahkan (V-D)
- **Garcia-Garcia dkk. 2017:** Dataset video sedikit dan koherensi temporal belum ditangani secara eksplisit (V-D) [pernyataan 2017]
- **Schwonberg & Gottschalk 2025:** Memperluas ke pengemudian otomatis end-to-end dan DG pada tingkat sistem
- **Keshavarzi dkk. 2025:** Identifikasi per penyakit (bukan satu label) dan penyakit mirip (Alternaria vs frog eye) butuh data multimodal; deteksi dini butuh multispektral/hiperspektral (Bagian 8)

### Evaluasi & standar (9 butir)
- **Agboola dkk. 2026:** Standar praktik evaluasi: evaluasi komparatif antar-model masih jarang
- **Abueed dkk. 2025:** Generalisasi di luar beberapa dataset terbatas; protokol praproses, metrik, dan pelaporan tidak seragam sehingga studi sulit dibandingkan (Bagian 8)
- **Ramadan dkk. 2020:** Perbandingan langsung antar-metode interaktif berbasis DL tidak dapat dilakukan karena kerangka, dataset, dan perangkat keras berbeda (Bagian 7)
- **Brar dkk. 2025:** Metrik evaluasi baru yang lebih mencerminkan kualitas batas
- **Goswami dkk. 2021 (MFHIST):** Evaluasi kuantitatif (metrik dan kompleksitas waktu) tiap pendekatan
- **Gupta & Bhadauria 2022:** Perlu dibandingkan dengan teknik segmentasi dan klasifikasi lain
- **Garcia-Garcia dkk. 2017:** Perbandingan metode yang adil sulit atau mustahil; metode perlu melaporkan hasil pada dataset standar dan prosedur latih lengkap (V-B, V-C) [dari ringkasan model]
- **Rafi dkk. 2024:** Benchmark skala besar untuk pergeseran tak stasioner dan penerapan industri (8.4)
- **Keshavarzi dkk. 2025:** Kelas sehat sering diabaikan dalam evaluasi; analisis per kelas dan ablasi dengan visualisasi masih kurang (4.3.3)

### Hibrida/ensemble/fusi (6 butir)
- **Agboola dkk. 2026:** Keragaman metode yang lebih luas (U-Net dominan)
- **Sohail dkk. 2022:** Tidak ada studi terpilih yang memakai ensemble learning (disebut celah oleh penulis)
- **Md Jelas dkk. 2024:** Atensi, konvolusi grup, dan shuffle layak diteliti untuk mengurangi overfitting dan beban komputasi [dari ringkasan model]
- **Gupta & Mishra 2024:** Model hibrida ML+DL untuk segmentasi polip (penulis: belum ada riset; klaim kuat, perlu dicek)
- **Gupta & Mishra 2024:** Model atensi digabung ML/DL; RNN untuk informasi temporal video; GAN hibrida encoder–decoder
- **Brar dkk. 2025:** Menggabungkan DL dengan metode konvensional (hibrida, multi-tahap, atensi, transfer learning)

### Interpretabilitas (4 butir)
- **Urrea & Vélez 2025:** Etika, interpretabilitas, dan penjelasan (explainability) pada keputusan kritis (Bagian 6, 8)
- **Minaee dkk. 2021:** Studi konkret tentang perilaku/dinamika model segmentasi deep learning belum ada (VI-B)
- **Yu dkk. 2023:** Deep learning sulit dijelaskan sehingga membatasi ketahanan dan keandalan
- **Rafi dkk. 2024:** Interpretabilitas metode DG non-invarian belum memadai (8.5)

### Tugas (panoptic dsb.) (1 butir)
- **Yu dkk. 2023:** Segmentasi semantic, instance, dan panoptic tetap menjadi titik panas (panoptic sulit satu alur)

## B. Menurut artikel (dan seberapa dalam bagian gapnya dibaca)

| Artikel | Jenis | Dibaca | Jumlah butir |
|---|---|---|---|
| Akosah dkk. 2024 | SLR | PDF sebagian (hlm. 2–4) | 5 |
| Agboola dkk. 2026 | SLR | PDF sebagian (hlm. 2–4; naskah pra-terbit) | 3 |
| Zhang & Wang 2024 | Tinjauan | PDF: Bagian 5 (tantangan dan peluang) dibaca; isi 5.1.2-5.1.5 hanya judul | 3 |
| Sohail dkk. 2022 | SLR | PDF sebagian (hlm. 1–3) | 1 |
| Urrea & Vélez 2025 | SLR | PDF: Bagian 8 (arah masa depan) dibaca; bagian lain belum | 5 |
| Abueed dkk. 2025 | SLR | PDF: Bagian 8 (diskusi dan arah riset) dibaca; bagian lain belum | 5 |
| Hoeser dkk. 2020 | Tinjauan | PDF: Bagian 4.2 (prospek masa depan) dibaca; bagian lain belum | 4 |
| Md Jelas dkk. 2024 | SLR | abstrak | 4 |
| Gupta & Mishra 2024 | SLR | PDF sebagian (hlm. 1–8 dan 38–46; bagian 3–6 dan daftar pustaka dilewati) | 4 |
| Minaee dkk. 2021 | Survei | abstrak | 5 |
| Ulku & Akagündüz 2022 | Survei | PDF: bagian Future Scope dan Conclusions dibaca; bagian lain belum | 6 |
| Cărunta dkk. 2025 | Survei | PDF: Bagian V (arah riset) dibaca; bagian lain belum | 5 |
| Ramadan dkk. 2020 | Survei | PDF: Bagian 7-9 dibaca sebagian (tidak ada bagian arah riset); bagian lain belum | 2 |
| Brar dkk. 2025 | Tinjauan | PDF sebagian (hlm. 1–2) | 3 |
| Goswami dkk. 2021 (MFHIST) | Taksonomi | PDF: isi utama selesai (hlm. 1–12; hlm. 13–14 daftar pustaka dilewati) | 2 |
| Yu dkk. 2023 | Tinjauan | PDF: isi utama selesai (hlm. 1–20; hlm. 21–24 daftar pustaka dilewati) | 5 |
| Ranjbarzadeh dkk. 2023 | Tinjauan | PDF sebagian (hlm. 1–6) | 1 |
| Gupta & Bhadauria 2022 | Studi metode | PDF penuh | 2 |
| Garcia-Garcia dkk. 2017 | Tinjauan | judul | 4 |
| Rafi dkk. 2024 | Survei | PDF sebagian (hlm. 1–2) | 5 |
| Schwonberg & Gottschalk 2025 | Survei | PDF: isi utama selesai (hlm. 1–8; hlm. 9–12 daftar pustaka dilewati) | 2 |
| Keshavarzi dkk. 2025 | Tinjauan | PDF: Bagian 2, 4.1.3, 4.3.3, 8 dibaca; bagian lain belum | 6 |

## C. Batas
- Kedalaman bacaan berbeda: Minaee, Garcia-Garcia, dan Md Jelas dari ringkasan model; Zhang & Wang 5.1.2–5.1.5 baru judul; Ramadan 2020 tak punya bagian arah riset; Gupta & Bhadauria 2022 adalah artikel metode (bukan tinjauan).
- Ini sintesis awal, bukan hasil SLR yang dapat direplikasi.
