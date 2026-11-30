# Naskah animasi: Kelompok 1 (aturan piksel dan wilayah)

Ditulis untuk: penonton awam, termasuk siswa dan mahasiswa noninformatika. Disusun 2026-11-16 oleh Farid dengan bantuan Claude Code. Animasi tidak dimasukkan ke Atlas. Baris yang diawali ">" adalah teks yang dibacakan narator. Tahap 4 (naskah) baru untuk kelompok ini; contoh kelompok lain akan mengikuti format yang sama setelah naskah ini disetujui.

**Pemandu:** Nara, penjelajah gambar (tokoh orisinal; belum ada rancangan visual). **Gaya bahasa:** sehari-hari, istilah teknis dijelaskan saat pertama muncul. **Aturan label:** setiap visual adalah *simulasi konseptual* (citra sintetis buatan sendiri), bukan keluaran model nyata, dan harus dilabeli begitu di layar.

---

## Segmen 0: Pembuka (sekali saja untuk serial)
**Visual:** satu gambar lereng dengan jalan, rumah, sungai, dan tanah terbuka. *Simulasi konseptual.* Nara menunjuk bagian gambar satu per satu; masing-masing menyala dengan warna dan pola berbeda.
**Teks layar:** "Segmentasi citra" · "Menandai bagian gambar"
> Gambar adalah kumpulan titik kecil yang disebut piksel. Menandai bagian-bagian penting di dalam gambar itulah yang disebut segmentasi. Hasilnya berupa mask, yaitu lapisan penanda yang menunjukkan bagian mana yang dipilih. Ada banyak cara menandai, dan tiap cara memakai aturan kerja yang berbeda. Mari kita kenali satu per satu bersama Nara.
**Catatan konsep:** definisi sesuai Lei & Nandi 2023 (bab 5.1: membagi citra menjadi wilayah yang konsisten). Menandai area pada gambar **bukan** menilai risiko longsor; layar harus memuat teks kecil "Menandai area ≠ menilai bahaya".
**Perkiraan durasi:** lihat tabel di akhir.

---

## Segmen 1: Ambang (threshold) — Kelompok "Klasik: aturan piksel dan wilayah"
**1. Pertanyaan sederhana:** Mana bagian yang terang dan mana yang gelap?
**2. Definisi awam:** Kita memilih satu angka kecerahan sebagai batas. Titik yang lebih terang dari batas masuk satu kelompok, sisanya masuk kelompok lain.
**3. Analogi dan makna teknisnya:** *Perumpamaan:* ayakan beras; butir lebih besar tertahan, yang kecil lolos. *Makna teknis:* ayakan membandingkan ukuran, ambang membandingkan kecerahan tiap piksel dengan satu angka batas. Perumpamaan ini tidak menggambarkan bahwa ambang tidak mengerti isi gambar.
**4. Gambar awal:** lereng dengan tanah terbuka yang terang dan tanaman yang gelap. *Simulasi konseptual (citra sintetis).*
**5. Proses:** muncul grafik batang sebaran kecerahan (histogram); garis batas digeser; piksel di atas garis berubah warna biru, sisanya jingga. Pola garis berbeda (titik-titik dan garis penuh) agar tidak bergantung warna.
**6. Hasil:** mask dua warna yang memisahkan bagian terang dari bagian gelap.
**7. Teks layar:** "Satu angka batas" · "Terang / Gelap" · "Simulasi konseptual"
**8. Narasi:**
> Bayangkan kita ingin memisahkan tanah yang terang dari tanaman yang gelap. Caranya sederhana: pilih satu angka kecerahan sebagai batas. Setiap titik gambar yang lebih terang dari batas masuk satu kelompok, sisanya masuk kelompok lain. Angka batas bisa dipilih sendiri, atau dihitung otomatis dari sebaran kecerahan seluruh gambar. Ini mirip ayakan beras: yang lebih besar tertahan, yang kecil lolos. Bedanya, ayakan membandingkan ukuran, sedangkan ambang membandingkan kecerahan. Hasilnya cepat, tetapi kasar. Kalau cahaya di gambar tidak rata, satu angka bisa keliru di sebagian tempat.
**9. Contoh penggunaan:** membuat tulisan di dokumen menonjol dari kertas saat dibaca komputer; memisahkan air dari daratan pada peta tertentu.
**10. Jangan disimpulkan:** bahwa area terang pasti "tanah longsor" atau area gelap pasti "tanaman". Ambang hanya membandingkan kecerahan, bukan memahami objek.
**11. Perbandingan:** berbeda dari deteksi tepi (segmen berikutnya): ambang menilai *isi* titik, deteksi tepi mencari *batas* antar-titik.
**12. Catatan pemeriksaan:**
- Didukung sumber yang dibaca: Lei & Nandi 2023 bab 1.2.1 (ambang bergantung pada jumlah dan pilihan ambang; hasil relatif kasar).
- Dari data Atlas, [Interpretasi]: "hitung otomatis dari sebaran kecerahan" (Otsu); gagal bila cahaya tidak rata. Makalah Otsu 1979 (metadata cocok) belum dibaca isinya.
- Nama Niblack, Roberts, dll. tidak diucapkan sebagai fakta (sumber belum terverifikasi). Tahun 1960-an tidak diucapkan.
- Analogi ayakan buatan penyusun, bukan fakta bersumber.

---

## Segmen 2: Deteksi tepi — Kelompok "Klasik: aturan piksel dan wilayah"
**1. Pertanyaan sederhana:** Di mana batas antara dua benda?
**2. Definisi awam:** Mencari tempat di gambar yang kecerahannya berubah tajam, karena di sanalah biasanya tepi benda berada.
**3. Analogi dan makna teknisnya:** *Perumpamaan:* menelusuri garis pantai; batas darat dan laut terlihat dari perubahan warna. *Makna teknis:* komputer menghitung seberapa cepat kecerahan berubah dari satu titik ke titik di sebelahnya (disebut gradien). Hasilnya garis, bukan area.
**4. Gambar awal:** jalan dan beberapa rumah. *Simulasi konseptual (citra sintetis).*
**5. Proses:** gambar dihaluskan sedikit; lalu bagian dengan perubahan kecerahan besar menyala sebagai garis tipis. Beberapa garis sengaja tampak putus di bagian yang samar.
**6. Hasil:** gambar garis tipis (garis bentuk rumah dan tepi jalan) tanpa pengisian warna.
**7. Teks layar:** "Cari perubahan tajam" · "Hasil: garis" · "Simulasi konseptual"
**8. Narasi:**
> Sekarang kita tidak bertanya apa isi tiap titik, tetapi di mana batasnya. Di tepi rumah atau tepi jalan, kecerahan berubah dengan cepat. Komputer menghitung seberapa cepat kecerahan berubah dari satu titik ke titik di sebelahnya, lalu menandai tempat perubahan yang paling besar. Ibaratnya menelusuri garis pantai: batas darat dan laut terlihat dari perubahan warna. Hasilnya berupa garis. Garis itu sering putus-putus, jadi tidak otomatis menjadi daerah yang utuh.
**9. Contoh penggunaan:** menelusuri garis pantai, tepi jalan, atau retakan pada foto.
**10. Jangan disimpulkan:** bahwa garis yang muncul pasti batas benda sungguhan. Bayangan, noise, atau pola tekstur juga bisa menghasilkan garis.
**11. Perbandingan:** dengan ambang: ambang menghasilkan daerah (tetapi kasar); deteksi tepi menghasilkan garis (tetapi putus-putus).
**12. Catatan pemeriksaan:**
- Didukung sumber yang dibaca: Lei & Nandi 2023 bab 1.2.2 (metode awal berbasis perhitungan gradien seperti Sobel, Roberts, Canny; sulit mengubah gradien menjadi kontur tertutup).
- Dari data Atlas, [Interpretasi]: penghalusan lebih dulu; sensitif terhadap noise. Metadata Canny dan LoG cocok, tetapi isinya belum dibaca; Roberts, Sobel, dan Prewitt belum terverifikasi: namanya tidak diucapkan di narasi.
- Analogi garis pantai buatan penyusun.

---

## Segmen 3: Wilayah (region) — Kelompok "Klasik: aturan piksel dan wilayah"
**1. Pertanyaan sederhana:** Titik-titik mana yang bertetangga dan mirip sehingga boleh jadi satu daerah?
**2. Definisi awam:** Mulai dari beberapa titik awal (disebut seed atau benih), lalu tambahkan titik tetangga yang cukup mirip sampai daerahnya utuh.
**3. Analogi dan makna teknisnya:** *Perumpamaan:* meneteskan tinta di satu titik pada kertas basah; tinta merembes ke area yang serupa. *Makna teknis:* komputer tidak "merembes", tetapi memeriksa tetangga satu per satu dengan aturan kemiripan (misalnya selisih kecerahan kecil) dan menggabungkannya.
**4. Gambar awal:** buah di atas meja dengan latar polos. *Simulasi konseptual (citra sintetis).*
**5. Proses:** sebuah titik di buah ditandai sebagai benih; wilayah melebar lapis demi lapis dan berhenti di tepi buah. Lalu adegan kedua: gambar dibagi menjadi empat blok, blok yang serupa digabung (pecah dan gabung).
**6. Hasil:** satu daerah buah yang tertutup (mask satu warna dengan pola garis di tepinya).
**7. Teks layar:** "Tumbuh dari benih" · "Gabung yang mirip" · "Simulasi konseptual"
**8. Narasi:**
> Cara ketiga memisahkan gambar menjadi daerah-daerah. Kita mulai dari satu titik awal yang disebut benih. Lalu kita periksa titik-titik tetangganya: kalau cukup mirip, ikut bergabung. Daerahnya melebar sedikit demi sedikit, dan berhenti ketika tetangganya sudah terlalu berbeda. Ini mirip meneteskan tinta di kertas basah, tetapi komputer tidak merembes, ia memeriksa tetangga satu per satu dengan aturan kemiripan. Ada juga cara lain, yaitu membagi gambar menjadi blok, lalu menggabungkan blok yang serupa. Kelebihannya, hasilnya berupa daerah yang utuh. Kekurangannya, hasil sangat bergantung pada titik awal yang dipilih.
**9. Contoh penggunaan:** memisahkan satu sel atau satu tumor kecil yang jelas dari sekitarnya.
**10. Jangan disimpulkan:** bahwa daerah yang terbentuk pasti satu benda. Aturan kemiripan hanya melihat kecerahan atau warna, bukan makna.
**11. Perbandingan:** dengan deteksi tepi: tepi menghasilkan garis yang sering putus; wilayah menjamin hasil berupa daerah tertutup, tetapi butuh titik awal. Dengan clustering (kelompok berikutnya): clustering mengelompokkan menurut ciri tanpa harus bertetangga.
**12. Catatan pemeriksaan:**
- Didukung sumber yang dibaca: Lei & Nandi 2023 bab 1.2.3 (region growing dari benih dengan kriteria tumbuh; kelemahan: benih sering ditentukan manual; pecah-gabung membagi menjadi empat sub-wilayah lalu menggabung bila serupa; keduanya saling melengkapi).
- Segmen **watershed** (menganggap gambar peta ketinggian lalu "membanjiri" cekungan) belum dimasukkan ke narasi karena sumber primer (Beucher) belum terverifikasi; bila dimasukkan, narasi memakai Lei & Nandi bab 6 yang menyebut watershed rentan pecah berlebihan. Perlu keputusan.
- Analogi tinta buatan penyusun.

---

## Transisi dan penutup kelompok
**Visual:** tiga hasil (mask dua warna, garis tepi, daerah utuh) berjajar pada gambar yang sama untuk dibandingkan; label di tiap hasil.
**Teks layar:** "Daerah kasar · Garis putus · Daerah utuh" · "Tiga cara, tiga hasil"
> Tiga cara ini sama-sama tidak tahu nama benda. Mereka hanya memakai kecerahan dan kedekatan titik. Cara berikutnya mengelompokkan titik berdasarkan kemiripan ciri, bukan hanya letaknya.
**Catatan:** transisi memperkenalkan Kelompok 2 tanpa mengklaim metode lebih baik.

---

## Perkiraan durasi narasi (dihitung dari jumlah kata; tempo 2,2 kata per detik; belum diuji dengan suara)
| Bagian | Kata | Perkiraan detik |
|---|---|---|
| Pembuka | 50 | 23 |
| Segmen 1 Ambang | 83 | 38 |
| Segmen 2 Deteksi tepi | 68 | 31 |
| Segmen 3 Wilayah | 86 | 39 |
| Transisi/penutup | 25 | 11 |
| **Total narasi** | | **142 detik (sekitar 2.4 menit)** |

Tambahkan jeda antaradegan, judul, dan peragaan: durasi video kelompok ini diperkirakan 1,5–2 kali durasi narasi [perkiraan].

## Hal yang masih perlu keputusan
1. Apakah watershed dimasukkan sebagai bagian segmen Wilayah (perlu sumber primer atau cukup bab 6 buku)?
2. Nama pengusul dan tahun tidak diucapkan; apakah dibolehkan hanya sebagai teks kecil di layar dengan label "belum terverifikasi"?
3. Gaya visual dan rancangan Nara belum dibuat (Tahap 5 storyboard).
