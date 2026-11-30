# Animasi edukatif 26 metode: Tahap 1 (audit daftar)

Disusun 2026-11-16 oleh Farid dengan bantuan Claude Code. Animasi **tidak** akan dimasukkan ke Atlas; hasil produksi diletakkan di folder terpisah (usulan: `animasi-26-metode/`, belum dibuat).

## 1. Sumber daftar dan selisih yang harus dijelaskan
- **Gambar acuan tidak terlampir** pada pesan yang berisi brief ini; berkas gambar taksonomi juga tidak ada di folder proyek. Karena itu daftar di bawah **bukan dibaca dari gambar**, melainkan dari 26 keluarga metode di Atlas (`taksonomi-segmentasi/data.js`). Jumlahnya cocok: 26 keluarga, 7 kelompok, tanpa label terpotong (teks, bukan gambar).
- **Perlu klarifikasi dari Farid:** apakah "26 metode pada gambar acuan" memang sama dengan 26 keluarga Atlas? Bila gambar acuan berbeda, kirim ulang gambarnya; nama dan kelompok akan saya cocokkan sebelum Tahap 2.
- Brief menyebut perlu membedakan segmentasi biner, semantik, instance, dan panoptik. Di Atlas, keempatnya adalah **sumbu tugas** (keluaran), bukan keluarga di daftar 26. Hanya `inst` (instance & panoptic) yang berada di daftar. Saya usulkan satu segmen pembuka tentang jenis tugas sebelum 26 segmen metode (belum mengubah struktur pengelompokan).

## 2. Daftar bernomor (nama persis seperti di data Atlas)
Jenis rujukan adalah [Interpretasi] penyusun; contoh visual adalah usulan, belum diputuskan.

| No | Kode | Nama | Kelompok | Nama merujuk pada | Contoh visual yang diusulkan |
|---|---|---|---|---|---|
| 1 | thr | Ambang (threshold) | Klasik: aturan piksel & wilayah | Pendekatan pemrosesan | Foto lereng: area gelap vs terang dengan satu batas kecerahan |
| 2 | edge | Deteksi tepi | Klasik: aturan piksel & wilayah | Pendekatan pemrosesan | Siluet rumah dan jalan |
| 3 | reg | Wilayah (region) | Klasik: aturan piksel & wilayah | Pendekatan pemrosesan | Buah/daun: wilayah tumbuh dari titik awal |
| 4 | clu | Clustering | Klasik: optimasi & energi | Pendekatan pemrosesan | Tutupan lahan: piksel dikelompokkan menurut warna |
| 5 | gra | Graph | Klasik: optimasi & energi | Pendekatan pemrosesan | Objek di meja dipotong lewat graf |
| 6 | act | Active contour & variasional | Klasik: optimasi & energi | Pendekatan pemrosesan | Kurva menyusut mengelilingi genangan banjir |
| 7 | mlf | Fitur rancangan + klasifier | Pembelajaran mesin klasik | Pendekatan pembelajaran (butuh label) | Mengenali tekstur vegetasi vs tanah |
| 8 | crf | MRF / CRF (konteks label) | Pembelajaran mesin klasik | Model konteks/penghalus label | Label bising dirapikan oleh tetangga |
| 9 | cnn | CNN semantic | Deep learning | Arsitektur | Peta label per piksel pada adegan jalan |
| 10 | unet | U-Net & encoder-decoder | Deep learning | Arsitektur | Citra medis atau lereng; jalur turun-naik |
| 11 | trf | Transformer | Deep learning | Arsitektur | Potongan citra (token) saling memperhatikan |
| 12 | hyb | Hibrida CNN–Transformer | Deep learning | Arsitektur | Detail lokal + konteks global digabung |
| 13 | mam | State-space / Mamba | Deep learning | Arsitektur | Pemindaian urutan token jarak jauh |
| 14 | inst | Instance & panoptic | Deep learning | **Tipe tugas** (bukan satu arsitektur) | Mobil-1 vs mobil-2 di jalan |
| 15 | sam | SAM (Segment Anything) | Foundation model & promptable | Model dasar + jenis masukan (prompt) | Klik satu titik pada objek |
| 16 | samv | Turunan SAM (kualitas, efisiensi, domain) | Foundation model & promptable | Keluarga turunan model | Mask kasar vs rapi; model besar vs ringan |
| 17 | sam2 | SAM 2 (citra & video) | Foundation model & promptable | Model dasar (video) | Objek diikuti antarframe |
| 18 | sam3 | SAM 3 (konsep teks) | Foundation model & promptable | Model dasar + prompt teks | Ketik "rumah" lalu semua rumah bertanda |
| 19 | gdsam | Teks → deteksi → mask | Foundation model & promptable | Alur gabungan (pipeline) | Teks → kotak → mask |
| 20 | semi | Semi-supervised | Strategi pelatihan (lintas) | Strategi pelatihan | Sedikit citra berlabel + banyak tak berlabel |
| 21 | weak | Weakly-supervised | Strategi pelatihan (lintas) | Strategi pelatihan | Label berupa titik/coretan/kotak |
| 22 | unsup | Unsupervised / self-supervised | Strategi pelatihan (lintas) | Strategi pelatihan | Model menemukan kelompok sendiri |
| 23 | uda | Domain adaptation | Strategi pelatihan (lintas) | Strategi pelatihan | Dari gambar sintetis ke foto nyata |
| 24 | dg | Domain generalization | Strategi pelatihan (lintas) | Strategi pelatihan | Model diuji di kota/musim yang belum dilihat |
| 25 | morf | Morfologi matematis | Komponen pipeline | Komponen/operasi pasca-olah | Membersihkan bintik dan menutup lubang pada mask |
| 26 | sp | Superpixel | Komponen pipeline | Komponen/praolah | Citra dipecah menjadi potongan kecil menempel batas |

Kelompok yang saya tulis dengan nama persis dari data: "Klasik: aturan piksel & wilayah", "Klasik: optimasi & energi", "Pembelajaran mesin klasik", "Deep learning", "Foundation model & promptable", "Strategi pelatihan (lintas)", "Komponen pipeline".

## 3. Ketidakpastian dan catatan konsep (belum diselesaikan)
- Daftar mencampur **tipe tugas** (14), **arsitektur** (9–13), **model dasar** (15–18), **alur gabungan** (19), **strategi pelatihan** (20–24), dan **komponen pipeline** (7–8 sebagian, 25–26). Naskah harus menjelaskan tingkat itu dengan sederhana (brief bagian 5), bukan memperlakukan semuanya setara.
- Item 16 menggabungkan beberapa model (HQ-SAM, FastSAM, MobileSAM, dll.); item 22 menggabungkan unsupervised dan self-supervised; item 14 menggabungkan instance dan panoptic. Pemisahan atau penyederhanaan perlu diputuskan.
- Keluarga 24 (domain generalization) belum punya entri algoritma di data.
- Klaim sejarah dan tahun tiap keluarga di Atlas sebagian masih [Interpretasi]; Tahap 2 akan memeriksanya ke sumber primer sebelum dipakai di naskah.
- Adegan longsor: pisahkan "menandai area pada gambar" dari "menilai risiko" (aturan brief); jangan menyiratkan hasil eksperimen pada adegan konseptual.

## 4. Status tahap
Tahap 1: daftar selesai berdasarkan data Atlas; **menunggu klarifikasi gambar acuan**. Tahap 2–8: belum dikerjakan. Tidak ada animasi, naskah, suara, atau video yang dibuat.
