# Bahan diskusi untuk kopromotor: arah H4, lingkup 3D, dan reinforcement learning

Disusun 2026-11-16 oleh Farid dengan bantuan Claude Code. Semua butir yang bukan fakta bersumber berlabel [Dugaan] atau [Interpretasi]; ini bahan diskusi, bukan klaim kebaruan dan bukan hasil SLR.

## 1. Pesan utama
Peta segmentasi citra kami (26 keluarga, 7 kelompok, 156 sumber, 101 di antaranya metadata sudah dicocokkan) sudah menunjuk satu arah yang cukup kuat untuk didiskusikan: **ketahanan model pralatih skala besar terhadap pergeseran domain, dievaluasi di luar domain jalan kota** (H4 yang dipertajam). Dua pertanyaan lain meminta keputusan Bapak/Ibu: lingkup 3D dan posisi reinforcement learning (RL).

## 2. H4 yang dipertajam
**Pertanyaan:** apakah foundation model lebih tahan pergeseran domain daripada model lain, bila dibandingkan secara terkontrol dan di domain selain pemandangan jalan, misalnya penginderaan jauh dan longsor?

**Bukti [Fakta bersumber, PDF dibaca]:**
- Schwonberg & Gottschalk 2025 (arXiv 2510.03540, pra-cetak): lebih dari 40 pendekatan domain generalization (DG) untuk segmentasi semantik. mIoU rata-rata di domain tak terlihat setelah dilatih pada GTA5: ResNet-101 + ImageNet sampai 48,0%; CLIP 54,7%; MiT-B5 sampai 59,7%; ViT-L + DinoV2 sampai 68,3%.
- Rafi dkk. 2024 (doi 10.1007/s10462-024-10817-z) mengaku survei DG pertama untuk segmentasi semantik.
- Agboola dkk. 2026 (SLR longsor, 152 studi): model encoder–decoder (U-Net) dominan; evaluasi komparatif antar-model jarang; studi terpusat di Asia dan Amerika Selatan.

**Celah yang tersisa [Dugaan, dari bacaan terbatas]:**
1. Perbandingan Schwonberg mencampur backbone dan pra-latihan; penulisnya sendiri menyebut pra-latihan skala besar berpengaruh. Kenaikan tidak murni karena "foundation model".
2. Semua tolok ukur DG yang dilaporkan adalah pemandangan jalan kota (Cityscapes, BDD100k, Mapillary). Belum terlihat evaluasi serupa di penginderaan jauh atau longsor.

**Catatan mutu sumber:** angka teks Schwonberg (57,8) tidak sama dengan puncak MiT-B5 di Tabel 1 (59,7); Sohail 2022 punya hitungan penyaringan yang tidak menjumlah; perbandingan kinerja Gupta & Mishra 2024 dikutip lintas makalah tanpa protokol seragam.

## 3. Lingkup 3D
Peta ini 2D. Rekomendasi kami: **tidak menjadikan 3D keluarga metode**, melainkan mencatatnya sebagai sumbu *modalitas data* (optik, SAR, LiDAR/DEM, fusi), karena longsor memakai data tersebut (Agboola 2026). **Pertanyaan:** apakah lingkup tesis cukup 2D dengan modalitas sebagai variabel?

## 4. Reinforcement learning (hasil pencarian)
Yu dkk. 2023 menyebut RL "jarang diteliti" untuk segmentasi; MFHIST (2021) menyebutnya tren. Kami mencari di Crossref dan arXiv (judul dan abstrak saja, bukan pencarian sistematis; arXiv diurutkan menurut tanggal sehingga cenderung condong ke 2026).
- Kandidat setelah membuang kecocokan palsu: 48. Sebelum 2024 ada karya RL untuk segmentasi (2020–2022), antara lain segmentasi interaktif dengan penentuan titik dalam, agen ganda untuk segmentasi interaktif 3D, dan segmentasi medis multi-langkah.
- Pada 2026 banyak judul menyangkut model bahasa multimodal yang dilatih RL untuk segmentasi bernalar (referring, video, medis, citra udara), serta agen berbasis SAM. Hitungan per tema (judul, kasar): penalaran/MLLM 14, agen/interaktif/prompt 11, seleksi data/active/few-shot 12, medis 26, video 6, penginderaan jauh/udara 4, 3D 3.
- Hanya satu tinjauan yang muncul (RL dalam segmentasi, kemoterapi, radioterapi; Micron 2024), jadi **tinjauan umum RL untuk segmentasi mungkin belum ada** [Dugaan].

**Kesimpulan sementara [Interpretasi]:** klaim "jarang diteliti" tidak didukung untuk 2026. Yang lebih tepat: peta kami **belum punya keluarga "segmentasi bernalar/agentik berbasis RL"**. Usulan: tidak menambah H10 sebagai hipotesis kebaruan; cukup menambah catatan atau keluarga bila disetujui.

## 5. Keputusan yang diminta
1. Setuju H4 yang dipertajam menjadi arah utama? (domain non-jalan, perbandingan terkontrol)
2. Lingkup 2D dengan modalitas sebagai sumbu: cukup?
3. Perlukah RL/segmentasi bernalar masuk peta sebagai keluarga ke-27, atau cukup dicatat?

## Lampiran A: sumber utama (belum semuanya dibaca penuh)
- Schwonberg & Gottschalk 2025. https://arxiv.org/abs/2510.03540 (PDF dibaca hlm. 1–8)
- Rafi dkk. 2024. https://doi.org/10.1007/s10462-024-10817-z (PDF hlm. 1–2)
- Agboola dkk. 2026. https://doi.org/10.1016/j.gsf.2026.102501 (PDF hlm. 2–4, naskah pra-terbit)
- Akosah dkk. 2024. https://doi.org/10.3390/rs16162947 (PDF hlm. 2–4; teladan protokol PRISMA)

## Lampiran B: contoh hasil pencarian RL (hanya judul/abstrak; isi belum dibaca)
- Sequential conditional RL, vertebra (2021). https://doi.org/10.1016/j.media.2020.101861
- Supervoxel multi-agen RL, segmentasi interaktif 3D (2021). https://doi.org/10.1109/tmi.2020.3048477
- Lokalisasi titik dalam, segmentasi interaktif (2021). https://doi.org/10.3390/s21186100
- Tinjauan RL: segmentasi, kemoterapi, radioterapi (2024). https://doi.org/10.1016/j.micron.2023.103583
- MedSAM-Agent (2026, arXiv 2602.03320); ConceptSeg-R1 (2026, arXiv 2605.20385); Aerial-R1 (2026, arXiv 2610.33056).
