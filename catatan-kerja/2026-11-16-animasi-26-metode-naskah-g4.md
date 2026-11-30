# Naskah animasi: Kelompok 4 (deep learning)

Ditulis untuk: penonton awam. Disusun 2026-11-16 oleh Farid dengan bantuan Claude Code. Visual adalah diagram konseptual (kotak dan panah), bukan arsitektur persis dan bukan keluaran model. Nama pengusul dan tahun tidak diucapkan. Kelompok ini mencampur arsitektur dan satu jenis tugas (instance dan panoptik); naskah menjelaskan perbedaannya.

---

## Segmen 1: CNN untuk segmentasi semantik
**Pertanyaan:** Bisakah jaringan belajar sendiri ciri yang berguna? **Definisi awam:** jaringan berlapis yang belajar ciri dari banyak gambar bertanda, lalu langsung memberi nama untuk setiap titik.
**Perumpamaan:** pelajar yang awalnya mengenali garis, lalu bentuk, lalu benda utuh. **Makna teknis:** lapisan awal menangkap pola sederhana, lapisan dalam pola rumit; keluarannya peta nama per titik.
**Visual:** gambar masuk → tiga blok konvolusi (ikon filter) → peta nama berwarna per titik.
**Teks layar:** "Belajar ciri sendiri" · "Nama untuk tiap titik" · "Diagram konseptual"
**Narasi:**
> Sekarang komputer belajar sendiri ciri yang berguna, bukan dirancang manusia. Gambar masuk ke jaringan berlapis-lapis yang disebut jaringan konvolusi. Lapisan awal mengenali hal sederhana seperti garis, lapisan berikutnya mengenali bentuk yang lebih rumit. Pada segmentasi, jaringan itu langsung mengeluarkan peta nama untuk setiap titik, bukan satu nama untuk seluruh gambar. Syaratnya, jaringan harus dilatih dengan banyak gambar yang sudah ditandai.
**Contoh:** peta jalan, bangunan, dan vegetasi pada foto kota. **Jangan disimpulkan:** bahwa jaringan yang terlatih di satu tempat pasti bekerja di tempat lain. **Perbandingan:** dengan fitur rancangan (g3): ciri dipelajari, bukan dirancang.
**Catatan:** abstrak FCN dibaca (jaringan konvolusi penuh, piksel ke piksel; hierarki ciri); abstrak DeepLab dan SegNet dibaca. "Butuh banyak gambar bertanda" dari data Atlas. SegNet juga berbentuk encoder–decoder (tumpang tindih dengan U-Net).

---

## Segmen 2: U-Net dan encoder–decoder
**Pertanyaan:** Bagaimana menjaga batas tetap tajam setelah gambar dipadatkan? **Definisi awam:** gambar dipadatkan menjadi ringkasan lalu dilebarkan kembali ke ukuran semula; jalan pintas membawa detail ke jalur naik.
**Perumpamaan:** merangkum buku lalu menulis ulang, sambil menyimpan catatan penting tiap bab. **Makna teknis:** jalur turun menangkap apa isinya, jalur naik mengembalikan letaknya.
**Visual:** diagram berbentuk U; tanda "ringkas" di sisi kiri, "kembalikan ukuran" di sisi kanan, garis pintas di tengah.
**Teks layar:** "Ringkas lalu kembalikan" · "Jalan pintas" · "Diagram konseptual"
**Narasi:**
> U-Net memadatkan gambar menjadi ringkasan, lalu memperluasnya kembali ke ukuran semula. Jalur turun menangkap apa yang ada di gambar, jalur naik mengembalikan letaknya. Jalan pintas di antara keduanya membawa detail halus ke jalur naik agar batas tidak kabur. Bentuknya seperti huruf U. Ia dikenal berhasil pada citra medis, dan dirancang agar bisa belajar dari contoh bertanda yang jumlahnya tidak terlalu banyak.
**Contoh:** menandai organ pada citra medis. **Jangan disimpulkan:** bahwa U-Net selalu terbaik; versi lanjutannya juga banyak. **Perbandingan:** dengan CNN biasa: jalan pintas menjaga detail batas.
**Catatan:** abstrak U-Net dibaca (jalur menyempit dan melebar simetris; augmentasi data kuat untuk memakai contoh bertanda secara efisien). "Jalan pintas" dari data Atlas (tidak ada di 330 karakter abstrak yang dibaca) [Interpretasi]. Asalnya biomedis.

---

## Segmen 3: Transformer
**Pertanyaan:** Bisakah setiap bagian gambar langsung "melihat" seluruh gambar? **Definisi awam:** gambar dipotong menjadi kepingan; tiap kepingan boleh memperhatikan semua kepingan lain.
**Perumpamaan:** rapat di mana setiap orang boleh bicara dengan semua orang, bukan hanya tetangganya. **Makna teknis:** perhatian (attention) menghitung seberapa penting kepingan lain bagi tiap kepingan.
**Visual:** gambar terpotong 4×4; garis perhatian dari satu kepingan ke banyak kepingan; blok "hasil: peta nama".
**Teks layar:** "Potong jadi kepingan" · "Semua melihat semua" · "Diagram konseptual"
**Narasi:**
> Transformer memotong gambar menjadi kepingan kecil yang disebut token. Lalu setiap kepingan boleh memperhatikan semua kepingan lain sejak lapisan awal, jadi konteks seluruh gambar langsung tersedia. Ibaratnya rapat di mana setiap orang boleh bicara dengan semua orang, bukan hanya tetangga di sebelahnya. Kekuatannya konteks yang luas. Kelemahannya butuh banyak data dan hitungannya cepat membesar saat kepingannya banyak. Satu catatan: model dasar yang sering disebut, ViT, adalah model pengenal gambar, bukan metode segmentasi.
**Contoh:** adegan kota dan citra satelit resolusi tinggi. **Jangan disimpulkan:** bahwa Transformer selalu lebih akurat daripada jaringan konvolusi. **Perbandingan:** dengan CNN: CNN melihat tetangga dekat dulu; Transformer langsung melihat semuanya.
**Catatan:** abstrak ViT (pengenalan citra), Swin, SegFormer, MaskFormer, Mask2Former dibaca. Swin-Unet dipindah ke keluarga ini (bukan hibrida). "Haus data, kuadratik" dari data Atlas.

---

## Segmen 4: Hibrida CNN–Transformer
**Pertanyaan:** Bisakah detail dekat dan gambaran besar digabung? **Definisi awam:** jaringan konvolusi teliti pada detail dekat; Transformer melihat gambaran besar; keduanya digabung.
**Perumpamaan:** tim dengan satu orang jeli pada detail dan satu orang melihat keseluruhan. **Makna teknis:** satu model memakai dua jenis blok, sering dengan dekoder berbentuk U.
**Visual:** blok "konvolusi" dan blok "Transformer" bergandengan, lalu dekoder U.
**Teks layar:** "Detail + konteks" · "Rancangan beragam" · "Diagram konseptual"
**Narasi:**
> Cara hibrida menggabungkan dua kekuatan: jaringan konvolusi yang teliti pada detail dekat, dan Transformer yang melihat gambaran besar. Contohnya model yang memakai Transformer sebagai pembaca gambar, lalu dekoder berbentuk U untuk mengembalikan ukuran. Tujuannya seimbang antara detail dan konteks. Namun rancangannya sering berat dan sangat beragam, jadi klaim peningkatan perlu dilihat dengan hati-hati.
**Contoh:** segmentasi organ pada CT dan MRI. **Jangan disimpulkan:** bahwa hibrida pasti mengalahkan model yang lebih sederhana. **Perbandingan:** dengan Transformer murni: hibrida tetap memakai konvolusi.
**Catatan:** abstrak TransUNet dan UNETR dibaca. Klaim "dominan di medis" dari peta lama tidak bersumber [Dugaan], tidak diucapkan.

---

## Segmen 5: State-space (Mamba)
**Pertanyaan:** Bisakah hubungan jarak jauh dipahami tanpa membandingkan semua pasang? **Definisi awam:** model urutan yang menyapu kepingan gambar sambil memperbarui catatan ringkas.
**Perumpamaan:** membaca sambil memperbarui catatan ringkas, tidak mengingat semua halaman. **Makna teknis:** keadaan memori diperbarui sepanjang urutan.
**Visual:** kepingan berjajar, panah menyapu dari kiri ke kanan, kotak "catatan" diperbarui.
**Teks layar:** "Sapu urutan" · "Catatan ringkas" · "Masih baru"
**Narasi:**
> Mamba adalah model urutan yang memperbarui sebuah catatan ringkas sambil menyapu urutan kepingan gambar. Gagasannya menangkap hubungan jarak jauh tanpa membandingkan semua pasang kepingan. Contohnya U-Mamba, yang diterapkan pada citra biomedis. Ini masih sangat baru, dan di peta kita baru satu rujukan, jadi kita belum bisa menyimpulkan bahwa ia selalu lebih baik atau lebih murah.
**Contoh:** citra biomedis dan volume besar. **Jangan disimpulkan:** bahwa Mamba lebih baik dari Transformer secara umum. **Perbandingan:** dengan Transformer: Transformer membandingkan semua pasang; Mamba menyapu urutan.
**Catatan:** abstrak U-Mamba dibaca (keterbatasan jarak jauh pada konvolusi dan kompleksitas Transformer). "Lebih murah" tidak dinyatakan di abstrak yang dibaca; narasi sengaja berhati-hati. Hanya satu rujukan biomedis.

---

## Segmen 6: Instance dan panoptik (jenis tugas)
**Pertanyaan:** Bagaimana membedakan mobil pertama dari mobil kedua? **Definisi awam:** instance memberi mask terpisah untuk tiap benda yang bisa dihitung; panoptik menggabungkannya dengan latar yang diberi jenis saja.
**Perumpamaan:** mengabsen siswa satu per satu, sambil tetap mencatat ruang kelasnya. **Makna teknis:** ini nama sebuah tugas (jenis hasil), bukan satu arsitektur; banyak model bisa mengerjakannya.
**Visual:** jalan dengan dua mobil; semantik memberi satu warna "mobil"; instance memberi dua warna; panoptik menambah latar berpola.
**Teks layar:** "Mobil-1 dan Mobil-2" · "Latar tetap diberi jenis" · "Diagram konseptual"
**Narasi:**
> Sejauh ini kita menandai jenis: jalan, pohon, mobil. Tetapi bagaimana kalau ada dua mobil? Segmentasi instance membedakan mobil pertama dari mobil kedua, masing-masing dengan maskernya sendiri. Segmentasi panoptik menggabungkan keduanya: benda yang bisa dihitung dipisahkan satu per satu, sedangkan latar seperti langit dan jalan diberi nama jenisnya. Ingat, ini nama sebuah tugas, bukan satu model tertentu.
**Contoh:** menghitung mobil di jalan. **Jangan disimpulkan:** bahwa satu model otomatis mengerjakan semua jenis tugas. **Perbandingan:** semantik hanya memberi jenis; instance memberi identitas tiap benda.
**Catatan:** abstrak Panoptic Segmentation dan Mask R-CNN dibaca; Mask2Former dirancang universal (abstrak).

---

## Transisi ke kelompok 5
> Keenamnya sama-sama belajar ciri sendiri dari banyak contoh. Berikutnya, model besar yang sudah dilatih sangat luas dan bisa diberi petunjuk.
