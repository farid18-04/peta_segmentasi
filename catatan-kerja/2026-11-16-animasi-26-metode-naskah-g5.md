# Naskah animasi: Kelompok 5 (model dasar dan promptable)

Ditulis untuk: penonton awam. Disusun 2026-11-16 oleh Farid dengan bantuan Claude Code. Visual adalah diagram dan simulasi konseptual, bukan keluaran model.

---

## Segmen 1: SAM (Segment Anything)
**Pertanyaan:** Bisakah kita menunjuk objek tanpa menyebut namanya? **Definisi awam:** model besar yang menerima petunjuk (prompt) berupa klik atau kotak, lalu memberi mask untuk objek yang ditunjuk.
**Perumpamaan:** menunjuk benda dengan jari lalu seseorang menggunting bentuknya. **Makna teknis:** model dilatih pada lebih dari satu miliar mask; kelas objek tidak perlu disebut.
**Visual:** gambar dengan rumah; sebuah klik muncul di rumah; mask rumah menyala; ganti dengan kotak di atas pohon.
**Teks layar:** "Klik atau kotak" · "Mask muncul" · "Simulasi konseptual"
**Narasi:**
> Segment Anything Model, atau SAM, dilatih dengan lebih dari satu miliar mask pada sebelas juta gambar. Kita tidak perlu menyebut nama objeknya. Cukup beri petunjuk, yang disebut prompt, misalnya satu klik di atas objek atau sebuah kotak, dan model mengembalikan mask untuk objek itu. Karena dilatih sangat luas, ia bisa dipakai pada banyak jenis gambar tanpa dilatih ulang. Tetapi ia tidak otomatis tahu apa objeknya, dan hasilnya bisa meleset pada gambar yang sulit.
**Contoh:** memotong satu objek dari foto. **Jangan disimpulkan:** bahwa SAM memahami makna objek. **Perbandingan:** dengan CNN: CNN memberi nama kelas; SAM memberi bentuk objek yang ditunjuk.
**Catatan:** abstrak SAM dibaca (lebih dari 1 miliar mask pada 11 juta gambar; dirancang dapat di-prompt). "Tanpa pelatihan ulang (zero-shot)" dari data Atlas dan abstrak; "meleset pada gambar sulit" [Interpretasi].

---

## Segmen 2: Turunan SAM
**Pertanyaan:** Apa yang diperbaiki setelah SAM terbit? **Definisi awam:** keluarga model yang meniru gagasan SAM untuk tujuan berbeda: lebih rapi, lebih ringan, atau lebih khusus.
**Perumpamaan:** satu model mobil dengan varian hemat bahan bakar, varian mewah, dan varian khusus. **Makna teknis:** kata "turunan" menutupi cara kerja yang berbeda-beda; tiap nama perlu dibaca sendiri.
**Visual:** satu SAM di tengah; tiga cabang: "lebih rapi", "lebih ringan", "lebih khusus (medis)".
**Teks layar:** "Rapi · Ringan · Khusus" · "Diagram konseptual"
**Narasi:**
> Setelah SAM terbit, banyak turunan dibuat untuk kebutuhan berbeda. Ada yang mempertajam kualitas mask pada bentuk yang halus. Ada yang dibuat lebih ringan agar bisa berjalan di ponsel atau perangkat kecil. Ada yang disesuaikan untuk citra medis. Kata turunan menutupi cara kerja yang berbeda-beda, jadi tiap nama perlu dibaca sendiri. Di sini kita hanya melihat gambaran besarnya: lebih rapi, lebih ringan, atau lebih khusus.
**Contoh:** segmentasi pada ponsel atau citra medis. **Jangan disimpulkan:** bahwa semua turunan hanya "SAM yang diperkecil". **Perbandingan:** dengan SAM asli: tujuan yang berbeda.
**Catatan:** abstrak HQ-SAM, FastSAM, MobileSAM dibaca; MedSAM hanya metadata. FastSAM bukan sekadar SAM kecil (hubungan arsitektur belum dibaca).

---

## Segmen 3: SAM 2 (citra dan video)
**Pertanyaan:** Bisakah satu klik mengikuti objek sepanjang video? **Definisi awam:** gagasan prompt diperluas ke video; model punya memori tentang frame sebelumnya.
**Perumpamaan:** menandai satu orang di foto pertama, lalu mengikutinya di foto-foto berikutnya. **Makna teknis:** memori streaming membawa informasi antarframe.
**Visual:** tiga frame bergerak; satu klik di frame pertama; mask mengikuti objek.
**Teks layar:** "Klik sekali" · "Ikuti di video" · "Simulasi konseptual"
**Narasi:**
> SAM 2 memperluas gagasan prompt dari gambar diam ke video. Kita menandai objek pada satu frame, lalu model mengikuti objek itu di frame berikutnya dengan bantuan memori tentang frame sebelumnya. Jadi satu klik awal bisa menghasilkan mask yang bergerak sepanjang video. Cara ini membantu, tetapi pada video yang objeknya tertutup atau berubah banyak, hasilnya tetap perlu diperiksa.
**Contoh:** mengikuti kendaraan di rekaman jalan. **Jangan disimpulkan:** bahwa pelacakan selalu benar. **Perbandingan:** dengan SAM: SAM untuk gambar diam; SAM 2 menambah memori antarframe.
**Catatan:** abstrak SAM 2 dibaca ("promptable visual segmentation pada citra dan video", memori streaming). "Perlu diperiksa" [Interpretasi].

---

## Segmen 4: SAM 3 (konsep teks)
**Pertanyaan:** Bisakah kita memintanya dengan kata? **Definisi awam:** petunjuk berupa konsep: frasa kata benda pendek atau contoh gambar; model menandai semua yang cocok.
**Perumpamaan:** meminta "semua kursi merah" dan semua kursi merah terpilih. **Makna teknis:** konsep menggantikan klik dan kotak sebagai petunjuk.
**Visual:** kolom ketik "rumah"; semua rumah pada gambar menyala; kata baru "pohon".
**Teks layar:** "Ketik konsep" · "Semua yang cocok" · "Simulasi konseptual"
**Narasi:**
> SAM 3 mengganti jenis petunjuknya. Alih-alih klik atau kotak, kita boleh mengetik konsep, misalnya kata benda pendek seperti bus sekolah kuning, atau memberi contoh gambar. Model lalu mendeteksi, memisahkan, dan melacak semua objek yang cocok dengan konsep itu. Jadi kita bisa meminta semua rumah sekaligus. Namun, konsep yang samar atau jarang tetap bisa keliru, dan itu perlu diuji pada data sendiri.
**Contoh:** menandai semua bangunan pada foto. **Jangan disimpulkan:** bahwa kata apa pun pasti dikenali. **Perbandingan:** dengan SAM: SAM menerima klik dan kotak untuk satu objek; SAM 3 menerima konsep untuk semua yang cocok.
**Catatan:** abstrak SAM 3 dibaca (prompt konsep: frasa kata benda pendek atau contoh gambar; deteksi, segmentasi, pelacakan). "Konsep samar bisa keliru" [Interpretasi].

---

## Segmen 5: Teks → deteksi → mask
**Pertanyaan:** Bagaimana kata bisa menjadi mask? **Definisi awam:** dua alat dirangkai: pendeteksi berbasis teks menggambar kotak, lalu SAM mengubah kotak menjadi mask.
**Perumpamaan:** satu orang menunjuk "yang mana", orang lain menggunting bentuknya. **Makna teknis:** ini rangkaian praktis dua model, bukan satu model tunggal.
**Visual:** teks "sungai" → kotak muncul → mask sungai; kotak salah → mask salah.
**Teks layar:** "Teks → kotak → mask" · "Salah di depan, salah di belakang" · "Diagram konseptual"
**Narasi:**
> Metode ini merangkai dua alat. Alat pertama membaca kata, misalnya sungai, lalu menggambar kotak di tempat yang cocok. Alat kedua, yaitu SAM, mengubah kotak itu menjadi mask yang rapi. Cara merangkainya adalah gabungan praktis, bukan satu model tunggal. Kesalahan alat pertama akan menurun ke alat kedua: kotak yang salah menghasilkan mask yang salah.
**Contoh:** menandai sungai dari deskripsi teks. **Jangan disimpulkan:** bahwa rangkaian ini setara dengan satu model yang dilatih utuh. **Perbandingan:** dengan SAM 3: SAM 3 satu model; ini rangkaian dua model.
**Catatan:** abstrak Grounding DINO dibaca (pendeteksi objek terbuka dari nama kategori atau frasa). **Rangkaian kotak → SAM belum didukung satu sumber di data**: dinyatakan [Interpretasi].

---

## Transisi ke kelompok 6
> Model besar ini bisa dipakai tanpa dilatih ulang, tetapi melatih model tetap butuh tanda. Bagaimana kalau tandanya sedikit, atau gambarnya dari tempat yang berbeda? Itu soal strategi pelatihan.
