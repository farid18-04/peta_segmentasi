# Storyboard ringkas: animasi 26 metode

Dibuat otomatis dari naskah dan data waktu suara (`tools/storyboard.cjs`). Waktu = waktu global dalam komposisi SEMUA. Kolom "visual" dan "teks layar" diambil dari naskah tiap segmen; rincian gerak per kalimat ada di kode adegan (`src/G1.tsx`, `src/scenes2.tsx`, `src/scenes3.tsx`), bukan di tabel ini. Semua visual: simulasi atau diagram konseptual buatan sendiri (SVG di kode); teknik: Remotion (React/SVG), suara edge-tts.

## Kelompok 1

### Segmen 0: Pembuka (sekali saja untuk serial) — 0:00 s.d. 0:23 (24 dtk)
- **Visual:** satu gambar lereng dengan jalan, rumah, sungai, dan tanah terbuka. *Simulasi konseptual.* Nara menunjuk bagian gambar satu per satu; masing-masing menyala dengan warna dan pola berbeda.
- **Teks layar:** "Segmentasi citra" · "Menandai bagian gambar"
- **Aset:** komponen SVG buatan sendiri; Nara (tokoh orisinal); tanpa musik
- **Catatan akurasi:** 

| Waktu | Narasi (kalimat) |
|---|---|
| 0:00–0:03 | Gambar adalah kumpulan titik kecil yang disebut piksel. |
| 0:03–0:08 | Menandai bagian-bagian penting di dalam gambar itulah yang disebut segmentasi. |
| 0:08–0:14 | Hasilnya berupa mask, yaitu lapisan penanda yang menunjukkan bagian mana yang dipilih. |
| 0:14–0:19 | Ada banyak cara menandai, dan tiap cara memakai aturan kerja yang berbeda. |
| 0:19–0:22 | Mari kita kenali satu per satu bersama Nara. |

### Segmen 1: Ambang (threshold) — Kelompok "Klasik: aturan piksel dan wilayah" — 0:23 s.d. 1:05 (42 dtk)
- **Visual:** (adegan transisi)
- **Teks layar:** (lihat kode)
- **Aset:** komponen SVG buatan sendiri; Nara (tokoh orisinal); tanpa musik
- **Catatan akurasi:** 

| Waktu | Narasi (kalimat) |
|---|---|
| 0:23–0:28 | Bayangkan kita ingin memisahkan tanah yang terang dari tanaman yang gelap. |
| 0:28–0:32 | Caranya sederhana: pilih satu angka kecerahan sebagai batas. |
| 0:32–0:38 | Setiap titik gambar yang lebih terang dari batas masuk satu kelompok, sisanya masuk kelompok lain. |
| 0:38–0:44 | Angka batas bisa dipilih sendiri, atau dihitung otomatis dari sebaran kecerahan seluruh gambar. |
| 0:44–0:50 | Ini mirip ayakan beras: yang lebih besar tertahan, yang kecil lolos. |
| 0:50–0:55 | Bedanya, ayakan membandingkan ukuran, sedangkan ambang membandingkan kecerahan. |
| 0:55–0:59 | Hasilnya cepat, tetapi kasar. |
| 0:59–1:04 | Kalau cahaya di gambar tidak rata, satu angka bisa keliru di sebagian tempat. |

### Segmen 2: Deteksi tepi — Kelompok "Klasik: aturan piksel dan wilayah" — 1:05 s.d. 1:36 (31 dtk)
- **Visual:** (adegan transisi)
- **Teks layar:** (lihat kode)
- **Aset:** komponen SVG buatan sendiri; Nara (tokoh orisinal); tanpa musik
- **Catatan akurasi:** 

| Waktu | Narasi (kalimat) |
|---|---|
| 1:05–1:10 | Sekarang kita tidak bertanya apa isi tiap titik, tetapi di mana batasnya. |
| 1:10–1:14 | Di tepi rumah atau tepi jalan, kecerahan berubah dengan cepat. |
| 1:14–1:22 | Komputer menghitung seberapa cepat kecerahan berubah dari satu titik ke titik di sebelahnya, lalu menandai tempat perubahan yang paling besar. |
| 1:22–1:27 | Ibaratnya menelusuri garis pantai: batas darat dan laut terlihat dari perubahan warna. |
| 1:27–1:30 | Hasilnya berupa garis. |
| 1:30–1:35 | Garis itu sering putus-putus, jadi tidak otomatis menjadi daerah yang utuh. |

### Segmen 3: Wilayah (region) — Kelompok "Klasik: aturan piksel dan wilayah" — 1:36 s.d. 2:19 (43 dtk)
- **Visual:** (adegan transisi)
- **Teks layar:** (lihat kode)
- **Aset:** komponen SVG buatan sendiri; Nara (tokoh orisinal); tanpa musik
- **Catatan akurasi:** 

| Waktu | Narasi (kalimat) |
|---|---|
| 1:36–1:40 | Cara ketiga memisahkan gambar menjadi daerah-daerah. |
| 1:40–1:44 | Kita mulai dari satu titik awal yang disebut benih. |
| 1:44–1:49 | Lalu kita periksa titik-titik tetangganya: kalau cukup mirip, ikut bergabung. |
| 1:49–1:55 | Daerahnya melebar sedikit demi sedikit, dan berhenti ketika tetangganya sudah terlalu berbeda. |
| 1:55–2:03 | Ini mirip meneteskan tinta di kertas basah, tetapi komputer tidak merembes, ia memeriksa tetangga satu per satu dengan aturan kemiripan. |
| 2:03–2:10 | Ada juga cara lain, yaitu membagi gambar menjadi blok, lalu menggabungkan blok yang serupa. |
| 2:10–2:14 | Kelebihannya, hasilnya berupa daerah yang utuh. |
| 2:14–2:18 | Kekurangannya, hasil sangat bergantung pada titik awal yang dipilih. |

### Transisi dan penutup kelompok — 2:19 s.d. 2:33 (14 dtk)
- **Visual:** tiga hasil (mask dua warna, garis tepi, daerah utuh) berjajar pada gambar yang sama untuk dibandingkan; label di tiap hasil.
- **Teks layar:** "Daerah kasar · Garis putus · Daerah utuh" · "Tiga cara, tiga hasil"
- **Aset:** komponen SVG buatan sendiri; Nara (tokoh orisinal); tanpa musik
- **Catatan akurasi:** transisi memperkenalkan Kelompok 2 tanpa mengklaim metode lebih baik.

| Waktu | Narasi (kalimat) |
|---|---|
| 2:19–2:23 | Tiga cara ini sama-sama tidak tahu nama benda. |
| 2:23–2:26 | Mereka hanya memakai kecerahan dan kedekatan titik. |
| 2:26–2:32 | Cara berikutnya mengelompokkan titik berdasarkan kemiripan ciri, bukan hanya letaknya. |

## Kelompok 2

### Segmen 1: Clustering — "Klasik: optimasi dan energi" — 2:33 s.d. 3:17 (44 dtk)
- **Visual:** (simulasi konseptual) gambar lereng; di samping, titik-titik di ruang ciri (kecerahan dan kehijauan) berwarna netral; tiga pusat jatuh, titik berpindah warna, pusat bergeser, ulangi; hasil: mask tiga kelompok berpola berbeda.
- **Teks layar:** "Kelompok menurut ciri" · "Pusat bergeser" · "Simulasi konseptual"
- **Aset:** komponen SVG buatan sendiri; Nara (tokoh orisinal); tanpa musik
- **Catatan akurasi:** didukung Lei & Nandi 2023 bab 2 dan 1.2.1 (k-means keras 0/1, iterasi menetapkan dan memperbarui pusat; FCM lunak; ketiganya mengabaikan informasi spasial; tantangan: jumlah klaster adaptif). Isi makalah FCM dan Mean Shift belum dibaca; MacQueen belum terverifikasi.

| Waktu | Narasi (kalimat) |
|---|---|
| 2:33–2:40 | Sekarang kita mengelompokkan titik gambar menurut cirinya, misalnya warna, bukan hanya menurut letaknya. |
| 2:40–2:46 | Setiap titik menjadi satu titik di sebuah bidang ciri, dan titik yang berdekatan di bidang itu dikelompokkan. |
| 2:46–2:50 | Kita tentukan dulu jumlah kelompoknya, misalnya tiga. |
| 2:50–2:59 | Komputer menaruh tiga pusat, memindahkan tiap titik ke pusat terdekat, menggeser pusat ke tengah kelompoknya, lalu mengulang sampai stabil. |
| 2:59–3:04 | Ini seperti mengelompokkan kancing menurut warna tanpa tahu nama warnanya. |
| 3:04–3:09 | Ada versi lunak yang membolehkan satu titik berpihak sebagian ke beberapa kelompok. |
| 3:09–3:16 | Kekurangannya, cara dasar mengabaikan letak titik di gambar, sehingga hasilnya bisa kasar dan berbintik. |

### Segmen 2: Graph — "Klasik: optimasi dan energi" — 3:17 s.d. 3:53 (36 dtk)
- **Visual:** jaringan 6×4 simpul dengan dua wilayah warna; garis tebal di dalam wilayah, tipis di antara wilayah; garis tipis terpotong (putus merah berpola); hasil: dua kelompok. Adegan kedua: pengguna menandai satu simpul "objek" dan satu "latar".
- **Teks layar:** "Titik = simpul" · "Potong garis lemah" · "Simulasi konseptual"
- **Aset:** komponen SVG buatan sendiri; Nara (tokoh orisinal); tanpa musik
- **Catatan akurasi:** metadata Ncut, graph cut interaktif, Felzenszwalb, GrabCut cocok, **isinya belum dibaca**. "Berat untuk gambar besar": Lei & Nandi bab 2 hanya untuk klaster spektral (matriks ketetanggaan besar); untuk graph cut umum ini [Interpretasi]. Perumpamaan jaring laba-laba buatan penyusun.

| Waktu | Narasi (kalimat) |
|---|---|
| 3:17–3:20 | Bayangkan gambar sebagai jaring. |
| 3:20–3:25 | Setiap titik adalah simpul, dan titik bertetangga dihubungkan benang. |
| 3:25–3:28 | Makin mirip dua titik, makin tebal benangnya. |
| 3:28–3:34 | Segmentasi berarti memotong benang yang paling tipis sehingga jaringnya terbelah menjadi bagian-bagian. |
| 3:34–3:43 | Pada versi interaktif, kita menandai sedikit titik sebagai objek dan sedikit sebagai latar, lalu komputer memilih potongan dengan biaya paling kecil. |
| 3:43–3:47 | Batasnya jadi mengikuti perubahan di gambar. |
| 3:47–3:52 | Tetapi pada gambar besar, jaringnya sangat besar sehingga bisa berat dihitung. |

### Segmen 3: Active contour dan variasional — "Klasik: optimasi dan energi" — 3:53 s.d. 4:28 (35 dtk)
- **Visual:** genangan berbentuk tak beraturan; kurva biru berpola besar menyusut hingga pas di tepi; dua panah berlabel "halus" dan "ke tepi".
- **Teks layar:** "Kurva bergerak" · "Halus + ke tepi" · "Simulasi konseptual"
- **Aset:** komponen SVG buatan sendiri; Nara (tokoh orisinal); tanpa musik
- **Catatan akurasi:** Lei & Nandi 2023 bab 1.2.2 mendukung kurva, energi dalam (menghaluskan) dan luar (menarik ke fitur), model parametrik (Snake) dan level set. "Bergantung pada posisi awal": buku menyebut kurva diinisialisasi di sekitar target; ketergantungannya [Interpretasi]. Metadata Snake, Mumford–Shah, Chan–Vese cocok; isi belum dibaca.

| Waktu | Narasi (kalimat) |
|---|---|
| 3:53–3:58 | Di sini kita tidak mengelompokkan titik, melainkan menggerakkan sebuah kurva. |
| 3:58–4:03 | Kurva dipasang melingkari objek, lalu bergerak sedikit demi sedikit. |
| 4:03–4:05 | Ada dua tarikan. |
| 4:05–4:10 | Satu menjaga kurva tetap halus, satu lagi menariknya ke tepi benda. |
| 4:10–4:15 | Ketika keduanya seimbang, kurva berhenti, dan itulah batas objek. |
| 4:15–4:19 | Ibaratnya karet gelang yang menyusut mengelilingi sebuah benda. |
| 4:19–4:22 | Hasilnya batas yang halus dan tertutup. |
| 4:22–4:27 | Tetapi di mana kurva dipasang pada awalnya ikut menentukan hasil. |

### Transisi ke kelompok 3 — 4:28 s.d. 4:39 (12 dtk)
- **Visual:** (adegan transisi)
- **Teks layar:** (lihat kode)
- **Aset:** komponen SVG buatan sendiri; Nara (tokoh orisinal); tanpa musik
- **Catatan akurasi:** 

| Waktu | Narasi (kalimat) |
|---|---|
| 4:28–4:35 | Tiga cara tadi mengelompokkan, memotong, atau menggerakkan kurva, tanpa belajar dari contoh yang diberi nama. |
| 4:35–4:38 | Cara berikutnya mulai belajar dari contoh. |

## Kelompok 3

### Segmen 1: Fitur rancangan dan klasifier — "Pembelajaran mesin klasik" — 4:39 s.d. 5:10 (30 dtk)
- **Visual:** potongan-potongan kecil gambar (vegetasi, tanah, air) dengan batang ciri "warna" dan "tekstur"; contoh berlabel masuk ke "belajar"; potongan baru diberi tebakan nama; hasil: peta nama berpola.
- **Teks layar:** "Ciri dirancang manusia" · "Belajar dari contoh" · "Simulasi konseptual"
- **Aset:** komponen SVG buatan sendiri; Nara (tokoh orisinal); tanpa musik
- **Catatan akurasi:** metadata Haralick (tekstur) dan TextonBoost cocok, isi belum dibaca. "Butuh label; ciri dirancang manual" dari data Atlas (catatan kelompok) dan MFHIST; Lei & Nandi menyebut pengklasifikasi tanpa detail. [Interpretasi untuk rincian.]

| Waktu | Narasi (kalimat) |
|---|---|
| 4:39–4:47 | Pada cara ini, manusia yang memutuskan ciri apa yang dihitung, misalnya warna, tekstur, dan bentuk. |
| 4:47–4:54 | Lalu sebuah pengklasifikasi belajar dari contoh potongan gambar yang sudah diberi nama, misalnya vegetasi atau tanah. |
| 4:54–4:59 | Setelah belajar, ia menebak nama untuk potongan gambar yang baru. |
| 4:59–5:04 | Kuncinya ada dua: contoh yang diberi nama, dan ciri yang dirancang manusia. |
| 5:04–5:09 | Kalau ciri yang dipilih kurang tepat, hasilnya pun kurang tepat. |

### Segmen 2: MRF dan CRF — "Pembelajaran mesin klasik" — 5:10 s.d. 5:38 (29 dtk)
- **Visual:** kisi nama berwarna dengan beberapa bintik keliru; bintik berubah mengikuti sekitar; hasil: daerah bersih.
- **Teks layar:** "Tetangga saling memengaruhi" · "Bintik dirapikan" · "Simulasi konseptual"
- **Aset:** komponen SVG buatan sendiri; Nara (tokoh orisinal); tanpa musik
- **Catatan akurasi:** metadata Geman & Geman cocok, isi belum dibaca; MFHIST memuat MRF sebagai studi kasus; Lei & Nandi menyebut MRF sebagai teknik dasar. "Bisa menghapus objek kecil" [Interpretasi].

| Waktu | Narasi (kalimat) |
|---|---|
| 5:10–5:18 | Bayangkan setiap titik sudah diberi tebakan nama, tetapi ada beberapa yang jelas keliru, misalnya satu titik air di tengah hutan. |
| 5:18–5:23 | Cara ini memakai satu aturan: titik yang bertetangga cenderung bernama sama. |
| 5:23–5:28 | Komputer mencari susunan nama yang cocok dengan tebakan awal sekaligus rapi terhadap tetangganya. |
| 5:28–5:33 | Hasilnya, bintik-bintik kecil yang keliru dirapikan. |
| 5:33–5:37 | Tetapi aturan yang sama bisa menghapus objek kecil yang sebenarnya ada. |

### Transisi ke kelompok 4 — 5:38 s.d. 5:48 (10 dtk)
- **Visual:** (adegan transisi)
- **Teks layar:** (lihat kode)
- **Aset:** komponen SVG buatan sendiri; Nara (tokoh orisinal); tanpa musik
- **Catatan akurasi:** 

| Waktu | Narasi (kalimat) |
|---|---|
| 5:38–5:43 | Dua cara ini sudah belajar dari contoh, tetapi ciri masih dirancang manusia. |
| 5:43–5:47 | Berikutnya, komputer belajar cirinya sendiri. |

## Kelompok 4

### Segmen 1: CNN untuk segmentasi semantik — 5:48 s.d. 6:18 (30 dtk)
- **Visual:** gambar masuk → tiga blok konvolusi (ikon filter) → peta nama berwarna per titik.
- **Teks layar:** "Belajar ciri sendiri" · "Nama untuk tiap titik" · "Diagram konseptual"
- **Aset:** komponen SVG buatan sendiri; Nara (tokoh orisinal); tanpa musik
- **Catatan akurasi:** abstrak FCN dibaca (jaringan konvolusi penuh, piksel ke piksel; hierarki ciri); abstrak DeepLab dan SegNet dibaca. "Butuh banyak gambar bertanda" dari data Atlas. SegNet juga berbentuk encoder–decoder (tumpang tindih dengan U-Net).

| Waktu | Narasi (kalimat) |
|---|---|
| 5:48–5:53 | Sekarang komputer belajar sendiri ciri yang berguna, bukan dirancang manusia. |
| 5:53–5:58 | Gambar masuk ke jaringan berlapis-lapis yang disebut jaringan konvolusi. |
| 5:58–6:04 | Lapisan awal mengenali hal sederhana seperti garis, lapisan berikutnya mengenali bentuk yang lebih rumit. |
| 6:04–6:12 | Pada segmentasi, jaringan itu langsung mengeluarkan peta nama untuk setiap titik, bukan satu nama untuk seluruh gambar. |
| 6:12–6:17 | Syaratnya, jaringan harus dilatih dengan banyak gambar yang sudah ditandai. |

### Segmen 2: U-Net dan encoder–decoder — 6:18 s.d. 6:46 (28 dtk)
- **Visual:** diagram berbentuk U; tanda "ringkas" di sisi kiri, "kembalikan ukuran" di sisi kanan, garis pintas di tengah.
- **Teks layar:** "Ringkas lalu kembalikan" · "Jalan pintas" · "Diagram konseptual"
- **Aset:** komponen SVG buatan sendiri; Nara (tokoh orisinal); tanpa musik
- **Catatan akurasi:** abstrak U-Net dibaca (jalur menyempit dan melebar simetris; augmentasi data kuat untuk memakai contoh bertanda secara efisien). "Jalan pintas" dari data Atlas (tidak ada di 330 karakter abstrak yang dibaca) [Interpretasi]. Asalnya biomedis.

| Waktu | Narasi (kalimat) |
|---|---|
| 6:18–6:24 | U-Net memadatkan gambar menjadi ringkasan, lalu memperluasnya kembali ke ukuran semula. |
| 6:24–6:29 | Jalur turun menangkap apa yang ada di gambar, jalur naik mengembalikan letaknya. |
| 6:29–6:35 | Jalan pintas di antara keduanya membawa detail halus ke jalur naik agar batas tidak kabur. |
| 6:35–6:37 | Bentuknya seperti huruf U. |
| 6:37–6:45 | Ia dikenal berhasil pada citra medis, dan dirancang agar bisa belajar dari contoh bertanda yang jumlahnya tidak terlalu banyak. |

### Segmen 3: Transformer — 6:46 s.d. 7:21 (35 dtk)
- **Visual:** gambar terpotong 4×4; garis perhatian dari satu kepingan ke banyak kepingan; blok "hasil: peta nama".
- **Teks layar:** "Potong jadi kepingan" · "Semua melihat semua" · "Diagram konseptual"
- **Aset:** komponen SVG buatan sendiri; Nara (tokoh orisinal); tanpa musik
- **Catatan akurasi:** abstrak ViT (pengenalan citra), Swin, SegFormer, MaskFormer, Mask2Former dibaca. Swin-Unet dipindah ke keluarga ini (bukan hibrida). "Haus data, kuadratik" dari data Atlas.

| Waktu | Narasi (kalimat) |
|---|---|
| 6:46–6:50 | Transformer memotong gambar menjadi kepingan kecil yang disebut token. |
| 6:50–6:58 | Lalu setiap kepingan boleh memperhatikan semua kepingan lain sejak lapisan awal, jadi konteks seluruh gambar langsung tersedia. |
| 6:58–7:04 | Ibaratnya rapat di mana setiap orang boleh bicara dengan semua orang, bukan hanya tetangga di sebelahnya. |
| 7:04–7:07 | Kekuatannya konteks yang luas. |
| 7:07–7:12 | Kelemahannya butuh banyak data dan hitungannya cepat membesar saat kepingannya banyak. |
| 7:12–7:20 | Satu catatan: model dasar yang sering disebut, ViT, adalah model pengenal gambar, bukan metode segmentasi. |

### Segmen 4: Hibrida CNN–Transformer — 7:21 s.d. 7:47 (26 dtk)
- **Visual:** blok "konvolusi" dan blok "Transformer" bergandengan, lalu dekoder U.
- **Teks layar:** "Detail + konteks" · "Rancangan beragam" · "Diagram konseptual"
- **Aset:** komponen SVG buatan sendiri; Nara (tokoh orisinal); tanpa musik
- **Catatan akurasi:** abstrak TransUNet dan UNETR dibaca. Klaim "dominan di medis" dari peta lama tidak bersumber [Dugaan], tidak diucapkan.

| Waktu | Narasi (kalimat) |
|---|---|
| 7:21–7:29 | Cara hibrida menggabungkan dua kekuatan: jaringan konvolusi yang teliti pada detail dekat, dan Transformer yang melihat gambaran besar. |
| 7:29–7:36 | Contohnya model yang memakai Transformer sebagai pembaca gambar, lalu dekoder berbentuk U untuk mengembalikan ukuran. |
| 7:36–7:40 | Tujuannya seimbang antara detail dan konteks. |
| 7:40–7:46 | Namun rancangannya sering berat dan sangat beragam, jadi klaim peningkatan perlu dilihat dengan hati-hati. |

### Segmen 5: State-space (Mamba) — 7:47 s.d. 8:12 (25 dtk)
- **Visual:** kepingan berjajar, panah menyapu dari kiri ke kanan, kotak "catatan" diperbarui.
- **Teks layar:** "Sapu urutan" · "Catatan ringkas" · "Masih baru"
- **Aset:** komponen SVG buatan sendiri; Nara (tokoh orisinal); tanpa musik
- **Catatan akurasi:** abstrak U-Mamba dibaca (keterbatasan jarak jauh pada konvolusi dan kompleksitas Transformer). "Lebih murah" tidak dinyatakan di abstrak yang dibaca; narasi sengaja berhati-hati. Hanya satu rujukan biomedis.

| Waktu | Narasi (kalimat) |
|---|---|
| 7:47–7:53 | Mamba adalah model urutan yang memperbarui sebuah catatan ringkas sambil menyapu urutan kepingan gambar. |
| 7:53–7:59 | Gagasannya menangkap hubungan jarak jauh tanpa membandingkan semua pasang kepingan. |
| 7:59–8:03 | Contohnya U-Mamba, yang diterapkan pada citra biomedis. |
| 8:03–8:11 | Ini masih sangat baru, dan di peta kita baru satu rujukan, jadi kita belum bisa menyimpulkan bahwa ia selalu lebih baik atau lebih murah. |

### Segmen 6: Instance dan panoptik (jenis tugas) — 8:12 s.d. 8:42 (30 dtk)
- **Visual:** jalan dengan dua mobil; semantik memberi satu warna "mobil"; instance memberi dua warna; panoptik menambah latar berpola.
- **Teks layar:** "Mobil-1 dan Mobil-2" · "Latar tetap diberi jenis" · "Diagram konseptual"
- **Aset:** komponen SVG buatan sendiri; Nara (tokoh orisinal); tanpa musik
- **Catatan akurasi:** abstrak Panoptic Segmentation dan Mask R-CNN dibaca; Mask2Former dirancang universal (abstrak).

| Waktu | Narasi (kalimat) |
|---|---|
| 8:12–8:18 | Sejauh ini kita menandai jenis: jalan, pohon, mobil. |
| 8:18–8:21 | Tetapi bagaimana kalau ada dua mobil? |
| 8:21–8:27 | Segmentasi instance membedakan mobil pertama dari mobil kedua, masing-masing dengan maskernya sendiri. |
| 8:27–8:36 | Segmentasi panoptik menggabungkan keduanya: benda yang bisa dihitung dipisahkan satu per satu, sedangkan latar seperti langit dan jalan diberi nama jenisnya. |
| 8:36–8:41 | Ingat, ini nama sebuah tugas, bukan satu model tertentu. |

### Transisi ke kelompok 5 — 8:42 s.d. 8:53 (11 dtk)
- **Visual:** (adegan transisi)
- **Teks layar:** (lihat kode)
- **Aset:** komponen SVG buatan sendiri; Nara (tokoh orisinal); tanpa musik
- **Catatan akurasi:** 

| Waktu | Narasi (kalimat) |
|---|---|
| 8:42–8:46 | Keenamnya sama-sama belajar ciri sendiri dari banyak contoh. |
| 8:46–8:52 | Berikutnya, model besar yang sudah dilatih sangat luas dan bisa diberi petunjuk. |

## Kelompok 5

### Segmen 1: SAM (Segment Anything) — 8:53 s.d. 9:24 (32 dtk)
- **Visual:** gambar dengan rumah; sebuah klik muncul di rumah; mask rumah menyala; ganti dengan kotak di atas pohon.
- **Teks layar:** "Klik atau kotak" · "Mask muncul" · "Simulasi konseptual"
- **Aset:** komponen SVG buatan sendiri; Nara (tokoh orisinal); tanpa musik
- **Catatan akurasi:** abstrak SAM dibaca (lebih dari 1 miliar mask pada 11 juta gambar; dirancang dapat di-prompt). "Tanpa pelatihan ulang (zero-shot)" dari data Atlas dan abstrak; "meleset pada gambar sulit" [Interpretasi].

| Waktu | Narasi (kalimat) |
|---|---|
| 8:53–9:00 | Segment Anything Model, atau SAM, dilatih dengan lebih dari satu miliar mask pada sebelas juta gambar. |
| 9:00–9:03 | Kita tidak perlu menyebut nama objeknya. |
| 9:03–9:11 | Cukup beri petunjuk, yang disebut prompt, misalnya satu klik di atas objek atau sebuah kotak, dan model mengembalikan mask untuk objek itu. |
| 9:11–9:17 | Karena dilatih sangat luas, ia bisa dipakai pada banyak jenis gambar tanpa dilatih ulang. |
| 9:17–9:23 | Tetapi ia tidak otomatis tahu apa objeknya, dan hasilnya bisa meleset pada gambar yang sulit. |

### Segmen 2: Turunan SAM — 9:24 s.d. 9:54 (30 dtk)
- **Visual:** satu SAM di tengah; tiga cabang: "lebih rapi", "lebih ringan", "lebih khusus (medis)".
- **Teks layar:** "Rapi · Ringan · Khusus" · "Diagram konseptual"
- **Aset:** komponen SVG buatan sendiri; Nara (tokoh orisinal); tanpa musik
- **Catatan akurasi:** abstrak HQ-SAM, FastSAM, MobileSAM dibaca; MedSAM hanya metadata. FastSAM bukan sekadar SAM kecil (hubungan arsitektur belum dibaca).

| Waktu | Narasi (kalimat) |
|---|---|
| 9:24–9:29 | Setelah SAM terbit, banyak turunan dibuat untuk kebutuhan berbeda. |
| 9:29–9:33 | Ada yang mempertajam kualitas mask pada bentuk yang halus. |
| 9:33–9:38 | Ada yang dibuat lebih ringan agar bisa berjalan di ponsel atau perangkat kecil. |
| 9:38–9:41 | Ada yang disesuaikan untuk citra medis. |
| 9:41–9:47 | Kata turunan menutupi cara kerja yang berbeda-beda, jadi tiap nama perlu dibaca sendiri. |
| 9:47–9:53 | Di sini kita hanya melihat gambaran besarnya: lebih rapi, lebih ringan, atau lebih khusus. |

### Segmen 3: SAM 2 (citra dan video) — 9:54 s.d. 10:19 (25 dtk)
- **Visual:** tiga frame bergerak; satu klik di frame pertama; mask mengikuti objek.
- **Teks layar:** "Klik sekali" · "Ikuti di video" · "Simulasi konseptual"
- **Aset:** komponen SVG buatan sendiri; Nara (tokoh orisinal); tanpa musik
- **Catatan akurasi:** abstrak SAM 2 dibaca ("promptable visual segmentation pada citra dan video", memori streaming). "Perlu diperiksa" [Interpretasi].

| Waktu | Narasi (kalimat) |
|---|---|
| 9:54–9:59 | SAM 2 memperluas gagasan prompt dari gambar diam ke video. |
| 9:59–10:06 | Kita menandai objek pada satu frame, lalu model mengikuti objek itu di frame berikutnya dengan bantuan memori tentang frame sebelumnya. |
| 10:06–10:11 | Jadi satu klik awal bisa menghasilkan mask yang bergerak sepanjang video. |
| 10:11–10:18 | Cara ini membantu, tetapi pada video yang objeknya tertutup atau berubah banyak, hasilnya tetap perlu diperiksa. |

### Segmen 4: SAM 3 (konsep teks) — 10:19 s.d. 10:48 (29 dtk)
- **Visual:** kolom ketik "rumah"; semua rumah pada gambar menyala; kata baru "pohon".
- **Teks layar:** "Ketik konsep" · "Semua yang cocok" · "Simulasi konseptual"
- **Aset:** komponen SVG buatan sendiri; Nara (tokoh orisinal); tanpa musik
- **Catatan akurasi:** abstrak SAM 3 dibaca (prompt konsep: frasa kata benda pendek atau contoh gambar; deteksi, segmentasi, pelacakan). "Konsep samar bisa keliru" [Interpretasi].

| Waktu | Narasi (kalimat) |
|---|---|
| 10:19–10:22 | SAM 3 mengganti jenis petunjuknya. |
| 10:22–10:31 | Alih-alih klik atau kotak, kita boleh mengetik konsep, misalnya kata benda pendek seperti bus sekolah kuning, atau memberi contoh gambar. |
| 10:31–10:37 | Model lalu mendeteksi, memisahkan, dan melacak semua objek yang cocok dengan konsep itu. |
| 10:37–10:41 | Jadi kita bisa meminta semua rumah sekaligus. |
| 10:41–10:47 | Namun, konsep yang samar atau jarang tetap bisa keliru, dan itu perlu diuji pada data sendiri. |

### Segmen 5: Teks → deteksi → mask — 10:48 s.d. 11:14 (26 dtk)
- **Visual:** teks "sungai" → kotak muncul → mask sungai; kotak salah → mask salah.
- **Teks layar:** "Teks → kotak → mask" · "Salah di depan, salah di belakang" · "Diagram konseptual"
- **Aset:** komponen SVG buatan sendiri; Nara (tokoh orisinal); tanpa musik
- **Catatan akurasi:** abstrak Grounding DINO dibaca (pendeteksi objek terbuka dari nama kategori atau frasa). **Rangkaian kotak → SAM belum didukung satu sumber di data**: dinyatakan [Interpretasi].

| Waktu | Narasi (kalimat) |
|---|---|
| 10:48–10:51 | Metode ini merangkai dua alat. |
| 10:51–10:57 | Alat pertama membaca kata, misalnya sungai, lalu menggambar kotak di tempat yang cocok. |
| 10:57–11:02 | Alat kedua, yaitu SAM, mengubah kotak itu menjadi mask yang rapi. |
| 11:02–11:07 | Cara merangkainya adalah gabungan praktis, bukan satu model tunggal. |
| 11:07–11:13 | Kesalahan alat pertama akan menurun ke alat kedua: kotak yang salah menghasilkan mask yang salah. |

### Transisi ke kelompok 6 — 11:14 s.d. 11:29 (15 dtk)
- **Visual:** (adegan transisi)
- **Teks layar:** (lihat kode)
- **Aset:** komponen SVG buatan sendiri; Nara (tokoh orisinal); tanpa musik
- **Catatan akurasi:** 

| Waktu | Narasi (kalimat) |
|---|---|
| 11:14–11:20 | Model besar ini bisa dipakai tanpa dilatih ulang, tetapi melatih model tetap butuh tanda. |
| 11:20–11:25 | Bagaimana kalau tandanya sedikit, atau gambarnya dari tempat yang berbeda? |
| 11:25–11:28 | Itu soal strategi pelatihan. |

## Kelompok 6

### Segmen 1: Semi-supervised — 11:29 s.d. 11:58 (30 dtk)
- **Visual:** tumpukan kecil gambar bertanda, tumpukan besar tanpa tanda; satu gambar dibuat buram; dua jawaban harus sama.
- **Teks layar:** "Sedikit tanda" · "Jawaban harus konsisten" · "Diagram konseptual"
- **Aset:** komponen SVG buatan sendiri; Nara (tokoh orisinal); tanpa musik
- **Catatan akurasi:** abstrak UniMatch dibaca (konsistensi lemah ke kuat pada segmentasi). Mean Teacher dievaluasi pada klasifikasi (abstrak): hanya rujukan dasar, tidak dijadikan contoh segmentasi.

| Waktu | Narasi (kalimat) |
|---|---|
| 11:29–11:32 | Menandai gambar satu per satu sangat melelahkan. |
| 11:32–11:40 | Pada cara semi-supervised, kita hanya menandai sebagian kecil gambar, lalu memanfaatkan banyak gambar lain yang tidak bertanda. |
| 11:40–11:49 | Idenya, model harus memberi jawaban yang konsisten untuk gambar yang sama walau diubah sedikit, misalnya dibuat lebih buram atau lebih gelap. |
| 11:49–11:53 | Konsistensi itu menjadi pelajaran tambahan dari gambar tanpa tanda. |
| 11:53–11:57 | Ini bukan jenis model baru, melainkan cara melatih. |

### Segmen 2: Weakly-supervised — 11:58 s.d. 12:29 (30 dtk)
- **Visual:** gambar dengan titik/coretan; peta panas kecil di bagian paling khas; mask lebih besar.
- **Teks layar:** "Tanda kasar" · "Benih mask" · "Diagram konseptual"
- **Aset:** komponen SVG buatan sendiri; Nara (tokoh orisinal); tanpa musik
- **Catatan akurasi:** didukung Ulku & Akagündüz 2022 (jenis label lemah; peta aktivasi kelas menandai area diskriminatif kecil, dipakai sebagai benih pseudo-mask).

| Waktu | Narasi (kalimat) |
|---|---|
| 11:58–12:06 | Kadang tanda yang kita punya hanya kasar: sekadar daftar isi gambar, beberapa titik, coretan, atau kotak. |
| 12:06–12:09 | Itu disebut label lemah. |
| 12:09–12:13 | Model belajar menyimpulkan batas objek dari petunjuk yang kasar itu. |
| 12:13–12:22 | Salah satu caranya memakai peta aktivasi kelas, yang menunjukkan bagian gambar yang paling menentukan jawaban, lalu dipakai sebagai benih mask. |
| 12:22–12:28 | Peta itu biasanya hanya menandai bagian kecil yang paling khas, jadi masih perlu disempurnakan. |

### Segmen 3: Unsupervised dan self-supervised — 12:29 s.d. 12:59 (30 dtk)
- **Visual:** gambar; titik-titik berbagi warna kelompok; nama ditambahkan belakangan.
- **Teks layar:** "Tanpa tanda" · "Nama menyusul" · "Diagram konseptual"
- **Aset:** komponen SVG buatan sendiri; Nara (tokoh orisinal); tanpa musik
- **Catatan akurasi:** abstrak STEGO dibaca (menemukan kategori bermakna tanpa anotasi lewat distilasi korespondensi fitur); abstrak DINO dibaca sebagian. "Nama menyusul" [Interpretasi].

| Waktu | Narasi (kalimat) |
|---|---|
| 12:29–12:33 | Pada belajar tanpa label, model tidak diberi nama apa pun. |
| 12:33–12:42 | Ia belajar dari struktur gambar itu sendiri, misalnya bagian mana yang berkesesuaian antar gambar, lalu mengelompokkan titik yang cirinya mirip. |
| 12:42–12:48 | Hasilnya berupa kelompok, dan nama untuk kelompok itu baru ditentukan belakangan oleh manusia. |
| 12:48–12:54 | Self-supervised adalah cabang yang belajar dari tugas buatan, tanpa tanda dari manusia. |
| 12:54–12:58 | Keduanya sering dibahas bersama, tetapi tidak sama persis. |

### Segmen 4: Domain adaptation — 12:59 s.d. 13:28 (30 dtk)
- **Visual:** gambar gim di kiri bertanda, foto nyata di kanan tanpa tanda; jembatan yang menyelaraskan.
- **Teks layar:** "Sumber bertanda → target" · "Dijembatani" · "Diagram konseptual"
- **Aset:** komponen SVG buatan sendiri; Nara (tokoh orisinal); tanpa musik
- **Catatan akurasi:** abstrak AdaptSegNet dan DAFormer dibaca (adaptasi tanpa anotasi target; sintetis ke nyata). Pembedaan dari generalisasi didukung survei Rafi dan Schwonberg (dibaca sebagian).

| Waktu | Narasi (kalimat) |
|---|---|
| 12:59–13:05 | Bayangkan model yang dilatih di gambar sintetis dari permainan komputer, lalu dipakai pada foto nyata. |
| 13:05–13:09 | Penampilannya berbeda, jadi hasilnya sering turun. |
| 13:09–13:19 | Adaptasi domain menyesuaikan model dari domain sumber yang punya tanda ke domain target yang tidak punya tanda, dengan membuat keluaran atau fitur kedua domain tampak mirip bagi model. |
| 13:19–13:23 | Ia berguna ketika tanda di domain target mahal. |
| 13:23–13:27 | Tetapi gambar dari domain target harus tersedia untuk menyesuaikannya. |

### Segmen 5: Domain generalization — 13:28 s.d. 14:04 (35 dtk)
- **Visual:** satu model; banyak domain latih; satu domain "belum dilihat" ditutup tirai; uji langsung.
- **Teks layar:** "Tanpa data target" · "Variasi saat latih" · "Masih konsep"
- **Aset:** komponen SVG buatan sendiri; Nara (tokoh orisinal); tanpa musik
- **Catatan akurasi:** Rafi dkk. 2024 (pembedaan DG dan DA, bagian awal) dan Schwonberg & Gottschalk 2025 (hlm. 1–8) dibaca. Tidak ada algoritma di data; segmen sengaja konseptual.

| Waktu | Narasi (kalimat) |
|---|---|
| 13:29–13:33 | Sekarang bayangkan kita tidak punya gambar dari tempat baru sama sekali. |
| 13:33–13:41 | Generalisasi domain melatih model agar tetap bekerja pada tempat atau kondisi yang belum pernah dilihat, tanpa mengakses data target. |
| 13:41–13:48 | Bedanya dengan adaptasi, adaptasi boleh melihat gambar target tanpa tanda, sedangkan generalisasi tidak. |
| 13:48–13:54 | Caranya, antara lain, membuat model terbiasa dengan banyak variasi tampilan saat dilatih. |
| 13:54–13:57 | Ini lebih sulit dan tidak ada jaminan. |
| 13:57–14:03 | Di peta kita, kelompok ini masih berupa konsep, belum ada algoritma tercatat. |

### Transisi ke kelompok 7 — 14:04 s.d. 14:14 (10 dtk)
- **Visual:** (adegan transisi)
- **Teks layar:** (lihat kode)
- **Aset:** komponen SVG buatan sendiri; Nara (tokoh orisinal); tanpa musik
- **Catatan akurasi:** 

| Waktu | Narasi (kalimat) |
|---|---|
| 14:04–14:09 | Strategi tadi bukan cara memisahkan gambar, melainkan cara melatih. |
| 14:09–14:13 | Terakhir, dua alat bantu yang sering dipakai di balik layar. |

## Kelompok 7

### Segmen 1: Morfologi matematis — 14:14 s.d. 14:45 (31 dtk)
- **Visual:** mask dengan bintik dan lubang; cetakan kotak bergeser; erosi menghilangkan bintik; dilasi menutup lubang; hasil bersih.
- **Teks layar:** "Cetakan kecil" · "Kikis lalu gemukkan" · "Simulasi konseptual"
- **Aset:** komponen SVG buatan sendiri; Nara (tokoh orisinal); tanpa musik
- **Catatan akurasi:** Lei & Nandi 2023 bab 3.1 mendukung (elemen penstruktur, erosi, dilasi, opening, closing, penekanan derau; digagas 1964 oleh Serra dan Matheron: tahun dan nama tidak diucapkan). Sensitivitas terhadap skala cetakan: Lei & Nandi bab 6 (rekonstruksi morfologis).

| Waktu | Narasi (kalimat) |
|---|---|
| 14:14–14:20 | Morfologi matematis memeriksa bentuk memakai sebuah cetakan kecil yang disebut elemen penstruktur. |
| 14:20–14:23 | Cetakan digeser ke seluruh mask. |
| 14:23–14:26 | Erosi mengikis tepi sehingga bintik kecil hilang. |
| 14:26–14:30 | Dilasi menggemukkan sehingga lubang kecil tertutup. |
| 14:30–14:34 | Gabungan keduanya membersihkan mask yang berantakan. |
| 14:34–14:40 | Ini jarang menjadi hasil akhir, tetapi sering dipakai untuk merapikan sebelum atau sesudah metode lain. |
| 14:40–14:44 | Cetakan yang terlalu besar bisa menghapus bagian yang penting. |

### Segmen 2: Superpiksel — 14:45 s.d. 15:11 (26 dtk)
- **Visual:** gambar dengan banyak titik; kisi potongan yang menempel tepi; gambar menjadi mosaik.
- **Teks layar:** "Banyak titik → sedikit potongan" · "Potongan menempel batas" · "Simulasi konseptual"
- **Aset:** komponen SVG buatan sendiri; Nara (tokoh orisinal); tanpa musik
- **Catatan akurasi:** Lei & Nandi 2023 bab 1.2.3 (penggabungan wilayah berbasis superpiksel; keunggulan komputasi; bergantung hasil superpiksel; optimasi di grid lokal sulit menangkap kontur sebenarnya) dan bab 7. Metadata SLIC dan istilah superpiksel cocok; isi belum dibaca.

| Waktu | Narasi (kalimat) |
|---|---|
| 14:45–14:52 | Superpiksel mengelompokkan titik-titik bertetangga yang mirip menjadi potongan kecil yang menempel pada batas benda. |
| 14:51–14:56 | Gambar dengan sangat banyak titik berubah menjadi beberapa ratus potongan. |
| 14:56–15:03 | Jadi langkah berikutnya bekerja lebih cepat, karena cukup mengurus potongan, bukan titik satu per satu. |
| 15:03–15:10 | Tetapi hasil akhirnya bergantung pada kualitas potongan, dan potongan yang salah memotong benda tidak bisa dipulihkan lagi. |

### Penutup serial — 15:11 s.d. 15:37 (26 dtk)
- **Visual:** (adegan transisi)
- **Teks layar:** (lihat kode)
- **Aset:** komponen SVG buatan sendiri; Nara (tokoh orisinal); tanpa musik
- **Catatan akurasi:** 

| Waktu | Narasi (kalimat) |
|---|---|
| 15:11–15:14 | Itulah dua puluh enam cara menandai gambar. |
| 15:14–15:22 | Ada yang memakai aturan sederhana, ada yang belajar dari contoh, ada yang bisa diberi petunjuk, dan ada yang hanya membantu merapikan. |
| 15:22–15:25 | Tidak ada satu cara yang selalu terbaik. |
| 15:25–15:30 | Pilihan bergantung pada gambar, data, dan tujuan. |
| 15:30–15:36 | Dan ingat: menandai area pada gambar belum berarti menilai bahaya atau risiko. |
