# Animasi 26 metode: Tahap 2 (riset konsep)

Disusun 2026-11-16 oleh Farid dengan bantuan Claude Code. Gambar acuan dikonfirmasi sama dengan 26 keluarga Atlas. Animasi tidak dimasukkan ke Atlas.

## Cara memeriksa dan batasnya
- **Bukti isi yang benar-benar dibaca:** (A) abstrak arXiv 33 makalah model modern (330 karakter pertama tiap abstrak, bukan isi penuh); (B) bagian buku Lei & Nandi 2023 (bab 1.2, bab 2, 3.1, ringkasan bab 5–7) untuk metode klasik; (C) bacaan terdahulu: Ulku & Akagündüz 2022 (bagian arah riset), MFHIST, Yu 2023, Schwonberg & Rafi (DG).
- **(D) hanya metadata:** judul, penulis, tahun cocok di Crossref/arXiv; isinya belum dibaca. Ini bukan verifikasi makna.
- Jadi "verifikasi" di sini berarti: pernyataan dasar tiap keluarga cocok dengan sumber yang saya baca atau tidak. Pernyataan detail (cara kerja langkah demi langkah) masih dari data Atlas [Interpretasi] kecuali disebut.
- **Analogi** (kolom `ana` di data, mis. "mengelompokkan kancing menurut warna") adalah buatan untuk penjelasan, bukan fakta bersumber. Naskah harus menandainya sebagai perumpamaan.

## Tabel bukti per keluarga
| No | Keluarga | Pernyataan inti yang didukung sumber | Sumber (ID, status) | Bukti | Catatan |
|---|---|---|---|---|---|
| 1 | Ambang | Ambang bergantung pada jumlah dan pemilihan ambang; hasil relatif kasar | Otsu v, Sauvola v, Niblack u | B (bab 1.2.1) | Otsu/Sauvola isinya belum dibaca |
| 2 | Deteksi tepi | Berbasis gradien (Sobel, Roberts, Canny); sulit menjadi kontur tertutup | Marr v, Canny v; Roberts, Sobel, Prewitt u | B (1.2.2) | Tiga operator klasik belum terverifikasi metadata |
| 3 | Wilayah | Region growing dari benih dan aturan tumbuh; split & merge membagi empat bagian lalu menggabung; benih sering ditentukan manual | Brice v, Horowitz v, Vincent v; Beucher u | B (1.2.3, ch6) | Watershed asli (Beucher) u |
| 4 | Clustering | k-means keras (keanggotaan 0/1); FCM lunak (0–1); GMM; abai informasi spasial | EM v, Bezdek v, MeanShift v, 7 makalah FCM v; MacQueen u | B (bab 2, 5, 7) | Isi makalah FCM belum dibaca |
| 5 | Graph | Piksel sebagai simpul, bobot kemiripan, dipotong (Ncut, graph cut, GrabCut, Felzenszwalb) | Ncut v, Boykov v, Felzenszwalb v, GrabCut v | D; scikit-image (web, tanpa pustaka primer) menyebut random walker | Penjelasan graf belum dibaca dari sumber primer |
| 6 | Active contour | Kurva berenergi, energi dalam (halus) dan luar (menarik ke fitur); level set | Snake v, Mumford–Shah v, Chan–Vese v | B (1.2.2) | Snake dan level set cocok dengan buku |
| 7 | Fitur rancangan + klasifier | Fitur dirancang manusia (GLCM, tekstur) | Haralick v, TextonBoost v | D | Isi belum dibaca |
| 8 | MRF / CRF | Label tetangga saling memengaruhi | Geman v; Lafferty u | D; MFHIST memuat MRF sebagai studi kasus (C) | CRF asli u |
| 9 | CNN semantic | Jaringan konvolusi penuh, piksel ke piksel (FCN); DeepLab menambah konvolusi atrous dan CRF; SegNet encoder-decoder | FCN, DLv1, SegNet, PSP, DLv3, DLv3+, HRNet semuanya v | A | SegNet juga berstruktur encoder-decoder (tumpang tindih dengan U-Net) |
| 10 | U-Net | Jalur menyempit lalu melebar simetris; augmentasi data kuat; Attention U-Net (gerbang atensi); UNet++ (skip bersarang); nnU-Net | UNET, ATTU, UNETPP, NNU v | A (nnU-Net: D) | Berasal dari segmentasi biomedis |
| 11 | Transformer | ViT memotong citra menjadi token; Swin (jendela bergeser); SegFormer (encoder hierarkis + dekoder MLP); MaskFormer (klasifikasi mask, bukan per piksel); Mask2Former | VIT, SWIN, SEGF, MASKF, M2F v | A | **ViT adalah model klasifikasi gambar**, bukan metode segmentasi; naskah harus menyebutnya dasar arsitektur |
| 12 | Hibrida | TransUNet: Transformer sebagai encoder pada kerangka U-Net; UNETR (encoder Transformer untuk 3D medis) | TUNET, UNETR, SWINU v | A | **Swin-Unet menyebut dirinya "pure Transformer"** (bukan hibrida): salah kelompok di data; perlu dipindah/dikoreksi |
| 13 | Mamba | U-Mamba: tangani ketergantungan jarak jauh untuk citra biomedis | UMAMBA v | A | Hanya satu rujukan, domain biomedis; klaim "lebih murah" perlu dicek, abstrak hanya menyebut kompleksitas komputasi Transformer sebagai masalah |
| 14 | Instance & panoptic | Mask R-CNN: deteksi + mask per instans; panoptic: gabungan semantik (kelas tiap piksel) dan instance, hasil koheren; Mask2Former: arsitektur universal | MRCNN, PANO, M2F v | A | Mask2Former ada di keluarga 11 dan 14 |
| 15 | SAM | Tugas, model, dan dataset baru; lebih dari 1 miliar mask pada 11 juta citra; dirancang dapat di-prompt | SAM v | A | Jumlah "miliar" dikutip abstrak |
| 16 | Turunan SAM | HQ-SAM: kualitas mask (struktur halus); MobileSAM: ringan untuk perangkat seluler; FastSAM: mengurangi biaya komputasi; MedSAM: domain medis | HQSAM, FASTSAM, MOBSAM v; MEDSAM v | A (MedSAM: D) | FastSAM bukan sekadar versi kecil SAM; hubungan arsitekturnya belum saya baca |
| 17 | SAM 2 | Promptable segmentation pada citra dan video; memori streaming | SAM2 v | A | |
| 18 | SAM 3 | Prompt konsep: frasa kata benda pendek atau contoh gambar; mendeteksi, menyegmentasi, dan melacak | SAM3 v | A | Terbit 2025; lihat catatan tanggal |
| 19 | Teks → deteksi → mask | Grounding DINO mendeteksi objek dari nama kategori atau frasa acuan (kotak) | GDINO v | A | **Alur "kotak → SAM → mask" tidak didukung satu sumber di data**; perlu sumber alur gabungannya (mis. proyek yang menggabungkan keduanya) atau dinyatakan [Interpretasi] |
| 20 | Semi-supervised | Konsistensi prediksi (Mean Teacher; weak-to-strong pada UniMatch) | MT v, UNIM v | A | **Mean Teacher dievaluasi pada klasifikasi**, bukan segmentasi; hanya UniMatch untuk segmentasi |
| 21 | Weakly-supervised | CAM menandai area diskriminatif kecil, bisa dipakai sebagai benih pseudo-mask; label bisa citra, titik, coretan, kotak | CAM v (D) | C (Ulku 2022 membahas CAM dan jenis label) | Makalah CAM sendiri adalah tentang lokalisasi |
| 22 | Unsupervised / self-supervised | Menemukan kategori tanpa anotasi; STEGO mendistilasi korespondensi fitur | DINO v, STEGO v | A | Dua konsep digabung di satu keluarga |
| 23 | Domain adaptation | Menyesuaikan dari domain sumber berlabel ke target tanpa label | ADAPT, DAF v | A | |
| 24 | Domain generalization | Melatih agar bekerja di domain yang belum dilihat; membedakannya dari adaptasi | Rafi 2024 (R3), Schwonberg 2025 (R4) | C (hlm. 1–2 Rafi, 1–8 Schwonberg) | Tidak punya algoritma di data; segmen cukup konseptual tanpa peragaan metode tertentu |
| 25 | Morfologi | Mengukur dan mengekstrak bentuk dengan elemen penstruktur; erosi, dilasi, opening, closing; dikonsep 1964 oleh Serra dan Matheron | MATH u | B (bab 3.1) | Sumber primer di data belum terverifikasi |
| 26 | Superpixel | Mengelompokkan piksel menjadi wilayah kecil; SLIC; dipakai sebagai praolah penggabungan wilayah | RENM v, SLIC v | B (1.2.3, ch7) | Buku menyebut keterbatasan: optimasi hanya di grid lokal |

## Koreksi yang harus masuk sebelum naskah (belum diterapkan ke data.js)
1. **Swin-Unet** bukan hibrida CNN–Transformer; pindahkan ke keluarga Transformer atau beri catatan.
2. **ViT** dan **Mean Teacher** adalah model klasifikasi; perlakukan sebagai rujukan dasar, bukan contoh metode segmentasi.
3. **Alur teks → kotak → SAM** perlu satu sumber alur gabungan atau diberi label [Interpretasi].
4. **Mamba** hanya satu rujukan biomedis; naskah tidak boleh menggeneralisasi.
5. **Domain generalization** tanpa algoritma di data; gunakan survei sebagai sumber konsep.
6. Delapan sumber klasik (Niblack, Roberts, Sobel, Prewitt, Beucher, MacQueen, Lafferty, Serra–Matheron) masih tak terverifikasi; naskah boleh menyebut nama pengusulnya hanya dengan label atau setelah dicocokkan.
7. Tahun dan nama pengusul di data yang berlabel [Interpretasi] tidak boleh diucapkan narator sebagai fakta mutlak.

## Status
Tahap 2 selesai pada tingkat dasar (pernyataan inti dan koreksi). Isi makalah penuh belum dibaca. Tahap 3 (rencana teknologi) sebagian sudah tertuang di catatan audit sumber daya; Tahap 4 dan seterusnya belum dikerjakan.
