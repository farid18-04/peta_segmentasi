# Peta Evolusi Segmentasi Citra: Dari Thresholding hingga Foundation Model

Oct 8, 2026 · @Fd

## Pengantar: apa yang sedang dipetakan

Segmentasi citra adalah tugas membagi citra menjadi bagian-bagian yang bermakna, dengan menentukan **label untuk setiap piksel**. Sejarahnya bisa dibaca sebagai satu pertanyaan yang terus dijawab ulang: *informasi apa yang cukup untuk memutuskan piksel ini milik bagian mana?* Jawabannya bergeser dari intensitas satu piksel, ke tetangga, ke struktur global, ke fitur yang dipelajari mesin, hingga ke model raksasa yang bisa diberi perintah (prompt).

Dokumen ini disusun berlapis: peta besar (A), timeline (B), tabel utama (C), diagram paradigma (D), penjelasan per keluarga (E), perbandingan cepat (F), rencana belajar (G), pemanfaatan untuk S3 (H), kode Mermaid siap tempel (I), dan daftar paper kunci. Tahun yang belum pasti diberi tanda **(perlu verifikasi)**.

### Glosarium istilah dasar

| Istilah | Penjelasan sederhana | Analogi |
| --- | --- | --- |
| Segmentasi biner | Hanya dua label: objek vs latar | Mewarnai daun hitam, sisanya putih |
| Semantic segmentation | Setiap piksel diberi kelas (jalan, mobil, pohon), tetapi dua mobil berbeda tetap satu label "mobil" | Mewarnai peta menurut jenis lahan |
| Instance segmentation | Setiap objek individual dibedakan (mobil-1, mobil-2), biasanya hanya untuk benda yang bisa dihitung | Memberi nomor pada tiap sel di preparat mikroskop |
| Panoptic segmentation | Gabungan keduanya: benda terhitung (*things*) dibedakan per individu, area latar (*stuff*: langit, jalan) diberi kelas | Peta kota lengkap: tiap rumah bernomor, jalan dan sungai diberi warna kelas |
| Interactive / promptable segmentation | Pengguna memberi petunjuk (klik, kotak, teks), model mengeluarkan mask | Menunjuk objek lalu asisten memotongnya |
| Mask | Citra biner/berlabel hasil segmentasi | Stensil |
| Feature (fitur) | Angka yang merangkum ciri piksel/area: warna, tekstur, bentuk | Ciri-ciri tersangka dalam laporan polisi |
| Feature map | Hasil keluaran satu lapisan CNN: "peta" yang menunjukkan di mana suatu pola terdeteksi | Peta panas tempat pola garis atau sudut muncul |
| Receptive field | Luas area citra asli yang "dilihat" oleh satu neuron | Luas pandangan lewat lubang kunci |
| Encoder-decoder | Encoder memadatkan citra menjadi representasi bermakna tetapi kecil; decoder mengembalikannya ke ukuran asli untuk diberi label per piksel | Merangkum buku lalu menulis ulang rinci dari rangkuman |
| Skip connection | Jalur pintas yang membawa detail resolusi tinggi dari encoder langsung ke decoder | Catatan pinggir agar detail tidak hilang saat merangkum |
| Global context | Informasi dari seluruh citra, bukan hanya sekitar piksel | Memahami kata dengan membaca seluruh kalimat |
| Attention | Mekanisme yang memberi bobot seberapa penting bagian lain citra bagi suatu bagian | Mata yang fokus pada hal relevan di keramaian |
| Self-attention / Transformer | Setiap potongan citra (*patch/token*) "bertanya" ke semua potongan lain; menangkap global context sejak lapisan awal | Rapat di mana semua orang bisa langsung bicara dengan semua orang |
| Prompt | Petunjuk masukan bagi model (titik, kotak, mask kasar, teks) | Instruksi singkat untuk asisten |
| Domain shift | Perbedaan distribusi data latih dan data uji (sensor, lokasi, cuaca, rumah sakit berbeda) | Murid yang belajar dari buku satu penerbit lalu diuji soal penerbit lain |
| Metrik IoU / Dice | Ukuran tumpang tindih mask prediksi dan mask benar; mIoU = rata-rata IoU antarkelas | Seberapa pas stensil menutupi gambar asli |

## A. Peta besar segmentasi citra

Enam belas keluarga dalam permintaan Anda paling mudah dipahami bila dikelompokkan menjadi **lima rumpun besar**: (1) klasik berbasis aturan piksel, (2) klasik berbasis optimasi/energi, (3) machine learning sebelum deep learning, (4) deep learning, dan (5) strategi pelatihan & generalisasi. Rumpun 5 bukan arsitektur, melainkan cara melatih model agar hemat label atau tahan perpindahan domain; ia bisa "dipasang" pada arsitektur mana pun di rumpun 4.

```text
SEGMENTASI CITRA
|
+-- 1. KLASIK BERBASIS ATURAN PIKSEL (tanpa label, tanpa pelatihan)
|   +-- Threshold-based ........ manual, global, Otsu, multi-level, adaptif (Niblack, Sauvola)
|   +-- Edge-based ............. Roberts, Prewitt, Sobel, LoG (Marr-Hildreth), Canny
|   +-- Region-based ........... region growing, split & merge, watershed, marker-controlled watershed
|   +-- Morphological .......... erosi, dilasi, opening, closing, skeletonization, watershed morfologis
|
+-- 2. KLASIK BERBASIS OPTIMASI / ENERGI (tanpa label, ada fungsi tujuan)
|   +-- Clustering-based ....... K-Means, Fuzzy C-Means, Mean Shift, Gaussian Mixture Model (EM)
|   +-- Graph-based ............ min-cut, Graph Cut (Boykov-Jolly), Normalized Cut, Felzenszwalb, GrabCut
|   +-- Active contour & variational .. snake, level set, geodesic AC, Mumford-Shah, Chan-Vese
|   +-- Superpixel ............. SLIC, SEEDS, ERS, Quickshift, Turbopixels (representasi menengah)
|
+-- 3. MACHINE LEARNING KLASIK (butuh label, fitur dirancang manusia)
|   +-- Fitur: warna, tekstur (GLCM, Gabor, LBP), bentuk, filter bank/texton
|   +-- Klasifier: SVM, Random Forest, Boosting
|   +-- Model konteks: MRF, CRF, fully-connected CRF
|
+-- 4. DEEP LEARNING (butuh label, fitur dipelajari sendiri)
|   +-- CNN semantic segmentation .. FCN, SegNet, DeepLab v1-v3+, PSPNet, HRNet
|   +-- U-Net family ............... U-Net, 3D U-Net, ResUNet, Attention U-Net, UNet++, UNet 3+, nnU-Net
|   +-- Transformer-based .......... ViT, SETR, Swin, SegFormer, MaskFormer, Mask2Former
|   +-- Hybrid CNN-Transformer ..... TransUNet, Swin-Unet, UNETR, Swin UNETR, TransFuse
|   +-- Foundation model ........... SAM, HQ-SAM, FastSAM, MedSAM, Grounded-SAM, SAM 2, SAM 3
|
+-- 5. STRATEGI PELATIHAN & GENERALISASI (melintang di atas rumpun 4)
    +-- Hemat label ............ semi-supervised, weakly-supervised, unsupervised / self-supervised
    +-- Tahan pindah domain .... domain adaptation (UDA), domain generalization (DG)

DIMENSI TUGAS (melintang semua rumpun): biner | semantic | instance | panoptic | interaktif/promptable
```

Catatan cara membaca: rumpun 1–2 menjawab pertanyaan "bagian mana yang **mirip**?", rumpun 3–4 menjawab "bagian ini **apa**?" (punya makna kelas), dan rumpun 5 menjawab "bagaimana melatih bila **label mahal** atau **data berubah**?". Versi Mermaid mindmap ada di bagian I.

## B. Timeline kronologis (1960-an – 2026)

Segmentasi berkembang dalam tujuh era; tiap era lahir karena era sebelumnya gagal pada satu masalah spesifik (kolom terakhir). Tabel disusun naik dari yang tertua agar alur sebabnya terbaca.

| Era | Tahun | Metode / peristiwa | Tokoh / paper kunci | Pergeseran ide |
| --- | --- | --- | --- | --- |
| 1. Piksel & gradien | 1960-an | Morfologi matematis | G. Matheron & J. Serra, Fontainebleau (sekitar 1964; perlu verifikasi tahun pasti) | Bentuk dianalisis dengan "elemen penstruktur" |
|  | 1963 | Operator Roberts | L. G. Roberts, tesis MIT 1963 (terbit 1965) | Tepi = perubahan intensitas tajam |
|  | 1967 | Medial axis / skeleton | H. Blum 1967 | Bentuk diwakili kerangka tengahnya |
|  | 1968 / 1970 | Sobel; Prewitt | I. Sobel & G. Feldman, presentasi SAIL 1968 (tidak terbit resmi); J. Prewitt 1970 | Gradien dengan perataan agar tahan noise |
|  | 1970 | Region growing | Brice & Fennema 1970 | Dari tepi ke daerah: piksel serupa digabung |
|  | 1974–1976 | Split & merge | Horowitz & Pavlidis 1974/1976 | Pembagian hierarkis (quadtree) |
|  | 1979 | Metode Otsu | N. Otsu, IEEE Trans. SMC 1979 | Ambang dipilih otomatis secara statistik |
|  | 1979 | Watershed | Beucher & Lantuéjoul 1979 | Citra dilihat sebagai topografi |
| 2. Teori & energi | 1980 | Laplacian of Gaussian | Marr & Hildreth 1980 | Tepi multi-skala, zero-crossing |
|  | 1984 | MRF untuk citra | Geman & Geman 1984 | Label bertetangga saling mempengaruhi (probabilistik) |
|  | 1986 | Canny | J. Canny, IEEE TPAMI 1986 | Detektor tepi optimal berdasarkan kriteria formal |
|  | 1986 / 2000 | Ambang adaptif | Niblack 1986; Sauvola & Pietikäinen 2000 | Ambang berbeda tiap wilayah |
|  | 1988 | Snake; level set | Kass, Witkin & Terzopoulos 1988; Osher & Sethian 1988 | Kontur sebagai kurva yang meminimalkan energi |
|  | 1989 | Mumford-Shah | Mumford & Shah 1989 | Segmentasi = optimasi fungsional global |
|  | 1990–1991 | Marker-controlled watershed; algoritma watershed cepat | Meyer & Beucher 1990; Vincent & Soille 1991 | Mengatasi over-segmentation watershed |
| 3. Clustering & graph | 1967–1981 | K-Means; FCM | MacQueen 1967 (Lloyd 1957/1982); Dunn 1973, Bezdek 1981 | Segmentasi sebagai pengelompokan fitur |
|  | 1977 | EM untuk GMM | Dempster, Laird & Rubin 1977 | Klaster probabilistik |
|  | 1993–2000 | Min-cut; Normalized Cut | Wu & Leahy 1993; Shi & Malik (CVPR 1997, TPAMI 2000) | Piksel = simpul graph, segmentasi = memotong graph |
|  | 2001 | Chan-Vese; Graph Cut interaktif | Chan & Vese 2001; Boykov & Jolly 2001 | Kontur tanpa tepi; optimum global dengan seed pengguna |
|  | 2002 | Mean Shift | Comaniciu & Meer 2002 (akar: Fukunaga & Hostetler 1975) | Klaster tanpa menentukan jumlah K |
|  | 2004 | Felzenszwalb; GrabCut | Felzenszwalb & Huttenlocher 2004; Rother, Kolmogorov & Blake 2004 | Segmentasi graph cepat; interaktif dengan kotak |
| 4. ML klasik & superpixel | 2001–2006 | CRF; TextonBoost | Lafferty et al. 2001; Shotton et al. 2006 | Fitur rancangan + klasifier + konteks |
|  | 2003 | Istilah superpixel | Ren & Malik 2003 | Unit dasar bukan piksel, tapi kelompok piksel |
|  | 2008 | Semantic texton forests | Shotton, Johnson & Cipolla 2008 | Random Forest untuk label piksel |
|  | 2011 | Fully-connected CRF; ERS | Krähenbühl & Koltun 2011; Liu et al. 2011 | Penghalusan batas; superpixel berbasis entropi |
|  | 2012 | SLIC; SEEDS | Achanta et al. 2012; Van den Bergh et al. 2012 | Superpixel cepat dan rapi |
| 5. Revolusi CNN | 2012 | AlexNet menang ImageNet | Krizhevsky, Sutskever & Hinton 2012 | Fitur dipelajari, bukan dirancang |
|  | 2015 | FCN; U-Net; SegNet (arXiv); DeepLab v1 | Long, Shelhamer & Darrell; Ronneberger et al.; Badrinarayanan et al.; Chen et al. | Prediksi padat end-to-end; encoder-decoder |
|  | 2016 | 3D U-Net; V-Net; dilated conv | Çiçek et al.; Milletari et al.; Yu & Koltun | Volumetrik medis; receptive field besar |
|  | 2017 | PSPNet; DeepLab v2/v3; Mask R-CNN | Zhao et al.; Chen et al.; He et al. | Konteks multi-skala; instance segmentation |
|  | 2018 | DeepLab v3+; Attention U-Net; UNet++; ResUNet; AdaptSegNet | Chen et al.; Oktay et al.; Zhou et al.; Zhang et al.; Tsai et al. | Varian U-Net; adaptasi domain adversarial |
|  | 2019 | HRNet; panoptic segmentation | Sun et al.; Kirillov et al. | Resolusi tinggi sepanjang jaringan; tugas terpadu |
| 6. Transformer & hybrid | 2020–2021 | ViT; SETR; Swin; SegFormer; MaskFormer; TransUNet; Swin-Unet | Dosovitskiy et al.; Zheng et al.; Liu et al.; Xie et al.; Cheng et al.; Chen et al.; Cao et al. | Global context melalui self-attention |
|  | 2021 | nnU-Net; DINO | Isensee et al. (Nature Methods); Caron et al. | Konfigurasi otomatis; fitur self-supervised |
|  | 2022 | Mask2Former; UNETR; Swin UNETR; DAFormer; STEGO | Cheng et al.; Hatamizadeh et al.; Hoyer et al.; Hamilton et al. | Satu arsitektur untuk semua tugas; DA dan unsupervised berbasis Transformer |
| 7. Foundation model | 2023 | SAM (SA-1B); HQ-SAM; FastSAM; MobileSAM; Grounding DINO; UniMatch | Kirillov et al.; Ke et al.; Zhao et al.; Zhang et al.; Liu et al.; Yang et al. | Promptable segmentation, zero-shot |
|  | 2024 | MedSAM; Grounded-SAM; SAM 2; U-Mamba | Ma et al. (Nature Communications); Ren et al.; Ravi et al.; Ma, Li & Wang | Adaptasi domain medis; teks → mask; video; state-space model |
|  | Nov 2025 | SAM 3 (Promptable Concept Segmentation) | Carion et al., Meta, arXiv 2511.16719 | Satu frasa teks → semua instance konsep di citra dan video |
|  | 2026 | Tren berjalan: adaptasi efisien foundation model (adapter, LoRA), model multimodal, segmentasi 3D/video | Belum ada paper tunggal yang mapan (perlu verifikasi literatur terbaru) | Dari "melatih model" ke "menyesuaikan model besar" |

Sumber verifikasi SAM 3: [SAM 3 paper (arXiv)](https://arxiv.org/pdf/2511.16719), [repositori resmi](https://cdn.jsdelivr.net/gh/facebookresearch/sam3@main/README.md).

## C. Tabel utama keenam belas keluarga

Setiap baris menjawab satu siklus: masalah → gagasan → kelemahan baru → turunan berikutnya. Kolom "Kelemahan" baris atas umumnya menjadi "Masalah yang ingin diselesaikan" baris di bawahnya.

| Keluarga | Periode | Metode penting | Pengusul / paper kunci | Gagasan dasar | Masalah yang diselesaikan | Kelebihan | Kelemahan | Turunan berikutnya | Relevansi modern | Contoh penggunaan |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1. Threshold | 1960-an–2000-an | Manual, global, Otsu, multi-level, Niblack, Sauvola | Otsu 1979; Kapur et al. 1985; Niblack 1986; Sauvola & Pietikäinen 2000 | Piksel di atas ambang T = objek | Memisahkan objek dari latar secara otomatis | Sangat cepat, sederhana, tanpa label | Gagal pada pencahayaan tidak rata, histogram tidak bimodal, objek bertekstur | Ambang adaptif, ambang berbasis optimasi metaheuristik, clustering | Masih dipakai: binarisasi probabilitas keluaran CNN (mis. 0,5), indeks spektral (NDWI untuk air) | Dokumen/OCR, citra mikroskop sederhana, peta air dari NDWI |
| 2. Edge | 1963–1990-an | Roberts, Prewitt, Sobel, LoG, Canny | Roberts 1963; Prewitt 1970; Sobel & Feldman 1968; Marr & Hildreth 1980; Canny 1986 | Batas objek = perubahan intensitas tajam | Menemukan batas tanpa memikirkan isi | Batas tajam, ringan | Tepi putus-putus, sensitif noise, tidak menghasilkan daerah tertutup | Active contour, watershed pada gradien, deteksi tepi terpelajar (HED 2015) | Loss batas (boundary loss), cabang deteksi tepi pada jaringan dua-tugas | Ekstraksi garis pantai, tepi jalan, retakan |
| 3. Region | 1970–1990-an | Region growing, split & merge, watershed, marker-controlled watershed | Brice & Fennema 1970; Horowitz & Pavlidis 1974; Beucher & Lantuéjoul 1979; Meyer & Beucher 1990 | Piksel bertetangga yang mirip dihimpun menjadi daerah | Menghasilkan daerah tertutup yang tidak dijamin oleh deteksi tepi | Daerah utuh, memakai informasi spasial | Bergantung seed, over/under-segmentation, sensitif noise | Graph-based, superpixel, watershed dengan marker dari CNN | Pasca-proses instance (memisahkan sel/pohon yang berdempet) | Pemisahan sel/inti, tajuk pohon dari UAV, butir mineral |
| 4. Clustering | 1967–2002 | K-Means, Fuzzy C-Means, Mean Shift, GMM-EM | MacQueen 1967; Bezdek 1981; Comaniciu & Meer 2002; Dempster et al. 1977 | Piksel dikelompokkan di ruang fitur (warna, posisi) | Segmentasi multi-kelas tanpa label | Tanpa label, mudah diterapkan, FCM menangani batas kabur | Harus menentukan K, abai konteks spasial, klaster tidak bermakna semantik | FCM spasial, superpixel SLIC (K-Means lokal), clustering fitur deep | Unsupervised segmentation modern = clustering fitur DINO/ViT | Peta tutupan lahan cepat, MRI otak, segmentasi warna |
| 5. Graph | 1971–2004 | Min-cut, Normalized Cut, Graph Cut, Felzenszwalb, GrabCut | Zahn 1971; Wu & Leahy 1993; Shi & Malik 2000; Boykov & Jolly 2001; Rother et al. 2004 | Piksel = simpul, kemiripan = bobot sisi; segmentasi = memotong sisi termurah | Menggabungkan kemiripan lokal dengan keputusan global | Landasan matematis kuat, optimum global (kasus biner) | Komputasi berat (N-Cut), perlu seed/inisialisasi, bias ukuran | CRF/MRF, proposal objek (Selective Search), GNN | Interaktif (GrabCut → SAM), penghalusan berbasis graph | Ekstraksi objek interaktif, segmentasi organ semi-otomatis |
| 6. Active contour & variational | 1988–2001 | Snake, level set, geodesic AC, Mumford-Shah, Chan-Vese | Kass et al. 1988; Osher & Sethian 1988; Caselles et al. 1997; Mumford & Shah 1989; Chan & Vese 2001 | Kurva bergerak meminimalkan energi (kehalusan + kecocokan data) | Batas mulus, tertutup, sub-piksel | Batas halus, bisa memasukkan prior bentuk, Chan-Vese tidak butuh tepi | Sensitif inisialisasi, lambat, parameter banyak | Deep active contour, level-set loss | Loss berbasis kontur/level set pada CNN; pasca-proses medis | Segmentasi tumor, ventrikel jantung, lesi kulit |
| 7. Morphological | 1964–1990-an | Erosi, dilasi, opening, closing, skeleton, watershed morfologis | Matheron & Serra (1960-an); Serra 1982; Zhang & Suen 1984 | Bentuk diproses dengan elemen penstruktur | Membersihkan noise biner, memisahkan/menyambung objek | Cepat, intuitif, menjaga bentuk | Bergantung ukuran/bentuk elemen penstruktur, tidak tahu semantik | Watershed, morfologi graf, deep morphological layer | Pasca-proses wajib pada hampir semua pipeline (hapus pulau kecil, isi lubang) | Jaringan jalan (skeleton), sungai, retakan, sel |
| 8. Superpixel | 2003–2012 | SLIC, SEEDS, ERS, Quickshift, Turbopixels | Ren & Malik 2003; Achanta et al. 2012; Van den Bergh et al. 2012; Liu et al. 2011 | Piksel dikelompokkan menjadi potongan kecil seragam yang menempel batas | Mengurangi jutaan piksel menjadi ribuan unit bermakna | Mempercepat proses berikutnya, batas terjaga | Bukan segmentasi akhir, jumlah superpixel harus ditentukan | OBIA (object-based image analysis), superpixel + CNN/GNN | Pseudo-label pada weak/semi-supervised; token pada ViT berbasis superpixel | Analisis citra satelit berbasis objek, anotasi cepat |
| 9. ML klasik | 1990-an–2014 | Fitur warna/tekstur (GLCM, Gabor, LBP), SVM, Random Forest, MRF, CRF | Haralick 1973; Cortes & Vapnik 1995; Breiman 2001; Lafferty et al. 2001; Shotton et al. 2006; Krähenbühl & Koltun 2011 | Ekstraksi fitur manual → klasifier per piksel/superpixel → CRF untuk konteks | Memberi makna kelas (semantik) | Data sedikit cukup, dapat ditafsirkan | Fitur dirancang manusia, sulit untuk adegan kompleks | CNN (fitur dipelajari) | Baseline data kecil; RF masih umum di penginderaan jauh; CRF sebagai pasca-proses | Klasifikasi tutupan lahan (RF), segmentasi jalan dari fitur tekstur |
| 10. CNN semantic | 2015–2019 | FCN, SegNet, U-Net, DeepLab v1–v3+, PSPNet, HRNet | Long et al. 2015; Badrinarayanan et al. 2017; Chen et al. 2015–2018; Zhao et al. 2017; Sun et al. 2019 | Jaringan konvolusi end-to-end memetakan citra → peta label | Fitur otomatis dan prediksi padat | Akurasi melonjak, end-to-end | Butuh banyak label piksel, receptive field terbatas, generalisasi lemah lintas domain | Varian U-Net, Transformer, hybrid | Baseline wajib (DeepLab v3+, HRNet) di hampir semua paper | Mobil otonom (Cityscapes), banjir, jalan, bangunan |
| 11. U-Net family | 2015–kini | U-Net, 3D U-Net, ResUNet, Attention U-Net, UNet++, UNet 3+, nnU-Net, TransUNet, Swin-Unet, UNETR | Ronneberger et al. 2015; Zhang et al. 2018; Oktay et al. 2018; Zhou et al. 2018; Huang et al. 2020; Isensee et al. 2021 | Encoder-decoder simetris dengan skip connection | Akurasi batas tinggi dengan data latih sedikit | Bekerja baik pada data kecil, mudah dimodifikasi | Konteks global terbatas, skip connection "naif" | Hybrid Transformer, Mamba-UNet | Kerangka paling banyak dimodifikasi; nnU-Net = baseline kuat medis | Medis (tumor, organ), jalan dari citra satelit, banjir, retakan |
| 12. Transformer | 2020–kini | ViT, SETR, Swin, SegFormer, MaskFormer, Mask2Former | Dosovitskiy et al. 2021; Zheng et al. 2021; Liu et al. 2021; Xie et al. 2021; Cheng et al. 2021–2022 | Citra dipotong menjadi token; self-attention menghubungkan semua token | Konteks global dan relasi jarak jauh | Konteks global, skalabel, satu arsitektur untuk semantic/instance/panoptic | Haus data, komputasi kuadratik, detail lokal lemah | Hybrid, foundation model | Backbone utama SOTA dan foundation model | Adegan perkotaan, ADE20K, citra satelit resolusi tinggi |
| 13. Hybrid CNN-Transformer | 2021–kini | TransUNet, TransFuse, UNETR, Swin UNETR, CoTr, MedT | Chen et al. 2021; Zhang et al. 2021; Hatamizadeh et al. 2022; Xie et al. 2021; Valanarasu et al. 2021 | CNN untuk detail lokal + Transformer untuk konteks global | Kelemahan masing-masing pihak | Seimbang lokal-global, efektif pada data menengah | Arsitektur berat, banyak desain ad hoc, klaim peningkatan sering kecil vs nnU-Net | Mamba/state-space hybrid, adapter pada foundation model | Dominan di segmentasi medis dan penginderaan jauh | CT/MRI multi-organ, ekstraksi bangunan, deteksi perubahan |
| 14. Foundation model | 2023–kini | SAM, HQ-SAM, FastSAM, MobileSAM, MedSAM, Grounded-SAM, SAM 2, SAM 3 | Kirillov et al. 2023; Ke et al. 2023; Zhao et al. 2023; Ma et al. 2024; Ren et al. 2024; Ravi et al. 2024; Carion et al. 2025 | Model sangat besar dilatih pada miliaran mask; menerima prompt | Model harus dilatih ulang untuk tiap dataset | Zero-shot, interaktif, anotasi jauh lebih cepat | Mask tanpa kelas (SAM 1/2), lemah di domain khusus (medis, SAR), berat | Adaptasi efisien (adapter, LoRA), versi ringan, prompt teks | Paradigma baru: anotasi berbantuan, fine-tuning domain | Anotasi data, MedSAM untuk medis, pemetaan objek dengan prompt teks |
| 15. Semi/weak/unsupervised | 2015–kini | Mean Teacher, CPS, UniMatch; CAM, BoxSup, ScribbleSup; IIC, STEGO, CutLER | Tarvainen & Valpola 2017; Chen et al. 2021; Yang et al. 2023; Zhou et al. 2016; Dai et al. 2015; Lin et al. 2016; Ji et al. 2019; Hamilton et al. 2022; Wang et al. 2023 | Belajar dari sedikit label, label kasar, atau tanpa label | Label piksel sangat mahal | Hemat anotasi | Akurasi di bawah supervised penuh, pseudo-label bising | Gabungan dengan foundation model (SAM sebagai pembuat pseudo-label) | Sangat relevan untuk domain dengan label langka | Medis, banjir, kerusakan bencana, pertanian |
| 16. Domain adaptation & generalization | 2016–kini | FCNs in the wild, CyCADA, AdaptSegNet, ADVENT, DAFormer, HRDA, MIC; IBN-Net, RobustNet | Hoffman et al. 2016, 2018; Tsai et al. 2018; Vu et al. 2019; Hoyer et al. 2022–2023; Pan et al. 2018; Choi et al. 2021 | Menyelaraskan distribusi sumber-target, atau melatih agar invarian domain | Model gagal saat pindah sensor, lokasi, cuaca, rumah sakit | Mengurangi kebutuhan label di domain baru | Pelatihan rumit, tidak stabil, asumsi domain target tersedia (UDA) | Source-free DA, test-time adaptation, foundation model | Isu inti penerapan nyata (lintas kota, lintas negara, lintas alat) | Sintetis (GTA5) → kota nyata (Cityscapes), lintas lokasi banjir, lintas scanner MRI |

## D. Diagram evolusi paradigma

Pergeseran besar segmentasi adalah perpindahan sumber informasi: dari nilai satu piksel, ke tetangga, ke struktur global, ke fitur yang dipelajari, hingga ke model umum yang cukup diberi prompt.

&#91;embedded content: evolusi paradigma segmentasi · 8 tahap, 3 era\]

Baca dari atas ke bawah: setiap label panah adalah kelemahan tahap di atasnya yang menjadi motivasi tahap di bawahnya. Strategi hemat label dan adaptasi domain bukan tahap tersendiri, melainkan lapisan yang dipasang pada era deep learning. Versi Mermaid dari diagram ini ada di bagian I2.

## E. Penjelasan per keluarga

Setiap keluarga dijelaskan dengan pola yang sama: intuisi, cara kerja, analogi, algoritma penting, kapan cocok, kapan kurang cocok, dan hubungan dengan metode modern.

### 1. Threshold-based segmentation

- **Intuisi:** objek lebih terang (atau lebih gelap) dari latar, jadi cukup tarik satu garis batas nilai.
- **Cara kerja:** hitung histogram intensitas → pilih ambang T → piksel > T diberi label 1, sisanya 0. Multi-level memakai beberapa ambang T1 < T2 < … untuk banyak kelas.
- **Analogi:** menyaring pasir dengan ayakan; butir lebih besar dari lubang tertahan.
- **Algoritma penting:** manual (T dipilih manusia); global (satu T untuk seluruh citra); **Otsu** (memilih T yang memaksimalkan varians antar-kelas, artinya dua kelompok sejauh mungkin terpisah); multi-level Otsu/Kapur (entropi); adaptif/lokal **Niblack** dan **Sauvola** (T dihitung dari rata-rata dan simpangan baku jendela sekitar piksel).
- **Cocok:** kontras tinggi, histogram bimodal (dua puncak), pencahayaan merata; indeks spektral seperti NDWI untuk air.
- **Kurang cocok:** bayangan, pencahayaan tidak rata (pakai adaptif), objek bertekstur atau kelas yang intensitasnya tumpang tindih.
- **Hubungan modern:** keluaran CNN berupa peta probabilitas tetap di-*threshold* (umumnya 0,5); Otsu sering dipakai untuk membuat pseudo-label awal pada metode weakly-supervised.

### 2. Edge-based segmentation

- **Intuisi:** batas objek ada di tempat intensitas berubah tajam.
- **Cara kerja:** hitung turunan (gradien) citra dengan kernel konvolusi kecil → besar gradien tinggi = calon tepi → sambungkan tepi menjadi batas.
- **Analogi:** meraba meja dalam gelap; tepi meja terasa sebagai "undakan".
- **Algoritma penting:** **Roberts** (kernel 2×2 diagonal, sangat sensitif noise); **Prewitt** dan **Sobel** (kernel 3×3, Sobel memberi bobot lebih ke piksel tengah sehingga lebih halus); **LoG/Marr-Hildreth** (haluskan dengan Gaussian lalu cari zero-crossing Laplacian); **Canny** (Gaussian → gradien → *non-maximum suppression* untuk menipiskan tepi → *hysteresis thresholding* dengan dua ambang untuk menyambung tepi).
- **Cocok:** objek berbatas tegas, kebutuhan garis tipis (garis pantai, retakan, tepi jalan).
- **Kurang cocok:** noise tinggi, batas kabur, kebutuhan daerah tertutup.
- **Hubungan modern:** lapisan pertama CNN secara alami mempelajari filter mirip Sobel/Gabor; deteksi tepi terpelajar (HED, Xie & Tu 2015) dan *boundary loss* memperbaiki batas pada model deep.

### 3. Region-based segmentation

- **Intuisi:** bukan mencari batas, tetapi mengumpulkan piksel yang mirip menjadi satu daerah.
- **Cara kerja:** region growing: mulai dari *seed*, tambahkan tetangga yang mirip sampai berhenti. Split & merge: bagi citra menjadi empat terus-menerus bila tidak seragam, lalu gabungkan tetangga yang serupa. Watershed: anggap besar gradien sebagai permukaan topografi, "tuangkan air" dari lembah; garis pertemuan air = batas.
- **Analogi:** tinta yang menetes dan menyebar di kertas sampai bertemu jenis kertas berbeda; watershed = banjir yang mengisi lembah-lembah.
- **Algoritma penting:** seeded region growing (Adams & Bischof 1994), split & merge (quadtree), watershed (Vincent & Soille 1991), **marker-controlled watershed** (air hanya boleh berasal dari penanda yang ditentukan, sehingga over-segmentation berkurang).
- **Cocok:** objek homogen, objek berdempet yang harus dipisah (sel, tajuk pohon, butir).
- **Kurang cocok:** citra bertekstur kompleks, noise tinggi tanpa pra-pemrosesan.
- **Hubungan modern:** CNN memprediksi peta jarak/marker, lalu watershed memisahkan instance (umum di segmentasi sel dan tajuk pohon UAV).

### 4. Clustering-based segmentation

- **Intuisi:** piksel diperlakukan sebagai titik di ruang fitur (mis. R, G, B, x, y); titik yang berdekatan dikelompokkan.
- **Cara kerja:** **K-Means**: pilih K pusat → setiap piksel masuk ke pusat terdekat → perbarui pusat → ulangi. **FCM**: setiap piksel punya derajat keanggotaan di semua klaster (mis. 0,7 kelas A, 0,3 kelas B). **Mean Shift**: tiap titik "mendaki" ke puncak kepadatan terdekat; jumlah klaster muncul sendiri. **GMM**: setiap klaster = distribusi Gaussian, parameter diestimasi dengan EM.
- **Analogi:** memilah kelereng campur menurut warna tanpa diberi tahu nama warnanya.
- **Cocok:** eksplorasi awal tanpa label, kelas yang terpisah jelas secara spektral/warna.
- **Kurang cocok:** kelas yang secara semantik berbeda tapi warnanya mirip (atap abu-abu vs jalan aspal), noise (K-Means mengabaikan tetangga).
- **Hubungan modern:** segmentasi unsupervised modern (STEGO, CutLER) pada intinya mengelompokkan fitur ViT self-supervised; SLIC adalah K-Means yang dibatasi lokal.

### 5. Graph-based segmentation

- **Intuisi:** citra = jaringan; setiap piksel adalah simpul, tetangga terhubung dengan bobot kemiripan. Segmentasi = memutus sambungan yang paling lemah.
- **Cara kerja:** **Min-cut**: cari potongan dengan total bobot terkecil (cenderung memotong kelompok kecil). **Normalized Cut**: biaya potongan dibagi total keterhubungan tiap kelompok sehingga potongan kecil tidak disukai; diselesaikan sebagai masalah nilai eigen. **Graph Cut (Boykov-Jolly)**: pengguna menandai seed objek dan latar, lalu algoritma max-flow mencari potongan optimal global. **GrabCut**: Graph Cut + GMM warna, cukup dengan kotak.
- **Analogi:** memisahkan dua kelompok pertemanan di media sosial dengan memutus pertemanan paling sedikit.
- **Cocok:** segmentasi interaktif, objek tunggal, kebutuhan dasar matematis yang kuat.
- **Kurang cocok:** citra sangat besar (N-Cut mahal), segmentasi semantik banyak kelas tanpa pembelajaran.
- **Hubungan modern:** CRF pada DeepLab adalah model graph; konsep interaktif GrabCut adalah leluhur langsung dari *promptable segmentation* SAM.

### 6. Active contour dan variational methods

- **Intuisi:** letakkan karet gelang di sekitar objek, lalu biarkan ia menyusut atau mengembang sampai menempel ke batas.
- **Cara kerja:** kurva didefinisikan dengan energi = energi internal (kurva harus halus) + energi eksternal (kurva tertarik ke tepi atau ke daerah homogen). Kurva bergerak menurunkan energi. **Level set**: kurva disimpan sebagai garis nol dari fungsi 2D, sehingga bisa membelah atau menyatu. **Mumford-Shah**: citra didekati dengan fungsi halus per daerah + panjang batas minimal. **Chan-Vese**: kasus sederhana Mumford-Shah, membandingkan rata-rata intensitas dalam dan luar kurva, tidak butuh tepi tajam.
- **Analogi:** karet gelang yang mengerut membungkus benda; atau tetesan minyak yang menyebar sampai bertemu dinding.
- **Cocok:** objek tunggal berbatas lembut, citra medis dengan noise, kebutuhan batas mulus.
- **Kurang cocok:** banyak kelas semantik, butuh kecepatan, inisialisasi buruk.
- **Hubungan modern:** *level-set loss* dan *active contour loss* dipakai sebagai fungsi kerugian tambahan pada CNN; konsep energi = cikal bakal fungsi loss.

### 7. Morphological segmentation

- **Intuisi:** mengubah bentuk objek dengan "stempel" kecil (elemen penstruktur).
- **Cara kerja:** **erosi** mengikis tepi (objek mengecil, titik kecil hilang); **dilasi** menebalkan (lubang tertutup); **opening** = erosi lalu dilasi (hapus noise kecil); **closing** = dilasi lalu erosi (tutup celah); **skeletonization** menipiskan objek hingga tinggal kerangka 1 piksel; watershed morfologis memakai gradien morfologis.
- **Analogi:** amplas (erosi) dan dempul (dilasi) pada kayu.
- **Cocok:** pasca-proses mask biner, struktur memanjang (jalan, sungai, pembuluh darah), memisahkan objek yang bersinggungan.
- **Kurang cocok:** sebagai segmentasi utama pada citra kompleks; objek dengan ukuran sangat bervariasi.
- **Hubungan modern:** hampir semua pipeline deep learning memakai opening/closing untuk merapikan hasil; skeleton dipakai mengukur konektivitas jalan (metrik APLS, clDice).

### 8. Superpixel-based segmentation

- **Intuisi:** sebelum memberi label, kelompokkan piksel menjadi "butir" kecil yang seragam dan menempel ke batas.
- **Cara kerja:** **SLIC**: K-Means dalam ruang warna Lab + posisi, tetapi pencarian dibatasi jendela lokal sehingga cepat. **SEEDS**: mulai dari grid lalu menggeser piksel/blok batas secara hill-climbing. **ERS**: memilih sisi graph yang memaksimalkan entropi random walk.
- **Analogi:** mozaik ubin; gambar disusun dari ubin kecil yang warnanya seragam.
- **Cocok:** citra resolusi tinggi (satelit, UAV), sebagai unit untuk klasifier atau anotasi cepat.
- **Kurang cocok:** sebagai hasil akhir; objek sangat tipis yang lebih kecil dari superpixel.
- **Hubungan modern:** dasar OBIA di penginderaan jauh; dipakai menghasilkan pseudo-label pada weak/semi-supervised; ide "token" pada ViT mirip superpixel tetapi berbentuk kotak tetap.

### 9. Feature-learning dan machine learning klasik

- **Intuisi:** manusia merancang "ciri" (warna, tekstur, bentuk), mesin belajar memetakan ciri itu ke kelas dari contoh berlabel.
- **Cara kerja:** (1) ekstraksi fitur per piksel/superpixel: statistik warna, tekstur GLCM (Haralick), filter Gabor, LBP, texton; (2) klasifier: **SVM** (mencari batas pemisah dengan margin terbesar), **Random Forest** (voting banyak pohon keputusan); (3) **MRF/CRF**: memperhalus label dengan memperhitungkan tetangga, mis. dua piksel bertetangga dengan warna mirip cenderung satu kelas. Fully-connected CRF menghubungkan semua pasangan piksel secara efisien.
- **Analogi:** dokter yang mendiagnosis dengan daftar periksa gejala yang ia susun sendiri.
- **Algoritma penting:** TextonBoost (Shotton et al. 2006), Semantic Texton Forests (2008), fully-connected CRF (2011).
- **Cocok:** data latih sedikit, fitur spektral kuat (citra multispektral), kebutuhan interpretabilitas.
- **Kurang cocok:** adegan kompleks dengan banyak kelas, objek yang dikenali dari bentuk/konteks.
- **Hubungan modern:** "label → belajar" adalah fondasi supervised learning; CRF dipakai di DeepLab v1–v2; Random Forest masih baseline umum di penginderaan jauh dan Google Earth Engine.

### 10. CNN-based semantic segmentation

- **Intuisi:** biarkan jaringan belajar sendiri fitur apa yang penting, dari garis sederhana di lapisan awal hingga bagian objek di lapisan dalam.
- **Cara kerja:** **FCN** mengganti lapisan *fully connected* pada CNN klasifikasi dengan konvolusi sehingga keluarannya peta, lalu di-*upsample*. **SegNet** menyimpan indeks pooling untuk upsampling yang presisi. **DeepLab** memakai *atrous/dilated convolution* (konvolusi berlubang yang memperluas pandangan tanpa menambah parameter), ASPP (beberapa laju dilasi paralel), dan CRF; v3+ menambah decoder. **PSPNet** menambah *pyramid pooling* untuk konteks global. **HRNet** mempertahankan cabang resolusi tinggi sepanjang jaringan.
- **Analogi:** murid yang belajar mengenali benda dengan melihat ribuan contoh, bukan dari definisi.
- **Cocok:** dataset berlabel cukup besar, kelas semantik jelas, kebutuhan akurasi tinggi.
- **Kurang cocok:** label sangat sedikit, domain uji berbeda jauh dari domain latih, perangkat sangat terbatas.
- **Hubungan modern:** DeepLab v3+ dan HRNet tetap menjadi baseline standar; konsep encoder-decoder, skip connection, dan konteks multi-skala diwarisi Transformer dan foundation model.

### 11. U-Net family

- **Intuisi:** bentuk "U": sisi kiri merangkum citra (encoder), sisi kanan membangun kembali (decoder), dan jembatan horizontal (skip connection) membawa detail agar batas tetap tajam.
- **Cara kerja:** encoder = konvolusi + pooling berulang; decoder = upsampling + konvolusi; tiap level decoder digabung (*concatenate*) dengan feature map encoder sejajar.
- **Mengapa U-Net banyak berkembang:** (1) bekerja baik dengan data sedikit (lahir dari citra biomedis dengan puluhan gambar latih); (2) strukturnya modular, sehingga tiap komponen mudah diganti: blok residual (ResUNet), gerbang perhatian di skip (Attention U-Net), skip bersarang (UNet++), skip lintas skala penuh (UNet 3+), encoder Transformer (TransUNet, UNETR), atau seluruhnya Swin (Swin-Unet); (3) kode sederhana dan terbuka; (4) nnU-Net (2021) menunjukkan U-Net yang dikonfigurasi baik sering mengalahkan varian rumit.
- **Analogi:** menyalin peta: buat sketsa kasar (encoder), lalu perbaiki detailnya sambil melihat foto aslinya (skip).
- **Cocok:** medis, retakan, jalan, banjir, data kecil hingga menengah, objek tipis.
- **Kurang cocok:** adegan dengan relasi jarak jauh yang penting tanpa tambahan konteks global.
- **Hubungan modern:** kerangka decoder pada banyak hybrid dan bahkan model difusi; peneliti S3 biasanya memodifikasi salah satu komponen U-Net, sehingga penting tahu varian mana sudah diuji.

### 12. Transformer-based segmentation

- **Intuisi:** potong citra menjadi kepingan (patch), anggap tiap keping sebagai "kata", lalu biarkan semua keping saling memperhatikan sejak awal.
- **Cara kerja:** **ViT** membagi citra menjadi patch 16×16 dan memprosesnya dengan self-attention. **SETR** memakai ViT murni sebagai encoder segmentasi. **Swin** membatasi attention dalam jendela lokal yang bergeser (*shifted window*) dan membuat hierarki seperti CNN sehingga efisien. **SegFormer** memakai encoder Transformer hierarkis ringan + decoder MLP sederhana. **MaskFormer/Mask2Former** mengubah cara pandang: bukan mengklasifikasi tiap piksel, tetapi memprediksi sekumpulan mask + kelasnya (*mask classification*), sehingga satu arsitektur menangani semantic, instance, dan panoptic.
- **Perbedaan dengan CNN:** CNN melihat lokal lalu melebar bertahap; Transformer melihat global sejak lapisan pertama tetapi kurang punya bias lokal bawaan sehingga butuh data lebih banyak.
- **Analogi:** CNN = membaca dengan kaca pembesar yang digeser; Transformer = membaca seluruh halaman sekaligus dan menghubungkan kata yang berjauhan.
- **Cocok:** dataset besar, adegan kompleks, relasi jarak jauh (jalan panjang, sungai, area banjir luas).
- **Kurang cocok:** data sangat kecil tanpa pretraining, perangkat edge, citra resolusi sangat tinggi tanpa strategi efisiensi.
- **Hubungan modern:** encoder SAM adalah ViT; Mask2Former menjadi kerangka dasar banyak model universal.

### 13. Hybrid CNN-Transformer segmentation

- **Intuisi:** gabungkan "mata dekat" CNN (detail tepi, tekstur) dengan "mata jauh" Transformer (konteks keseluruhan).
- **Mengapa muncul:** Transformer murni lemah pada detail dan haus data; CNN murni kurang konteks global. Pada citra medis dan satelit, data sering terbatas sehingga hybrid menjadi kompromi.
- **Cara kerja (pola umum):** (a) CNN encoder → Transformer di bottleneck → decoder U-Net (TransUNet); (b) Transformer encoder + decoder CNN (UNETR, Swin UNETR); (c) dua cabang paralel CNN dan Transformer yang difusikan (TransFuse); (d) attention dalam blok konvolusi (CoTr, MedT).
- **Analogi:** tim survei: satu orang mengukur detail di lapangan, satu lagi melihat dari drone.
- **Cocok:** segmentasi medis 3D, bangunan/jalan dari satelit, data menengah.
- **Kurang cocok:** bila nnU-Net atau DeepLab v3+ sudah cukup; peningkatan hybrid sering kecil dan perlu uji statistik.
- **Hubungan modern:** varian 2024–2026 mengganti Transformer dengan state-space model (Mamba: U-Mamba, VM-UNet) untuk efisiensi; adapter pada foundation model juga berpola hybrid.

### 14. Foundation model-based segmentation

- **Intuisi:** satu model sangat besar yang sudah "melihat" segala macam objek, cukup diberi petunjuk untuk memotong apa pun.
- **Cara kerja SAM:** image encoder ViT besar (dijalankan sekali per citra) + prompt encoder (titik, kotak, mask) + mask decoder ringan. Dilatih pada SA-1B (sekitar 11 juta citra, 1,1 miliar mask) yang dibangun dengan *data engine* (model membantu anotator, anotasi melatih model lagi).
- **Turunan:** **HQ-SAM** (mask lebih rapi pada batas tipis); **FastSAM** (berbasis YOLOv8-seg, jauh lebih cepat); **MobileSAM** (encoder ringan); **MedSAM** (fine-tuning pada lebih dari satu juta pasangan citra-mask medis); **Grounded-SAM** (Grounding DINO mengubah teks menjadi kotak, lalu SAM membuat mask); **SAM 2** (video dengan memori); **SAM 3** (prompt frasa teks atau contoh citra → semua instance konsep beserta identitasnya).
- **Perubahan paradigma:** dari "kumpulkan label → latih model khusus dataset" menjadi "ambil model umum → beri prompt atau adaptasi ringan". Anotasi juga berubah: manusia mengoreksi mask, bukan menggambar dari nol.
- **Analogi:** dari menjahit baju sendiri untuk setiap acara menjadi membeli baju jadi lalu sedikit dipermak.
- **Cocok:** anotasi cepat, objek umum, interaksi manusia, data label sedikit.
- **Kurang cocok:** domain sangat khusus (SAR, hiperspektral, citra medis tertentu) tanpa adaptasi; SAM 1/2 tidak memberi kelas; kebutuhan real-time pada perangkat lemah.
- **Hubungan modern:** inilah garis depan; banyak riset S3 kini berupa *adaptasi efisien* (adapter, LoRA, prompt learning) foundation model ke domain tertentu.

### 15. Semi-supervised, weakly-supervised, unsupervised

- **Alasan muncul:** melabeli satu citra Cityscapes secara rinci dilaporkan memakan sekitar 1,5 jam (Cordts et al. 2016); label medis butuh ahli. Maka muncul cara belajar dengan label lebih sedikit atau lebih murah.
- **Perbedaan:**

| Jenis | Label yang dipakai | Ide utama | Contoh |
| --- | --- | --- | --- |
| Semi-supervised | Sedikit citra berlabel penuh + banyak citra tanpa label | Model membuat pseudo-label pada data tanpa label; prediksi harus konsisten di bawah gangguan (augmentasi) | Mean Teacher, Cross Pseudo Supervision (CPS), FixMatch, UniMatch |
| Weakly-supervised | Label kasar: tag kelas per citra, kotak, coretan (scribble), titik | Ubah label lemah menjadi mask: peta aktivasi kelas (CAM), lalu diperluas | CAM, BoxSup, ScribbleSup, SEC, IRNet; kini kotak → SAM → mask |
| Unsupervised | Tidak ada label | Kelompokkan fitur atau maksimalkan informasi bersama | IIC, PiCIE, STEGO, CutLER |

- **Analogi:** semi = belajar dari beberapa soal yang ada kunci jawabannya lalu mengerjakan sisanya sendiri; weak = guru hanya memberi petunjuk "di gambar ini ada kucing"; unsupervised = memilah sendiri tanpa guru.
- **Cocok:** domain dengan label mahal (medis, bencana, pertanian).
- **Kurang cocok:** bila label penuh tersedia cukup; aplikasi yang menuntut akurasi batas sangat tinggi.
- **Hubungan modern:** SAM menjadi alat pembuat pseudo-label; self-supervised (DINO, MAE) menjadi pretraining standar.

### 16. Domain adaptation dan domain generalization

- **Mengapa model gagal saat pindah domain:** model belajar pola statistik data latih (warna tanah, jenis atap, sudut matahari, sensor, protokol scanner). Di lokasi atau alat lain distribusinya bergeser, sehingga fitur yang dulu bermakna menjadi menyesatkan. Contoh: model banjir dari citra Sentinel-1 satu negara bisa turun akurasinya di negara dengan tutupan lahan berbeda.
- **Domain adaptation (DA):** data target tersedia (biasanya tanpa label, *unsupervised DA*). Cara: menyelaraskan fitur secara adversarial (AdaptSegNet, ADVENT), menerjemahkan gaya citra sumber ke target (CyCADA), atau *self-training* dengan pseudo-label (DAFormer, HRDA, MIC).
- **Domain generalization (DG):** data target sama sekali tidak terlihat saat latih. Cara: normalisasi yang menghapus gaya (IBN-Net, RobustNet), augmentasi gaya/acak domain, pelatihan multi-sumber.
- **Analogi:** DA = atlet yang berlatih sebentar di stadion lawan sebelum bertanding; DG = atlet yang dilatih di banyak medan agar siap di stadion mana pun.
- **Cocok:** penerapan lintas lokasi, lintas sensor, lintas rumah sakit, sintetis → nyata.
- **Kurang cocok:** bila domain latih dan uji sama; bila ada cukup label di domain target (fine-tuning biasa lebih sederhana).
- **Hubungan modern:** *source-free DA* dan *test-time adaptation* berkembang karena data sumber sering tidak boleh dibagi; foundation model dianggap lebih tahan domain, tetapi bukti pada domain khusus masih bercampur (celah riset).

## F. Tabel perbandingan cepat

Polanya konsisten: makin modern sebuah keluarga, makin tinggi kebutuhan label, data, dan komputasi, tetapi makin tahan noise dan makin bermakna semantik hasilnya. Rumpun 15–16 justru lahir untuk menurunkan kebutuhan label tersebut.

### F1. Kebutuhan dan karakter

Skala: Rendah / Sedang / Tinggi. "Label" = label tingkat piksel untuk pelatihan.

| Keluarga | Butuh label | Butuh data besar | Ketahanan noise | Kompleksitas konsep | Kebutuhan komputasi |
| --- | --- | --- | --- | --- | --- |
| Threshold | Tidak | Tidak | Rendah (adaptif: Sedang) | Rendah | Sangat rendah |
| Edge | Tidak | Tidak | Rendah (Canny: Sedang) | Rendah | Sangat rendah |
| Region / watershed | Tidak (seed/marker) | Tidak | Rendah–Sedang | Sedang | Rendah |
| Clustering | Tidak | Tidak | Rendah–Sedang (FCM spasial lebih baik) | Sedang | Rendah–Sedang |
| Graph | Tidak (seed interaktif) | Tidak | Sedang | Tinggi (matematis) | Sedang–Tinggi |
| Active contour / variational | Tidak (inisialisasi) | Tidak | Sedang–Tinggi | Tinggi (kalkulus variasi) | Sedang–Tinggi |
| Morphological | Tidak | Tidak | Sedang (sebagai pembersih) | Rendah | Sangat rendah |
| Superpixel | Tidak | Tidak | Sedang | Sedang | Rendah |
| ML klasik | Ya (sedikit) | Tidak | Sedang | Sedang | Rendah–Sedang |
| CNN semantic | Ya (banyak) | Ya | Tinggi | Tinggi | Tinggi (GPU) |
| U-Net family | Ya (sedang) | Sedang | Tinggi | Sedang | Sedang–Tinggi |
| Transformer | Ya (banyak) | Ya, sangat | Tinggi | Tinggi | Tinggi |
| Hybrid CNN-Transformer | Ya | Sedang–Tinggi | Tinggi | Tinggi | Tinggi |
| Foundation model | Tidak untuk zero-shot; sedikit untuk adaptasi | Tidak bagi pengguna (sudah dilatih) | Tinggi pada objek umum | Sedang (dipakai) / Tinggi (dimodifikasi) | Tinggi (FastSAM/MobileSAM: Sedang) |
| Semi / weak / unsupervised | Sedikit / kasar / tidak | Ya (data tanpa label) | Sedang | Tinggi | Tinggi |
| Domain adaptation / generalization | Label di sumber; target sering tanpa label | Ya | Tinggi lintas domain (tujuannya) | Tinggi | Tinggi |

### F2. Matriks kecocokan domain aplikasi

Keterangan: **++** sangat cocok/umum dipakai · **+** cocok dengan syarat · **o** terbatas (biasanya sebagai pra/pasca-proses) · **–** kurang cocok. Penilaian ini merangkum praktik umum dalam literatur, bukan hasil pengujian baku.

| Keluarga | Medis | Satelit | UAV | Banjir | Jalan | Objek umum |
| --- | --- | --- | --- | --- | --- | --- |
| Threshold | + (CT tulang, sel) | + (indeks NDWI/NDVI) | o | ++ (SAR/NDWI) | o | – |
| Edge | o | + (garis pantai) | o | o | + (tepi jalan) | – |
| Region / watershed | ++ (sel, inti) | + | ++ (tajuk pohon) | + | o | – |
| Clustering | + (MRI otak) | + (eksplorasi) | + | + | o | – |
| Graph | + (interaktif) | o | o | o | o | + (interaktif) |
| Active contour | ++ (organ, tumor) | o | o | o | o | o |
| Morphological | + (pasca-proses) | + | + | + | ++ (skeleton jaringan jalan) | o |
| Superpixel | + | ++ (OBIA) | ++ | + | + | + |
| ML klasik (RF, SVM) | + | ++ (tutupan lahan) | + | + | + | o |
| CNN semantic | ++ | ++ | ++ | ++ | ++ | ++ |
| U-Net family | ++ | ++ | ++ | ++ | ++ | + |
| Transformer | + (data besar) | ++ | + | + | ++ (konteks panjang) | ++ |
| Hybrid | ++ | ++ | + | + | ++ | + |
| Foundation model | + (MedSAM, perlu adaptasi) | + (perlu adaptasi) | ++ (anotasi) | + | + | ++ |
| Semi / weak / unsupervised | ++ | ++ | + | ++ | + | + |
| DA / DG | ++ (lintas scanner) | ++ (lintas sensor/lokasi) | + | ++ (lintas kejadian) | ++ (lintas kota) | + |

## G. Urutan belajar 8 minggu

Urutan ini mengikuti sejarah: tiap minggu membangun alasan untuk minggu berikutnya. Alat yang disarankan: Python dengan OpenCV dan scikit-image (minggu 1–4), PyTorch dan pustaka `segmentation_models_pytorch` atau MONAI (minggu 5–8). Pakai satu dataset kecil yang sama sepanjang 8 minggu (mis. citra banjir, jalan, atau medis sesuai topik Anda) agar perbandingan antarmetode langsung terasa.

| Minggu | Topik utama | Konsep yang harus dipahami | Algoritma yang dipelajari | Latihan kecil | Target pemahaman |
| --- | --- | --- | --- | --- | --- |
| 1 | Dasar citra & thresholding | Citra sebagai matriks, histogram, ruang warna, jenis tugas segmentasi, metrik IoU/Dice | Manual, global, Otsu, multi-level, Niblack, Sauvola | Bandingkan Otsu vs Sauvola pada citra dengan bayangan; hitung IoU terhadap mask manual | Bisa menjelaskan kapan ambang global gagal dan mengapa adaptif membantu |
| 2 | Tepi & morfologi | Konvolusi, gradien, Gaussian smoothing, elemen penstruktur | Roberts, Prewitt, Sobel, LoG, Canny; erosi, dilasi, opening, closing, skeleton | Deteksi tepi jalan dengan Canny, lalu perbaiki mask dengan closing dan skeletonize | Paham konvolusi (fondasi CNN) dan peran pasca-proses morfologi |
| 3 | Region & watershed | Konektivitas, seed, topografi gradien, over-segmentation | Region growing, split & merge, watershed, marker-controlled watershed | Pisahkan objek berdempet (sel atau tajuk pohon) dengan transformasi jarak + watershed bermarker | Bisa menjelaskan beda pendekatan tepi vs daerah |
| 4 | Clustering, graph, superpixel | Ruang fitur, fungsi objektif, graph & potongan, energi | K-Means, FCM, Mean Shift, GMM; Normalized Cut, GrabCut, Felzenszwalb; SLIC | Segmentasi tutupan lahan dengan K-Means; GrabCut pada satu objek; visualisasikan SLIC | Paham segmentasi sebagai optimasi, akar dari fungsi loss dan prompt interaktif |
| 5 | Variational & ML klasik | Energi kontur, level set; ekstraksi fitur, klasifier, CRF | Snake, Chan-Vese; GLCM/LBP + Random Forest/SVM; CRF | Chan-Vese pada citra medis; klasifikasi piksel dengan RF dari fitur tekstur | Paham pergeseran dari "aturan" ke "belajar dari label" |
| 6 | CNN & U-Net family | Konvolusi terpelajar, pooling, feature map, encoder-decoder, skip connection, dilated conv, loss (CE, Dice) | FCN, SegNet, U-Net, DeepLab v3+, PSPNet, HRNet; ResUNet, Attention U-Net, UNet++, nnU-Net | Latih U-Net dan DeepLab v3+ pada dataset yang sama; bandingkan mIoU dengan hasil minggu 1–5 | Bisa membaca diagram arsitektur dan menjelaskan fungsi tiap blok |
| 7 | Transformer & hybrid | Patch/token, self-attention, positional embedding, global context, mask classification | ViT, SETR, Swin, SegFormer, Mask2Former; TransUNet, Swin-Unet, UNETR | Fine-tune SegFormer-B0; bandingkan dengan U-Net dari minggu 6 (akurasi, waktu, parameter) | Paham kapan Transformer unggul dan kapan CNN masih lebih efisien |
| 8 | Foundation model, hemat label, domain | Prompt, zero-shot, adaptasi efisien (adapter/LoRA), pseudo-label, domain shift | SAM, MedSAM, HQ-SAM, FastSAM, Grounded-SAM, SAM 2/3; Mean Teacher, CAM; AdaptSegNet, DAFormer | Uji SAM zero-shot dengan prompt kotak pada data Anda; latih U-Net di lokasi A lalu uji di lokasi B untuk melihat domain shift | Bisa memetakan posisi riset sendiri dan merumuskan celah penelitian |

## H. Memanfaatkan pemetaan ini untuk penelitian S3

Pemetaan ini berfungsi sebagai **sumbu koordinat** untuk riset Anda: setiap paper dapat diletakkan pada tiga sumbu sekaligus, yaitu keluarga arsitektur (rumpun 1–4), strategi pelatihan (rumpun 5), dan domain aplikasi (medis, satelit, UAV, banjir, jalan). Celah penelitian biasanya muncul pada sel kosong dari kombinasi ketiganya.

### H1. Menyusun state of the art

1. Tetapkan domain dan tugas (mis. *semantic segmentation* area banjir dari citra SAR).
2. Kumpulkan paper 5–7 tahun terakhir, lalu beri label setiap paper dengan kolom tabel C: keluarga, metode, dataset, metrik, kelebihan, kelemahan.
3. Susun narasi mengikuti diagram D: "metode klasik X dipakai karena…, gagal pada…, sehingga CNN…, lalu Transformer…, kini foundation model…". Narasi sebab-akibat lebih kuat daripada daftar.
4. Buat tabel ringkasan SOTA: Paper | Keluarga | Dataset | Metrik (mIoU/F1/Dice) | Catatan keterbatasan.

### H2. Menemukan research gap

Gunakan matriks Keluarga × Domain (F2) dan Keluarga × Strategi pelatihan sebagai alat pencari celah:

| Jenis celah | Pertanyaan pemandu | Contoh pola celah |
| --- | --- | --- |
| Celah metode | Keluarga terbaru mana yang belum diuji serius di domain saya? | Foundation model (SAM 3, adaptasi LoRA) belum dievaluasi sistematis pada domain lokal tertentu |
| Celah data | Apakah ada dataset dari wilayah atau sensor saya? | Dataset publik didominasi wilayah lain; data Indonesia jarang |
| Celah generalisasi | Apakah model diuji lintas lokasi/sensor? | Banyak paper hanya melaporkan uji dalam satu dataset (in-domain) |
| Celah label | Seberapa mahal label di domain saya? | Belum ada pendekatan semi/weak-supervised yang memanfaatkan SAM untuk domain tersebut |
| Celah efisiensi | Bisakah dijalankan di perangkat terbatas? | Model akurat tapi berat untuk UAV atau layanan daerah |
| Celah evaluasi | Apakah metrik mencerminkan kebutuhan pengguna? | mIoU tinggi tetapi konektivitas jalan atau batas banjir buruk |

Verifikasi tiap celah dengan pencarian sistematis (Scopus/IEEE/Google Scholar, kata kunci keluarga + domain), bukan dari kesan.

### H3. Memilih baseline

Baseline yang meyakinkan reviewer biasanya mencakup **satu wakil per generasi** yang relevan:

- **Klasik** (bila masih dipakai di domain tersebut): Otsu/ambang indeks spektral, atau Random Forest.
- **CNN:** U-Net dan DeepLab v3+ (wajib hampir di semua domain); nnU-Net untuk medis; HRNet untuk penginderaan jauh resolusi tinggi.
- **Transformer/hybrid:** SegFormer atau Swin-based; TransUNet/Swin UNETR untuk medis.
- **Foundation model:** SAM zero-shot dan versi fine-tuned (MedSAM untuk medis).
- Bila riset hemat label: metode semi-supervised terbaru (mis. UniMatch). Bila riset lintas domain: DAFormer/HRDA atau source-only sebagai batas bawah.

Gunakan protokol yang sama (pembagian data, augmentasi, metrik, seed acak) dan laporkan rata-rata ± simpangan baku dari beberapa kali run.

### H4. Menentukan novelty

Novelty yang dapat dipertahankan biasanya berada pada salah satu level berikut (dari paling kuat ke paling lemah):

1. **Formulasi masalah baru** (mis. segmentasi banjir promptable berbasis konsep teks lokal).
2. **Mekanisme baru** yang menjawab kelemahan spesifik keluarga terdahulu (mis. modul yang menggabungkan prior topografi ke decoder).
3. **Strategi pelatihan baru** untuk domain tertentu (pseudo-label dari SAM + konsistensi lintas sensor).
4. **Dataset/benchmark baru** dengan protokol uji lintas domain.
5. **Kombinasi komponen yang sudah ada** — paling lemah; perlu analisis ablation yang kuat dan alasan teoretis mengapa kombinasi itu tepat.

Rumus kalimat novelty: *"Berbeda dengan \[keluarga/metode terdahulu\] yang \[kelemahan\], penelitian ini \[mekanisme baru\] sehingga \[manfaat terukur\] pada \[domain/dataset\]."*

### H5. Menjelaskan posisi penelitian

- Letakkan riset Anda sebagai satu titik pada peta A dan timeline B; sebutkan keluarga induk, keluarga yang dikritisi, dan keluarga yang dipinjam idenya.
- Gunakan diagram D di bab tinjauan pustaka, lalu beri penanda "posisi penelitian ini" pada simpul terakhir.
- Buat tabel perbandingan kualitatif: penelitian Anda vs 5–8 paper terdekat pada kolom: arsitektur, kebutuhan label, uji lintas domain, efisiensi, ketersediaan kode. Kolom yang hanya diisi "Ya" oleh riset Anda adalah posisi unik Anda.

## I. Versi visual Mermaid siap tempel

Lima diagram di bawah dapat disalin langsung ke editor yang mendukung Mermaid (Mermaid Live Editor di mermaid.live, Notion, Obsidian, GitHub, Typora, atau plugin Mermaid untuk Word/PowerPoint). Untuk presentasi, render di mermaid.live lalu ekspor sebagai PNG/SVG. Semua label sengaja ditulis tanpa tanda kurung dan titik dua di posisi rawan agar tidak merusak sintaks.

### I1. Mind map keluarga segmentasi

```mermaid
mindmap
  root((Segmentasi Citra))
    Klasik aturan piksel
      Threshold
        Manual dan global
        Otsu dan multi level
        Adaptif Niblack Sauvola
      Edge
        Roberts Prewitt Sobel
        LoG Marr Hildreth
        Canny
      Region
        Region growing
        Split and merge
        Watershed bermarker
      Morfologi
        Erosi dan dilasi
        Opening dan closing
        Skeletonization
    Klasik optimasi energi
      Clustering
        K Means
        Fuzzy C Means
        Mean Shift
        GMM EM
      Graph
        Min cut
        Normalized Cut
        Graph Cut dan GrabCut
      Variational
        Snake
        Level set
        Mumford Shah
        Chan Vese
      Superpixel
        SLIC
        SEEDS
        ERS
    Machine learning klasik
      Fitur warna dan tekstur
      SVM dan Random Forest
      MRF dan CRF
    Deep learning
      CNN semantic
        FCN SegNet
        DeepLab PSPNet HRNet
      U-Net family
        ResUNet Attention U-Net
        UNet++ UNet 3+ nnU-Net
      Transformer
        ViT SETR Swin
        SegFormer Mask2Former
      Hybrid
        TransUNet Swin-Unet
        UNETR Swin UNETR
      Foundation model
        SAM HQ-SAM FastSAM
        MedSAM Grounded-SAM
        SAM 2 dan SAM 3
    Strategi pelatihan
      Hemat label
        Semi supervised
        Weakly supervised
        Unsupervised
      Generalisasi
        Domain adaptation
        Domain generalization
```

### I2. Diagram evolusi paradigma

```mermaid
flowchart LR
    A["Intensitas piksel<br/>Threshold, Otsu"] -->|gagal saat pencahayaan<br/>tidak rata| B["Tepi dan daerah<br/>Canny, region growing,<br/>watershed"]
    B -->|tepi putus,<br/>over-segmentation| C["Clustering dan graph<br/>K-Means, Normalized Cut,<br/>Graph Cut"]
    C -->|perlu batas mulus<br/>dan prior bentuk| D["Variational<br/>Snake, level set,<br/>Chan-Vese"]
    D -->|tidak tahu makna kelas| E["Machine learning klasik<br/>fitur manual + SVM/RF + CRF"]
    E -->|fitur dirancang manusia<br/>terbatas| F["CNN<br/>FCN, U-Net, DeepLab"]
    F -->|konteks global<br/>terbatas| G["Transformer dan hybrid<br/>SegFormer, Mask2Former,<br/>TransUNet"]
    G -->|harus dilatih ulang<br/>per dataset| H["Foundation model<br/>SAM, MedSAM, SAM 3"]
    H -.->|label mahal,<br/>domain berubah| I["Strategi lintas generasi<br/>semi/weak/unsupervised,<br/>domain adaptation"]
    I -.-> F
    I -.-> G

    classDef klasik fill:#f3f0e8,stroke:#8a7f6a
    classDef ml fill:#e8eef3,stroke:#5a6f85
    classDef deep fill:#e6f2ea,stroke:#4f7d5c
    classDef fm fill:#fbe9e2,stroke:#b5543a,stroke-width:2px
    class A,B,C,D klasik
    class E ml
    class F,G deep
    class H fm
    class I ml
```

### I3. Timeline perkembangan

```mermaid
timeline
    title Evolusi Segmentasi Citra 1960an sampai 2026
    section Era piksel dan gradien
        1960an : Morfologi matematis Matheron dan Serra
        1963 : Operator Roberts
        1968 sampai 1970 : Sobel : Prewitt : Region growing
        1979 : Otsu : Watershed
    section Era teori dan energi
        1980 : LoG Marr Hildreth
        1984 : MRF Geman dan Geman
        1986 : Canny : Ambang adaptif Niblack
        1988 : Snake : Level set
        1989 : Mumford Shah
    section Era clustering dan graph
        1993 sampai 2000 : Min cut : Normalized Cut
        2001 : Chan Vese : Graph Cut interaktif
        2002 : Mean Shift
        2004 : Felzenszwalb : GrabCut
    section Era ML klasik dan superpixel
        2001 sampai 2006 : CRF : TextonBoost
        2011 : Fully connected CRF : ERS
        2012 : SLIC : SEEDS
    section Era CNN
        2015 : FCN : U-Net : SegNet : DeepLab v1
        2017 : PSPNet : DeepLab v3 : Mask R-CNN
        2018 : DeepLab v3+ : Attention U-Net : UNet++ : AdaptSegNet
        2019 : HRNet : Panoptic segmentation
    section Era Transformer dan hybrid
        2021 : ViT : SETR : Swin : SegFormer : TransUNet : nnU-Net
        2022 : Mask2Former : UNETR : Swin UNETR : DAFormer : STEGO
    section Era foundation model
        2023 : SAM : HQ-SAM : FastSAM : UniMatch
        2024 : MedSAM : Grounded-SAM : SAM 2 : U-Mamba
        2025 : SAM 3 concept prompts
        2026 : Adaptasi efisien dan multimodal perlu verifikasi
```

### I4. Silsilah antarmetode

Diagram ini menunjukkan ide mana yang "diwariskan" ke metode berikutnya, berguna untuk bab tinjauan pustaka.

```mermaid
flowchart TD
    OTSU["Otsu 1979"] --> ADAPT["Ambang adaptif<br/>Niblack, Sauvola"]
    OTSU --> PROB["Binarisasi peta<br/>probabilitas CNN"]
    SOBEL["Sobel, Prewitt"] --> CANNY["Canny 1986"]
    CANNY --> HED["Deteksi tepi terpelajar<br/>HED 2015"]
    SOBEL --> CONV["Filter konvolusi<br/>lapisan awal CNN"]
    WS["Watershed 1979"] --> MWS["Watershed bermarker 1990"]
    MWS --> DLWS["CNN + watershed<br/>untuk instance"]
    KM["K-Means"] --> SLIC["SLIC 2012"]
    KM --> UNSUP["Clustering fitur ViT<br/>STEGO, CutLER"]
    GC["Graph Cut 2001"] --> GRAB["GrabCut 2004"]
    GRAB --> SAM["SAM 2023<br/>promptable"]
    MRF["MRF, CRF"] --> DCRF["Fully connected CRF 2011"]
    DCRF --> DL["DeepLab v1-v2"]
    SNAKE["Snake, level set"] --> LOSS["Level-set /<br/>contour loss"]
    FCN["FCN 2015"] --> DL
    FCN --> UNET["U-Net 2015"]
    UNET --> VAR["ResUNet, Attention U-Net,<br/>UNet++, UNet 3+"]
    UNET --> NNU["nnU-Net 2021"]
    VIT["ViT 2021"] --> SWIN["Swin 2021"]
    VIT --> SEG["SETR, SegFormer"]
    SWIN --> M2F["Mask2Former 2022"]
    UNET --> HYB["TransUNet, Swin-Unet,<br/>UNETR"]
    VIT --> HYB
    VIT --> SAM
    SAM --> SAMV["HQ-SAM, FastSAM,<br/>MedSAM, Grounded-SAM"]
    SAM --> SAM2["SAM 2 2024"]
    SAM2 --> SAM3["SAM 3 2025"]
```

### I5. Kuadran label vs makna semantik

Posisi titik bersifat ilustratif (perkiraan relatif, bukan hasil pengukuran) untuk menunjukkan pergeseran: makin ke kanan makin butuh label, makin ke atas makin bermakna semantik. Foundation model menembus kuadran kiri-atas.

```mermaid
quadrantChart
    title Kebutuhan label vs pemahaman semantik
    x-axis Sedikit label --> Banyak label
    y-axis Hanya kemiripan --> Paham makna kelas
    quadrant-1 Akurat tapi mahal
    quadrant-2 Ideal
    quadrant-3 Murah tapi buta makna
    quadrant-4 Mahal dan terbatas
    Threshold: [0.05, 0.08]
    Edge: [0.08, 0.1]
    Watershed: [0.12, 0.15]
    K-Means: [0.1, 0.22]
    Graph Cut: [0.2, 0.25]
    Chan-Vese: [0.15, 0.2]
    Random Forest: [0.4, 0.45]
    U-Net: [0.65, 0.7]
    DeepLab: [0.78, 0.75]
    Mask2Former: [0.9, 0.88]
    Semi-supervised: [0.42, 0.68]
    SAM 3: [0.15, 0.85]
```

## Daftar paper kunci per keluarga

Daftar ini disusun dari pengetahuan bibliografis umum, bukan hasil pencarian basis data per judul (kecuali SAM 3 yang sudah dicek). Sebelum dikutip, cocokkan judul, tahun, dan venue di Google Scholar atau DOI. Item bertanda **(perlu verifikasi)** memiliki tahun atau rincian publikasi yang tidak pasti.

**Survei umum (titik awal):** Haralick & Shapiro, "Image segmentation techniques", CVGIP 1985 · Pal & Pal, "A review on image segmentation techniques", Pattern Recognition 1993 · Minaee et al., "Image Segmentation Using Deep Learning: A Survey", IEEE TPAMI 2022 · Sezgin & Sankur, "Survey over image thresholding techniques", J. Electronic Imaging 2004.

1. **Threshold:** Otsu, "A threshold selection method from gray-level histograms", IEEE Trans. SMC 1979 · Kapur, Sahoo & Wong, CVGIP 1985 (entropi) · Niblack, *An Introduction to Digital Image Processing*, Prentice Hall 1986 · Sauvola & Pietikäinen, "Adaptive document image binarization", Pattern Recognition 2000 · Liao, Chen & Chung, "A fast algorithm for multilevel thresholding", J. Inf. Sci. Eng. 2001 (perlu verifikasi).
2. **Edge:** Roberts, "Machine perception of three-dimensional solids", tesis MIT 1963 (terbit dalam buku 1965) · Prewitt, "Object enhancement and extraction", 1970 · Sobel & Feldman, presentasi Stanford AI Lab 1968 (tidak terbit resmi; perlu verifikasi rujukan baku) · Marr & Hildreth, "Theory of edge detection", Proc. R. Soc. London B 1980 · Canny, "A computational approach to edge detection", IEEE TPAMI 1986.
3. **Region:** Brice & Fennema, "Scene analysis using regions", Artificial Intelligence 1970 · Horowitz & Pavlidis, "Picture segmentation by a tree traversal algorithm", JACM 1976 · Adams & Bischof, "Seeded region growing", IEEE TPAMI 1994 · Beucher & Lantuéjoul, workshop image processing, Rennes 1979 · Vincent & Soille, "Watersheds in digital spaces", IEEE TPAMI 1991 · Meyer & Beucher, "Morphological segmentation", JVCIR 1990.
4. **Clustering:** MacQueen, Berkeley Symposium 1967 · Lloyd, "Least squares quantization in PCM", IEEE Trans. Inf. Theory 1982 · Dunn 1973 dan Bezdek, *Pattern Recognition with Fuzzy Objective Function Algorithms*, 1981 · Dempster, Laird & Rubin, "Maximum likelihood from incomplete data via the EM algorithm", JRSS-B 1977 · Comaniciu & Meer, "Mean shift: A robust approach toward feature space analysis", IEEE TPAMI 2002.
5. **Graph:** Zahn, IEEE Trans. Computers 1971 · Wu & Leahy, IEEE TPAMI 1993 · Shi & Malik, "Normalized cuts and image segmentation", IEEE TPAMI 2000 · Boykov & Jolly, "Interactive graph cuts", ICCV 2001 · Felzenszwalb & Huttenlocher, "Efficient graph-based image segmentation", IJCV 2004 · Rother, Kolmogorov & Blake, "GrabCut", ACM TOG (SIGGRAPH) 2004.
6. **Active contour & variational:** Kass, Witkin & Terzopoulos, "Snakes: Active contour models", IJCV 1988 · Osher & Sethian, J. Comput. Phys. 1988 · Caselles, Kimmel & Sapiro, "Geodesic active contours", IJCV 1997 · Mumford & Shah, Comm. Pure Appl. Math. 1989 · Chan & Vese, "Active contours without edges", IEEE TIP 2001.
7. **Morphological:** Serra, *Image Analysis and Mathematical Morphology*, Academic Press 1982 · Matheron, *Random Sets and Integral Geometry*, 1975 · Blum, "A transformation for extracting new descriptors of shape", 1967 · Zhang & Suen, "A fast parallel algorithm for thinning digital patterns", CACM 1984 · Soille, *Morphological Image Analysis*, Springer 1999 (edisi ke-2 2003).
8. **Superpixel:** Ren & Malik, "Learning a classification model for segmentation", ICCV 2003 · Achanta et al., "SLIC superpixels compared to state-of-the-art superpixel methods", IEEE TPAMI 2012 · Van den Bergh et al., "SEEDS", ECCV 2012 · Liu, Tuzel, Ramalingam & Chellappa, "Entropy rate superpixel segmentation", CVPR 2011 · Stutz, Hermans & Leibe, "Superpixels: An evaluation of the state-of-the-art", CVIU 2018.
9. **ML klasik:** Haralick, Shanmugam & Dinstein, "Textural features for image classification", IEEE Trans. SMC 1973 · Ojala, Pietikäinen & Mäenpää, LBP, IEEE TPAMI 2002 · Cortes & Vapnik, "Support-vector networks", Machine Learning 1995 · Breiman, "Random forests", Machine Learning 2001 · Geman & Geman, IEEE TPAMI 1984 · Lafferty, McCallum & Pereira, "Conditional random fields", ICML 2001 · Shotton et al., "TextonBoost", ECCV 2006 · Krähenbühl & Koltun, "Efficient inference in fully connected CRFs", NeurIPS 2011.
10. **CNN semantic:** Long, Shelhamer & Darrell, "Fully convolutional networks for semantic segmentation", CVPR 2015 · Badrinarayanan, Kendall & Cipolla, "SegNet", IEEE TPAMI 2017 · Chen et al., DeepLab v1 (ICLR 2015), v2 (IEEE TPAMI 2018), v3 (arXiv 2017), v3+ (ECCV 2018) · Yu & Koltun, "Multi-scale context aggregation by dilated convolutions", ICLR 2016 · Zhao et al., "Pyramid scene parsing network", CVPR 2017 · Sun et al., HRNet, CVPR 2019; Wang et al., IEEE TPAMI 2021 (perlu verifikasi tahun TPAMI) · He et al., "Mask R-CNN", ICCV 2017 · Kirillov et al., "Panoptic segmentation", CVPR 2019.
11. **U-Net family:** Ronneberger, Fischer & Brox, "U-Net", MICCAI 2015 · Çiçek et al., "3D U-Net", MICCAI 2016 · Milletari et al., "V-Net", 3DV 2016 · Zhang, Liu & Wang, "Road extraction by deep residual U-Net", IEEE GRSL 2018 · Oktay et al., "Attention U-Net", MIDL 2018 · Zhou et al., "UNet++", DLMIA 2018 · Huang et al., "UNet 3+", ICASSP 2020 · Isensee et al., "nnU-Net", Nature Methods 2021 · Siddique et al., "U-Net and its variants for medical image segmentation: A review", IEEE Access 2021 (perlu verifikasi).
12. **Transformer:** Vaswani et al., "Attention is all you need", NeurIPS 2017 · Dosovitskiy et al., "An image is worth 16x16 words", ICLR 2021 · Zheng et al., "SETR", CVPR 2021 · Strudel et al., "Segmenter", ICCV 2021 · Liu et al., "Swin Transformer", ICCV 2021 · Xie et al., "SegFormer", NeurIPS 2021 · Cheng et al., "MaskFormer", NeurIPS 2021 · Cheng et al., "Mask2Former", CVPR 2022.
13. **Hybrid:** Chen et al., "TransUNet", arXiv 2021 (versi jurnal Medical Image Analysis 2024; perlu verifikasi) · Cao et al., "Swin-Unet", ECCV Workshops 2022 · Hatamizadeh et al., "UNETR", WACV 2022 · Hatamizadeh et al., "Swin UNETR", BrainLes/MICCAI 2022 · Zhang, Liu & Hu, "TransFuse", MICCAI 2021 · Xie et al., "CoTr", MICCAI 2021 · Valanarasu et al., "Medical Transformer", MICCAI 2021 · Ma, Li & Wang, "U-Mamba", arXiv 2024.
14. **Foundation model:** Kirillov et al., "Segment Anything", ICCV 2023 · Ke et al., "Segment Anything in High Quality", NeurIPS 2023 · Zhao et al., "Fast Segment Anything", arXiv 2023 · Zhang et al., "MobileSAM", arXiv 2023 · Ma et al., "Segment anything in medical images" (MedSAM), Nature Communications 2024 · Liu et al., "Grounding DINO", arXiv 2023 (ECCV 2024) · Ren et al., "Grounded SAM", arXiv 2024 · Ravi et al., "SAM 2", arXiv 2024 (ICLR 2025) · Carion et al., ["SAM 3: Segment Anything with Concepts"](https://arxiv.org/pdf/2511.16719), arXiv November 2025.
15. **Semi/weak/unsupervised:** Tarvainen & Valpola, "Mean teachers", NeurIPS 2017 · Chen et al., "Cross pseudo supervision", CVPR 2021 · Sohn et al., "FixMatch", NeurIPS 2020 · Yang et al., "UniMatch", CVPR 2023 · Zhou et al., "Learning deep features for discriminative localization" (CAM), CVPR 2016 · Dai, He & Sun, "BoxSup", ICCV 2015 · Lin et al., "ScribbleSup", CVPR 2016 · Ahn, Cho & Kwak, "IRNet", CVPR 2019 · Ji, Henriques & Vedaldi, "IIC", ICCV 2019 · Hamilton et al., "STEGO", ICLR 2022 · Wang et al., "CutLER", CVPR 2023 · Caron et al., "DINO", ICCV 2021.
16. **Domain adaptation & generalization:** Ganin & Lempitsky, ICML 2015 (DANN) · Hoffman et al., "FCNs in the wild", arXiv 2016 · Hoffman et al., "CyCADA", ICML 2018 · Tsai et al., "AdaptSegNet", CVPR 2018 · Vu et al., "ADVENT", CVPR 2019 · Hoyer, Dai & Van Gool, "DAFormer" (CVPR 2022), "HRDA" (ECCV 2022), "MIC" (CVPR 2023) · Pan et al., "IBN-Net", ECCV 2018 · Choi et al., "RobustNet", CVPR 2021 · Richter et al., GTA5 dataset, ECCV 2016 · Cordts et al., "The Cityscapes Dataset", CVPR 2016.

### Sumber yang dibuka langsung

- [SAM 3: Segment Anything with Concepts — arXiv 2511.16719](https://arxiv.org/pdf/2511.16719)
- [Repositori resmi SAM 3 (README)](https://cdn.jsdelivr.net/gh/facebookresearch/sam3@main/README.md)
- [Roboflow: ringkasan rilis SAM 3, 19 November 2025](https://blog.roboflow.com/what-is-sam3/)
