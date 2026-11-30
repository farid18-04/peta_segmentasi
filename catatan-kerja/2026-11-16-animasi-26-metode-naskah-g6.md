# Naskah animasi: Kelompok 6 (strategi pelatihan)

Ditulis untuk: penonton awam. Disusun 2026-11-16 oleh Farid dengan bantuan Claude Code. Kelompok ini bukan kumpulan model, melainkan cara melatih model. Visual adalah diagram konseptual.

---

## Segmen 1: Semi-supervised
**Pertanyaan:** Bagaimana belajar dari sedikit tanda? **Definisi awam:** sedikit gambar bertanda ditambah banyak gambar tanpa tanda; model harus konsisten pada gambar yang sama walau diubah sedikit.
**Perumpamaan:** murid yang jawabannya harus sama walau soalnya dibaca dengan nada berbeda. **Makna teknis:** konsistensi itu menjadi pelajaran tambahan dari gambar tanpa tanda.
**Visual:** tumpukan kecil gambar bertanda, tumpukan besar tanpa tanda; satu gambar dibuat buram; dua jawaban harus sama.
**Teks layar:** "Sedikit tanda" · "Jawaban harus konsisten" · "Diagram konseptual"
**Narasi:**
> Menandai gambar satu per satu sangat melelahkan. Pada cara semi-supervised, kita hanya menandai sebagian kecil gambar, lalu memanfaatkan banyak gambar lain yang tidak bertanda. Idenya, model harus memberi jawaban yang konsisten untuk gambar yang sama walau diubah sedikit, misalnya dibuat lebih buram atau lebih gelap. Konsistensi itu menjadi pelajaran tambahan dari gambar tanpa tanda. Ini bukan jenis model baru, melainkan cara melatih.
**Contoh:** segmentasi citra medis dengan sedikit anotasi. **Jangan disimpulkan:** bahwa gambar tanpa tanda bisa menggantikan semua tanda. **Perbandingan:** dengan weakly-supervised: di sini sebagian gambar bertanda penuh; di sana semuanya bertanda kasar.
**Catatan:** abstrak UniMatch dibaca (konsistensi lemah ke kuat pada segmentasi). Mean Teacher dievaluasi pada klasifikasi (abstrak): hanya rujukan dasar, tidak dijadikan contoh segmentasi.

---

## Segmen 2: Weakly-supervised
**Pertanyaan:** Bisakah tanda yang kasar sudah cukup? **Definisi awam:** tanda berupa daftar isi gambar, titik, coretan, atau kotak, bukan mask lengkap.
**Perumpamaan:** hanya diberi petunjuk "ada pohon di sini", lalu diminta menggambar batasnya. **Makna teknis:** model menyimpulkan batas dari petunjuk kasar; peta aktivasi kelas memberi benih mask.
**Visual:** gambar dengan titik/coretan; peta panas kecil di bagian paling khas; mask lebih besar.
**Teks layar:** "Tanda kasar" · "Benih mask" · "Diagram konseptual"
**Narasi:**
> Kadang tanda yang kita punya hanya kasar: sekadar daftar isi gambar, beberapa titik, coretan, atau kotak. Itu disebut label lemah. Model belajar menyimpulkan batas objek dari petunjuk yang kasar itu. Salah satu caranya memakai peta aktivasi kelas, yang menunjukkan bagian gambar yang paling menentukan jawaban, lalu dipakai sebagai benih mask. Peta itu biasanya hanya menandai bagian kecil yang paling khas, jadi masih perlu disempurnakan.
**Contoh:** pelatihan dengan label tingkat gambar. **Jangan disimpulkan:** bahwa tanda kasar menghasilkan batas yang tajam. **Perbandingan:** dengan semi-supervised: di sana sebagian gambar bertanda lengkap.
**Catatan:** didukung Ulku & Akagündüz 2022 (jenis label lemah; peta aktivasi kelas menandai area diskriminatif kecil, dipakai sebagai benih pseudo-mask).

---

## Segmen 3: Unsupervised dan self-supervised
**Pertanyaan:** Bisakah model belajar tanpa nama apa pun? **Definisi awam:** model menemukan kelompok dari struktur gambar; nama kelompok ditentukan belakangan oleh manusia.
**Perumpamaan:** anak yang mengelompokkan mainan tanpa tahu namanya. **Makna teknis:** self-supervised belajar dari tugas buatan tanpa tanda manusia; unsupervised segmentasi mengelompokkan ciri tiap titik. Keduanya sering dibahas bersama tetapi tidak sama.
**Visual:** gambar; titik-titik berbagi warna kelompok; nama ditambahkan belakangan.
**Teks layar:** "Tanpa tanda" · "Nama menyusul" · "Diagram konseptual"
**Narasi:**
> Pada belajar tanpa label, model tidak diberi nama apa pun. Ia belajar dari struktur gambar itu sendiri, misalnya bagian mana yang berkesesuaian antar gambar, lalu mengelompokkan titik yang cirinya mirip. Hasilnya berupa kelompok, dan nama untuk kelompok itu baru ditentukan belakangan oleh manusia. Self-supervised adalah cabang yang belajar dari tugas buatan, tanpa tanda dari manusia. Keduanya sering dibahas bersama, tetapi tidak sama persis.
**Contoh:** menemukan jenis objek tanpa anotasi. **Jangan disimpulkan:** bahwa kelompok yang ditemukan pasti sama dengan kategori yang kita inginkan. **Perbandingan:** dengan clustering klasik (g2): di sini ciri dipelajari.
**Catatan:** abstrak STEGO dibaca (menemukan kategori bermakna tanpa anotasi lewat distilasi korespondensi fitur); abstrak DINO dibaca sebagian. "Nama menyusul" [Interpretasi].

---

## Segmen 4: Domain adaptation
**Pertanyaan:** Bagaimana memakai model di tempat yang tampilannya berbeda? **Definisi awam:** menyesuaikan model dari domain sumber yang punya tanda ke domain target yang tidak punya tanda.
**Perumpamaan:** berlatih di simulator lalu mengemudi di jalan sungguhan. **Makna teknis:** keluaran atau fitur kedua domain dibuat tampak mirip bagi model; gambar domain target (tanpa tanda) harus tersedia.
**Visual:** gambar gim di kiri bertanda, foto nyata di kanan tanpa tanda; jembatan yang menyelaraskan.
**Teks layar:** "Sumber bertanda → target" · "Dijembatani" · "Diagram konseptual"
**Narasi:**
> Bayangkan model yang dilatih di gambar sintetis dari permainan komputer, lalu dipakai pada foto nyata. Penampilannya berbeda, jadi hasilnya sering turun. Adaptasi domain menyesuaikan model dari domain sumber yang punya tanda ke domain target yang tidak punya tanda, dengan membuat keluaran atau fitur kedua domain tampak mirip bagi model. Ia berguna ketika tanda di domain target mahal. Tetapi gambar dari domain target harus tersedia untuk menyesuaikannya.
**Contoh:** dari gambar sintetis kota ke foto kota nyata. **Jangan disimpulkan:** bahwa adaptasi menyelesaikan semua perbedaan domain. **Perbandingan:** dengan generalisasi domain: adaptasi melihat gambar target tanpa tanda; generalisasi tidak.
**Catatan:** abstrak AdaptSegNet dan DAFormer dibaca (adaptasi tanpa anotasi target; sintetis ke nyata). Pembedaan dari generalisasi didukung survei Rafi dan Schwonberg (dibaca sebagian).

---

## Segmen 5: Domain generalization
**Pertanyaan:** Bagaimana bila kita tidak punya gambar dari tempat baru sama sekali? **Definisi awam:** melatih model agar tetap bekerja pada tempat atau kondisi yang belum pernah dilihat, tanpa mengakses data target.
**Perumpamaan:** berlatih di banyak medan agar siap menghadapi medan baru. **Makna teknis:** membuat fitur tidak peka terhadap perubahan penampilan, misalnya lewat variasi gaya selama pelatihan.
**Visual:** satu model; banyak domain latih; satu domain "belum dilihat" ditutup tirai; uji langsung.
**Teks layar:** "Tanpa data target" · "Variasi saat latih" · "Masih konsep"
**Narasi:**
> Sekarang bayangkan kita tidak punya gambar dari tempat baru sama sekali. Generalisasi domain melatih model agar tetap bekerja pada tempat atau kondisi yang belum pernah dilihat, tanpa mengakses data target. Bedanya dengan adaptasi, adaptasi boleh melihat gambar target tanpa tanda, sedangkan generalisasi tidak. Caranya, antara lain, membuat model terbiasa dengan banyak variasi tampilan saat dilatih. Ini lebih sulit dan tidak ada jaminan. Di peta kita, kelompok ini masih berupa konsep, belum ada algoritma tercatat.
**Contoh:** model jalan kota yang diuji di kota lain. **Jangan disimpulkan:** bahwa model yang dilatih dengan variasi pasti tahan semua perubahan. **Perbandingan:** dengan adaptasi domain (segmen sebelumnya).
**Catatan:** Rafi dkk. 2024 (pembedaan DG dan DA, bagian awal) dan Schwonberg & Gottschalk 2025 (hlm. 1–8) dibaca. Tidak ada algoritma di data; segmen sengaja konseptual.

---

## Transisi ke kelompok 7
> Strategi tadi bukan cara memisahkan gambar, melainkan cara melatih. Terakhir, dua alat bantu yang sering dipakai di balik layar.
