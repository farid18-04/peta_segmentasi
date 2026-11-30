# Naskah animasi: Kelompok 3 (pembelajaran mesin klasik)

Ditulis untuk: penonton awam. Disusun 2026-11-16 oleh Farid dengan bantuan Claude Code. Aturan sama dengan kelompok sebelumnya.

---

## Segmen 1: Fitur rancangan dan klasifier — "Pembelajaran mesin klasik"
**Pertanyaan:** Bisakah komputer belajar memberi nama dari contoh? **Definisi awam:** manusia menentukan ciri apa yang dihitung (warna, tekstur, bentuk), lalu sebuah pengklasifikasi belajar dari contoh potongan gambar yang sudah diberi nama.
**Perumpamaan:** belajar menebak jenis kain dari contoh yang sudah diberi nama, dengan daftar ciri yang kita tentukan sendiri. **Makna teknis:** pengklasifikasi hanya melihat angka ciri yang disiapkan manusia.
**Visual:** potongan-potongan kecil gambar (vegetasi, tanah, air) dengan batang ciri "warna" dan "tekstur"; contoh berlabel masuk ke "belajar"; potongan baru diberi tebakan nama; hasil: peta nama berpola.
**Teks layar:** "Ciri dirancang manusia" · "Belajar dari contoh" · "Simulasi konseptual"
**Narasi:**
> Pada cara ini, manusia yang memutuskan ciri apa yang dihitung, misalnya warna, tekstur, dan bentuk. Lalu sebuah pengklasifikasi belajar dari contoh potongan gambar yang sudah diberi nama, misalnya vegetasi atau tanah. Setelah belajar, ia menebak nama untuk potongan gambar yang baru. Kuncinya ada dua: contoh yang diberi nama, dan ciri yang dirancang manusia. Kalau ciri yang dipilih kurang tepat, hasilnya pun kurang tepat.
**Contoh:** memetakan jenis tutupan dari citra satelit dengan ciri warna dan tekstur. **Jangan disimpulkan:** bahwa model memahami objek; ia hanya mengikuti ciri yang kita siapkan. **Perbandingan:** dengan clustering (g2): sini ada contoh berlabel; di sana tidak.
**Catatan:** metadata Haralick (tekstur) dan TextonBoost cocok, isi belum dibaca. "Butuh label; ciri dirancang manual" dari data Atlas (catatan kelompok) dan MFHIST; Lei & Nandi menyebut pengklasifikasi tanpa detail. [Interpretasi untuk rincian.]

---

## Segmen 2: MRF dan CRF — "Pembelajaran mesin klasik"
**Pertanyaan:** Bisakah tebakan yang keliru dirapikan oleh tetangganya? **Definisi awam:** aturan bahwa titik bertetangga cenderung bernama sama, dipakai untuk merapikan tebakan awal.
**Perumpamaan:** satu murid yang menjawab aneh dikoreksi karena teman-teman di sekitarnya menjawab sama. **Makna teknis:** komputer memilih susunan nama yang cocok dengan tebakan dan sekaligus rapi terhadap tetangga.
**Visual:** kisi nama berwarna dengan beberapa bintik keliru; bintik berubah mengikuti sekitar; hasil: daerah bersih.
**Teks layar:** "Tetangga saling memengaruhi" · "Bintik dirapikan" · "Simulasi konseptual"
**Narasi:**
> Bayangkan setiap titik sudah diberi tebakan nama, tetapi ada beberapa yang jelas keliru, misalnya satu titik air di tengah hutan. Cara ini memakai satu aturan: titik yang bertetangga cenderung bernama sama. Komputer mencari susunan nama yang cocok dengan tebakan awal sekaligus rapi terhadap tetangganya. Hasilnya, bintik-bintik kecil yang keliru dirapikan. Tetapi aturan yang sama bisa menghapus objek kecil yang sebenarnya ada.
**Contoh:** merapikan hasil klasifikasi citra satelit. **Jangan disimpulkan:** bahwa hasil yang rapi pasti benar. **Perbandingan:** dengan morfologi (g7): morfologi merapikan bentuk, aturan ini merapikan nama.
**Catatan:** metadata Geman & Geman cocok, isi belum dibaca; MFHIST memuat MRF sebagai studi kasus; Lei & Nandi menyebut MRF sebagai teknik dasar. "Bisa menghapus objek kecil" [Interpretasi].

---

## Transisi ke kelompok 4
> Dua cara ini sudah belajar dari contoh, tetapi ciri masih dirancang manusia. Berikutnya, komputer belajar cirinya sendiri.
