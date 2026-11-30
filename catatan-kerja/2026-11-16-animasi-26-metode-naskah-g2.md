# Naskah animasi: Kelompok 2 (optimasi dan energi)

Ditulis untuk: penonton awam. Disusun 2026-11-16 oleh Farid dengan bantuan Claude Code. Baris ">" dibacakan narator. Aturan sama dengan kelompok 1: visual adalah simulasi konseptual; analogi ditandai sebagai perumpamaan; nama pengusul dan tahun tidak diucapkan.

---

## Segmen 1: Clustering — "Klasik: optimasi dan energi"
**Pertanyaan:** Titik mana yang cirinya mirip? **Definisi awam:** mengelompokkan titik gambar menurut ciri (misalnya warna), tanpa nama dan tanpa contoh berlabel.
**Perumpamaan:** mengelompokkan kancing menurut warna tanpa tahu nama warnanya. **Makna teknis:** tiap titik menjadi satu titik di "ruang ciri"; kelompok dibentuk dari titik yang berdekatan di ruang itu, bukan di gambar.
**Visual:** (simulasi konseptual) gambar lereng; di samping, titik-titik di ruang ciri (kecerahan dan kehijauan) berwarna netral; tiga pusat jatuh, titik berpindah warna, pusat bergeser, ulangi; hasil: mask tiga kelompok berpola berbeda.
**Teks layar:** "Kelompok menurut ciri" · "Pusat bergeser" · "Simulasi konseptual"
**Narasi:**
> Sekarang kita mengelompokkan titik gambar menurut cirinya, misalnya warna, bukan hanya menurut letaknya. Setiap titik menjadi satu titik di sebuah bidang ciri, dan titik yang berdekatan di bidang itu dikelompokkan. Kita tentukan dulu jumlah kelompoknya, misalnya tiga. Komputer menaruh tiga pusat, memindahkan tiap titik ke pusat terdekat, menggeser pusat ke tengah kelompoknya, lalu mengulang sampai stabil. Ini seperti mengelompokkan kancing menurut warna tanpa tahu nama warnanya. Ada versi lunak yang membolehkan satu titik berpihak sebagian ke beberapa kelompok. Kekurangannya, cara dasar mengabaikan letak titik di gambar, sehingga hasilnya bisa kasar dan berbintik.
**Contoh:** peta tutupan lahan cepat, atau memisahkan warna pada citra medis sederhana. **Jangan disimpulkan:** bahwa kelompok yang terbentuk pasti punya makna, seperti "hutan" atau "air". **Perbandingan:** dengan wilayah (g1): clustering tidak menuntut titik bertetangga.
**Catatan:** didukung Lei & Nandi 2023 bab 2 dan 1.2.1 (k-means keras 0/1, iterasi menetapkan dan memperbarui pusat; FCM lunak; ketiganya mengabaikan informasi spasial; tantangan: jumlah klaster adaptif). Isi makalah FCM dan Mean Shift belum dibaca; MacQueen belum terverifikasi.

---

## Segmen 2: Graph — "Klasik: optimasi dan energi"
**Pertanyaan:** Di mana garis pemisah yang paling "murah"? **Definisi awam:** gambar dianggap jaring: titik adalah simpul, garis penghubung menunjukkan kemiripan; segmentasi berarti memotong garis yang paling lemah.
**Perumpamaan:** jaring laba-laba; gunting memotong benang paling tipis hingga jaring terbelah. **Makna teknis:** setiap garis punya bobot (kemiripan), pemotongan dipilih agar total bobot yang terputus kecil.
**Visual:** jaringan 6×4 simpul dengan dua wilayah warna; garis tebal di dalam wilayah, tipis di antara wilayah; garis tipis terpotong (putus merah berpola); hasil: dua kelompok. Adegan kedua: pengguna menandai satu simpul "objek" dan satu "latar".
**Teks layar:** "Titik = simpul" · "Potong garis lemah" · "Simulasi konseptual"
**Narasi:**
> Bayangkan gambar sebagai jaring. Setiap titik adalah simpul, dan titik bertetangga dihubungkan benang. Makin mirip dua titik, makin tebal benangnya. Segmentasi berarti memotong benang yang paling tipis sehingga jaringnya terbelah menjadi bagian-bagian. Pada versi interaktif, kita menandai sedikit titik sebagai objek dan sedikit sebagai latar, lalu komputer memilih potongan dengan biaya paling kecil. Batasnya jadi mengikuti perubahan di gambar. Tetapi pada gambar besar, jaringnya sangat besar sehingga bisa berat dihitung.
**Contoh:** memisahkan objek dari latar dengan beberapa coretan. **Jangan disimpulkan:** bahwa potongan termurah pasti batas benda yang benar. **Perbandingan:** dengan clustering: graph memakai hubungan antar-titik, clustering memakai ciri tiap titik.
**Catatan:** metadata Ncut, graph cut interaktif, Felzenszwalb, GrabCut cocok, **isinya belum dibaca**. "Berat untuk gambar besar": Lei & Nandi bab 2 hanya untuk klaster spektral (matriks ketetanggaan besar); untuk graph cut umum ini [Interpretasi]. Perumpamaan jaring laba-laba buatan penyusun.

---

## Segmen 3: Active contour dan variasional — "Klasik: optimasi dan energi"
**Pertanyaan:** Bisakah sebuah kurva "menempel" ke tepi benda? **Definisi awam:** sebuah kurva dipasang di sekeliling objek lalu bergerak sedikit demi sedikit sampai menempel pada batas.
**Perumpamaan:** karet gelang yang menyusut mengelilingi sebuah benda. **Makna teknis:** ada dua tarikan: satu menjaga kurva halus (energi dalam), satu menariknya ke fitur gambar seperti tepi (energi luar); kurva berhenti saat energinya terkecil.
**Visual:** genangan berbentuk tak beraturan; kurva biru berpola besar menyusut hingga pas di tepi; dua panah berlabel "halus" dan "ke tepi".
**Teks layar:** "Kurva bergerak" · "Halus + ke tepi" · "Simulasi konseptual"
**Narasi:**
> Di sini kita tidak mengelompokkan titik, melainkan menggerakkan sebuah kurva. Kurva dipasang melingkari objek, lalu bergerak sedikit demi sedikit. Ada dua tarikan. Satu menjaga kurva tetap halus, satu lagi menariknya ke tepi benda. Ketika keduanya seimbang, kurva berhenti, dan itulah batas objek. Ibaratnya karet gelang yang menyusut mengelilingi sebuah benda. Hasilnya batas yang halus dan tertutup. Tetapi di mana kurva dipasang pada awalnya ikut menentukan hasil.
**Contoh:** menyusuri tepi genangan atau organ pada citra medis. **Jangan disimpulkan:** bahwa kurva selalu menemukan batas yang benar, terutama bila tepinya samar. **Perbandingan:** dengan deteksi tepi (g1): kurva menghasilkan batas tertutup, deteksi tepi menghasilkan garis putus.
**Catatan:** Lei & Nandi 2023 bab 1.2.2 mendukung kurva, energi dalam (menghaluskan) dan luar (menarik ke fitur), model parametrik (Snake) dan level set. "Bergantung pada posisi awal": buku menyebut kurva diinisialisasi di sekitar target; ketergantungannya [Interpretasi]. Metadata Snake, Mumford–Shah, Chan–Vese cocok; isi belum dibaca.

---

## Transisi ke kelompok 3
> Tiga cara tadi mengelompokkan, memotong, atau menggerakkan kurva, tanpa belajar dari contoh yang diberi nama. Cara berikutnya mulai belajar dari contoh.
