# Naskah animasi: Kelompok 7 (komponen pipeline) dan penutup serial

Ditulis untuk: penonton awam. Disusun 2026-11-16 oleh Farid dengan bantuan Claude Code. Visual adalah simulasi konseptual.

---

## Segmen 1: Morfologi matematis
**Pertanyaan:** Bagaimana merapikan mask yang berantakan? **Definisi awam:** memeriksa bentuk dengan cetakan kecil yang digeser ke seluruh mask: mengikis tepi (erosi) atau menggemukkan (dilasi).
**Perumpamaan:** mengamplas lalu mendempul permukaan. **Makna teknis:** cetakan kecil bernama elemen penstruktur; erosi menghapus bintik kecil, dilasi menutup lubang kecil.
**Visual:** mask dengan bintik dan lubang; cetakan kotak bergeser; erosi menghilangkan bintik; dilasi menutup lubang; hasil bersih.
**Teks layar:** "Cetakan kecil" · "Kikis lalu gemukkan" · "Simulasi konseptual"
**Narasi:**
> Morfologi matematis memeriksa bentuk memakai sebuah cetakan kecil yang disebut elemen penstruktur. Cetakan digeser ke seluruh mask. Erosi mengikis tepi sehingga bintik kecil hilang. Dilasi menggemukkan sehingga lubang kecil tertutup. Gabungan keduanya membersihkan mask yang berantakan. Ini jarang menjadi hasil akhir, tetapi sering dipakai untuk merapikan sebelum atau sesudah metode lain. Cetakan yang terlalu besar bisa menghapus bagian yang penting.
**Contoh:** membersihkan hasil segmentasi sel atau jalan. **Jangan disimpulkan:** bahwa merapikan berarti mask menjadi benar. **Perbandingan:** dengan MRF/CRF (g3): morfologi merapikan bentuk; MRF merapikan nama.
**Catatan:** Lei & Nandi 2023 bab 3.1 mendukung (elemen penstruktur, erosi, dilasi, opening, closing, penekanan derau; digagas 1964 oleh Serra dan Matheron: tahun dan nama tidak diucapkan). Sensitivitas terhadap skala cetakan: Lei & Nandi bab 6 (rekonstruksi morfologis).

---

## Segmen 2: Superpiksel
**Pertanyaan:** Bagaimana mempercepat pekerjaan pada gambar yang sangat besar? **Definisi awam:** titik bertetangga yang mirip dikelompokkan menjadi potongan kecil yang menempel pada batas benda.
**Perumpamaan:** memotong foto menjadi kepingan puzzle sebelum bekerja. **Makna teknis:** langkah berikutnya mengurus potongan, bukan titik satu per satu.
**Visual:** gambar dengan banyak titik; kisi potongan yang menempel tepi; gambar menjadi mosaik.
**Teks layar:** "Banyak titik → sedikit potongan" · "Potongan menempel batas" · "Simulasi konseptual"
**Narasi:**
> Superpiksel mengelompokkan titik-titik bertetangga yang mirip menjadi potongan kecil yang menempel pada batas benda. Gambar dengan sangat banyak titik berubah menjadi beberapa ratus potongan. Jadi langkah berikutnya bekerja lebih cepat, karena cukup mengurus potongan, bukan titik satu per satu. Tetapi hasil akhirnya bergantung pada kualitas potongan, dan potongan yang salah memotong benda tidak bisa dipulihkan lagi.
**Contoh:** praolah untuk penggabungan wilayah pada gambar beresolusi tinggi. **Jangan disimpulkan:** bahwa potongan sama dengan objek. **Perbandingan:** dengan wilayah (g1): superpiksel berhenti sebelum membentuk objek utuh.
**Catatan:** Lei & Nandi 2023 bab 1.2.3 (penggabungan wilayah berbasis superpiksel; keunggulan komputasi; bergantung hasil superpiksel; optimasi di grid lokal sulit menangkap kontur sebenarnya) dan bab 7. Metadata SLIC dan istilah superpiksel cocok; isi belum dibaca.

---

## Penutup serial
> Itulah dua puluh enam cara menandai gambar. Ada yang memakai aturan sederhana, ada yang belajar dari contoh, ada yang bisa diberi petunjuk, dan ada yang hanya membantu merapikan. Tidak ada satu cara yang selalu terbaik. Pilihan bergantung pada gambar, data, dan tujuan. Dan ingat: menandai area pada gambar belum berarti menilai bahaya atau risiko.
