# Referensi tambahan: tiga halaman web dan dua berkas baru di folder artikel

Dibaca 2026-11-16. Semua berstatus **bahan pendukung/pengajaran**, bukan sumber utama untuk klaim kebaruan. Label: [Fakta bersumber] hanya untuk apa yang tertulis di sumber; sisanya [Interpretasi].

## A. Halaman web (dibaca penuh oleh subagen web-fetch; ringkasan model, bukan kutipan)
| Sumber | Isi | Kegunaan | Batas |
|---|---|---|---|
| GeeksforGeeks, "Image Segmentation Techniques and Applications" (https://www.geeksforgeeks.org/computer-vision/image-segmentation-techniques-and-applications/) | Semantic/instance/panoptic; thresholding, edge (Sobel, Laplacian), region, klaster (K-means, GMM), watershed; U-Net, FCN, SegNet, Mask R-CNN, ViT; metrik IoU, Dice | Cek cakupan istilah pemula terhadap peta kita | Tidak merujuk pustaka primer; tanpa perbandingan kelebihan/kelemahan rinci. Jangan dikutip sebagai rujukan akademik |
| Chollet, *Deep Learning with Python* (edisi baru), bab 11 (https://deeplearningwithpython.io/chapters/chapter11_image-segmentation/) | Encoder-decoder (strided Conv2D, Conv2DTranspose), SAM dengan prompt titik/kotak, IoU | Penjelasan didaktik encoder-decoder dan SAM; merujuk Kirillov dkk. ICCV 2023 (arXiv 2304.02643) | Buku ajar; bukan peninjauan |
| scikit-image, kuliah 4 segmentasi (https://scikit-image.org/skimage-tutorials/lectures/4_segmentation.html) | Otsu/Li/Sauvola, random walker, active contour, watershed, SLIC, Chan-Vese, Felzenszwalb, RAG merging; batasan tiap metode | Contoh praktik dan batasan metode klasik; cocok untuk galeri 26 metode | Tanpa pustaka primer |

Temuan [Interpretasi]: ketiganya tidak menambah keluarga baru. Random walker, Chan-Vese, dan RAG merging perlu dicek apakah sudah punya simpul eksplisit di peta.

## B. Dua berkas baru di `artikel/` (PDF tidak masuk repo; .gitignore memblokir *.pdf)
1. **Tao Lei & Asoke K. Nandi, *Image Segmentation: Principles, Techniques, and Applications*, Wiley 2023** (334 hlm.). Baru daftar isi yang dibaca. Bagian I Prinsip (pengantar, klasterisasi: K-Means, FCM, hierarkis, spektral, GMM; morfologi matematis; jaringan saraf), Bagian II Metode (FCM cepat dan tahan noise, watershed dengan rekonstruksi morfologis adaptif, berbasis superpiksel), Bagian III Aplikasi (lalu lintas, medis, penginderaan jauh, material). Bab 1 membagi dasar segmentasi menjadi berbasis piksel, kontur, wilayah, dan jaringan saraf. Penutup bab lalu lintas menyebut Vision Transformer. Kegunaan: rujukan klasik-ke-hibrida (klaster, watershed, superpiksel) untuk kelompok non-DL. Catatan: berkas bernama libgen; hak cipta ada pada penerbit, jangan disalin ke repo atau dibagikan.
2. **Anuwanshi & Mayank, "Image Segmentation Techniques Using Python and Deep Learning" (SSRN 4328177, 12 hlm.)**. Makalah pra-cetak tingkat pemula: membagi menurut diskontinuitas dan kesamaan, lalu membandingkan teknik. Dua halaman awal dibaca. Mutu: penulis tampak mahasiswa; bahasa Inggris tidak rapi; belum ditinjau sejawat [Interpretasi]. Gunakan hanya sebagai referensi tambahan, bukan bukti.

## C. Pendaftaran ke data.js
Lima entri berstatus `r` ditambahkan: LEIN23, ANUW23, WEBGFG, WEBCHO, WEBSKI. Total sumber 161 (101 v, 49 r, 11 u). Belum dikaitkan ke simpul taksonomi mana pun.

## D. Isi bab 2, 5, 6, 7 buku Lei & Nandi (dibaca 2026-11-16: pendahuluan dan bagian "Discussion and Summary" tiap bab; bukan seluruh isi; teks hasil ekstraksi PDF)
**Bab 2, Klasterisasi** [Fakta bersumber, hlm. 21–34]
- Klasterisasi terdiri dari ekstraksi fitur, pengukuran kesamaan, dan pembagian; membahas lima algoritma: k-means, fuzzy c-means (FCM), spektral, hierarkis, dan campuran Gaussian (GMM). Ia termasuk pengenalan pola tak-terawasi.
- k-means memakai pembagian keras (keanggotaan 0 atau 1) dan, menurut penulis, mengabaikan ketidakpastian kelas sehingga membatasi kinerja.
- Ringkasan bab: k-means, FCM, dan GMM tetap cepat konvergen pada data citra tetapi mengabaikan informasi spasial sehingga hasilnya kasar. Spektral dan hierarkis butuh matriks ketetanggaan besar sehingga tak diuji pada citra, hanya data sintetis. Spektral kuat untuk data tak linear; FCM peka terhadap data berbentuk bola.
- Tiga tantangan menurut penulis: memadukan informasi spasial citra, efisiensi, dan menentukan jumlah klaster secara adaptif.

**Bab 5, FCM cepat dan tahan noise (FRFCM)** [hlm. 99–121]
- Rantai perbaikan FCM: FCM (Bezdek) → FCM_S (kendala spasial; lambat karena tetangga dihitung tiap iterasi) → FCM_S1/S2 (filter rata-rata/median di muka; sulit tahu jenis noise) → EnFCM (klasterisasi pada histogram; hasil setara FCM_S) → FGFCM (ukuran kesamaan lokal; histogram) → FLICM/KWFLICM (tanpa parameter) → NWFCM, NDFCM.
- Usulan penulis (FRFCM): rekonstruksi morfologis plus penyaringan keanggotaan, dibandingkan dengan sembilan algoritma pada citra sintetis 256×256 (derau Gauss, garam-merica, seragam), citra medis dan aurora, serta citra warna.
- Catatan hasil: FCM_S1 buruk terhadap garam-merica karena filter rata-rata; FCM_S2 baik karena median; FLICM dan KWFLICM peka garam-merica. Klaim bahwa FRFCM terbaik berasal dari penulisnya sendiri [Interpretasi: hasil usulan sendiri, perlu replikasi independen].

**Bab 6, Watershed dengan rekonstruksi morfologis adaptif (AMR)** [hlm. 125–149]
- Dua kelemahan rekonstruksi morfologis (MR) pada segmentasi berbenih (watershed, random walker): sulit menekan over-segmentation tanpa menghilangkan detail kontur, dan peka terhadap skala elemen penstruktur (terlalu kecil → over-segmentation, terlalu besar → under-segmentation).
- Cara lain yang dibahas: imposisi H-min (bergantung ambang, bisa melewatkan batas), penggabungan wilayah (iteratif, mahal), detektor kontur gPb (mahal) dan structured edge (butuh memori besar untuk pelatihan), oriented edge forests. Detektor lebih baik tetap menghasilkan banyak benih sehingga over-segmentation.
- Usulan AMR: rekonstruksi gradien pada banyak skala, lalu maksimum titik-demi-titik; elemen kecil untuk gradien besar, besar untuk gradien kecil. Uji pada BSDS500; hasil insensitif terhadap parameter η (≤10⁻⁴) dan s (1–6) menurut penulis.

**Bab 7, Segmentasi cepat berbasis superpiksel (SFFCM)** [hlm. 151–176]
- Pengelompokan: tak-terawasi (graph cut, active contour, watershed, HMRF, fuzzy entropy) lawan terawasi (CNN, FCN). Penulis menyatakan CNN/FCN butuh banyak data berlabel dan kontur kasar karena pada dasarnya klasifikasi [pernyataan penulis, 2023; tak mencerminkan kemajuan setelah itu].
- Algoritma FCM berfokus pada dua kelompok: jendela tetangga tetap (FCM_S, FGFCM, FLICM, NWFCM, NDFCM, KWFLICM) dan tetangga adaptif (Liu, Bai, FLICM adaptif); kelompok kedua lebih tahan derau menurut penulis. HMRF memanfaatkan tetangga keanggotaan.
- Usulan SFFCM: superpiksel (MMGR) lalu FCM pada histogram superpiksel; diuji pada sintetis, BSDS, dan MSRC; dibandingkan dengan sembilan algoritma. Hasil: FCM, HMRF-FCM, FLICM, NWFCM peka derau; FGFCM, NDFCM, FRFCM tahan Gauss tetapi peka garam-merica padat; KWFLICM, Liu, dan SFFCM tahan keduanya.

**Kegunaan untuk peta** [Interpretasi]
1. Memperkuat sisi klasterisasi dan FCM: sebagian besar bab 5 dan 7 adalah sejarah FCM dengan informasi spasial, yaitu jembatan antara klaster klasik dan MRF/superpiksel. Bila peta kita belum punya rantai FCM → FCM_S → FLICM, bisa ditambah sebagai catatan di keluarga klaster.
2. Memberi alasan eksplisit mengapa watershed berlebih-segmentasi dan cara menekannya (H-min, MR, AMR).
3. Kelebihan/kelemahan di sini berasal dari penulis yang mempromosikan metodenya sendiri; jangan diperlakukan sebagai bukti netral. Buku tidak membahas SAM/foundation model.

## E. Belum dilakukan
- Bab 1, 3, 4, 8–11 dan isi rinci bab 2, 5–7 (persamaan, tabel hasil) belum dibaca; SSRN baru hlm. 1–2.
- Atlas belum menampilkan LEIN23 dkk. di simpul mana pun (baru muncul di daftar sumber).

## F. Pencocokan metadata varian FCM ke Crossref (2026-11-16)
Tujuh makalah asli rantai FCM dicocokkan lewat pencarian bibliografis Crossref (judul, penulis, tahun); hasil teratas cocok pada judul, venue, tahun, volume/halaman: Ahmed 2002 (10.1109/42.996338), Szilagyi 2003 (10.1109/iembs.2003.1279866; prosiding, tahun Crossref kosong, tahun 2003 dari konferensi dan daftar pustaka buku), Chen & Zhang 2004 (10.1109/tsmcb.2004.831165), Cai 2007 (10.1016/j.patcog.2006.07.011), Krinidis & Chatzis 2010 (10.1109/tip.2010.2040763), Lei 2018 (10.1109/tfuzz.2018.2796074), Lei 2019 (10.1109/tfuzz.2018.2889018). Statusnya `v` = metadata cocok, isi makalah belum dibaca. Total sumber 168: 108 v, 49 r, 11 u.
