# Pencarian karya 2025–2026 untuk empat tema dekat H4

Dibuat 2026-11-16 oleh Farid dengan bantuan Claude Code. **Metode:** pencarian judul/abstrak di arXiv (relevansi, tahun >= 2025) dan Crossref (terbit >= 2025-01-01), 14 kueri, lalu penyaringan manual atas judul; delapan kandidat terdekat dibaca abstraknya (750 karakter pertama). Bukan pencarian sistematis; isi makalah belum dibaca. Semua kesimpulan berlabel [Interpretasi]/[Dugaan].

## Temuan utama
**Tiga makalah 2025–2026 sudah menyentuh persis arah H4 yang dipertajam (foundation model, pergeseran domain, longsor/penginderaan jauh).** Karena itu klaim "belum dievaluasi di luar domain jalan" (catatan kopromotor, Schwonberg 2025) tidak boleh dipertahankan tanpa revisi.
- arXiv 2604.16663 (2026-04): *A Benchmark Study of Segmentation Models and Adaptation Strategies for Landslide Detection from Satellite Imagery*. Membandingkan CNN, segmentasi berbasis transformer, dan model dasar pralatih besar pada dataset GDCLD dengan protokol latih dan evaluasi yang sama; juga membandingkan fine-tuning penuh dengan varian hemat parameter. Abstrak terbaca hanya sebagian.
- arXiv 2511.04474 (2025-11): *Landslide Hazard Mapping with Geospatial Foundation Models: Geographical Generalizability, Data Scarcity, and Band Adaptability*. Prithvi-EO-2.0 dibandingkan dengan U-Net, U-Net++, Segformer, SwinV2-B, TerraMind, SatMAE pada tiga sumbu (sensor, label, domain); penulis melaporkan GeoFM unggul. [pernyataan penulis]
- arXiv 2608.09325 (2026-08): *GeoPhysAdapter: ... Cross-Domain Landslide Mapping with Vision Foundation Models*. Menyatakan model dasar visual masih menghasilkan alarm palsu berkeyakinan tinggi di wilayah, kejadian, dan sumber data yang tak terlihat; mengusulkan adaptasi berbasis terrain, material, dan pemicu.

**Yang mungkin masih terbuka [Dugaan, perlu baca isi]:** perbandingan yang benar-benar terkontrol, yaitu backbone dan data pra-latih disetarakan sehingga efek "foundation model" terpisah dari efek ukuran/arsitektur/data pra-latih. Abstrak ketiganya tidak menyebut kendali semacam itu, tetapi abstrak tidak cukup untuk memastikannya.

## Tema 1: domain generalization dengan transformer, VLM, Mamba, foundation model
- DG segmentasi dengan foundation model: FisherTune (arXiv 2503.17940, 2025); *Mamba as a Bridge: Where Vision Foundation Models Meet Vision Language Models for DG Semantic Segmentation* (CVPR 2025, doi 10.1109/cvpr52734.2025.01354); DGFMamba (Image and Vision Computing, 2026, doi 10.1016/j.imavis.2025.105800); *Concept-guided DG* (Pattern Recognition 2025, doi 10.1016/j.patcog.2025.111550); *Exploiting Domain Properties in Language-Driven DG* (ICCV 2025, doi 10.1109/iccv51701.2025.01933).
- Open vocabulary + DG: *Open-Vocabulary Domain Generalization in Urban-Scene Segmentation* (arXiv 2602.18853, 2026); *Leveraging Depth and Language for Open-Vocabulary DG Semantic Segmentation* (arXiv 2506.09881, 2025).
- Penginderaan jauh: *DG for semantic segmentation of remote sensing images via vision foundation model fine-tuning* (ISPRS J. 2025, doi 10.1016/j.isprsjprs.2025.09.004); FreeMix (Remote Sensing 2025, doi 10.3390/rs17081357); *Sensor Agnostic DG Framework for Geospatial Foundation Models* (arXiv 2505.01558, CVPRW 2025); D²FT-Net (IEEE TGRS 2026, doi 10.1109/tgrs.2026.3691111).
- Implikasi terhadap klaim Rafi 2024 ("belum ada ViT di DG", "VLM/MLLM belum dispesialisasikan"): sudah tidak berlaku untuk ViT, VLM, dan Mamba; MLLM di DG segmentasi belum terlihat di hasil [Dugaan].

## Tema 2: benchmark berskala besar dan ketahanan
Hasil pencarian tidak menemukan benchmark DG segmentasi baru berskala besar yang jelas; yang muncul spesifik domain: BAWSeg (UAV multispektral, Remote Sensing 2026), benchmark UAV open-vocabulary (Remote Sensing 2026), benchmark few-shot penginderaan jauh (IEEE GRSL 2026), dan benchmark longsor di atas. [Dugaan: kueri belum mencakup benchmark gabungan lintas-domain; belum dibuktikan tidak ada.]

## Tema 3: generalisasi geografis (penginderaan jauh dan longsor)
Selain tiga makalah di atas: *Cross-Regional Landslide Segmentation* via wavelet (IGARSS 2026, doi 10.1109/igarss60577.2026.11730868); *Geographic Bias Analysis and Cross-Domain Generalization in ... Building Damage Assessment* (Remote Sensing 2026, doi 10.3390/rs18101529); *Landslide4Sense* seleksi kanal (arXiv 2605.09746, 2026); *Auto-Prompting SAM for Weakly Supervised Landslide Extraction* (arXiv 2501.13426, 2025); MMCA-SAM (2026). Klaim Agboola 2026 (kurang studi di luar Asia/Amerika Selatan) perlu dibandingkan: sebagian karya di atas memakai dataset global (GDCLD).

## Tema 4: evaluasi adil dan terkontrol
Tidak ada penelitian terkontrol "backbone dan pra-latih disetarakan" untuk segmentasi lintas domain yang terlihat pada judul. Terdekat: arXiv 2510.08617 *Reproducible Evaluation of Data Augmentation and Loss Functions for Brain Tumor Segmentation* (2025); arXiv 2506.10825 *Generalist Models in Medical Image Segmentation: survey dan perbandingan dengan model spesifik tugas* (2025); *Under- and over-segmentation: new metrics* (Array 2025, doi 10.1016/j.array.2025.100624); HS-mIoU untuk open-vocabulary (SSRN 2026, pra-cetak). [Dugaan]

## Keputusan yang disarankan
1. Jangan lagi menulis "foundation model di domain longsor belum dievaluasi"; yang tersisa adalah celah **kontrol eksperimen** dan **ketahanan lintas-kejadian**, dan itu hanya [Dugaan] sampai tiga makalah dibaca penuh.
2. Langkah berikutnya: baca penuh 2604.16663 dan 2511.04474 (bagian metode dan keterbatasan), lalu putuskan apakah H4 dipertajam lagi atau diganti.
3. Belum didaftarkan ke `data.js` sebagai sumber (hanya catatan).
