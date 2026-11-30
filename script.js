'use strict';
/* =====================================================================
   Peta Evolusi Segmentasi Citra — pemetaan metodologi
   Isi metodologis diambil dari dokumen Markdown sumber dan dirumuskan
   ulang dengan fokus metodologi. Referensi divalidasi ke sumber resmi.
   ===================================================================== */

/* ---------------------------------------------------------------------
   0. UTILITAS
   --------------------------------------------------------------------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const md = (s) => esc(s)
  .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
  .replace(/\*(.+?)\*/g, '<em>$1</em>')
  .replace(/`(.+?)`/g, '<code>$1</code>')
  .replace(/(perlu verifikasi[^)]*)/g, '<span class="verify">$1</span>');
const plain = (s) => String(s).replace(/\*\*?/g, '').replace(/`/g, '');
const norm = (s) => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function splitList(s) {
  const out = [];
  let depth = 0;
  let cur = '';
  for (const ch of String(s)) {
    if (ch === '(') depth++;
    if (ch === ')') depth--;
    if ((ch === ',' || ch === ';') && depth === 0) {
      if (cur.trim()) out.push(cur.trim());
      cur = '';
    } else cur += ch;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

function hl(text, q) {
  const e = esc(text);
  if (!q) return e;
  const re = new RegExp('(' + esc(q).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi');
  return e.replace(re, '<mark>$1</mark>');
}

const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* abaikan */ } }
};

let toastTimer;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 1800);
}

function flash(el) {
  if (!el) return;
  el.classList.remove('flash');
  void el.offsetWidth;
  el.classList.add('flash');
  setTimeout(() => el.classList.remove('flash'), 1900);
}

function scrollToEl(el) {
  if (el) el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
}

/* ---------------------------------------------------------------------
   1. RUMPUN, WARNA, ERA
   --------------------------------------------------------------------- */
const GROUPS = {
  klasik:   { label: 'Klasik · aturan piksel', short: 'Klasik', color: 'var(--c-klasik)' },
  energi:   { label: 'Klasik · optimasi/energi', short: 'Optimasi/energi', color: 'var(--c-energi)' },
  ml:       { label: 'Feature-based ML klasik', short: 'ML klasik', color: 'var(--c-ml)' },
  dl:       { label: 'Deep learning', short: 'Deep learning', color: 'var(--c-dl)' },
  fm:       { label: 'Foundation model', short: 'Foundation model', color: 'var(--c-fm)' },
  strategi: { label: 'Strategi pelatihan & generalisasi', short: 'Strategi', color: 'var(--c-strategi)' }
};
const gc = (g) => GROUPS[g].color;

const ERAS = [
  { id: 1, nama: 'Piksel & gradien', color: 'var(--e1)' },
  { id: 2, nama: 'Teori & energi', color: 'var(--e2)' },
  { id: 3, nama: 'Clustering & graph', color: 'var(--e3)' },
  { id: 4, nama: 'ML klasik & superpixel', color: 'var(--e4)' },
  { id: 5, nama: 'Revolusi CNN', color: 'var(--e5)' },
  { id: 6, nama: 'Transformer & hybrid', color: 'var(--e6)' },
  { id: 7, nama: 'Foundation model', color: 'var(--e7)' }
];

const PARADIGMS = {
  aturan:   'Tanpa pelatihan (aturan)',
  optimasi: 'Tanpa pelatihan (optimasi)',
  unsup:    'Unsupervised (pengelompokan)',
  supfit:   'Supervised (fitur rancangan)',
  supdeep:  'Supervised (fitur dipelajari)',
  prompt:   'Pra-latih skala besar + prompt',
  hemat:    'Semi / weakly / unsupervised',
  domain:   'Adaptasi / generalisasi domain'
};

/* ---------------------------------------------------------------------
   2. 16 KELUARGA METODE
   --------------------------------------------------------------------- */
const FAMILIES = [
  {
    id: 1, short: 'Threshold', nama: 'Threshold-based segmentation', group: 'klasik', rumpun: 1, eras: [1, 2],
    periode: '1960-an–2000-an',
    metode: 'Manual, global, Otsu, multi-level, Niblack, Sauvola',
    pengusul: 'Otsu 1979; Kapur et al. 1985; Niblack 1986; Sauvola & Pietikäinen 2000',
    gagasan: 'Piksel di atas ambang T = objek',
    asumsi: 'Objek dan latar dapat dipisahkan oleh nilai intensitas: histogram cenderung bimodal dan pencahayaan relatif merata (ambang adaptif melonggarkan asumsi pencahayaan).',
    pkey: 'aturan', input: 'Intensitas piksel / histogram (atau indeks spektral)',
    masalah: 'Memisahkan objek dari latar secara otomatis',
    kelebihan: 'Sangat cepat, sederhana, tanpa label',
    kelemahan: 'Gagal pada pencahayaan tidak rata, histogram tidak bimodal, objek bertekstur',
    turunan: 'Ambang adaptif, ambang berbasis optimasi metaheuristik, clustering',
    relevansi: 'Binarisasi peta probabilitas keluaran CNN (mis. 0,5); pembuat pseudo-label awal',
    baseline: ['Ya, baseline klasik bila masih relevan (Otsu / ambang berbasis indeks)', 2],
    contohR: 'OCR, peta air (NDWI)',
    detail: [
      ['Intuisi', 'Objek lebih terang (atau lebih gelap) dari latar, jadi cukup tarik satu garis batas nilai.'],
      ['Cara kerja', 'Hitung histogram intensitas → pilih ambang T → piksel > T diberi label 1, sisanya 0. Multi-level memakai beberapa ambang T1 < T2 < … untuk banyak kelas.'],
      ['Algoritma penting', 'Manual (T dipilih manusia); global (satu T untuk seluruh citra); **Otsu** (memilih T yang memaksimalkan varians antar-kelas, artinya dua kelompok sejauh mungkin terpisah); multi-level Otsu/Kapur (entropi); adaptif/lokal **Niblack** dan **Sauvola** (T dihitung dari rata-rata dan simpangan baku jendela sekitar piksel).'],
      ['Analogi', 'Menyaring pasir dengan ayakan; butir lebih besar dari lubang tertahan.'],
      ['Kondisi yang sesuai', 'Kontras tinggi, histogram bimodal (dua puncak), pencahayaan merata.'],
      ['Kondisi kurang sesuai', 'Bayangan, pencahayaan tidak rata (pakai adaptif), objek bertekstur atau kelas yang intensitasnya tumpang tindih.'],
      ['Hubungan dengan metode modern', 'Keluaran CNN berupa peta probabilitas tetap di-*threshold* (umumnya 0,5); Otsu sering dipakai untuk membuat pseudo-label awal pada metode weakly-supervised.']
    ],
    f1: ['Tidak', 'Tidak', 'Rendah (adaptif: Sedang)', 'Rendah', 'Sangat rendah'], lin: ['OTSU', 'ADAPT']
  },
  {
    id: 2, short: 'Edge', nama: 'Edge-based segmentation', group: 'klasik', rumpun: 1, eras: [1, 2],
    periode: '1963–1990-an',
    metode: 'Roberts, Prewitt, Sobel, LoG, Canny',
    pengusul: 'Roberts 1963; Prewitt 1970; Sobel & Feldman 1968; Marr & Hildreth 1980; Canny 1986',
    gagasan: 'Batas objek = perubahan intensitas tajam',
    asumsi: 'Batas objek bersesuaian dengan perubahan intensitas yang tajam (gradien tinggi) dan dapat dibedakan dari noise.',
    pkey: 'aturan', input: 'Gradien intensitas citra',
    masalah: 'Menemukan batas tanpa memikirkan isi',
    kelebihan: 'Batas tajam, ringan',
    kelemahan: 'Tepi putus-putus, sensitif noise, tidak menghasilkan daerah tertutup',
    turunan: 'Active contour, watershed pada gradien, deteksi tepi terpelajar (HED 2015)',
    relevansi: 'Loss batas (boundary loss), cabang deteksi tepi pada jaringan dua-tugas',
    baseline: ['Umumnya bukan baseline; dipakai sebagai komponen (boundary loss, cabang tepi)', 0],
    contohR: 'garis pantai, retakan',
    detail: [
      ['Intuisi', 'Batas objek ada di tempat intensitas berubah tajam.'],
      ['Cara kerja', 'Hitung turunan (gradien) citra dengan kernel konvolusi kecil → besar gradien tinggi = calon tepi → sambungkan tepi menjadi batas.'],
      ['Algoritma penting', '**Roberts** (kernel 2×2 diagonal, sangat sensitif noise); **Prewitt** dan **Sobel** (kernel 3×3, Sobel memberi bobot lebih ke piksel tengah sehingga lebih halus); **LoG/Marr-Hildreth** (haluskan dengan Gaussian lalu cari zero-crossing Laplacian); **Canny** (Gaussian → gradien → *non-maximum suppression* untuk menipiskan tepi → *hysteresis thresholding* dengan dua ambang untuk menyambung tepi).'],
      ['Analogi', 'Meraba meja dalam gelap; tepi meja terasa sebagai "undakan".'],
      ['Kondisi yang sesuai', 'Objek berbatas tegas, kebutuhan garis tipis.'],
      ['Kondisi kurang sesuai', 'Noise tinggi, batas kabur, kebutuhan daerah tertutup.'],
      ['Hubungan dengan metode modern', 'Lapisan pertama CNN secara alami mempelajari filter mirip Sobel/Gabor; deteksi tepi terpelajar (HED, Xie & Tu 2015) dan *boundary loss* memperbaiki batas pada model deep.']
    ],
    f1: ['Tidak', 'Tidak', 'Rendah (Canny: Sedang)', 'Rendah', 'Sangat rendah'], lin: ['SOBEL', 'CANNY']
  },
  {
    id: 3, short: 'Region', nama: 'Region-based segmentation', group: 'klasik', rumpun: 1, eras: [1, 2],
    periode: '1970–1990-an',
    metode: 'Region growing, split & merge, watershed, marker-controlled watershed',
    pengusul: 'Brice & Fennema 1970; Horowitz & Pavlidis 1974; Beucher & Lantuéjoul 1979; Meyer & Beucher 1990',
    gagasan: 'Piksel bertetangga yang mirip dihimpun menjadi daerah',
    asumsi: 'Piksel yang bertetangga dan mirip termasuk daerah yang sama (homogenitas daerah); titik awal (seed/marker) dapat ditentukan.',
    pkey: 'aturan', input: 'Intensitas + keterhubungan spasial; seed atau marker',
    masalah: 'Menghasilkan daerah tertutup yang tidak dijamin oleh deteksi tepi',
    kelebihan: 'Daerah utuh, memakai informasi spasial',
    kelemahan: 'Bergantung seed, over/under-segmentation, sensitif noise',
    turunan: 'Graph-based, superpixel, watershed dengan marker dari CNN',
    relevansi: 'Pasca-proses instance (memisahkan objek yang berdempet)',
    baseline: ['Umumnya bukan baseline; dipakai sebagai pasca-proses instance', 0],
    contohR: 'pemisahan sel, tajuk pohon',
    detail: [
      ['Intuisi', 'Bukan mencari batas, tetapi mengumpulkan piksel yang mirip menjadi satu daerah.'],
      ['Cara kerja', 'Region growing: mulai dari *seed*, tambahkan tetangga yang mirip sampai berhenti. Split & merge: bagi citra menjadi empat terus-menerus bila tidak seragam, lalu gabungkan tetangga yang serupa. Watershed: anggap besar gradien sebagai permukaan topografi, "tuangkan air" dari lembah; garis pertemuan air = batas.'],
      ['Algoritma penting', 'Seeded region growing (Adams & Bischof 1994), split & merge (quadtree), watershed (Vincent & Soille 1991), **marker-controlled watershed** (air hanya boleh berasal dari penanda yang ditentukan, sehingga over-segmentation berkurang).'],
      ['Analogi', 'Tinta yang menetes dan menyebar di kertas sampai bertemu jenis kertas berbeda; watershed = banjir yang mengisi lembah-lembah.'],
      ['Kondisi yang sesuai', 'Objek homogen, objek berdempet yang harus dipisah.'],
      ['Kondisi kurang sesuai', 'Citra bertekstur kompleks, noise tinggi tanpa pra-pemrosesan.'],
      ['Hubungan dengan metode modern', 'CNN memprediksi peta jarak/marker, lalu watershed memisahkan instance.']
    ],
    f1: ['Tidak (seed/marker)', 'Tidak', 'Rendah–Sedang', 'Sedang', 'Rendah'], lin: ['WS', 'MWS']
  },
  {
    id: 4, short: 'Clustering', nama: 'Clustering-based segmentation', group: 'energi', rumpun: 2, eras: [3],
    periode: '1967–2002',
    metode: 'K-Means, Fuzzy C-Means, Mean Shift, GMM-EM',
    pengusul: 'MacQueen 1967; Bezdek 1981; Comaniciu & Meer 2002; Dempster et al. 1977',
    gagasan: 'Piksel dikelompokkan di ruang fitur (warna, posisi)',
    asumsi: 'Piksel satu segmen berdekatan di ruang fitur (warna, posisi); jumlah klaster dapat ditentukan (kecuali Mean Shift); kemiripan fitur mewakili kesamaan bagian.',
    pkey: 'unsup', input: 'Vektor fitur piksel (warna, posisi)',
    masalah: 'Segmentasi multi-kelas tanpa label',
    kelebihan: 'Tanpa label, mudah diterapkan, FCM menangani batas kabur',
    kelemahan: 'Harus menentukan K, abai konteks spasial, klaster tidak bermakna semantik',
    turunan: 'FCM spasial, superpixel SLIC (K-Means lokal), clustering fitur deep',
    relevansi: 'Segmentasi unsupervised modern = clustering fitur DINO/ViT',
    baseline: ['Umumnya bukan baseline; dasar segmentasi unsupervised (clustering fitur)', 0],
    contohR: 'tutupan lahan cepat, MRI otak',
    detail: [
      ['Intuisi', 'Piksel diperlakukan sebagai titik di ruang fitur (mis. R, G, B, x, y); titik yang berdekatan dikelompokkan.'],
      ['Cara kerja', '**K-Means**: pilih K pusat → setiap piksel masuk ke pusat terdekat → perbarui pusat → ulangi. **FCM**: setiap piksel punya derajat keanggotaan di semua klaster (mis. 0,7 kelas A, 0,3 kelas B). **Mean Shift**: tiap titik "mendaki" ke puncak kepadatan terdekat; jumlah klaster muncul sendiri. **GMM**: setiap klaster = distribusi Gaussian, parameter diestimasi dengan EM.'],
      ['Analogi', 'Memilah kelereng campur menurut warna tanpa diberi tahu nama warnanya.'],
      ['Kondisi yang sesuai', 'Eksplorasi awal tanpa label, kelas yang terpisah jelas secara spektral/warna.'],
      ['Kondisi kurang sesuai', 'Kelas yang secara semantik berbeda tapi warnanya mirip, noise (K-Means mengabaikan tetangga).'],
      ['Hubungan dengan metode modern', 'Segmentasi unsupervised modern (STEGO, CutLER) pada intinya mengelompokkan fitur ViT self-supervised; SLIC adalah K-Means yang dibatasi lokal.']
    ],
    f1: ['Tidak', 'Tidak', 'Rendah–Sedang (FCM spasial lebih baik)', 'Sedang', 'Rendah–Sedang'], lin: ['KM']
  },
  {
    id: 5, short: 'Graph', nama: 'Graph-based segmentation', group: 'energi', rumpun: 2, eras: [3],
    periode: '1971–2004',
    metode: 'Min-cut, Normalized Cut, Graph Cut, Felzenszwalb, GrabCut',
    pengusul: 'Zahn 1971; Wu & Leahy 1993; Shi & Malik 2000; Boykov & Jolly 2001; Rother et al. 2004',
    gagasan: 'Piksel = simpul, kemiripan = bobot sisi; segmentasi = memotong sisi termurah',
    asumsi: 'Kemiripan antarpiksel dapat dinyatakan sebagai bobot sisi graph; batas segmen terletak pada sambungan berbobot terlemah.',
    pkey: 'optimasi', input: 'Graph piksel berbobot kemiripan; seed atau kotak dari pengguna',
    masalah: 'Menggabungkan kemiripan lokal dengan keputusan global',
    kelebihan: 'Landasan matematis kuat, optimum global (kasus biner)',
    kelemahan: 'Komputasi berat (N-Cut), perlu seed/inisialisasi, bias ukuran',
    turunan: 'CRF/MRF, proposal objek (Selective Search), GNN',
    relevansi: 'Interaktif (GrabCut → SAM), penghalusan berbasis graph',
    baseline: ['Umumnya bukan baseline; leluhur segmentasi interaktif dan penghalusan', 0],
    contohR: 'ekstraksi objek interaktif',
    detail: [
      ['Intuisi', 'Citra = jaringan; setiap piksel adalah simpul, tetangga terhubung dengan bobot kemiripan. Segmentasi = memutus sambungan yang paling lemah.'],
      ['Cara kerja', '**Min-cut**: cari potongan dengan total bobot terkecil (cenderung memotong kelompok kecil). **Normalized Cut**: biaya potongan dibagi total keterhubungan tiap kelompok sehingga potongan kecil tidak disukai; diselesaikan sebagai masalah nilai eigen. **Graph Cut (Boykov-Jolly)**: pengguna menandai seed objek dan latar, lalu algoritma max-flow mencari potongan optimal global. **GrabCut**: Graph Cut + GMM warna, cukup dengan kotak.'],
      ['Analogi', 'Memisahkan dua kelompok pertemanan di media sosial dengan memutus pertemanan paling sedikit.'],
      ['Kondisi yang sesuai', 'Segmentasi interaktif, objek tunggal, kebutuhan dasar matematis yang kuat.'],
      ['Kondisi kurang sesuai', 'Citra sangat besar (N-Cut mahal), segmentasi semantik banyak kelas tanpa pembelajaran.'],
      ['Hubungan dengan metode modern', 'CRF pada DeepLab adalah model graph; konsep interaktif GrabCut adalah leluhur langsung dari *promptable segmentation* SAM.']
    ],
    f1: ['Tidak (seed interaktif)', 'Tidak', 'Sedang', 'Tinggi (matematis)', 'Sedang–Tinggi'], lin: ['GC', 'GRAB']
  },
  {
    id: 6, short: 'Active contour & variational', nama: 'Active contour dan variational methods', group: 'energi', rumpun: 2, eras: [2, 3],
    periode: '1988–2001',
    metode: 'Snake, level set, geodesic AC, Mumford-Shah, Chan-Vese',
    pengusul: 'Kass et al. 1988; Osher & Sethian 1988; Caselles et al. 1997; Mumford & Shah 1989; Chan & Vese 2001',
    gagasan: 'Kurva bergerak meminimalkan energi (kehalusan + kecocokan data)',
    asumsi: 'Batas objek mulus dan tertutup, dapat ditemukan dengan meminimalkan energi (kehalusan + kecocokan data); inisialisasi kurva cukup dekat dengan objek.',
    pkey: 'optimasi', input: 'Citra + kurva/kontur awal (inisialisasi)',
    masalah: 'Batas mulus, tertutup, sub-piksel',
    kelebihan: 'Batas halus, bisa memasukkan prior bentuk, Chan-Vese tidak butuh tepi',
    kelemahan: 'Sensitif inisialisasi, lambat, parameter banyak',
    turunan: 'Deep active contour, level-set loss',
    relevansi: 'Loss berbasis kontur/level set pada CNN; konsep energi menjadi cikal bakal fungsi loss',
    baseline: ['Umumnya bukan baseline; diwarisi sebagai loss berbasis kontur', 0],
    contohR: 'tumor, ventrikel jantung',
    detail: [
      ['Intuisi', 'Letakkan karet gelang di sekitar objek, lalu biarkan ia menyusut atau mengembang sampai menempel ke batas.'],
      ['Cara kerja', 'Kurva didefinisikan dengan energi = energi internal (kurva harus halus) + energi eksternal (kurva tertarik ke tepi atau ke daerah homogen). Kurva bergerak menurunkan energi. **Level set**: kurva disimpan sebagai garis nol dari fungsi 2D, sehingga bisa membelah atau menyatu. **Mumford-Shah**: citra didekati dengan fungsi halus per daerah + panjang batas minimal. **Chan-Vese**: kasus sederhana Mumford-Shah, membandingkan rata-rata intensitas dalam dan luar kurva, tidak butuh tepi tajam.'],
      ['Analogi', 'Karet gelang yang mengerut membungkus benda; atau tetesan minyak yang menyebar sampai bertemu dinding.'],
      ['Kondisi yang sesuai', 'Objek tunggal berbatas lembut, citra dengan noise, kebutuhan batas mulus.'],
      ['Kondisi kurang sesuai', 'Banyak kelas semantik, butuh kecepatan, inisialisasi buruk.'],
      ['Hubungan dengan metode modern', '*Level-set loss* dan *active contour loss* dipakai sebagai fungsi kerugian tambahan pada CNN; konsep energi = cikal bakal fungsi loss.']
    ],
    f1: ['Tidak (inisialisasi)', 'Tidak', 'Sedang–Tinggi', 'Tinggi (kalkulus variasi)', 'Sedang–Tinggi'], lin: ['SNAKE']
  },
  {
    id: 7, short: 'Morphological', nama: 'Morphological segmentation', group: 'klasik', rumpun: 1, eras: [1],
    periode: '1964–1990-an',
    metode: 'Erosi, dilasi, opening, closing, skeleton, watershed morfologis',
    pengusul: 'Matheron & Serra (1960-an); Serra 1982; Zhang & Suen 1984',
    gagasan: 'Bentuk diproses dengan elemen penstruktur',
    asumsi: 'Bentuk objek dapat diperbaiki atau dipisahkan dengan elemen penstruktur yang ukurannya sesuai dengan skala objek; tidak memerlukan makna kelas.',
    pkey: 'aturan', input: 'Mask biner/berlabel + elemen penstruktur',
    masalah: 'Membersihkan noise biner, memisahkan/menyambung objek',
    kelebihan: 'Cepat, intuitif, menjaga bentuk',
    kelemahan: 'Bergantung ukuran/bentuk elemen penstruktur, tidak tahu semantik',
    turunan: 'Watershed, morfologi graf, deep morphological layer',
    relevansi: 'Pasca-proses wajib pada hampir semua pipeline (hapus pulau kecil, isi lubang)',
    baseline: ['Bukan baseline; pasca-proses pada hampir semua pipeline', 0],
    contohR: 'skeleton struktur memanjang',
    detail: [
      ['Intuisi', 'Mengubah bentuk objek dengan "stempel" kecil (elemen penstruktur).'],
      ['Cara kerja', '**Erosi** mengikis tepi (objek mengecil, titik kecil hilang); **dilasi** menebalkan (lubang tertutup); **opening** = erosi lalu dilasi (hapus noise kecil); **closing** = dilasi lalu erosi (tutup celah); **skeletonization** menipiskan objek hingga tinggal kerangka 1 piksel; watershed morfologis memakai gradien morfologis.'],
      ['Analogi', 'Amplas (erosi) dan dempul (dilasi) pada kayu.'],
      ['Kondisi yang sesuai', 'Pasca-proses mask biner, struktur memanjang, memisahkan objek yang bersinggungan.'],
      ['Kondisi kurang sesuai', 'Sebagai segmentasi utama pada citra kompleks; objek dengan ukuran sangat bervariasi.'],
      ['Hubungan dengan metode modern', 'Hampir semua pipeline deep learning memakai opening/closing untuk merapikan hasil; skeleton dipakai mengukur konektivitas struktur (metrik APLS, clDice).']
    ],
    f1: ['Tidak', 'Tidak', 'Sedang (sebagai pembersih)', 'Rendah', 'Sangat rendah'], lin: []
  },
  {
    id: 8, short: 'Superpixel', nama: 'Superpixel-based segmentation', group: 'energi', rumpun: 2, eras: [4],
    periode: '2003–2012',
    metode: 'SLIC, SEEDS, ERS, Quickshift, Turbopixels',
    pengusul: 'Ren & Malik 2003; Achanta et al. 2012; Van den Bergh et al. 2012; Liu et al. 2011',
    gagasan: 'Piksel dikelompokkan menjadi potongan kecil seragam yang menempel batas',
    asumsi: 'Piksel lokal yang seragam dapat dikelompokkan tanpa melintasi batas objek; superpixel adalah unit antara, bukan hasil akhir.',
    pkey: 'optimasi', input: 'Warna (ruang Lab) + posisi piksel',
    masalah: 'Mengurangi jutaan piksel menjadi ribuan unit bermakna',
    kelebihan: 'Mempercepat proses berikutnya, batas terjaga',
    kelemahan: 'Bukan segmentasi akhir, jumlah superpixel harus ditentukan',
    turunan: 'OBIA (object-based image analysis), superpixel + CNN/GNN',
    relevansi: 'Pseudo-label pada weak/semi-supervised; token pada ViT berbasis superpixel',
    baseline: ['Bukan baseline; representasi menengah dan sumber pseudo-label', 0],
    contohR: 'analisis citra berbasis objek',
    detail: [
      ['Intuisi', 'Sebelum memberi label, kelompokkan piksel menjadi "butir" kecil yang seragam dan menempel ke batas.'],
      ['Cara kerja', '**SLIC**: K-Means dalam ruang warna Lab + posisi, tetapi pencarian dibatasi jendela lokal sehingga cepat. **SEEDS**: mulai dari grid lalu menggeser piksel/blok batas secara hill-climbing. **ERS**: memilih sisi graph yang memaksimalkan entropi random walk.'],
      ['Analogi', 'Mozaik ubin; gambar disusun dari ubin kecil yang warnanya seragam.'],
      ['Kondisi yang sesuai', 'Citra resolusi tinggi, sebagai unit untuk klasifier atau anotasi cepat.'],
      ['Kondisi kurang sesuai', 'Sebagai hasil akhir; objek sangat tipis yang lebih kecil dari superpixel.'],
      ['Hubungan dengan metode modern', 'Dasar OBIA; dipakai menghasilkan pseudo-label pada weak/semi-supervised; ide "token" pada ViT mirip superpixel tetapi berbentuk kotak tetap.']
    ],
    f1: ['Tidak', 'Tidak', 'Sedang', 'Sedang', 'Rendah'], lin: ['SLIC']
  },
  {
    id: 9, short: 'Feature-based ML klasik', nama: 'Feature-based / machine learning klasik', group: 'ml', rumpun: 3, eras: [2, 4],
    periode: '1990-an–2014',
    metode: 'Fitur warna/tekstur (GLCM, Gabor, LBP), SVM, Random Forest, MRF, CRF',
    pengusul: 'Haralick 1973; Cortes & Vapnik 1995; Breiman 2001; Lafferty et al. 2001; Shotton et al. 2006; Krähenbühl & Koltun 2011',
    gagasan: 'Ekstraksi fitur manual → klasifier per piksel/superpixel → CRF untuk konteks',
    asumsi: 'Kelas dapat dibedakan oleh fitur rancangan manusia (warna, tekstur, bentuk) yang dipelajari dari contoh berlabel; piksel bertetangga yang mirip cenderung satu kelas (MRF/CRF).',
    pkey: 'supfit', input: 'Fitur rancangan (warna, tekstur, bentuk) per piksel/superpixel + label',
    masalah: 'Memberi makna kelas (semantik)',
    kelebihan: 'Data sedikit cukup, dapat ditafsirkan',
    kelemahan: 'Fitur dirancang manusia, sulit untuk adegan kompleks',
    turunan: 'CNN (fitur dipelajari)',
    relevansi: 'Baseline data kecil; CRF sebagai pasca-proses',
    baseline: ['Ya, baseline untuk data latih kecil (Random Forest)', 2],
    contohR: 'tutupan lahan (Random Forest)',
    detail: [
      ['Intuisi', 'Manusia merancang "ciri" (warna, tekstur, bentuk), mesin belajar memetakan ciri itu ke kelas dari contoh berlabel.'],
      ['Cara kerja', '(1) Ekstraksi fitur per piksel/superpixel: statistik warna, tekstur GLCM (Haralick), filter Gabor, LBP, texton; (2) klasifier: **SVM** (mencari batas pemisah dengan margin terbesar), **Random Forest** (voting banyak pohon keputusan); (3) **MRF/CRF**: memperhalus label dengan memperhitungkan tetangga, mis. dua piksel bertetangga dengan warna mirip cenderung satu kelas. Fully-connected CRF menghubungkan semua pasangan piksel secara efisien.'],
      ['Algoritma penting', 'TextonBoost (Shotton et al. 2006), Semantic Texton Forests (2008), fully-connected CRF (2011).'],
      ['Analogi', 'Dokter yang mendiagnosis dengan daftar periksa gejala yang ia susun sendiri.'],
      ['Kondisi yang sesuai', 'Data latih sedikit, fitur spektral kuat, kebutuhan interpretabilitas.'],
      ['Kondisi kurang sesuai', 'Adegan kompleks dengan banyak kelas, objek yang dikenali dari bentuk/konteks.'],
      ['Hubungan dengan metode modern', '"Label → belajar" adalah fondasi supervised learning; CRF dipakai di DeepLab v1–v2; Random Forest masih baseline umum untuk data kecil.']
    ],
    f1: ['Ya (sedikit)', 'Tidak', 'Sedang', 'Sedang', 'Rendah–Sedang'], lin: ['MRF', 'DCRF']
  },
  {
    id: 10, short: 'CNN-based', nama: 'CNN-based semantic segmentation', group: 'dl', rumpun: 4, eras: [5],
    periode: '2015–2019',
    metode: 'FCN, SegNet, U-Net, DeepLab v1–v3+, PSPNet, HRNet',
    pengusul: 'Long et al. 2015; Badrinarayanan et al. 2017; Chen et al. 2015–2018; Zhao et al. 2017; Sun et al. 2019',
    gagasan: 'Jaringan konvolusi end-to-end memetakan citra → peta label',
    asumsi: 'Fitur yang relevan dapat dipelajari langsung dari data berlabel piksel dalam jumlah cukup; konteks dibangun bertahap dari lokal ke global.',
    pkey: 'supdeep', input: 'Citra mentah + label tingkat piksel',
    masalah: 'Fitur otomatis dan prediksi padat',
    kelebihan: 'Akurasi melonjak, end-to-end',
    kelemahan: 'Butuh banyak label piksel, receptive field terbatas, generalisasi lemah lintas domain',
    turunan: 'Varian U-Net, Transformer, hybrid',
    relevansi: 'Baseline wajib (DeepLab v3+, HRNet) di hampir semua paper',
    baseline: ['Ya, baseline wajib (DeepLab v3+, HRNet)', 2],
    contohR: 'adegan perkotaan (Cityscapes)',
    detail: [
      ['Intuisi', 'Biarkan jaringan belajar sendiri fitur apa yang penting, dari garis sederhana di lapisan awal hingga bagian objek di lapisan dalam.'],
      ['Cara kerja', '**FCN** mengganti lapisan *fully connected* pada CNN klasifikasi dengan konvolusi sehingga keluarannya peta, lalu di-*upsample*. **SegNet** menyimpan indeks pooling untuk upsampling yang presisi. **DeepLab** memakai *atrous/dilated convolution* (konvolusi berlubang yang memperluas pandangan tanpa menambah parameter), ASPP (beberapa laju dilasi paralel), dan CRF; v3+ menambah decoder. **PSPNet** menambah *pyramid pooling* untuk konteks global. **HRNet** mempertahankan cabang resolusi tinggi sepanjang jaringan.'],
      ['Analogi', 'Murid yang belajar mengenali benda dengan melihat ribuan contoh, bukan dari definisi.'],
      ['Kondisi yang sesuai', 'Dataset berlabel cukup besar, kelas semantik jelas, kebutuhan akurasi tinggi.'],
      ['Kondisi kurang sesuai', 'Label sangat sedikit, domain uji berbeda jauh dari domain latih, perangkat sangat terbatas.'],
      ['Hubungan dengan metode modern', 'DeepLab v3+ dan HRNet tetap menjadi baseline standar; konsep encoder-decoder, skip connection, dan konteks multi-skala diwarisi Transformer dan foundation model.']
    ],
    f1: ['Ya (banyak)', 'Ya', 'Tinggi', 'Tinggi', 'Tinggi (GPU)'], lin: ['FCN', 'DL']
  },
  {
    id: 11, short: 'U-Net family', nama: 'U-Net family', group: 'dl', rumpun: 4, eras: [5, 6],
    periode: '2015–kini',
    metode: 'U-Net, 3D U-Net, ResUNet, Attention U-Net, UNet++, UNet 3+, nnU-Net, TransUNet, Swin-Unet, UNETR',
    pengusul: 'Ronneberger et al. 2015; Zhang et al. 2018; Oktay et al. 2018; Zhou et al. 2018; Huang et al. 2020; Isensee et al. 2021',
    gagasan: 'Encoder-decoder simetris dengan skip connection',
    asumsi: 'Decoder membutuhkan detail resolusi tinggi dari encoder agar batas tajam; struktur encoder-decoder tetap efektif dengan data latih sedikit.',
    pkey: 'supdeep', input: 'Citra mentah (2D/3D) + mask; data latih sedikit–menengah',
    masalah: 'Akurasi batas tinggi dengan data latih sedikit',
    kelebihan: 'Bekerja baik pada data kecil, mudah dimodifikasi',
    kelemahan: 'Konteks global terbatas, skip connection "naif"',
    turunan: 'Hybrid Transformer, Mamba-UNet',
    relevansi: 'Kerangka paling banyak dimodifikasi; nnU-Net = baseline kuat',
    baseline: ['Ya (U-Net; nnU-Net sebagai baseline kuat)', 2],
    contohR: 'organ/tumor, retakan',
    detail: [
      ['Intuisi', 'Bentuk "U": sisi kiri merangkum citra (encoder), sisi kanan membangun kembali (decoder), dan jembatan horizontal (skip connection) membawa detail agar batas tetap tajam.'],
      ['Cara kerja', 'Encoder = konvolusi + pooling berulang; decoder = upsampling + konvolusi; tiap level decoder digabung (*concatenate*) dengan feature map encoder sejajar.'],
      ['Mengapa U-Net banyak berkembang', '(1) Bekerja baik dengan data sedikit (lahir dari citra biomedis dengan puluhan gambar latih); (2) strukturnya modular, sehingga tiap komponen mudah diganti: blok residual (ResUNet), gerbang perhatian di skip (Attention U-Net), skip bersarang (UNet++), skip lintas skala penuh (UNet 3+), encoder Transformer (TransUNet, UNETR), atau seluruhnya Swin (Swin-Unet); (3) kode sederhana dan terbuka; (4) nnU-Net (2021) menunjukkan U-Net yang dikonfigurasi baik sering mengalahkan varian rumit.'],
      ['Analogi', 'Menyalin peta: buat sketsa kasar (encoder), lalu perbaiki detailnya sambil melihat foto aslinya (skip).'],
      ['Kondisi yang sesuai', 'Data kecil hingga menengah, objek tipis, kebutuhan batas tajam.'],
      ['Kondisi kurang sesuai', 'Adegan dengan relasi jarak jauh yang penting tanpa tambahan konteks global.'],
      ['Hubungan dengan metode modern', 'Kerangka decoder pada banyak hybrid dan bahkan model difusi; kajian metodologis biasanya memodifikasi salah satu komponen U-Net, sehingga penting mengetahui varian mana yang sudah diuji.']
    ],
    f1: ['Ya (sedang)', 'Sedang', 'Tinggi', 'Sedang', 'Sedang–Tinggi'], lin: ['UNET', 'VAR', 'NNU']
  },
  {
    id: 12, short: 'Transformer-based', nama: 'Transformer-based segmentation', group: 'dl', rumpun: 4, eras: [6],
    periode: '2020–kini',
    metode: 'ViT, SETR, Swin, SegFormer, MaskFormer, Mask2Former',
    pengusul: 'Dosovitskiy et al. 2021; Zheng et al. 2021; Liu et al. 2021; Xie et al. 2021; Cheng et al. 2021–2022',
    gagasan: 'Citra dipotong menjadi token; self-attention menghubungkan semua token',
    asumsi: 'Relasi jarak jauh antar-patch penting untuk keputusan per piksel; tersedia data atau pretraining yang cukup karena bias lokal bawaan lemah.',
    pkey: 'supdeep', input: 'Patch/token citra + data latih besar atau pretraining',
    masalah: 'Konteks global dan relasi jarak jauh',
    kelebihan: 'Konteks global, skalabel, satu arsitektur untuk semantic/instance/panoptic',
    kelemahan: 'Haus data, komputasi kuadratik, detail lokal lemah',
    turunan: 'Hybrid, foundation model',
    relevansi: 'Backbone utama SOTA dan foundation model',
    baseline: ['Ya (SegFormer atau berbasis Swin)', 2],
    contohR: 'adegan perkotaan, ADE20K',
    detail: [
      ['Intuisi', 'Potong citra menjadi kepingan (patch), anggap tiap keping sebagai "kata", lalu biarkan semua keping saling memperhatikan sejak awal.'],
      ['Cara kerja', '**ViT** membagi citra menjadi patch 16×16 dan memprosesnya dengan self-attention. **SETR** memakai ViT murni sebagai encoder segmentasi. **Swin** membatasi attention dalam jendela lokal yang bergeser (*shifted window*) dan membuat hierarki seperti CNN sehingga efisien. **SegFormer** memakai encoder Transformer hierarkis ringan + decoder MLP sederhana. **MaskFormer/Mask2Former** mengubah cara pandang: bukan mengklasifikasi tiap piksel, tetapi memprediksi sekumpulan mask + kelasnya (*mask classification*), sehingga satu arsitektur menangani semantic, instance, dan panoptic.'],
      ['Perbedaan dengan CNN', 'CNN melihat lokal lalu melebar bertahap; Transformer melihat global sejak lapisan pertama tetapi kurang punya bias lokal bawaan sehingga butuh data lebih banyak.'],
      ['Analogi', 'CNN = membaca dengan kaca pembesar yang digeser; Transformer = membaca seluruh halaman sekaligus dan menghubungkan kata yang berjauhan.'],
      ['Kondisi yang sesuai', 'Dataset besar, adegan kompleks, relasi jarak jauh.'],
      ['Kondisi kurang sesuai', 'Data sangat kecil tanpa pretraining, perangkat edge, citra resolusi sangat tinggi tanpa strategi efisiensi.'],
      ['Hubungan dengan metode modern', 'Encoder SAM adalah ViT; Mask2Former menjadi kerangka dasar banyak model universal.']
    ],
    f1: ['Ya (banyak)', 'Ya, sangat', 'Tinggi', 'Tinggi', 'Tinggi'], lin: ['VIT', 'SWIN', 'SEG', 'M2F']
  },
  {
    id: 13, short: 'Hybrid CNN-Transformer', nama: 'Hybrid CNN-Transformer segmentation', group: 'dl', rumpun: 4, eras: [6],
    periode: '2021–kini',
    metode: 'TransUNet, TransFuse, UNETR, Swin UNETR, CoTr, MedT',
    pengusul: 'Chen et al. 2021; Zhang et al. 2021; Hatamizadeh et al. 2022; Xie et al. 2021; Valanarasu et al. 2021',
    gagasan: 'CNN untuk detail lokal + Transformer untuk konteks global',
    asumsi: 'Detail lokal (CNN) dan konteks global (Transformer) saling melengkapi, terutama ketika data hanya berukuran menengah.',
    pkey: 'supdeep', input: 'Citra mentah; fitur CNN + token Transformer',
    masalah: 'Kelemahan masing-masing pihak',
    kelebihan: 'Seimbang lokal-global, efektif pada data menengah',
    kelemahan: 'Arsitektur berat, banyak desain ad hoc, klaim peningkatan sering kecil vs nnU-Net',
    turunan: 'Mamba/state-space hybrid, adapter pada foundation model',
    relevansi: 'Kerangka dominan pada data menengah',
    baseline: ['Ya, sebagai pembanding (TransUNet, Swin UNETR)', 1],
    contohR: 'CT/MRI multi-organ, bangunan',
    detail: [
      ['Intuisi', 'Gabungkan "mata dekat" CNN (detail tepi, tekstur) dengan "mata jauh" Transformer (konteks keseluruhan).'],
      ['Mengapa muncul', 'Transformer murni lemah pada detail dan haus data; CNN murni kurang konteks global. Ketika data sering terbatas, hybrid menjadi kompromi.'],
      ['Cara kerja', 'Pola umum: (a) CNN encoder → Transformer di bottleneck → decoder U-Net (TransUNet); (b) Transformer encoder + decoder CNN (UNETR, Swin UNETR); (c) dua cabang paralel CNN dan Transformer yang difusikan (TransFuse); (d) attention dalam blok konvolusi (CoTr, MedT).'],
      ['Analogi', 'Tim survei: satu orang mengukur detail di lapangan, satu lagi melihat dari drone.'],
      ['Kondisi yang sesuai', 'Data volumetrik/3D, data menengah.'],
      ['Kondisi kurang sesuai', 'Bila nnU-Net atau DeepLab v3+ sudah cukup; peningkatan hybrid sering kecil dan perlu uji statistik.'],
      ['Hubungan dengan metode modern', 'Varian 2024–2026 mengganti Transformer dengan state-space model (Mamba: U-Mamba, VM-UNet) untuk efisiensi; adapter pada foundation model juga berpola hybrid.']
    ],
    f1: ['Ya', 'Sedang–Tinggi', 'Tinggi', 'Tinggi', 'Tinggi'], lin: ['HYB']
  },
  {
    id: 14, short: 'Foundation model', nama: 'Foundation model-based segmentation', group: 'fm', rumpun: 4, eras: [7],
    periode: '2023–kini',
    metode: 'SAM, HQ-SAM, FastSAM, MobileSAM, MedSAM, Grounded-SAM, SAM 2, SAM 3',
    pengusul: 'Kirillov et al. 2023; Ke et al. 2023; Zhao et al. 2023; Ma et al. 2024; Ren et al. 2024; Ravi et al. 2024; Carion et al. 2025',
    gagasan: 'Model sangat besar dilatih pada miliaran mask; menerima prompt',
    asumsi: 'Representasi yang dipelajari dari data sangat besar dapat digeneralisasi ke citra baru hanya dengan prompt atau adaptasi ringan.',
    pkey: 'prompt', input: 'Citra + prompt (titik, kotak, mask kasar, teks)',
    masalah: 'Model harus dilatih ulang untuk tiap dataset',
    kelebihan: 'Zero-shot, interaktif, anotasi jauh lebih cepat',
    kelemahan: 'Mask tanpa kelas (SAM 1/2), lemah di domain khusus, berat',
    turunan: 'Adaptasi efisien (adapter, LoRA), versi ringan, prompt teks',
    relevansi: 'Paradigma baru: anotasi berbantuan, adaptasi ringan model umum',
    baseline: ['Ya (SAM zero-shot dan versi fine-tuned)', 2],
    contohR: 'anotasi data berbantuan',
    detail: [
      ['Intuisi', 'Satu model sangat besar yang sudah "melihat" segala macam objek, cukup diberi petunjuk untuk memotong apa pun.'],
      ['Cara kerja', 'Cara kerja SAM: image encoder ViT besar (dijalankan sekali per citra) + prompt encoder (titik, kotak, mask) + mask decoder ringan. Dilatih pada SA-1B (sekitar 11 juta citra, 1,1 miliar mask) yang dibangun dengan *data engine* (model membantu anotator, anotasi melatih model lagi).'],
      ['Algoritma / turunan penting', '**HQ-SAM** (mask lebih rapi pada batas tipis); **FastSAM** (berbasis YOLOv8-seg, jauh lebih cepat); **MobileSAM** (encoder ringan); **MedSAM** (fine-tuning pada lebih dari satu juta pasangan citra-mask medis); **Grounded-SAM** (Grounding DINO mengubah teks menjadi kotak, lalu SAM membuat mask); **SAM 2** (video dengan memori); **SAM 3** (prompt frasa teks atau contoh citra → semua instance konsep beserta identitasnya).'],
      ['Perubahan paradigma', 'Dari "kumpulkan label → latih model khusus dataset" menjadi "ambil model umum → beri prompt atau adaptasi ringan". Anotasi juga berubah: manusia mengoreksi mask, bukan menggambar dari nol.'],
      ['Analogi', 'Dari menjahit baju sendiri untuk setiap acara menjadi membeli baju jadi lalu sedikit dipermak.'],
      ['Kondisi yang sesuai', 'Anotasi cepat, objek umum, interaksi manusia, data label sedikit.'],
      ['Kondisi kurang sesuai', 'Domain sangat khusus tanpa adaptasi; SAM 1/2 tidak memberi kelas; kebutuhan real-time pada perangkat lemah.'],
      ['Hubungan dengan metode modern', 'Inilah garis depan; banyak riset kini berupa *adaptasi efisien* (adapter, LoRA, prompt learning) foundation model ke domain tertentu.']
    ],
    f1: ['Tidak untuk zero-shot; sedikit untuk adaptasi', 'Tidak bagi pengguna (sudah dilatih)', 'Tinggi pada objek umum', 'Sedang (dipakai) / Tinggi (dimodifikasi)', 'Tinggi (FastSAM/MobileSAM: Sedang)'], lin: ['SAM', 'SAMV', 'SAM2', 'SAM3']
  },
  {
    id: 15, short: 'Semi / weak / unsupervised', nama: 'Semi-supervised, weakly-supervised, unsupervised segmentation', group: 'strategi', rumpun: 5, eras: [6, 7],
    periode: '2015–kini',
    metode: 'Mean Teacher, CPS, UniMatch; CAM, BoxSup, ScribbleSup; IIC, STEGO, CutLER',
    pengusul: 'Tarvainen & Valpola 2017; Chen et al. 2021; Yang et al. 2023; Zhou et al. 2016; Dai et al. 2015; Lin et al. 2016; Ji et al. 2019; Hamilton et al. 2022; Wang et al. 2023',
    gagasan: 'Belajar dari sedikit label, label kasar, atau tanpa label',
    asumsi: 'Data tanpa label atau label kasar tetap membawa informasi yang dapat dimanfaatkan (konsistensi prediksi, pseudo-label, struktur fitur).',
    pkey: 'hemat', input: 'Sedikit label penuh, label lemah (tag, kotak, scribble, titik), atau tanpa label',
    masalah: 'Label piksel sangat mahal',
    kelebihan: 'Hemat anotasi',
    kelemahan: 'Akurasi di bawah supervised penuh, pseudo-label bising',
    turunan: 'Gabungan dengan foundation model (SAM sebagai pembuat pseudo-label)',
    relevansi: 'Sangat relevan ketika label langka',
    baseline: ['Ya, bila kajian hemat label (mis. UniMatch)', 1],
    contohR: 'data berlabel langka',
    detail: [
      ['Alasan muncul', 'Melabeli satu citra Cityscapes secara rinci dilaporkan memakan sekitar 1,5 jam (Cordts et al. 2016); label pada sebagian bidang butuh ahli. Maka muncul cara belajar dengan label lebih sedikit atau lebih murah.'],
      ['Perbedaan ketiga jenis', {
        head: ['Jenis', 'Label yang dipakai', 'Ide utama', 'Contoh'],
        rows: [
          ['Semi-supervised', 'Sedikit citra berlabel penuh + banyak citra tanpa label', 'Model membuat pseudo-label pada data tanpa label; prediksi harus konsisten di bawah gangguan (augmentasi)', 'Mean Teacher, Cross Pseudo Supervision (CPS), FixMatch, UniMatch'],
          ['Weakly-supervised', 'Label kasar: tag kelas per citra, kotak, coretan (scribble), titik', 'Ubah label lemah menjadi mask: peta aktivasi kelas (CAM), lalu diperluas', 'CAM, BoxSup, ScribbleSup, SEC, IRNet; kini kotak → SAM → mask'],
          ['Unsupervised', 'Tidak ada label', 'Kelompokkan fitur atau maksimalkan informasi bersama', 'IIC, PiCIE, STEGO, CutLER']
        ]
      }],
      ['Analogi', 'Semi = belajar dari beberapa soal yang ada kunci jawabannya lalu mengerjakan sisanya sendiri; weak = guru hanya memberi petunjuk "di gambar ini ada kucing"; unsupervised = memilah sendiri tanpa guru.'],
      ['Kondisi yang sesuai', 'Label mahal atau butuh ahli.'],
      ['Kondisi kurang sesuai', 'Bila label penuh tersedia cukup; kebutuhan akurasi batas sangat tinggi.'],
      ['Hubungan dengan metode modern', 'SAM menjadi alat pembuat pseudo-label; self-supervised (DINO, MAE) menjadi pretraining standar.']
    ],
    f1: ['Sedikit / kasar / tidak', 'Ya (data tanpa label)', 'Sedang', 'Tinggi', 'Tinggi'], lin: ['UNSUP']
  },
  {
    id: 16, short: 'Domain adaptation & generalization', nama: 'Domain adaptation dan domain generalization', group: 'strategi', rumpun: 5, eras: [5, 6],
    periode: '2016–kini',
    metode: 'FCNs in the wild, CyCADA, AdaptSegNet, ADVENT, DAFormer, HRDA, MIC; IBN-Net, RobustNet',
    pengusul: 'Hoffman et al. 2016, 2018; Tsai et al. 2018; Vu et al. 2019; Hoyer et al. 2022–2023; Pan et al. 2018; Choi et al. 2021',
    gagasan: 'Menyelaraskan distribusi sumber-target, atau melatih agar invarian domain',
    asumsi: 'Terdapat pergeseran distribusi antara data latih dan uji yang dapat dikurangi melalui penyelarasan fitur/gaya, self-training, atau pelatihan yang invarian domain.',
    pkey: 'domain', input: 'Data sumber berlabel + data target (biasanya tanpa label)',
    masalah: 'Model gagal saat pindah sensor, lokasi, cuaca, atau alat akuisisi',
    kelebihan: 'Mengurangi kebutuhan label di domain baru',
    kelemahan: 'Pelatihan rumit, tidak stabil, asumsi domain target tersedia (UDA)',
    turunan: 'Source-free DA, test-time adaptation, foundation model',
    relevansi: 'Isu inti penerapan nyata lintas kondisi akuisisi',
    baseline: ['Ya, bila kajian lintas domain (DAFormer/HRDA; source-only sebagai batas bawah)', 1],
    contohR: 'sintetis (GTA5) → nyata (Cityscapes)',
    detail: [
      ['Mengapa model gagal saat pindah domain', 'Model belajar pola statistik data latih (warna, tekstur, sudut pencahayaan, sensor, protokol akuisisi). Di kondisi lain distribusinya bergeser, sehingga fitur yang dulu bermakna menjadi menyesatkan.'],
      ['Domain adaptation (DA)', 'Data target tersedia (biasanya tanpa label, *unsupervised DA*). Cara: menyelaraskan fitur secara adversarial (AdaptSegNet, ADVENT), menerjemahkan gaya citra sumber ke target (CyCADA), atau *self-training* dengan pseudo-label (DAFormer, HRDA, MIC).'],
      ['Domain generalization (DG)', 'Data target sama sekali tidak terlihat saat latih. Cara: normalisasi yang menghapus gaya (IBN-Net, RobustNet), augmentasi gaya/acak domain, pelatihan multi-sumber.'],
      ['Analogi', 'DA = atlet yang berlatih sebentar di stadion lawan sebelum bertanding; DG = atlet yang dilatih di banyak medan agar siap di stadion mana pun.'],
      ['Kondisi yang sesuai', 'Penerapan lintas lokasi, lintas sensor, lintas alat, sintetis → nyata.'],
      ['Kondisi kurang sesuai', 'Bila domain latih dan uji sama; bila ada cukup label di domain target (fine-tuning biasa lebih sederhana).'],
      ['Hubungan dengan metode modern', '*Source-free DA* dan *test-time adaptation* berkembang karena data sumber sering tidak boleh dibagi; foundation model dianggap lebih tahan domain, tetapi bukti pada domain khusus masih bercampur (celah riset).']
    ],
    f1: ['Label di sumber; target sering tanpa label', 'Ya', 'Tinggi lintas domain (tujuannya)', 'Tinggi', 'Tinggi'], lin: []
  }
];
const FAM = Object.fromEntries(FAMILIES.map((f) => [f.id, f]));
const MODERN_FAMS = new Set([10, 11, 12, 13, 14, 15, 16]);
const MODERN_STAGES = new Set(['F', 'G', 'H', 'I']);
const MODERN_ERAS = new Set([5, 6, 7]);

const SIMPLE_LABELS = new Set([
  'Intuisi', 'Asumsi dasar', 'Alasan muncul', 'Mengapa muncul', 'Mengapa model gagal saat pindah domain',
  'Analogi', 'Kondisi yang sesuai', 'Kondisi kurang sesuai', 'Perubahan paradigma'
]);

/* ---------------------------------------------------------------------
   3. PETA BESAR
   --------------------------------------------------------------------- */
const RUMPUN = [
  {
    id: 'r1', no: 1, group: 'klasik', nama: 'Klasik berbasis aturan piksel',
    ciri: ['tanpa label', 'tanpa pelatihan'], q: 'Bagian mana yang mirip?',
    prinsip: 'Keputusan diambil dari aturan langsung pada nilai piksel, gradien, kemiripan tetangga, atau operasi bentuk.',
    subs: [
      { f: 1, label: 'Threshold', alg: ['manual', 'global', 'Otsu', 'multi-level', 'adaptif (Niblack, Sauvola)'] },
      { f: 2, label: 'Edge', alg: ['Roberts', 'Prewitt', 'Sobel', 'LoG (Marr-Hildreth)', 'Canny'] },
      { f: 3, label: 'Region', alg: ['region growing', 'split & merge', 'watershed', 'marker-controlled watershed'] },
      { f: 7, label: 'Morphological', alg: ['erosi', 'dilasi', 'opening', 'closing', 'skeletonization', 'watershed morfologis'] }
    ],
    stages: ['A', 'B', 'C'], eras: [1, 2]
  },
  {
    id: 'r2', no: 2, group: 'energi', nama: 'Klasik berbasis optimasi / energi',
    ciri: ['tanpa label', 'ada fungsi tujuan'], q: 'Bagian mana yang mirip?',
    prinsip: 'Segmentasi dirumuskan sebagai optimasi: pengelompokan di ruang fitur, pemotongan graph berbiaya minimum, atau kurva yang meminimalkan energi.',
    subs: [
      { f: 4, label: 'Clustering', alg: ['K-Means', 'Fuzzy C-Means', 'Mean Shift', 'Gaussian Mixture Model (EM)'] },
      { f: 5, label: 'Graph', alg: ['min-cut', 'Graph Cut (Boykov-Jolly)', 'Normalized Cut', 'Felzenszwalb', 'GrabCut'] },
      { f: 6, label: 'Active contour / variational', alg: ['snake', 'level set', 'geodesic AC', 'Mumford-Shah', 'Chan-Vese'] },
      { f: 8, label: 'Superpixel', note: 'representasi menengah', alg: ['SLIC', 'SEEDS', 'ERS', 'Quickshift', 'Turbopixels'] }
    ],
    stages: ['D'], eras: [2, 3, 4]
  },
  {
    id: 'r3', no: 3, group: 'ml', nama: 'Feature-based / machine learning klasik',
    ciri: ['butuh label', 'fitur dirancang manusia'], q: 'Bagian ini apa?',
    prinsip: 'Fitur dirancang manusia, klasifier belajar dari contoh berlabel, model konteks memperhalus label antar-tetangga.',
    subs: [
      { f: 9, label: 'Fitur', alg: ['warna', 'tekstur (GLCM, Gabor, LBP)', 'bentuk', 'filter bank/texton'] },
      { f: 9, label: 'Klasifier', alg: ['SVM', 'Random Forest', 'Boosting'] },
      { f: 9, label: 'Model konteks', alg: ['MRF', 'CRF', 'fully-connected CRF'] }
    ],
    stages: ['E'], eras: [2, 4]
  },
  {
    id: 'r4', no: 4, group: 'dl', nama: 'Deep learning',
    ciri: ['butuh label', 'fitur dipelajari sendiri'], q: 'Bagian ini apa?',
    prinsip: 'Fitur dipelajari end-to-end dari data; arsitektur berkembang dari CNN encoder-decoder ke attention/Transformer hingga model besar yang dapat diberi prompt.',
    subs: [
      { f: 10, label: 'CNN-based segmentation', alg: ['FCN', 'SegNet', 'DeepLab v1-v3+', 'PSPNet', 'HRNet'] },
      { f: 11, label: 'U-Net family', alg: ['U-Net', '3D U-Net', 'ResUNet', 'Attention U-Net', 'UNet++', 'UNet 3+', 'nnU-Net'] },
      { f: 12, label: 'Transformer-based segmentation', alg: ['ViT', 'SETR', 'Swin', 'SegFormer', 'MaskFormer', 'Mask2Former'] },
      { f: 13, label: 'Hybrid CNN-Transformer', alg: ['TransUNet', 'Swin-Unet', 'UNETR', 'Swin UNETR', 'TransFuse'] },
      { f: 14, label: 'Foundation model-based segmentation', highlight: true, alg: ['SAM', 'HQ-SAM', 'FastSAM', 'MedSAM', 'Grounded-SAM', 'SAM 2', 'SAM 3'] }
    ],
    stages: ['F', 'G', 'H'], eras: [5, 6, 7]
  },
  {
    id: 'r5', no: 5, group: 'strategi', nama: 'Strategi pelatihan & generalisasi',
    ciri: ['melintang di atas rumpun 4'], q: 'Bagaimana melatih bila label mahal atau data berubah?',
    prinsip: 'Bukan arsitektur, melainkan cara melatih model agar hemat label atau tahan perpindahan domain; dapat "dipasang" pada arsitektur mana pun di rumpun 4.',
    subs: [
      { f: 15, label: 'Semi / weak / unsupervised segmentation', alg: ['semi-supervised', 'weakly-supervised', 'unsupervised / self-supervised'] },
      { f: 16, label: 'Domain adaptation / generalization', alg: ['domain adaptation (UDA)', 'domain generalization (DG)'] }
    ],
    stages: ['I'], eras: [5, 6, 7]
  }
];

const TASK_DIMS = [
  { label: 'biner', g: 0 }, { label: 'semantic', g: 1 }, { label: 'instance', g: 2 },
  { label: 'panoptic', g: 3 }, { label: 'interaktif / promptable', g: 4 }
];

/* ---------------------------------------------------------------------
   4. TIMELINE
   --------------------------------------------------------------------- */
const TIMELINE_RAW = [
  [1, '1960-an', 'Morfologi matematis', 'G. Matheron & J. Serra, Fontainebleau (sekitar 1964; perlu verifikasi tahun pasti)', 'Bentuk dianalisis dengan "elemen penstruktur"'],
  [1, '1963', 'Operator Roberts', 'L. G. Roberts, tesis MIT 1963 (terbit 1965)', 'Tepi = perubahan intensitas tajam'],
  [1, '1967', 'Medial axis / skeleton', 'H. Blum 1967', 'Bentuk diwakili kerangka tengahnya'],
  [1, '1968 / 1970', 'Sobel; Prewitt', 'I. Sobel & G. Feldman, presentasi SAIL 1968 (tidak terbit resmi); J. Prewitt 1970', 'Gradien dengan perataan agar tahan noise'],
  [1, '1970', 'Region growing', 'Brice & Fennema 1970', 'Dari tepi ke daerah: piksel serupa digabung'],
  [1, '1974–1976', 'Split & merge', 'Horowitz & Pavlidis 1974/1976', 'Pembagian hierarkis (quadtree)'],
  [1, '1979', 'Metode Otsu', 'N. Otsu, IEEE Trans. SMC 1979', 'Ambang dipilih otomatis secara statistik'],
  [1, '1979', 'Watershed', 'Beucher & Lantuéjoul 1979', 'Citra dilihat sebagai topografi'],
  [2, '1980', 'Laplacian of Gaussian', 'Marr & Hildreth 1980', 'Tepi multi-skala, zero-crossing'],
  [2, '1984', 'MRF untuk citra', 'Geman & Geman 1984', 'Label bertetangga saling mempengaruhi (probabilistik)'],
  [2, '1986', 'Canny', 'J. Canny, IEEE TPAMI 1986', 'Detektor tepi optimal berdasarkan kriteria formal'],
  [2, '1986 / 2000', 'Ambang adaptif', 'Niblack 1986; Sauvola & Pietikäinen 2000', 'Ambang berbeda tiap wilayah'],
  [2, '1988', 'Snake; level set', 'Kass, Witkin & Terzopoulos 1988; Osher & Sethian 1988', 'Kontur sebagai kurva yang meminimalkan energi'],
  [2, '1989', 'Mumford-Shah', 'Mumford & Shah 1989', 'Segmentasi = optimasi fungsional global'],
  [2, '1990–1991', 'Marker-controlled watershed; algoritma watershed cepat', 'Meyer & Beucher 1990; Vincent & Soille 1991', 'Mengatasi over-segmentation watershed'],
  [3, '1967–1981', 'K-Means; FCM', 'MacQueen 1967 (Lloyd 1957/1982); Dunn 1973, Bezdek 1981', 'Segmentasi sebagai pengelompokan fitur'],
  [3, '1977', 'EM untuk GMM', 'Dempster, Laird & Rubin 1977', 'Klaster probabilistik'],
  [3, '1993–2000', 'Min-cut; Normalized Cut', 'Wu & Leahy 1993; Shi & Malik (CVPR 1997, TPAMI 2000)', 'Piksel = simpul graph, segmentasi = memotong graph'],
  [3, '2001', 'Chan-Vese; Graph Cut interaktif', 'Chan & Vese 2001; Boykov & Jolly 2001', 'Kontur tanpa tepi; optimum global dengan seed pengguna'],
  [3, '2002', 'Mean Shift', 'Comaniciu & Meer 2002 (akar: Fukunaga & Hostetler 1975)', 'Klaster tanpa menentukan jumlah K'],
  [3, '2004', 'Felzenszwalb; GrabCut', 'Felzenszwalb & Huttenlocher 2004; Rother, Kolmogorov & Blake 2004', 'Segmentasi graph cepat; interaktif dengan kotak'],
  [4, '2001–2006', 'CRF; TextonBoost', 'Lafferty et al. 2001; Shotton et al. 2006', 'Fitur rancangan + klasifier + konteks'],
  [4, '2003', 'Istilah superpixel', 'Ren & Malik 2003', 'Unit dasar bukan piksel, tapi kelompok piksel'],
  [4, '2008', 'Semantic texton forests', 'Shotton, Johnson & Cipolla 2008', 'Random Forest untuk label piksel'],
  [4, '2011', 'Fully-connected CRF; ERS', 'Krähenbühl & Koltun 2011; Liu et al. 2011', 'Penghalusan batas; superpixel berbasis entropi'],
  [4, '2012', 'SLIC; SEEDS', 'Achanta et al. 2012; Van den Bergh et al. 2012', 'Superpixel cepat dan rapi'],
  [5, '2012', 'AlexNet menang ImageNet', 'Krizhevsky, Sutskever & Hinton 2012', 'Fitur dipelajari, bukan dirancang'],
  [5, '2015', 'FCN; U-Net; SegNet (arXiv); DeepLab v1', 'Long, Shelhamer & Darrell; Ronneberger et al.; Badrinarayanan et al.; Chen et al.', 'Prediksi padat end-to-end; encoder-decoder'],
  [5, '2016', '3D U-Net; V-Net; dilated conv', 'Çiçek et al.; Milletari et al.; Yu & Koltun', 'Volumetrik; receptive field besar'],
  [5, '2017', 'PSPNet; DeepLab v2/v3; Mask R-CNN', 'Zhao et al.; Chen et al.; He et al.', 'Konteks multi-skala; instance segmentation'],
  [5, '2018', 'DeepLab v3+; Attention U-Net; UNet++; ResUNet; AdaptSegNet', 'Chen et al.; Oktay et al.; Zhou et al.; Zhang et al.; Tsai et al.', 'Varian U-Net; adaptasi domain adversarial'],
  [5, '2019', 'HRNet; panoptic segmentation', 'Sun et al.; Kirillov et al.', 'Resolusi tinggi sepanjang jaringan; tugas terpadu'],
  [6, '2020–2021', 'ViT; SETR; Swin; SegFormer; MaskFormer; TransUNet; Swin-Unet', 'Dosovitskiy et al.; Zheng et al.; Liu et al.; Xie et al.; Cheng et al.; Chen et al.; Cao et al.', 'Global context melalui self-attention'],
  [6, '2021', 'nnU-Net; DINO', 'Isensee et al. (Nature Methods); Caron et al.', 'Konfigurasi otomatis; fitur self-supervised'],
  [6, '2022', 'Mask2Former; UNETR; Swin UNETR; DAFormer; STEGO', 'Cheng et al.; Hatamizadeh et al.; Hoyer et al.; Hamilton et al.', 'Satu arsitektur untuk semua tugas; DA dan unsupervised berbasis Transformer'],
  [7, '2023', 'SAM (SA-1B); HQ-SAM; FastSAM; MobileSAM; Grounding DINO; UniMatch', 'Kirillov et al.; Ke et al.; Zhao et al.; Zhang et al.; Liu et al.; Yang et al.', 'Promptable segmentation, zero-shot'],
  [7, '2024', 'MedSAM; Grounded-SAM; SAM 2; U-Mamba', 'Ma et al. (Nature Communications); Ren et al.; Ravi et al.; Ma, Li & Wang', 'Adaptasi domain medis; teks → mask; video; state-space model'],
  [7, 'Nov 2025', 'SAM 3 (Promptable Concept Segmentation)', 'Carion et al., Meta, arXiv 2511.16719', 'Satu frasa teks → semua instance konsep di citra dan video'],
  [7, '2026', 'Tren berjalan: adaptasi efisien foundation model (adapter, LoRA), model multimodal, segmentasi 3D/video', 'Belum ada paper tunggal yang mapan (perlu verifikasi literatur terbaru)', 'Dari "melatih model" ke "menyesuaikan model besar"']
];
function parseYear(s) {
  if (/^Nov/.test(s)) return 2025.85;
  const m = String(s).match(/\d{4}/);
  let y = m ? +m[0] : 1960;
  if (/-an$/.test(s)) y += 2;
  return y;
}
const TIMELINE = TIMELINE_RAW.map((r, i) => ({ idx: i, era: r[0], th: r[1], m: r[2], t: r[3], i: r[4], yr: parseYear(r[1]) }));
TIMELINE[37].links = [['SAM 3 (arXiv 2511.16719)', 'https://arxiv.org/abs/2511.16719']];
const TL_SORTED = TIMELINE.slice().sort((a, b) => a.yr - b.yr || a.idx - b.idx);

/* ---------------------------------------------------------------------
   5. EVOLUSI PARADIGMA — 9 TAHAP
   --------------------------------------------------------------------- */
const STAGES = [
  { id: 'A', no: 1, nama: 'Intensity-based', sub: 'Berbasis intensitas', contoh: 'Threshold global, Otsu, ambang adaptif', group: 'klasik', era: 'Klasik', fams: [1],
    inn: null, out: 'gagal saat pencahayaan tidak rata dan histogram tidak bimodal',
    solusi: 'Piksel di atas ambang T = objek; ambang dipilih otomatis secara statistik (Otsu) atau per wilayah (ambang adaptif).' },
  { id: 'B', no: 2, nama: 'Boundary-based', sub: 'Berbasis batas', contoh: 'Roberts, Sobel, LoG, Canny', group: 'klasik', era: 'Klasik', fams: [2],
    inn: 'gagal saat pencahayaan tidak rata dan histogram tidak bimodal', out: 'tepi putus-putus, tidak menghasilkan daerah tertutup',
    solusi: 'Batas objek = perubahan intensitas tajam: gradien dihitung dengan kernel konvolusi, lalu tepi disambung menjadi batas.' },
  { id: 'C', no: 3, nama: 'Region-based', sub: 'Berbasis daerah', contoh: 'Region growing, split & merge, watershed, morfologi', group: 'klasik', era: 'Klasik', fams: [3, 7],
    inn: 'tepi putus-putus, tidak menghasilkan daerah tertutup', out: 'bergantung seed, over/under-segmentation, sensitif noise',
    solusi: 'Piksel bertetangga yang mirip dihimpun menjadi daerah tertutup; operasi morfologi merapikan bentuk dengan elemen penstruktur.' },
  { id: 'D', no: 4, nama: 'Clustering / graph / energy-based', sub: 'Berbasis pengelompokan, graph, dan energi', contoh: 'K-Means, Normalized Cut, Graph Cut, snake, level set, Chan-Vese, SLIC', group: 'energi', era: 'Klasik', fams: [4, 5, 6, 8],
    inn: 'bergantung seed, over-segmentation; perlu batas mulus dan prior bentuk', out: 'tidak tahu makna kelas',
    solusi: 'Segmentasi dirumuskan sebagai optimasi: pengelompokan di ruang fitur, pemotongan graph berbiaya minimum (kemiripan lokal + keputusan global), atau kurva yang meminimalkan energi (kehalusan + kecocokan data).' },
  { id: 'E', no: 5, nama: 'Feature-based ML', sub: 'Machine learning dengan fitur rancangan', contoh: 'fitur manual + SVM/RF + CRF', group: 'ml', era: 'ML klasik', fams: [9],
    inn: 'tidak tahu makna kelas', out: 'fitur dirancang manusia terbatas',
    solusi: 'Ekstraksi fitur manual → klasifier per piksel/superpixel → CRF untuk konteks; label kelas dipelajari dari contoh berlabel.' },
  { id: 'F', no: 6, nama: 'CNN encoder-decoder', sub: 'Fitur dipelajari end-to-end', contoh: 'FCN, SegNet, U-Net, DeepLab, HRNet', group: 'dl', era: 'Deep learning', fams: [10, 11],
    inn: 'fitur dirancang manusia terbatas', out: 'konteks global terbatas',
    solusi: 'Jaringan konvolusi end-to-end memetakan citra → peta label: encoder merangkum, decoder mengembalikan resolusi, skip connection menjaga detail.' },
  { id: 'G', no: 7, nama: 'Attention / Transformer', sub: 'Konteks global lewat self-attention', contoh: 'ViT, SETR, Swin, SegFormer, Mask2Former, TransUNet', group: 'dl', era: 'Deep learning', fams: [12, 13],
    inn: 'konteks global terbatas', out: 'harus dilatih ulang per dataset',
    solusi: 'Citra dipotong menjadi token; self-attention menghubungkan semua token. Hybrid memadukan CNN untuk detail lokal dengan Transformer untuk konteks global.' },
  { id: 'H', no: 8, nama: 'Promptable / foundation model', sub: 'Model umum yang diberi prompt', contoh: 'SAM, HQ-SAM, MedSAM, SAM 2, SAM 3', group: 'fm', era: 'Deep learning', fams: [14],
    inn: 'harus dilatih ulang per dataset', out: 'label mahal, domain berubah; lemah di domain khusus',
    solusi: 'Model sangat besar dilatih pada miliaran mask dan menerima prompt: zero-shot, interaktif, adaptasi ringan.' },
  { id: 'I', no: 9, nama: 'Label-efficient / generalization strategy', sub: 'Strategi hemat label & generalisasi', contoh: 'semi/weak/unsupervised, domain adaptation/generalization', group: 'strategi', era: 'Lapisan lintas generasi', fams: [15, 16],
    inn: 'label mahal, domain berubah', out: 'Dipasang kembali pada arsitektur CNN dan Transformer/hybrid sebagai lapisan lintas generasi.',
    solusi: 'Belajar dari sedikit label, label kasar, atau tanpa label; menyelaraskan distribusi sumber-target atau melatih agar invarian domain.' }
];
const STAGE = Object.fromEntries(STAGES.map((s) => [s.id, s]));
const STAGE_ORDER = STAGES.map((s) => s.id);
const famStage = (fid) => STAGES.find((s) => s.fams.includes(fid));

/* ---------------------------------------------------------------------
   6. SILSILAH (I4) & KUADRAN (I5)
   --------------------------------------------------------------------- */
const LIN_NODES = {
  OTSU: ['Otsu 1979', 'klasik'], ADAPT: ['Ambang adaptif Niblack, Sauvola', 'klasik'], PROB: ['Binarisasi peta probabilitas CNN', 'dl'],
  SOBEL: ['Sobel, Prewitt', 'klasik'], CANNY: ['Canny 1986', 'klasik'], HED: ['Deteksi tepi terpelajar HED 2015', 'dl'], CONV: ['Filter konvolusi lapisan awal CNN', 'dl'],
  WS: ['Watershed 1979', 'klasik'], MWS: ['Watershed bermarker 1990', 'klasik'], DLWS: ['CNN + watershed untuk instance', 'dl'],
  KM: ['K-Means', 'energi'], SLIC: ['SLIC 2012', 'energi'], UNSUP: ['Clustering fitur ViT STEGO, CutLER', 'strategi'],
  GC: ['Graph Cut 2001', 'energi'], GRAB: ['GrabCut 2004', 'energi'], SAM: ['SAM 2023 promptable', 'fm'],
  MRF: ['MRF, CRF', 'ml'], DCRF: ['Fully connected CRF 2011', 'ml'], DL: ['DeepLab v1-v2', 'dl'],
  SNAKE: ['Snake, level set', 'energi'], LOSS: ['Level-set / contour loss', 'dl'],
  FCN: ['FCN 2015', 'dl'], UNET: ['U-Net 2015', 'dl'], VAR: ['ResUNet, Attention U-Net, UNet++, UNet 3+', 'dl'], NNU: ['nnU-Net 2021', 'dl'],
  VIT: ['ViT 2021', 'dl'], SWIN: ['Swin 2021', 'dl'], SEG: ['SETR, SegFormer', 'dl'], M2F: ['Mask2Former 2022', 'dl'],
  HYB: ['TransUNet, Swin-Unet, UNETR', 'dl'], SAMV: ['HQ-SAM, FastSAM, MedSAM, Grounded-SAM', 'fm'], SAM2: ['SAM 2 2024', 'fm'], SAM3: ['SAM 3 2025', 'fm']
};
const LIN_EDGES = [
  ['OTSU', 'ADAPT'], ['OTSU', 'PROB'], ['SOBEL', 'CANNY'], ['CANNY', 'HED'], ['SOBEL', 'CONV'],
  ['WS', 'MWS'], ['MWS', 'DLWS'], ['KM', 'SLIC'], ['KM', 'UNSUP'], ['GC', 'GRAB'], ['GRAB', 'SAM'],
  ['MRF', 'DCRF'], ['DCRF', 'DL'], ['SNAKE', 'LOSS'], ['FCN', 'DL'], ['FCN', 'UNET'],
  ['UNET', 'VAR'], ['UNET', 'NNU'], ['VIT', 'SWIN'], ['VIT', 'SEG'], ['SWIN', 'M2F'],
  ['UNET', 'HYB'], ['VIT', 'HYB'], ['VIT', 'SAM'], ['SAM', 'SAMV'], ['SAM', 'SAM2'], ['SAM2', 'SAM3']
];
const LIN_KIDS = {};
const LIN_PARENTS = {};
Object.keys(LIN_NODES).forEach((k) => { LIN_KIDS[k] = []; LIN_PARENTS[k] = []; });
LIN_EDGES.forEach(([a, b]) => { LIN_KIDS[a].push(b); LIN_PARENTS[b].push(a); });
const LIN_ROOTS = Object.keys(LIN_NODES).filter((k) => LIN_PARENTS[k].length === 0);

const QUAD_POINTS = [
  { n: 'Threshold', x: 0.05, y: 0.08, g: 'klasik', f: 1 },
  { n: 'Edge', x: 0.08, y: 0.1, g: 'klasik', f: 2 },
  { n: 'Watershed', x: 0.12, y: 0.15, g: 'klasik', f: 3 },
  { n: 'K-Means', x: 0.1, y: 0.22, g: 'energi', f: 4 },
  { n: 'Graph Cut', x: 0.2, y: 0.25, g: 'energi', f: 5 },
  { n: 'Chan-Vese', x: 0.15, y: 0.2, g: 'energi', f: 6 },
  { n: 'Random Forest', x: 0.4, y: 0.45, g: 'ml', f: 9 },
  { n: 'U-Net', x: 0.65, y: 0.7, g: 'dl', f: 11 },
  { n: 'DeepLab', x: 0.78, y: 0.75, g: 'dl', f: 10 },
  { n: 'Mask2Former', x: 0.9, y: 0.88, g: 'dl', f: 12 },
  { n: 'Semi-supervised', x: 0.42, y: 0.68, g: 'strategi', f: 15 },
  { n: 'SAM 3', x: 0.15, y: 0.85, g: 'fm', f: 14 }
];

/* ---------------------------------------------------------------------
   7. PERBANDINGAN METODOLOGIS
   --------------------------------------------------------------------- */
function rankF1(t) {
  const s = t.toLowerCase();
  if (s.startsWith('sangat rendah')) return 0;
  if (s.startsWith('tidak')) return 0;
  if (s.startsWith('sedikit')) return 1;
  if (s.startsWith('label di sumber')) return 2;
  if (s.startsWith('rendah–sedang')) return 1.5;
  if (s.startsWith('rendah')) return 1;
  if (s.startsWith('sedang–tinggi')) return 2.5;
  if (s.startsWith('sedang')) return 2;
  if (s.startsWith('tinggi')) return 3;
  if (s.startsWith('ya, sangat')) return 3.5;
  if (s.startsWith('ya (banyak)')) return 3;
  if (s.startsWith('ya (sedang)')) return 2;
  if (s.startsWith('ya (sedikit)')) return 1;
  if (s.startsWith('ya')) return 3;
  return 1.5;
}
const heatClass = (r) => 'h' + Math.min(4, Math.round(r));
const F1_COLS = ['Butuh label', 'Butuh data besar', 'Ketahanan noise', 'Kompleksitas konsep', 'Kebutuhan komputasi'];

const CMP_COLS = [
  { k: 'label', h: 'Butuh label', grp: 'karakter', get: (f) => f.f1[0], rank: (f) => rankF1(f.f1[0]), heat: true },
  { k: 'paradigma', h: 'Paradigma pembelajaran', grp: 'karakter', get: (f) => PARADIGMS[f.pkey] },
  { k: 'input', h: 'Jenis input utama', grp: 'karakter', get: (f) => f.input },
  { k: 'asumsi', h: 'Asumsi dasar', grp: 'karakter', get: (f) => f.asumsi, wide: true },
  { k: 'kekuatan', h: 'Kekuatan utama', grp: 'evaluasi', get: (f) => f.kelebihan },
  { k: 'kelemahan', h: 'Kelemahan utama', grp: 'evaluasi', get: (f) => f.kelemahan },
  { k: 'komputasi', h: 'Kompleksitas komputasi', grp: 'evaluasi', get: (f) => f.f1[4], rank: (f) => rankF1(f.f1[4]), heat: true },
  { k: 'baseline', h: 'Cocok sebagai baseline?', grp: 'evaluasi', get: (f) => f.baseline[0], rank: (f) => f.baseline[1], base: true },
  { k: 'relevansi', h: 'Relevansi terhadap metode modern', grp: 'evaluasi', get: (f) => f.relevansi },
  { k: 'contoh', h: 'Contoh aplikasi (ringkas)', grp: 'contoh', get: (f) => f.contohR, muted: true }
];
const CMP_GROUPS = [['karakter', 'Karakter metodologis'], ['evaluasi', 'Kekuatan & keterbatasan'], ['contoh', 'Contoh aplikasi']];

/* ---------------------------------------------------------------------
   8. IMPLIKASI METODOLOGIS
   --------------------------------------------------------------------- */
const IMP_AXES = [
  { t: 'Keluarga arsitektur', d: 'rumpun 1–4: aturan, optimasi, fitur rancangan, fitur dipelajari', g: 'dl' },
  { t: 'Strategi pelatihan', d: 'rumpun 5: hemat label, adaptasi & generalisasi domain', g: 'strategi' },
  { t: 'Dimensi tugas', d: 'biner, semantic, instance, panoptic, promptable', g: 'ml' }
];
const IMP_TABS = [
  ['baca', 'Membaca evolusi metode'], ['banding', 'Membandingkan keluarga metode'],
  ['baseline', 'Memilih baseline metodologis'], ['gap', 'Memahami gap metodologis'], ['tempat', 'Menempatkan metode baru']
];
const IMP_READ = [
  'Mulai dari **masalah**: setiap keluarga lahir karena keluarga sebelumnya gagal pada satu masalah spesifik. Kolom "kelemahan" di satu keluarga umumnya menjadi "masalah yang diselesaikan" oleh keluarga berikutnya.',
  'Kenali **sumber informasi** yang dipakai: nilai satu piksel → batas dan daerah → struktur global → fitur yang dipelajari → model umum yang diberi prompt.',
  'Bedakan **pertanyaan yang dijawab**: rumpun 1–2 menjawab "bagian mana yang mirip?", rumpun 3–4 menjawab "bagian ini apa?", rumpun 5 menjawab "bagaimana melatih bila label mahal atau data berubah?".',
  'Susun **narasi sebab-akibat**, bukan daftar: "metode X dipakai karena…, gagal pada…, sehingga Y…". Narasi sebab-akibat lebih kuat daripada daftar.'
];
const IMP_COMPARE_DIMS = [
  ['Kebutuhan label', 'tanpa label, label lemah, sedikit, atau banyak label piksel'],
  ['Paradigma pembelajaran', 'aturan, optimasi, unsupervised, supervised, pra-latih + prompt, adaptasi'],
  ['Jenis input utama', 'intensitas, gradien, vektor fitur, graph, kontur awal, citra mentah, prompt'],
  ['Asumsi dasar', 'kondisi yang harus benar agar metode bekerja'],
  ['Masalah yang diselesaikan', 'kelemahan generasi sebelumnya yang dijawab'],
  ['Kekuatan & keterbatasan', 'apa yang dimenangkan dan dikorbankan'],
  ['Kebutuhan data & komputasi', 'skala data latih dan beban komputasi'],
  ['Ketahanan noise', 'kepekaan terhadap gangguan pada citra'],
  ['Relevansi modern', 'bagaimana idenya masih hidup di metode baru']
];
const IMP_BASE = [
  { g: 'klasik', label: 'Klasik', note: 'bila masih dipakai pada jenis data tersebut', text: 'Otsu / ambang berbasis indeks, atau Random Forest.' },
  { g: 'dl', label: 'CNN', text: 'U-Net dan DeepLab v3+ (hampir selalu diperlukan); nnU-Net sebagai baseline kuat; HRNet untuk citra resolusi tinggi.' },
  { g: 'dl', label: 'Transformer / hybrid', text: 'SegFormer atau berbasis Swin; TransUNet / Swin UNETR.' },
  { g: 'fm', label: 'Foundation model', text: 'SAM zero-shot dan versi fine-tuned (mis. MedSAM).' },
  { g: 'strategi', label: 'Hemat label / lintas domain', text: 'Bila kajian hemat label: metode semi-supervised terbaru (mis. UniMatch). Bila kajian lintas domain: DAFormer/HRDA, dengan source-only sebagai batas bawah.' }
];
const IMP_GAPS = [
  ['Celah metode', 'Keluarga terbaru mana yang belum diuji serius pada jenis data atau tugas tertentu?', 'Foundation model (mis. SAM 3, adaptasi LoRA) belum dievaluasi sistematis pada kondisi data tertentu'],
  ['Celah data', 'Apakah tersedia data yang mewakili kondisi akuisisi atau sensor yang dikaji?', 'Dataset publik didominasi kondisi tertentu sehingga kondisi lain kurang terwakili'],
  ['Celah generalisasi', 'Apakah metode diuji lintas kondisi akuisisi atau sensor?', 'Banyak paper hanya melaporkan uji dalam satu dataset (in-domain)'],
  ['Celah label', 'Seberapa mahal label untuk tugas tersebut?', 'Belum ada pendekatan semi/weak-supervised yang memanfaatkan SAM untuk kondisi tersebut'],
  ['Celah efisiensi', 'Bisakah metode dijalankan pada perangkat terbatas?', 'Model akurat tetapi berat untuk perangkat dengan sumber daya terbatas'],
  ['Celah evaluasi', 'Apakah metrik mencerminkan sifat hasil yang dibutuhkan?', 'mIoU tinggi tetapi konektivitas struktur tipis atau ketepatan batas buruk']
];
const IMP_NOVELTY = [
  ['Formulasi masalah baru', 'mis. segmentasi promptable berbasis konsep teks.'],
  ['Mekanisme baru', 'yang menjawab kelemahan spesifik keluarga terdahulu (mis. modul yang menyisipkan prior ke decoder).'],
  ['Strategi pelatihan baru', 'mis. pseudo-label dari SAM + regularisasi konsistensi.'],
  ['Dataset/benchmark baru', 'dengan protokol uji lintas domain.'],
  ['Kombinasi komponen yang sudah ada', 'paling lemah; perlu analisis ablation yang kuat dan alasan teoretis mengapa kombinasi itu tepat.']
];
const IMP_POS = [
  'Letakkan metode baru sebagai satu titik pada peta besar (A) dan timeline (B); sebutkan keluarga induk, keluarga yang dikritisi, dan keluarga yang dipinjam idenya.',
  'Gunakan diagram paradigma (D), lalu beri penanda "posisi metode ini" pada tahap yang relevan.',
  'Buat tabel perbandingan kualitatif terhadap 5–8 metode terdekat pada kolom: arsitektur, kebutuhan label, uji lintas domain, efisiensi, ketersediaan kode. Kolom yang hanya diisi "Ya" oleh metode baru adalah posisi uniknya.'
];

/* ---------------------------------------------------------------------
   9. REFERENSI TERVALIDASI
   s: oa = Open access · pre = Preprint/arXiv · pay = Publisher berbayar
      meta = Metadata tersedia · ver = Perlu verifikasi
   f: true bila ada detail yang perlu verifikasi bibliografis
   fin: false bila venue final belum jelas (khusus preprint)
   --------------------------------------------------------------------- */
const STATUS = {
  oa:   { l: 'Open access', c: 'var(--st-oa)' },
  pre:  { l: 'Preprint/arXiv', c: 'var(--st-pre)' },
  pay:  { l: 'Publisher berbayar', c: 'var(--st-pay)' },
  meta: { l: 'Metadata tersedia', c: 'var(--st-meta)' },
  ver:  { l: 'Perlu verifikasi', c: 'var(--st-ver)' }
};
const R = (k, o) => ({ k: String(k), ...o });
const DOI = (d) => 'https://doi.org/' + d;
const IEEE = (n) => 'https://ieeexplore.ieee.org/document/' + n;
const CVF = (p) => 'https://openaccess.thecvf.com/' + p;
const ARX = (id) => 'https://arxiv.org/abs/' + id;

const REFS = [
  /* --- Survei umum --- */
  R('survei', { t: 'Image segmentation techniques', a: 'R. M. Haralick; L. G. Shapiro', y: '1985', v: 'Computer Vision, Graphics, and Image Processing 29(1):100–132', tp: 'Artikel jurnal', doi: '10.1016/S0734-189X(85)90153-7', url: DOI('10.1016/S0734-189X(85)90153-7'), s: 'pay', via: 'Crossref' }),
  R('survei', { t: 'A review on image segmentation techniques', a: 'N. R. Pal; S. K. Pal', y: '1993', v: 'Pattern Recognition 26(9):1277–1294', tp: 'Artikel jurnal', doi: '10.1016/0031-3203(93)90135-J', url: DOI('10.1016/0031-3203(93)90135-J'), s: 'pay', via: 'Crossref' }),
  R('survei', { t: 'Image Segmentation Using Deep Learning: A Survey', a: 'S. Minaee; Y. Boykov; F. Porikli; A. Plaza; N. Kehtarnavaz; D. Terzopoulos', y: '2021 (daring)', v: 'IEEE Transactions on Pattern Analysis and Machine Intelligence', tp: 'Artikel jurnal', doi: '10.1109/TPAMI.2021.3059968', url: DOI('10.1109/TPAMI.2021.3059968'), s: 'pay', via: 'Crossref', f: true, n: 'Crossref mencatat terbit daring 2021 tanpa volume/halaman; dokumen sumber menulis 2022. Volume cetak perlu dicek.' }),
  R('survei', { t: 'Survey over image thresholding techniques and quantitative performance evaluation', a: 'M. Sezgin; B. Sankur', y: '2004', v: 'Journal of Electronic Imaging 13(1):146', tp: 'Artikel jurnal', doi: '10.1117/1.1631315', url: DOI('10.1117/1.1631315'), s: 'pay', via: 'Crossref', n: 'Judul lengkap lebih panjang dari yang tertulis di dokumen sumber. Metadata Crossref hanya memuat nama B. Sankur; nama penulis pertama sebaiknya dicek di halaman SPIE.' }),

  /* --- 1 Threshold --- */
  R(1, { t: 'A Threshold Selection Method from Gray-Level Histograms', a: 'N. Otsu', y: '1979', v: 'IEEE Transactions on Systems, Man, and Cybernetics', tp: 'Artikel jurnal', doi: '10.1109/TSMC.1979.4310076', url: IEEE(4310076), s: 'pay', via: 'resolver doi.org → IEEE Xplore' }),
  R(1, { t: 'A new method for gray-level picture thresholding using the entropy of the histogram', a: 'J. N. Kapur; P. K. Sahoo; A. K. C. Wong', y: '1985', v: 'Computer Vision, Graphics, and Image Processing 29(3):273–285', tp: 'Artikel jurnal', doi: '10.1016/0734-189X(85)90125-2', url: DOI('10.1016/0734-189X(85)90125-2'), s: 'pay', via: 'Crossref' }),
  R(1, { t: 'An Introduction to Digital Image Processing', a: 'W. Niblack', y: '1986', v: 'Prentice Hall (buku)', tp: 'Buku', url: 'https://vufind.lboro.ac.uk/Record/140465', s: 'meta', via: 'katalog perpustakaan', f: true, n: 'Metode Niblack dirujuk dari buku ini, bukan artikel jurnal. Tahun/edisi mengikuti dokumen sumber dan perlu dicocokkan dengan katalog.' }),
  R(1, { t: 'Adaptive document image binarization', a: 'J. Sauvola; M. Pietikäinen', y: '2000', v: 'Pattern Recognition 33(2):225–236', tp: 'Artikel jurnal', doi: '10.1016/S0031-3203(99)00055-2', url: DOI('10.1016/S0031-3203(99)00055-2'), s: 'pay', via: 'Crossref' }),
  R(1, { t: 'A Fast Algorithm for Multilevel Thresholding', a: 'Liao; Chen; Chung', y: '2001', v: 'Journal of Information Science and Engineering 17:713–727', tp: 'Artikel jurnal', url: 'https://jise.iis.sinica.edu.tw/JISESearch/pages/View/PaperView.jsf?keyId=86_1302', s: 'oa', via: 'situs resmi JISE', n: 'Tercatat di situs resmi JISE beserta teks lengkap; tanda "perlu verifikasi" pada dokumen sumber terjawab.' }),

  /* --- 2 Edge --- */
  R(2, { t: 'Machine perception of three-dimensional solids', a: 'L. G. Roberts', y: '1963', v: 'Tesis PhD, Massachusetts Institute of Technology', tp: 'Tesis', url: 'https://dspace.mit.edu/handle/1721.1/11589', s: 'meta', via: 'repositori DSpace MIT', f: true, n: 'Sumber berupa tesis. Dokumen sumber menyebut versi terbit dalam buku 1965; rincian buku itu belum diverifikasi.' }),
  R(2, { t: 'Object enhancement and extraction', a: 'J. M. S. Prewitt', y: '1970', v: 'Bab dalam Picture Processing and Psychopictorics (B. S. Lipkin & A. Rosenfeld, ed.), Academic Press', tp: 'Bab buku', url: 'https://shop.elsevier.com/books/picture-processing-and-psychopictorics/lipkin/978-0-12-451550-5', s: 'meta', via: 'halaman buku penerbit (Elsevier)', n: 'Bab buku; halaman buku penerbit tersedia, halaman bab tersendiri tidak ditemukan.' }),
  R(2, { t: 'Operator gradien isotropik 3×3 (presentasi)', a: 'I. Sobel; G. Feldman', y: '1968', v: 'Presentasi di Stanford Artificial Intelligence Project — tidak diterbitkan resmi', tp: 'Catatan bibliografis', s: 'ver', via: 'tidak ditemukan sumber primer', f: true, n: 'Tidak ada publikasi resmi yang dapat ditelusuri. Rujuk sebagai catatan sejarah metode, bukan sebagai artikel jurnal.' }),
  R(2, { t: 'Theory of edge detection', a: 'D. Marr; E. Hildreth', y: '1980', v: 'Proceedings of the Royal Society of London. Series B 207(1167):187–217', tp: 'Artikel jurnal', doi: '10.1098/rspb.1980.0020', url: DOI('10.1098/rspb.1980.0020'), s: 'pay', via: 'Crossref' }),
  R(2, { t: 'A Computational Approach to Edge Detection', a: 'J. Canny', y: '1986', v: 'IEEE Transactions on Pattern Analysis and Machine Intelligence PAMI-8(6):679–698', tp: 'Artikel jurnal', doi: '10.1109/TPAMI.1986.4767851', url: DOI('10.1109/TPAMI.1986.4767851'), s: 'pay', via: 'Crossref' }),

  /* --- 3 Region --- */
  R(3, { t: 'Scene analysis using regions', a: 'C. R. Brice; C. L. Fennema', y: '1970', v: 'Artificial Intelligence 1(3–4):205–226', tp: 'Artikel jurnal', doi: '10.1016/0004-3702(70)90008-1', url: DOI('10.1016/0004-3702(70)90008-1'), s: 'pay', via: 'Crossref' }),
  R(3, { t: 'Picture Segmentation by a Tree Traversal Algorithm', a: 'S. L. Horowitz; T. Pavlidis', y: '1976', v: 'Journal of the ACM', tp: 'Artikel jurnal', doi: '10.1145/321941.321956', url: 'https://dl.acm.org/doi/10.1145/321941.321956', s: 'pay', via: 'ACM Digital Library' }),
  R(3, { t: 'Seeded region growing', a: 'R. Adams; L. Bischof', y: '1994', v: 'IEEE Transactions on Pattern Analysis and Machine Intelligence 16(6):641–647', tp: 'Artikel jurnal', doi: '10.1109/34.295913', url: DOI('10.1109/34.295913'), s: 'pay', via: 'Crossref' }),
  R(3, { t: 'Makalah watershed, workshop pemrosesan citra, Rennes 1979', a: 'S. Beucher; C. Lantuéjoul', y: '1979', v: 'Workshop pemrosesan citra, Rennes (prosiding tidak ditemukan)', tp: 'Catatan bibliografis', s: 'ver', via: 'tidak ditemukan sumber primer', f: true, n: 'Halaman prosiding resmi tidak ditemukan; judul dan detail perlu verifikasi bibliografis.' }),
  R(3, { t: 'Watersheds in digital spaces: an efficient algorithm based on immersion simulations', a: 'L. Vincent; P. Soille', y: '1991', v: 'IEEE Transactions on Pattern Analysis and Machine Intelligence 13(6):583–598', tp: 'Artikel jurnal', doi: '10.1109/34.87344', url: DOI('10.1109/34.87344'), s: 'pay', via: 'Crossref' }),
  R(3, { t: 'Morphological segmentation', a: 'F. Meyer; S. Beucher', y: '1990', v: 'Journal of Visual Communication and Image Representation 1(1):21–46', tp: 'Artikel jurnal', doi: '10.1016/1047-3203(90)90014-M', url: DOI('10.1016/1047-3203(90)90014-M'), s: 'pay', via: 'Crossref' }),

  /* --- 4 Clustering --- */
  R(4, { t: 'Some methods for classification and analysis of multivariate observations', a: 'J. MacQueen', y: '1967', v: 'Proceedings of the Fifth Berkeley Symposium on Mathematical Statistics and Probability', tp: 'Prosiding', url: 'https://projecteuclid.org/ebooks/berkeley-symposium-on-mathematical-statistics-and-probability/Proceedings-of-the-Fifth-Berkeley-Symposium-on-Mathematical-Statistics-and/chapter/Some-methods-for-classification-and-analysis-of-multivariate-observations/bsmsp/1200512992', s: 'meta', via: 'Project Euclid', n: 'Halaman resmi Project Euclid; status akses teks lengkap belum dicek.' }),
  R(4, { t: 'Least squares quantization in PCM', a: 'S. Lloyd', y: '1982', v: 'IEEE Transactions on Information Theory 28(2):129–137', tp: 'Artikel jurnal', doi: '10.1109/TIT.1982.1056489', url: DOI('10.1109/TIT.1982.1056489'), s: 'pay', via: 'Crossref', n: 'Versi jurnal 1982; dokumen sumber menyebut naskah asal 1957.' }),
  R(4, { t: 'A Fuzzy Relative of the ISODATA Process and Its Use in Detecting Compact Well-Separated Clusters', a: 'J. C. Dunn', y: '1973', v: 'Journal of Cybernetics 3(3):32–57', tp: 'Artikel jurnal', doi: '10.1080/01969727308546046', url: DOI('10.1080/01969727308546046'), s: 'pay', via: 'Crossref' }),
  R(4, { t: 'Pattern Recognition with Fuzzy Objective Function Algorithms', a: 'J. C. Bezdek', y: '1981', v: 'Springer (buku)', tp: 'Buku', doi: '10.1007/978-1-4757-0450-1', url: DOI('10.1007/978-1-4757-0450-1'), s: 'pay', via: 'Crossref' }),
  R(4, { t: 'Maximum Likelihood from Incomplete Data Via the EM Algorithm', a: 'A. P. Dempster; N. M. Laird; D. B. Rubin', y: '1977', v: 'Journal of the Royal Statistical Society Series B 39(1):1–22', tp: 'Artikel jurnal', doi: '10.1111/j.2517-6161.1977.tb01600.x', url: DOI('10.1111/j.2517-6161.1977.tb01600.x'), s: 'pay', via: 'Crossref' }),
  R(4, { t: 'Mean shift: a robust approach toward feature space analysis', a: 'D. Comaniciu; P. Meer', y: '2002', v: 'IEEE Transactions on Pattern Analysis and Machine Intelligence 24(5):603–619', tp: 'Artikel jurnal', doi: '10.1109/34.1000236', url: DOI('10.1109/34.1000236'), s: 'pay', via: 'Crossref' }),

  /* --- 5 Graph --- */
  R(5, { t: 'Graph-Theoretical Methods for Detecting and Describing Gestalt Clusters', a: 'C. T. Zahn', y: '1971', v: 'IEEE Transactions on Computers C-20(1):68–86', tp: 'Artikel jurnal', doi: '10.1109/T-C.1971.223083', url: DOI('10.1109/T-C.1971.223083'), s: 'pay', via: 'Crossref' }),
  R(5, { t: 'An optimal graph theoretic approach to data clustering: theory and its application to image segmentation', a: 'Z. Wu; R. Leahy', y: '1993', v: 'IEEE Transactions on Pattern Analysis and Machine Intelligence', tp: 'Artikel jurnal', url: IEEE(244673), s: 'pay', via: 'IEEE Xplore' }),
  R(5, { t: 'Normalized cuts and image segmentation', a: 'J. Shi; J. Malik', y: '2000', v: 'IEEE Transactions on Pattern Analysis and Machine Intelligence', tp: 'Artikel jurnal', url: IEEE(868688), s: 'pay', via: 'IEEE Xplore' }),
  R(5, { t: 'Interactive graph cuts for optimal boundary & region segmentation of objects in N-D images', a: 'Y. Y. Boykov; M.-P. Jolly', y: '2001', v: 'Proceedings Eighth IEEE International Conference on Computer Vision (ICCV 2001), vol. 1, 105–112', tp: 'Prosiding', doi: '10.1109/ICCV.2001.937505', url: DOI('10.1109/ICCV.2001.937505'), s: 'pay', via: 'Crossref' }),
  R(5, { t: 'Efficient Graph-Based Image Segmentation', a: 'P. F. Felzenszwalb; D. P. Huttenlocher', y: '2004', v: 'International Journal of Computer Vision 59(2):167–181', tp: 'Artikel jurnal', doi: '10.1023/B:VISI.0000022288.19776.77', url: DOI('10.1023/B:VISI.0000022288.19776.77'), s: 'pay', via: 'Crossref' }),
  R(5, { t: 'GrabCut', a: 'C. Rother; V. Kolmogorov; A. Blake', y: '2004', v: 'ACM Transactions on Graphics 23(3):309–314', tp: 'Artikel jurnal', doi: '10.1145/1015706.1015720', url: DOI('10.1145/1015706.1015720'), s: 'pay', via: 'Crossref', n: 'Crossref hanya mencatat judul utama "GrabCut".' }),

  /* --- 6 Active contour & variational --- */
  R(6, { t: 'Snakes: Active contour models', a: 'M. Kass; A. Witkin; D. Terzopoulos', y: '1988', v: 'International Journal of Computer Vision 1(4):321–331', tp: 'Artikel jurnal', doi: '10.1007/BF00133570', url: DOI('10.1007/BF00133570'), s: 'pay', via: 'Crossref' }),
  R(6, { t: 'Fronts propagating with curvature-dependent speed (level set)', a: 'S. Osher; J. A. Sethian', y: '1988', v: 'Journal of Computational Physics', tp: 'Artikel jurnal', doi: '10.1016/0021-9991(88)90002-2', url: DOI('10.1016/0021-9991(88)90002-2'), s: 'pay', via: 'resolver doi.org → Elsevier', f: true, n: 'DOI terkonfirmasi ter-resolve ke Elsevier, tetapi judul lengkap belum terbaca langsung dari halaman penerbit.' }),
  R(6, { t: 'Geodesic Active Contours', a: 'V. Caselles; R. Kimmel; G. Sapiro', y: '1997', v: 'International Journal of Computer Vision 22(1):61–79', tp: 'Artikel jurnal', doi: '10.1023/A:1007979827043', url: 'https://link.springer.com/article/10.1023/A:1007979827043', s: 'pay', via: 'Springer' }),
  R(6, { t: 'Optimal approximations by piecewise smooth functions and associated variational problems', a: 'D. Mumford; J. Shah', y: '1989', v: 'Communications on Pure and Applied Mathematics', tp: 'Artikel jurnal', url: 'https://dash.harvard.edu/bitstream/handle/1/3637121/mumford_optimalapproxpiece.pdf', s: 'oa', via: 'repositori Harvard DASH', n: 'Salinan di repositori institusi Harvard (DASH). DOI versi penerbit (Wiley) belum diverifikasi karena halaman Wiley menolak akses.' }),
  R(6, { t: 'Active contours without edges', a: 'T. F. Chan; L. A. Vese', y: '2001', v: 'IEEE Transactions on Image Processing', tp: 'Artikel jurnal', url: IEEE(902291), s: 'pay', via: 'IEEE Xplore' }),

  /* --- 7 Morphological --- */
  R(7, { t: 'Image Analysis and Mathematical Morphology', a: 'J. Serra', y: '1982', v: 'Academic Press (buku)', tp: 'Buku', url: 'https://ci.nii.ac.jp/ncid/BA00374208', s: 'meta', via: 'katalog CiNii' }),
  R(7, { t: 'Random Sets and Integral Geometry', a: 'G. Matheron', y: '1975', v: 'Wiley (buku)', tp: 'Buku', url: 'https://opac.lib.kit.ac.jp/opac/opac_link/bibid/BB00003274', s: 'meta', via: 'katalog perpustakaan' }),
  R(7, { t: 'A transformation for extracting new descriptors of shape', a: 'H. Blum', y: '1967', v: 'Bab dalam Models for the Perception of Speech and Visual Form (W. Wathen-Dunn, ed.), MIT Press', tp: 'Bab buku', s: 'ver', via: 'hanya basis data bibliografi sekunder', f: true, n: 'Hanya ditemukan di basis data bibliografi sekunder; halaman penerbit tidak ditemukan.' }),
  R(7, { t: 'A fast parallel algorithm for thinning digital patterns', a: 'T. Y. Zhang; C. Y. Suen', y: '1984', v: 'Communications of the ACM', tp: 'Artikel jurnal', doi: '10.1145/357994.358023', url: DOI('10.1145/357994.358023'), s: 'pay', via: 'resolver doi.org → ACM Digital Library', n: 'DOI ter-resolve ke ACM Digital Library; halaman ACM tidak dapat dibaca otomatis, judul dicocokkan lewat katalog.' }),
  R(7, { t: 'Morphological Image Analysis: Principles and Applications', a: 'P. Soille', y: '1999 (ed. 1); 2003 (ed. 2)', v: 'Springer (buku)', tp: 'Buku', doi: '10.1007/978-3-662-03939-7', url: 'https://link.springer.com/book/10.1007/978-3-662-03939-7', s: 'pay', via: 'Springer', n: 'Edisi ke-2: DOI 10.1007/978-3-662-05088-0.' }),

  /* --- 8 Superpixel --- */
  R(8, { t: 'Learning a classification model for segmentation', a: 'X. Ren; J. Malik', y: '2003', v: 'ICCV 2003', tp: 'Prosiding', url: IEEE(1238308), s: 'pay', via: 'IEEE Xplore' }),
  R(8, { t: 'SLIC Superpixels Compared to State-of-the-Art Superpixel Methods', a: 'R. Achanta et al.', y: '2012', v: 'IEEE Transactions on Pattern Analysis and Machine Intelligence', tp: 'Artikel jurnal', url: IEEE(6205760), s: 'pay', via: 'IEEE Xplore' }),
  R(8, { t: 'SEEDS: Superpixels Extracted via Energy-Driven Sampling', a: 'M. Van den Bergh et al.', y: '2012', v: 'ECCV 2012 (LNCS)', tp: 'Prosiding', doi: '10.1007/978-3-642-33786-4_2', url: 'https://link.springer.com/chapter/10.1007/978-3-642-33786-4_2', s: 'pay', via: 'Springer' }),
  R(8, { t: 'Entropy rate superpixel segmentation', a: 'M.-Y. Liu; O. Tuzel; S. Ramalingam; R. Chellappa', y: '2011', v: 'CVPR 2011', tp: 'Prosiding', url: IEEE(5995323), s: 'pay', via: 'IEEE Xplore' }),
  R(8, { t: 'Superpixels: An Evaluation of the State-of-the-Art', a: 'D. Stutz; A. Hermans; B. Leibe', y: '2016 (arXiv)', v: 'arXiv 1612.01601', tp: 'Preprint', url: ARX('1612.01601'), s: 'pre', via: 'arXiv', f: true, n: 'Versi jurnal (CVIU 2018) disebut dokumen sumber, tetapi DOI-nya belum diverifikasi.' }),

  /* --- 9 Feature-based ML --- */
  R(9, { t: 'Textural Features for Image Classification', a: 'R. M. Haralick; K. Shanmugam; I. Dinstein', y: '1973', v: 'IEEE Transactions on Systems, Man, and Cybernetics', tp: 'Artikel jurnal', url: IEEE(4309314), s: 'pay', via: 'IEEE Xplore' }),
  R(9, { t: 'Multiresolution gray-scale and rotation invariant texture classification with local binary patterns', a: 'T. Ojala; M. Pietikäinen; T. Mäenpää', y: '2002', v: 'IEEE Transactions on Pattern Analysis and Machine Intelligence', tp: 'Artikel jurnal', url: IEEE(1017623), s: 'pay', via: 'IEEE Xplore' }),
  R(9, { t: 'Support-vector networks', a: 'C. Cortes; V. Vapnik', y: '1995', v: 'Machine Learning 20:273–297', tp: 'Artikel jurnal', doi: '10.1007/BF00994018', url: 'https://link.springer.com/article/10.1007/BF00994018', s: 'pay', via: 'Springer' }),
  R(9, { t: 'Random Forests', a: 'L. Breiman', y: '2001', v: 'Machine Learning', tp: 'Artikel jurnal', doi: '10.1023/A:1010933404324', url: 'https://link.springer.com/article/10.1023/A:1010933404324', s: 'pay', via: 'Springer' }),
  R(9, { t: 'Stochastic Relaxation, Gibbs Distributions, and the Bayesian Restoration of Images', a: 'S. Geman; D. Geman', y: '1984', v: 'IEEE Transactions on Pattern Analysis and Machine Intelligence', tp: 'Artikel jurnal', url: IEEE(4767596), s: 'pay', via: 'IEEE Xplore' }),
  R(9, { t: 'Conditional Random Fields: Probabilistic Models for Segmenting and Labeling Sequence Data', a: 'J. Lafferty; A. McCallum; F. Pereira', y: '2001', v: 'ICML 2001', tp: 'Prosiding', url: 'https://repository.upenn.edu/server/api/core/bitstreams/4905e2c0-e9d5-4961-804b-973de8bdfc7c/content', s: 'oa', via: 'repositori University of Pennsylvania', n: 'Salinan di repositori institusi; venue mengikuti dokumen sumber.' }),
  R(9, { t: 'TextonBoost: Joint Appearance, Shape and Context Modeling for Multi-class Object Recognition and Segmentation', a: 'J. Shotton et al.', y: '2006', v: 'ECCV 2006 (LNCS)', tp: 'Prosiding', doi: '10.1007/11744023_1', url: 'https://link.springer.com/chapter/10.1007/11744023_1', s: 'pay', via: 'Springer' }),
  R(9, { t: 'Efficient Inference in Fully Connected CRFs with Gaussian Edge Potentials', a: 'P. Krähenbühl; V. Koltun', y: '2011', v: 'NIPS 2011', tp: 'Prosiding', url: 'https://papers.nips.cc/paper/4296-efficient-inference-in-fully-connected-crfs-with-gaussian-edge-potentials', s: 'oa', via: 'NeurIPS Proceedings; arXiv 1210.5644' }),

  /* --- 10 CNN-based --- */
  R(10, { t: 'Fully Convolutional Networks for Semantic Segmentation', a: 'J. Long; E. Shelhamer; T. Darrell', y: '2015', v: 'CVPR 2015', tp: 'Prosiding', url: 'https://www.cv-foundation.org/openaccess/content_cvpr_2015/html/Long_Fully_Convolutional_Networks_2015_CVPR_paper.html', s: 'oa', via: 'CVF Open Access' }),
  R(10, { t: 'SegNet: A Deep Convolutional Encoder-Decoder Architecture for Image Segmentation', a: 'V. Badrinarayanan; A. Kendall; R. Cipolla', y: '2017', v: 'IEEE Transactions on Pattern Analysis and Machine Intelligence', tp: 'Artikel jurnal', url: IEEE(7803544), s: 'pay', via: 'IEEE Xplore' }),
  R(10, { t: 'Semantic Image Segmentation with Deep Convolutional Nets and Fully Connected CRFs (DeepLab v1)', a: 'L.-C. Chen; G. Papandreou; I. Kokkinos; K. Murphy; A. L. Yuille', y: '2014 (arXiv)', v: 'arXiv 1412.7062', tp: 'Preprint', url: ARX('1412.7062'), s: 'pre', fin: false, via: 'arXiv', n: 'Dokumen sumber menyebut ICLR 2015.' }),
  R(10, { t: 'DeepLab: Semantic Image Segmentation with Deep Convolutional Nets, Atrous Convolution, and Fully Connected CRFs (DeepLab v2)', a: 'L.-C. Chen et al.', y: '2018', v: 'IEEE Transactions on Pattern Analysis and Machine Intelligence', tp: 'Artikel jurnal', url: IEEE(7913730), s: 'pay', via: 'IEEE Xplore' }),
  R(10, { t: 'Rethinking Atrous Convolution for Semantic Image Segmentation (DeepLab v3)', a: 'L.-C. Chen; G. Papandreou; F. Schroff; H. Adam', y: '2017', v: 'arXiv 1706.05587', tp: 'Preprint', url: ARX('1706.05587'), s: 'pre', fin: false, via: 'arXiv' }),
  R(10, { t: 'Encoder-Decoder with Atrous Separable Convolution for Semantic Image Segmentation (DeepLab v3+)', a: 'L.-C. Chen et al.', y: '2018', v: 'ECCV 2018', tp: 'Prosiding', url: CVF('content_ECCV_2018/html/Liang-Chieh_Chen_Encoder-Decoder_with_Atrous_ECCV_2018_paper.html'), s: 'oa', via: 'CVF Open Access' }),
  R(10, { t: 'Multi-Scale Context Aggregation by Dilated Convolutions', a: 'F. Yu; V. Koltun', y: '2015 (arXiv)', v: 'arXiv 1511.07122', tp: 'Preprint', url: ARX('1511.07122'), s: 'pre', fin: false, via: 'arXiv', n: 'Dokumen sumber menyebut ICLR 2016.' }),
  R(10, { t: 'Pyramid Scene Parsing Network', a: 'H. Zhao et al.', y: '2017', v: 'CVPR 2017', tp: 'Prosiding', url: CVF('content_cvpr_2017/html/Zhao_Pyramid_Scene_Parsing_CVPR_2017_paper.html'), s: 'oa', via: 'CVF Open Access' }),
  R(10, { t: 'Deep High-Resolution Representation Learning for Human Pose Estimation (HRNet)', a: 'K. Sun et al.', y: '2019', v: 'CVPR 2019', tp: 'Prosiding', url: CVF('content_CVPR_2019/html/Sun_Deep_High-Resolution_Representation_Learning_for_Human_Pose_Estimation_CVPR_2019_paper.html'), s: 'oa', via: 'CVF Open Access', n: 'Judul versi CVPR berfokus pada estimasi pose; versi TPAMI memperluasnya ke pengenalan visual.' }),
  R(10, { t: 'Deep High-Resolution Representation Learning for Visual Recognition', a: 'J. Wang et al.', y: '2021', v: 'IEEE Transactions on Pattern Analysis and Machine Intelligence', tp: 'Artikel jurnal', url: IEEE(9052469), s: 'pay', via: 'IEEE Xplore', f: true, n: 'Tahun volume mengikuti dokumen sumber dan belum dicek langsung.' }),
  R(10, { t: 'Mask R-CNN', a: 'K. He et al.', y: '2017', v: 'ICCV 2017', tp: 'Prosiding', url: CVF('content_iccv_2017/html/He_Mask_R-CNN_ICCV_2017_paper.html'), s: 'oa', via: 'CVF Open Access' }),
  R(10, { t: 'Panoptic Segmentation', a: 'A. Kirillov et al.', y: '2019', v: 'CVPR 2019', tp: 'Prosiding', url: CVF('content_CVPR_2019/html/Kirillov_Panoptic_Segmentation_CVPR_2019_paper.html'), s: 'oa', via: 'CVF Open Access' }),

  /* --- 11 U-Net family --- */
  R(11, { t: 'U-Net: Convolutional Networks for Biomedical Image Segmentation', a: 'O. Ronneberger; P. Fischer; T. Brox', y: '2015', v: 'MICCAI 2015 (LNCS)', tp: 'Prosiding', doi: '10.1007/978-3-319-24574-4_28', url: 'https://link.springer.com/chapter/10.1007/978-3-319-24574-4_28', s: 'pay', via: 'Springer' }),
  R(11, { t: '3D U-Net: Learning Dense Volumetric Segmentation from Sparse Annotation', a: 'Ö. Çiçek; A. Abdulkadir; S. S. Lienkamp; T. Brox; O. Ronneberger', y: '2016', v: 'MICCAI 2016 (LNCS 9901), 424–432', tp: 'Prosiding', doi: '10.1007/978-3-319-46723-8_49', url: 'https://link.springer.com/chapter/10.1007/978-3-319-46723-8_49', s: 'pay', via: 'Springer' }),
  R(11, { t: 'V-Net: Fully Convolutional Neural Networks for Volumetric Medical Image Segmentation', a: 'F. Milletari et al.', y: '2016', v: '3DV 2016', tp: 'Prosiding', url: IEEE(7785132), s: 'pay', via: 'IEEE Xplore' }),
  R(11, { t: 'Road Extraction by Deep Residual U-Net (ResUNet)', a: 'Z. Zhang; Q. Liu; Y. Wang', y: '2018', v: 'IEEE Geoscience and Remote Sensing Letters', tp: 'Artikel jurnal', url: IEEE(8309343), s: 'pay', via: 'IEEE Xplore' }),
  R(11, { t: 'Attention U-Net: Learning Where to Look for the Pancreas', a: 'O. Oktay et al.', y: '2018', v: 'MIDL 2018', tp: 'Prosiding', url: 'https://openreview.net/pdf?id=Skft7cijM', s: 'oa', via: 'OpenReview; arXiv 1804.03999' }),
  R(11, { t: 'UNet++: A Nested U-Net Architecture for Medical Image Segmentation', a: 'Z. Zhou et al.', y: '2018', v: 'DLMIA 2018 (LNCS)', tp: 'Prosiding', doi: '10.1007/978-3-030-00889-5_1', url: 'https://link.springer.com/chapter/10.1007/978-3-030-00889-5_1', s: 'pay', via: 'Springer' }),
  R(11, { t: 'UNet 3+: A Full-Scale Connected UNet for Medical Image Segmentation', a: 'H. Huang et al.', y: '2020', v: 'ICASSP 2020', tp: 'Prosiding', url: IEEE(9053405), s: 'pay', via: 'IEEE Xplore' }),
  R(11, { t: 'nnU-Net: a self-configuring method for deep learning-based biomedical image segmentation', a: 'F. Isensee et al.', y: '2021', v: 'Nature Methods', tp: 'Artikel jurnal', doi: '10.1038/s41592-020-01008-z', url: 'https://www.nature.com/articles/s41592-020-01008-z', s: 'pay', via: 'nature.com' }),
  R(11, { t: 'U-Net and Its Variants for Medical Image Segmentation: A Review of Theory and Applications', a: 'N. Siddique et al.', y: '2021', v: 'IEEE Access', tp: 'Artikel jurnal', url: IEEE(9446143), s: 'oa', via: 'IEEE Xplore', n: 'Judul dan venue terkonfirmasi; tanda "perlu verifikasi" pada dokumen sumber terjawab. IEEE Access adalah jurnal open access.' }),

  /* --- 12 Transformer --- */
  R(12, { t: 'Attention is All you Need', a: 'A. Vaswani et al.', y: '2017', v: 'NIPS 2017', tp: 'Prosiding', url: 'https://papers.nips.cc/paper/7181-attention-is-all-you-need', s: 'oa', via: 'NeurIPS Proceedings; arXiv 1706.03762' }),
  R(12, { t: 'An Image is Worth 16x16 Words: Transformers for Image Recognition at Scale', a: 'A. Dosovitskiy et al.', y: '2021', v: 'ICLR 2021', tp: 'Prosiding', url: 'https://openreview.net/pdf?id=YicbFdNTTy', s: 'oa', via: 'OpenReview; arXiv 2010.11929' }),
  R(12, { t: 'Rethinking Semantic Segmentation From a Sequence-to-Sequence Perspective With Transformers (SETR)', a: 'S. Zheng et al.', y: '2021', v: 'CVPR 2021', tp: 'Prosiding', url: CVF('content/CVPR2021/html/Zheng_Rethinking_Semantic_Segmentation_From_a_Sequence-to-Sequence_Perspective_With_Transformers_CVPR_2021_paper.html'), s: 'oa', via: 'CVF Open Access' }),
  R(12, { t: 'Segmenter: Transformer for Semantic Segmentation', a: 'R. Strudel et al.', y: '2021', v: 'ICCV 2021', tp: 'Prosiding', url: CVF('content/ICCV2021/html/Strudel_Segmenter_Transformer_for_Semantic_Segmentation_ICCV_2021_paper.html'), s: 'oa', via: 'CVF Open Access' }),
  R(12, { t: 'Swin Transformer: Hierarchical Vision Transformer using Shifted Windows', a: 'Z. Liu et al.', y: '2021', v: 'ICCV 2021', tp: 'Prosiding', url: CVF('content/ICCV2021/papers/Liu_Swin_Transformer_Hierarchical_Vision_Transformer_Using_Shifted_Windows_ICCV_2021_paper.pdf'), s: 'oa', via: 'CVF Open Access' }),
  R(12, { t: 'SegFormer: Simple and Efficient Design for Semantic Segmentation with Transformers', a: 'E. Xie et al.', y: '2021', v: 'NeurIPS 2021', tp: 'Prosiding', url: 'https://proceedings.neurips.cc/paper/2021/hash/64f1f27bf1b4ec22924fd0acb550c235-Abstract.html', s: 'oa', via: 'NeurIPS Proceedings; arXiv 2105.15203' }),
  R(12, { t: 'Per-Pixel Classification is Not All You Need for Semantic Segmentation (MaskFormer)', a: 'B. Cheng; A. G. Schwing; A. Kirillov', y: '2021', v: 'NeurIPS 2021', tp: 'Prosiding', url: 'https://proceedings.neurips.cc/paper/2021/hash/950a4152c2b4aa3ad78bdd6b366cc179-Abstract.html', s: 'oa', via: 'NeurIPS Proceedings; arXiv 2107.06278' }),
  R(12, { t: 'Masked-attention Mask Transformer for Universal Image Segmentation (Mask2Former)', a: 'B. Cheng et al.', y: '2022', v: 'CVPR 2022', tp: 'Prosiding', url: CVF('content/CVPR2022/papers/Cheng_Masked-Attention_Mask_Transformer_for_Universal_Image_Segmentation_CVPR_2022_paper.pdf'), s: 'oa', via: 'CVF Open Access' }),

  /* --- 13 Hybrid --- */
  R(13, { t: 'TransUNet: Transformers Make Strong Encoders for Medical Image Segmentation', a: 'J. Chen et al.', y: '2021', v: 'arXiv 2102.04306', tp: 'Preprint', url: ARX('2102.04306'), s: 'pre', via: 'arXiv', n: 'Versi jurnal terbit dengan judul berbeda (lihat entri berikut).' }),
  R(13, { t: 'TransUNet: Rethinking the U-Net architecture design for medical image segmentation through the lens of transformers', a: 'J. Chen et al.', y: '2024', v: 'Medical Image Analysis', tp: 'Artikel jurnal', url: 'https://www.sciencedirect.com/science/article/pii/S1361841524002056', s: 'pay', via: 'ScienceDirect', n: 'Versi jurnal terkonfirmasi di ScienceDirect; tanda "perlu verifikasi" pada dokumen sumber terjawab. DOI belum dibaca langsung.' }),
  R(13, { t: 'Swin-Unet: Unet-Like Pure Transformer for Medical Image Segmentation', a: 'H. Cao et al.', y: '2022', v: 'ECCV 2022 Workshops (LNCS)', tp: 'Prosiding', doi: '10.1007/978-3-031-25066-8_9', url: 'https://link.springer.com/chapter/10.1007/978-3-031-25066-8_9', s: 'pay', via: 'Springer' }),
  R(13, { t: 'UNETR: Transformers for 3D Medical Image Segmentation', a: 'A. Hatamizadeh et al.', y: '2022', v: 'WACV 2022', tp: 'Prosiding', url: IEEE(9706678), s: 'pay', via: 'IEEE Xplore' }),
  R(13, { t: 'Swin UNETR: Swin Transformers for Semantic Segmentation of Brain Tumors in MRI Images', a: 'A. Hatamizadeh et al.', y: '2022', v: 'BrainLes (MICCAI workshop, LNCS)', tp: 'Prosiding', doi: '10.1007/978-3-031-08999-2_22', url: 'https://link.springer.com/chapter/10.1007/978-3-031-08999-2_22', s: 'pay', via: 'Springer' }),
  R(13, { t: 'TransFuse: Fusing Transformers and CNNs for Medical Image Segmentation', a: 'Y. Zhang et al.', y: '2021', v: 'MICCAI 2021 (LNCS)', tp: 'Prosiding', doi: '10.1007/978-3-030-87193-2_2', url: 'https://link.springer.com/chapter/10.1007/978-3-030-87193-2_2', s: 'pay', via: 'Springer' }),
  R(13, { t: 'CoTr: Efficiently Bridging CNN and Transformer for 3D Medical Image Segmentation', a: 'Y. Xie et al.', y: '2021', v: 'MICCAI 2021 (LNCS)', tp: 'Prosiding', doi: '10.1007/978-3-030-87199-4_16', url: 'https://link.springer.com/chapter/10.1007/978-3-030-87199-4_16', s: 'pay', via: 'Springer' }),
  R(13, { t: 'Medical Transformer: Gated Axial-Attention for Medical Image Segmentation', a: 'J. M. J. Valanarasu et al.', y: '2021', v: 'MICCAI 2021 (LNCS)', tp: 'Prosiding', doi: '10.1007/978-3-030-87193-2_4', url: 'https://link.springer.com/chapter/10.1007/978-3-030-87193-2_4', s: 'pay', via: 'Springer' }),
  R(13, { t: 'U-Mamba: Enhancing Long-range Dependency for Biomedical Image Segmentation', a: 'J. Ma; F. Li; B. Wang', y: '2024', v: 'arXiv 2401.04722', tp: 'Preprint', doi: '10.48550/arXiv.2401.04722', url: ARX('2401.04722'), s: 'pre', fin: false, via: 'arXiv' }),

  /* --- 14 Foundation model --- */
  R(14, { t: 'Segment Anything', a: 'A. Kirillov et al.', y: '2023', v: 'ICCV 2023', tp: 'Prosiding', url: CVF('content/ICCV2023/html/Kirillov_Segment_Anything_ICCV_2023_paper.html'), s: 'oa', via: 'CVF Open Access' }),
  R(14, { t: 'Segment Anything in High Quality (HQ-SAM)', a: 'L. Ke et al.', y: '2023', v: 'NeurIPS 2023', tp: 'Prosiding', url: 'https://proceedings.neurips.cc/paper_files/paper/2023/hash/5f828e38160f31935cfe9f67503ad17c-Abstract-Conference.html', s: 'oa', via: 'NeurIPS Proceedings; arXiv 2306.01567' }),
  R(14, { t: 'Fast Segment Anything (FastSAM)', a: 'X. Zhao et al.', y: '2023', v: 'arXiv 2306.12156', tp: 'Preprint', url: ARX('2306.12156'), s: 'pre', fin: false, via: 'arXiv' }),
  R(14, { t: 'Faster Segment Anything: Towards Lightweight SAM for Mobile Applications (MobileSAM)', a: 'C. Zhang et al.', y: '2023', v: 'arXiv 2306.14289', tp: 'Preprint', doi: '10.48550/arXiv.2306.14289', url: ARX('2306.14289'), s: 'pre', fin: false, via: 'arXiv', n: 'Judul resmi berbeda dari nama populernya (MobileSAM).' }),
  R(14, { t: 'Segment anything in medical images (MedSAM)', a: 'J. Ma et al.', y: '2024', v: 'Nature Communications', tp: 'Artikel jurnal', doi: '10.1038/s41467-024-44824-z', url: 'https://www.nature.com/articles/s41467-024-44824-z', s: 'oa', via: 'nature.com', n: 'Nature Communications adalah jurnal open access.' }),
  R(14, { t: 'Grounding DINO: Marrying DINO with Grounded Pre-training for Open-Set Object Detection', a: 'S. Liu et al.', y: '2024', v: 'ECCV 2024 (LNCS)', tp: 'Prosiding', doi: '10.1007/978-3-031-72970-6_3', url: 'https://www.ecva.net/papers/eccv_2024/papers_ECCV/papers/06319.pdf', s: 'oa', via: 'Springer; ECVA; arXiv 2303.05499', n: 'Teks lengkap tersedia di situs ECVA; versi LNCS di Springer.' }),
  R(14, { t: 'Grounded SAM: Assembling Open-World Models for Diverse Visual Tasks', a: 'T. Ren et al.', y: '2024', v: 'arXiv 2401.14159', tp: 'Preprint', url: ARX('2401.14159'), s: 'pre', fin: false, via: 'arXiv' }),
  R(14, { t: 'SAM 2: Segment Anything in Images and Videos', a: 'N. Ravi et al.', y: '2025', v: 'ICLR 2025', tp: 'Prosiding', url: 'https://openreview.net/forum?id=Ha6RTeWMd0', s: 'oa', via: 'OpenReview; ICLR proceedings; arXiv 2408.00714' }),
  R(14, { t: 'SAM 3: Segment Anything with Concepts', a: 'N. Carion et al.', y: '2025', v: 'arXiv 2511.16719', tp: 'Preprint', url: ARX('2511.16719'), s: 'pre', fin: false, via: 'arXiv' }),

  /* --- 15 Semi / weak / unsupervised --- */
  R(15, { t: 'Mean teachers are better role models: Weight-averaged consistency targets improve semi-supervised deep learning results', a: 'A. Tarvainen; H. Valpola', y: '2017', v: 'NIPS 2017', tp: 'Prosiding', url: 'https://proceedings.neurips.cc/paper/2017/hash/68053af2923e00204c3ca7c6a3150cf7-Abstract.html', s: 'oa', via: 'NeurIPS Proceedings; arXiv 1703.01780' }),
  R(15, { t: 'Semi-Supervised Semantic Segmentation With Cross Pseudo Supervision', a: 'X. Chen et al.', y: '2021', v: 'CVPR 2021', tp: 'Prosiding', url: CVF('content/CVPR2021/html/Chen_Semi-Supervised_Semantic_Segmentation_With_Cross_Pseudo_Supervision_CVPR_2021_paper.html'), s: 'oa', via: 'CVF Open Access' }),
  R(15, { t: 'FixMatch: Simplifying Semi-Supervised Learning with Consistency and Confidence', a: 'K. Sohn et al.', y: '2020', v: 'NeurIPS 2020', tp: 'Prosiding', url: 'https://proceedings.neurips.cc/paper/2020/hash/06964dce9addb1c5cb5d6e3d9838f733-Abstract.html', s: 'oa', via: 'NeurIPS Proceedings; arXiv 2001.07685' }),
  R(15, { t: 'Revisiting Weak-to-Strong Consistency in Semi-Supervised Semantic Segmentation (UniMatch)', a: 'L. Yang et al.', y: '2023', v: 'CVPR 2023', tp: 'Prosiding', url: CVF('content/CVPR2023/html/Yang_Revisiting_Weak-to-Strong_Consistency_in_Semi-Supervised_Semantic_Segmentation_CVPR_2023_paper.html'), s: 'oa', via: 'CVF Open Access' }),
  R(15, { t: 'Learning Deep Features for Discriminative Localization (CAM)', a: 'B. Zhou et al.', y: '2016', v: 'CVPR 2016', tp: 'Prosiding', url: CVF('content_cvpr_2016/html/Zhou_Learning_Deep_Features_CVPR_2016_paper.html'), s: 'oa', via: 'CVF Open Access' }),
  R(15, { t: 'BoxSup: Exploiting Bounding Boxes to Supervise Convolutional Networks for Semantic Segmentation', a: 'J. Dai; K. He; J. Sun', y: '2015', v: 'ICCV 2015', tp: 'Prosiding', url: CVF('content_iccv_2015/html/Dai_BoxSup_Exploiting_Bounding_ICCV_2015_paper.html'), s: 'oa', via: 'CVF Open Access' }),
  R(15, { t: 'ScribbleSup: Scribble-Supervised Convolutional Networks for Semantic Segmentation', a: 'D. Lin et al.', y: '2016', v: 'CVPR 2016', tp: 'Prosiding', url: CVF('content_cvpr_2016/html/Lin_ScribbleSup_Scribble-Supervised_Convolutional_CVPR_2016_paper.html'), s: 'oa', via: 'CVF Open Access' }),
  R(15, { t: 'Weakly Supervised Learning of Instance Segmentation With Inter-Pixel Relations (IRNet)', a: 'J. Ahn; S. Cho; S. Kwak', y: '2019', v: 'CVPR 2019', tp: 'Prosiding', url: CVF('content_CVPR_2019/html/Ahn_Weakly_Supervised_Learning_of_Instance_Segmentation_With_Inter-Pixel_Relations_CVPR_2019_paper.html'), s: 'oa', via: 'CVF Open Access' }),
  R(15, { t: 'Invariant Information Clustering for Unsupervised Image Classification and Segmentation (IIC)', a: 'X. Ji; J. F. Henriques; A. Vedaldi', y: '2019', v: 'ICCV 2019', tp: 'Prosiding', url: CVF('content_ICCV_2019/html/Ji_Invariant_Information_Clustering_for_Unsupervised_Image_Classification_and_Segmentation_ICCV_2019_paper.html'), s: 'oa', via: 'CVF Open Access' }),
  R(15, { t: 'Unsupervised Semantic Segmentation by Distilling Feature Correspondences (STEGO)', a: 'M. Hamilton et al.', y: '2022', v: 'ICLR 2022', tp: 'Prosiding', url: 'https://openreview.net/forum?id=SaKO6z6Hl0c', s: 'oa', via: 'OpenReview; arXiv 2203.08414' }),
  R(15, { t: 'Cut and Learn for Unsupervised Object Detection and Instance Segmentation (CutLER)', a: 'X. Wang et al.', y: '2023', v: 'CVPR 2023', tp: 'Prosiding', url: CVF('content/CVPR2023/html/Wang_Cut_and_Learn_for_Unsupervised_Object_Detection_and_Instance_Segmentation_CVPR_2023_paper.html'), s: 'oa', via: 'CVF Open Access' }),
  R(15, { t: 'Emerging Properties in Self-Supervised Vision Transformers (DINO)', a: 'M. Caron et al.', y: '2021', v: 'ICCV 2021', tp: 'Prosiding', url: CVF('content/ICCV2021/html/Caron_Emerging_Properties_in_Self-Supervised_Vision_Transformers_ICCV_2021_paper.html'), s: 'oa', via: 'CVF Open Access' }),

  /* --- 16 Domain adaptation & generalization --- */
  R(16, { t: 'Unsupervised Domain Adaptation by Backpropagation (DANN)', a: 'Y. Ganin; V. Lempitsky', y: '2015', v: 'ICML 2015 (PMLR 37)', tp: 'Prosiding', url: 'https://proceedings.mlr.press/v37/ganin15.html', s: 'oa', via: 'PMLR; arXiv 1409.7495' }),
  R(16, { t: 'FCNs in the Wild: Pixel-level Adversarial and Constraint-based Adaptation', a: 'J. Hoffman; D. Wang; F. Yu; T. Darrell', y: '2016', v: 'arXiv 1612.02649', tp: 'Preprint', url: ARX('1612.02649'), s: 'pre', fin: false, via: 'arXiv' }),
  R(16, { t: 'CyCADA: Cycle-Consistent Adversarial Domain Adaptation', a: 'J. Hoffman et al.', y: '2018', v: 'ICML 2018 (PMLR 80)', tp: 'Prosiding', url: 'https://proceedings.mlr.press/v80/hoffman18a.html', s: 'oa', via: 'PMLR; arXiv 1711.03213' }),
  R(16, { t: 'Learning to Adapt Structured Output Space for Semantic Segmentation (AdaptSegNet)', a: 'Y.-H. Tsai et al.', y: '2018', v: 'CVPR 2018', tp: 'Prosiding', url: CVF('content_cvpr_2018/html/Tsai_Learning_to_Adapt_CVPR_2018_paper.html'), s: 'oa', via: 'CVF Open Access' }),
  R(16, { t: 'ADVENT: Adversarial Entropy Minimization for Domain Adaptation in Semantic Segmentation', a: 'T.-H. Vu et al.', y: '2019', v: 'CVPR 2019', tp: 'Prosiding', url: CVF('content_CVPR_2019/html/Vu_ADVENT_Adversarial_Entropy_Minimization_for_Domain_Adaptation_in_Semantic_Segmentation_CVPR_2019_paper.html'), s: 'oa', via: 'CVF Open Access' }),
  R(16, { t: 'DAFormer: Improving Network Architectures and Training Strategies for Domain-Adaptive Semantic Segmentation', a: 'L. Hoyer; D. Dai; L. Van Gool', y: '2022', v: 'CVPR 2022', tp: 'Prosiding', url: CVF('content/CVPR2022/html/Hoyer_DAFormer_Improving_Network_Architectures_and_Training_Strategies_for_Domain-Adaptive_Semantic_CVPR_2022_paper.html'), s: 'oa', via: 'CVF Open Access' }),
  R(16, { t: 'HRDA: Context-Aware High-Resolution Domain-Adaptive Semantic Segmentation', a: 'L. Hoyer et al.', y: '2022', v: 'ECCV 2022 (LNCS)', tp: 'Prosiding', doi: '10.1007/978-3-031-20056-4_22', url: 'https://link.springer.com/chapter/10.1007/978-3-031-20056-4_22', s: 'pay', via: 'Springer' }),
  R(16, { t: 'MIC: Masked Image Consistency for Context-Enhanced Domain Adaptation', a: 'L. Hoyer et al.', y: '2023', v: 'CVPR 2023', tp: 'Prosiding', url: CVF('content/CVPR2023/html/Hoyer_MIC_Masked_Image_Consistency_for_Context-Enhanced_Domain_Adaptation_CVPR_2023_paper.html'), s: 'oa', via: 'CVF Open Access' }),
  R(16, { t: 'Two at Once: Enhancing Learning and Generalization Capacities via IBN-Net', a: 'X. Pan et al.', y: '2018', v: 'ECCV 2018', tp: 'Prosiding', url: CVF('content_ECCV_2018/papers/Xingang_Pan_Two_at_Once_ECCV_2018_paper.pdf'), s: 'oa', via: 'CVF Open Access' }),
  R(16, { t: 'RobustNet: Improving Domain Generalization in Urban-Scene Segmentation via Instance Selective Whitening', a: 'S. Choi et al.', y: '2021', v: 'CVPR 2021', tp: 'Prosiding', url: CVF('content/CVPR2021/html/Choi_RobustNet_Improving_Domain_Generalization_in_Urban-Scene_Segmentation_via_Instance_Selective_CVPR_2021_paper.html'), s: 'oa', via: 'CVF Open Access' }),
  R(16, { t: 'Playing for Data: Ground Truth from Computer Games (dataset GTA5)', a: 'S. R. Richter et al.', y: '2016', v: 'ECCV 2016 (LNCS)', tp: 'Prosiding', doi: '10.1007/978-3-319-46475-6_7', url: 'https://link.springer.com/chapter/10.1007/978-3-319-46475-6_7', s: 'pay', via: 'Springer' }),
  R(16, { t: 'The Cityscapes Dataset for Semantic Urban Scene Understanding', a: 'M. Cordts et al.', y: '2016', v: 'CVPR 2016', tp: 'Prosiding', url: CVF('content_cvpr_2016/html/Cordts_The_Cityscapes_Dataset_CVPR_2016_paper.html'), s: 'oa', via: 'CVF Open Access' })
].map((r, i) => ({ ...r, idx: i, f: !!r.f, doiOk: !!r.doi }));

function refNotes(r) {
  const out = [];
  if (r.s === 'pay') out.push('Tervalidasi melalui publisher/metadata, full-text mungkin berbayar.');
  if (r.s === 'pre' && r.fin === false) out.push('Preprint/arXiv, perlu verifikasi versi publikasi final.');
  if (r.n) out.push(r.n);
  if (r.f) out.push('Perlu verifikasi bibliografis.');
  if (!r.doi && r.tp !== 'Catatan bibliografis') out.push('DOI: tidak tersedia / belum diverifikasi.');
  return out;
}
const refFamLabel = (k) => (k === 'survei' ? 'Survei umum' : `${k}. ${FAM[k].short}`);
const REF_KEYS = ['survei', ...FAMILIES.map((f) => String(f.id))];

/* ---------------------------------------------------------------------
   10. GLOSARIUM
   --------------------------------------------------------------------- */
const GLOSSARY = [
  ['Segmentasi biner', 'Hanya dua label: objek vs latar', 'Mewarnai daun hitam, sisanya putih'],
  ['Semantic segmentation', 'Setiap piksel diberi kelas (jalan, mobil, pohon), tetapi dua mobil berbeda tetap satu label "mobil"', 'Mewarnai peta menurut jenis lahan'],
  ['Instance segmentation', 'Setiap objek individual dibedakan (mobil-1, mobil-2), biasanya hanya untuk benda yang bisa dihitung', 'Memberi nomor pada tiap sel di preparat mikroskop'],
  ['Panoptic segmentation', 'Gabungan keduanya: benda terhitung (*things*) dibedakan per individu, area latar (*stuff*: langit, jalan) diberi kelas', 'Peta kota lengkap: tiap rumah bernomor, jalan dan sungai diberi warna kelas'],
  ['Interactive / promptable segmentation', 'Pengguna memberi petunjuk (klik, kotak, teks), model mengeluarkan mask', 'Menunjuk objek lalu asisten memotongnya'],
  ['Mask', 'Citra biner/berlabel hasil segmentasi', 'Stensil'],
  ['Feature (fitur)', 'Angka yang merangkum ciri piksel/area: warna, tekstur, bentuk', 'Ciri-ciri tersangka dalam laporan polisi'],
  ['Feature map', 'Hasil keluaran satu lapisan CNN: "peta" yang menunjukkan di mana suatu pola terdeteksi', 'Peta panas tempat pola garis atau sudut muncul'],
  ['Receptive field', 'Luas area citra asli yang "dilihat" oleh satu neuron', 'Luas pandangan lewat lubang kunci'],
  ['Encoder-decoder', 'Encoder memadatkan citra menjadi representasi bermakna tetapi kecil; decoder mengembalikannya ke ukuran asli untuk diberi label per piksel', 'Merangkum buku lalu menulis ulang rinci dari rangkuman'],
  ['Skip connection', 'Jalur pintas yang membawa detail resolusi tinggi dari encoder langsung ke decoder', 'Catatan pinggir agar detail tidak hilang saat merangkum'],
  ['Global context', 'Informasi dari seluruh citra, bukan hanya sekitar piksel', 'Memahami kata dengan membaca seluruh kalimat'],
  ['Attention', 'Mekanisme yang memberi bobot seberapa penting bagian lain citra bagi suatu bagian', 'Mata yang fokus pada hal relevan di keramaian'],
  ['Self-attention / Transformer', 'Setiap potongan citra (*patch/token*) "bertanya" ke semua potongan lain; menangkap global context sejak lapisan awal', 'Rapat di mana semua orang bisa langsung bicara dengan semua orang'],
  ['Prompt', 'Petunjuk masukan bagi model (titik, kotak, mask kasar, teks)', 'Instruksi singkat untuk asisten'],
  ['Domain shift', 'Perbedaan distribusi data latih dan data uji (sensor, lokasi, cuaca, alat akuisisi berbeda)', 'Murid yang belajar dari buku satu penerbit lalu diuji soal penerbit lain'],
  ['Metrik IoU / Dice', 'Ukuran tumpang tindih mask prediksi dan mask benar; mIoU = rata-rata IoU antarkelas', 'Seberapa pas stensil menutupi gambar asli']
];

/* =====================================================================
   STATE
   ===================================================================== */
const state = {
  expert: store.get('pes-expert', false),
  modern: false,
  rumpun: null,
  tlEras: new Set(ERAS.map((e) => e.id)),
  tlSel: 0,
  famGroup: 'all',
  famEra: 'all',
  famQuery: '',
  openFam: null,
  famTab: 'jelas',
  stage: 'A',
  playTimer: null,
  lin: null,
  cmpGroup: 'all',
  cmpParadigm: 'all',
  cmpQuery: '',
  cmpSort: { col: null, dir: 1 },
  cmpCols: new Set(['karakter', 'evaluasi', 'contoh']),
  impTab: 'baca',
  cmpA: 2,
  cmpB: 11,
  paperKey: 'all',
  paperQuery: '',
  paperVerify: false,
  vFamily: 'all',
  vStatus: new Set(Object.keys(STATUS)),
  vVerify: false,
  vQuery: '',
  lastFocus: null
};

/* =====================================================================
   HERO
   ===================================================================== */
function renderHero() {
  const traced = REFS.filter((r) => r.s !== 'ver').length;
  $('#heroStats').innerHTML = [
    ['16', 'keluarga metode'], ['5', 'rumpun metodologi'], ['7', 'era (1960-an – 2026)'],
    ['9', 'tahap paradigma'], [String(traced), 'referensi terlacak']
  ].map(([b, s]) => `<li><b>${b}</b><span>${s}</span></li>`).join('');

  $('#heroMosaic').innerHTML = FAMILIES.map((f) => `
    <button class="tile" type="button" style="--c:${gc(f.group)}" data-fam="${f.id}" data-modern="${MODERN_FAMS.has(f.id) ? 1 : 0}" title="${esc(f.nama)}">
      <span class="tile-no">${String(f.id).padStart(2, '0')}</span>
      <span class="tile-name">${esc(f.short)}</span>
    </button>`).join('');

  $('#legend').innerHTML = Object.values(GROUPS).map((g) =>
    `<span class="lg" style="--c:${g.color}"><i></i>${esc(g.label)}</span>`).join('');

  const shift = [
    ['Nilai satu piksel', 'A'], ['Batas & daerah', 'C'], ['Struktur global', 'D'],
    ['Fitur yang dipelajari', 'F'], ['Model umum + prompt', 'H']
  ];
  $('#shift').innerHTML = shift.map(([t, s], i) => `
    <li><button type="button" data-goto-stage="${s}" style="--c:${gc(STAGE[s].group)}">
      <span class="sh-no">${i + 1}</span><span>${esc(t)}</span>
    </button></li>`).join('');
}

/* =====================================================================
   A. PETA BESAR
   ===================================================================== */
function renderMap() {
  $('#mapGrid').innerHTML = RUMPUN.map((r) => `
    <article class="rumpun" style="--c:${gc(r.group)}" data-rumpun="${r.id}" data-modern="${r.no >= 4 ? 1 : 0}">
      <button class="rumpun-head" type="button" data-open-rumpun="${r.id}" aria-expanded="false">
        <span class="rumpun-no">${r.no}</span>
        <span class="rumpun-title">${esc(r.nama)}</span>
      </button>
      <div class="rumpun-ciri">${r.ciri.map((c) => `<span>${esc(c)}</span>`).join('')}</div>
      <ul class="rumpun-subs">
        ${r.subs.map((s) => `
          <li><button type="button" class="sub ${s.highlight ? 'sub-hl' : ''}" data-fam="${s.f}" style="--c:${gc(FAM[s.f].group)}" data-modern="${MODERN_FAMS.has(s.f) ? 1 : 0}">
            <span class="dot"></span><span class="sub-name">${esc(s.label)}</span>
            ${s.highlight ? '<span class="sub-star" title="Cabang penting">★</span>' : ''}
            <span class="sub-count">${s.alg.length}</span>
          </button></li>`).join('')}
      </ul>
      ${r.no === 5 ? '<p class="rumpun-layer">↖ dipasang pada arsitektur rumpun 4</p>' : ''}
      <p class="rumpun-q">${esc(r.q)}</p>
      <button class="rumpun-more" type="button" data-open-rumpun="${r.id}">Buka prinsip kerja →</button>
    </article>`).join('');

  $('#taskDims').innerHTML = TASK_DIMS.map((t) =>
    `<button type="button" class="chip chip-link" data-gloss="${esc(GLOSSARY[t.g][0])}" title="${esc(plain(GLOSSARY[t.g][1]))}">${esc(t.label)}</button>`).join('');
}

function openRumpun(id) {
  const r = RUMPUN.find((x) => x.id === id);
  if (!r) return;
  const panel = $('#rumpunPanel');
  if (state.rumpun === id && !panel.hidden) { closeRumpun(); return; }
  state.rumpun = id;
  $$('.rumpun').forEach((el) => {
    const on = el.dataset.rumpun === id;
    el.classList.toggle('active', on);
    $$('[data-open-rumpun]', el).forEach((b) => b.setAttribute('aria-expanded', on ? 'true' : 'false'));
  });
  const fams = [...new Set(r.subs.map((s) => s.f))].map((i) => FAM[i]);
  panel.style.setProperty('--c', gc(r.group));
  panel.innerHTML = `
    <header class="rp-head">
      <span class="rp-no">${r.no}</span>
      <div>
        <p class="eyebrow">Rumpun ${r.no} dari 5</p>
        <h3>${esc(r.nama)}</h3>
      </div>
      <button class="icon-btn rp-close" type="button" data-close-rumpun aria-label="Tutup panel">✕</button>
    </header>
    <div class="rp-grid">
      <section class="rp-sec">
        <h4>Prinsip kerja</h4>
        <p class="rp-principle">${md(r.prinsip)}</p>
        <div class="chips">${r.ciri.map((c) => `<span class="chip chip-c">${esc(c)}</span>`).join('')}</div>
        <p class="rp-q">Pertanyaan yang dijawab: <strong>${esc(r.q)}</strong></p>
        <p class="mini-label">Asumsi dasar tiap keluarga</p>
        <ul class="rp-ideas">
          ${fams.map((f) => `<li><button type="button" class="link" data-fam="${f.id}">${esc(f.short)}</button><span>${md(f.asumsi)}</span></li>`).join('')}
        </ul>
      </section>
      <section class="rp-sec">
        <h4>Daftar metode &amp; contoh algoritma</h4>
        ${r.subs.map((s) => `
          <div class="rp-sub">
            <button type="button" class="link" data-fam="${s.f}">${esc(s.label)}</button>${s.note ? ` <small class="muted">(${esc(s.note)})</small>` : ''}${s.highlight ? ' <span class="badge-fm">cabang penting</span>' : ''}
            <div class="chips">${s.alg.map((a) => `<span class="chip">${esc(a)}</span>`).join('')}</div>
          </div>`).join('')}
      </section>
      <section class="rp-sec">
        <h4>Posisi dalam evolusi</h4>
        <p class="mini-label">Tahap pada diagram paradigma</p>
        <div class="chips">${r.stages.map((sid) => `<button type="button" class="chip chip-link" data-goto-stage="${sid}" style="--c:${gc(STAGE[sid].group)}">${STAGE[sid].no}. ${esc(STAGE[sid].nama)} ↗</button>`).join('')}</div>
        <p class="mini-label">Muncul pada era timeline</p>
        <div class="chips">${r.eras.map((e) => `<button type="button" class="chip chip-link" data-goto-era="${e}" style="--c:${ERAS[e - 1].color}">Era ${e} · ${esc(ERAS[e - 1].nama)} ↗</button>`).join('')}</div>
        <p class="mini-label">Periode keluarga anggota</p>
        <ul class="rp-periode">${fams.map((f) => `<li><span>${esc(f.short)}</span><span class="mono">${esc(f.periode)}</span></li>`).join('')}</ul>
      </section>
    </div>`;
  panel.hidden = false;
  $('#rumpunHint').hidden = true;
  flash(panel);
  if (window.innerWidth < 900) scrollToEl(panel);
}
function closeRumpun() {
  state.rumpun = null;
  $('#rumpunPanel').hidden = true;
  $('#rumpunHint').hidden = false;
  $$('.rumpun').forEach((el) => el.classList.remove('active'));
  $$('[data-open-rumpun]').forEach((b) => b.setAttribute('aria-expanded', 'false'));
}

/* =====================================================================
   B. TIMELINE
   ===================================================================== */
function renderTimeline() {
  $('#eraChips').innerHTML =
    `<button type="button" class="chip-toggle" data-era="all">Semua era</button>` +
    ERAS.map((e) => `<button type="button" class="chip-toggle" data-era="${e.id}" style="--c:${e.color}">
      <span class="dot"></span>${e.id}. ${esc(e.nama)} <span class="count">${TIMELINE.filter((t) => t.era === e.id).length}</span></button>`).join('');
  drawTimelineChart();
  updateTimeline();
}

function drawTimelineChart() {
  const W = 1000, left = 182, right = 24, top = 36, lane = 46;
  const H = top + ERAS.length * lane + 8;
  const x = (y) => left + ((y - 1960) / (2026 - 1960)) * (W - left - right);
  let s = `<svg viewBox="0 0 ${W} ${H}" class="tl-svg" role="img" aria-label="Grafik timeline segmentasi citra 1960-an sampai 2026">`;
  [1960, 1970, 1980, 1990, 2000, 2010, 2020, 2026].forEach((y) => {
    s += `<line x1="${x(y)}" x2="${x(y)}" y1="${top - 6}" y2="${H - 4}" class="tl-grid"/>`;
    s += `<text x="${x(y)}" y="${top - 14}" class="tl-tick" text-anchor="middle">${y}</text>`;
  });
  ERAS.forEach((e, i) => {
    const cy = top + i * lane + lane / 2;
    s += `<g class="tl-lane" data-lane="${e.id}" data-modern="${MODERN_ERAS.has(e.id) ? 1 : 0}" style="--c:${e.color}">`;
    s += `<rect x="4" y="${top + i * lane + 5}" width="${W - 8}" height="${lane - 10}" rx="10" class="tl-lane-bg"/>`;
    s += `<text x="16" y="${cy + 4}" class="tl-lane-label">${e.id}. ${esc(e.nama)}</text>`;
    s += `<line x1="${left}" x2="${W - right}" y1="${cy}" y2="${cy}" class="tl-axis"/>`;
    const items = TIMELINE.filter((t) => t.era === e.id).sort((a, b) => a.yr - b.yr);
    let lastX = -99, flip = 0;
    items.forEach((t) => {
      const cx = x(t.yr);
      let dy = 0;
      if (cx - lastX < 14) { flip++; dy = flip % 2 ? -9 : 9; } else flip = 0;
      lastX = cx;
      s += `<g class="tl-dot" tabindex="0" role="button" data-tl="${t.idx}" aria-label="${esc(t.th + ': ' + t.m)}">
        <circle cx="${cx.toFixed(1)}" cy="${cy + dy}" r="7"/><title>${esc(t.th + ' — ' + t.m)}</title></g>`;
    });
    s += `</g>`;
  });
  s += `</svg>`;
  $('#tlChart').innerHTML = s;
}

function updateTimeline() {
  const all = state.tlEras.size === ERAS.length;
  $$('#eraChips .chip-toggle').forEach((b) => {
    const v = b.dataset.era;
    const on = v === 'all' ? all : state.tlEras.has(+v);
    b.classList.toggle('on', on);
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
  });
  $$('#tlChart .tl-lane').forEach((g) => g.classList.toggle('off', !state.tlEras.has(+g.dataset.lane)));

  const visible = TL_SORTED.filter((t) => state.tlEras.has(t.era));
  if (!visible.some((t) => t.idx === state.tlSel) && visible.length) state.tlSel = visible[0].idx;
  renderTlDetail();

  $('#tlCount').textContent = `(${visible.length} titik)`;
  $('#tlList').innerHTML = ERAS.filter((e) => state.tlEras.has(e.id)).map((e) => `
    <div class="tl-era" style="--c:${e.color}">
      <h4><span class="dot"></span>Era ${e.id} · ${esc(e.nama)}</h4>
      <ol>${TIMELINE.filter((t) => t.era === e.id).map((t) => `
        <li><button type="button" class="tl-item" data-tl="${t.idx}">
          <span class="tl-year mono">${esc(t.th)}</span>
          <span class="tl-what">${md(t.m)}</span>
          <span class="tl-who">${md(t.t)}</span>
          <span class="tl-shift">→ ${md(t.i)}</span>
        </button></li>`).join('')}</ol>
    </div>`).join('');
}

function renderTlDetail() {
  const t = TIMELINE[state.tlSel];
  if (!t) { $('#tlDetail').innerHTML = ''; return; }
  const e = ERAS[t.era - 1];
  $$('#tlChart .tl-dot').forEach((d) => d.classList.toggle('sel', +d.dataset.tl === t.idx));
  const visible = TL_SORTED.filter((x) => state.tlEras.has(x.era));
  const pos = visible.findIndex((x) => x.idx === t.idx);
  $('#tlDetail').style.setProperty('--c', e.color);
  $('#tlDetail').innerHTML = `
    <div class="tld-year mono">${esc(t.th)}</div>
    <div class="tld-body">
      <span class="tld-era"><span class="dot"></span>Era ${e.id} · ${esc(e.nama)}</span>
      <h3>${md(t.m)}</h3>
      <dl>
        <div><dt>Tokoh / paper kunci</dt><dd>${md(t.t)}</dd></div>
        <div><dt>Pergeseran ide</dt><dd class="tld-shift">${md(t.i)}</dd></div>
      </dl>
      ${t.links ? `<p class="tld-links">Sumber: ${t.links.map(([l, u]) => `<a href="${u}" target="_blank" rel="noopener">${esc(l)} ↗</a>`).join(' · ')}</p>` : ''}
    </div>
    <div class="tld-nav">
      <button class="icon-btn" type="button" data-tl-step="-1" aria-label="Titik sebelumnya" ${pos <= 0 ? 'disabled' : ''}>‹</button>
      <span class="mono">${pos + 1}/${visible.length}</span>
      <button class="icon-btn" type="button" data-tl-step="1" aria-label="Titik berikutnya" ${pos >= visible.length - 1 ? 'disabled' : ''}>›</button>
    </div>`;
}

function stepTimeline(d) {
  const visible = TL_SORTED.filter((x) => state.tlEras.has(x.era));
  const pos = visible.findIndex((x) => x.idx === state.tlSel);
  const n = visible[pos + d];
  if (n) { state.tlSel = n.idx; renderTlDetail(); }
}

function toggleEra(v) {
  if (v === 'all') {
    state.tlEras = new Set(ERAS.map((e) => e.id));
  } else {
    const id = +v;
    if (state.tlEras.size === ERAS.length) state.tlEras = new Set([id]);
    else if (state.tlEras.has(id)) { state.tlEras.delete(id); if (!state.tlEras.size) state.tlEras = new Set(ERAS.map((e) => e.id)); }
    else state.tlEras.add(id);
  }
  updateTimeline();
}

function goToEra(e) {
  state.tlEras = new Set([+e]);
  updateTimeline();
  closeModal();
  scrollToEl($('#timeline'));
}

/* =====================================================================
   C+E. KELUARGA METODE
   ===================================================================== */
function renderFamilyControls() {
  const opts = [['all', 'Semua rumpun', null], ...Object.entries(GROUPS).map(([k, g]) => [k, g.label, g.color])];
  $('#famGroups').innerHTML = opts.map(([k, l, c]) =>
    `<button type="button" class="chip-toggle" data-fgroup="${k}" ${c ? `style="--c:${c}"` : ''}>${c ? '<span class="dot"></span>' : ''}${esc(l)}</button>`).join('');
  $('#famEra').innerHTML = `<option value="all">Semua era</option>` +
    ERAS.map((e) => `<option value="${e.id}">Era ${e.id} · ${esc(e.nama)}</option>`).join('');
}

function famText(f) {
  return norm([f.nama, f.short, f.metode, f.pengusul, f.gagasan, f.asumsi, f.input, PARADIGMS[f.pkey], f.masalah, f.kelebihan, f.kelemahan, f.turunan, f.relevansi,
    ...f.detail.map((d) => (typeof d[1] === 'string' ? d[1] : d[1].rows.flat().join(' ')))].join(' '));
}
const FAM_TEXT = Object.fromEntries(FAMILIES.map((f) => [f.id, famText(f)]));

function famMatches(f) {
  const g = state.famGroup;
  if (g !== 'all' && !(f.group === g || (g === 'dl' && f.rumpun === 4))) return false;
  if (state.famEra !== 'all' && !f.eras.includes(+state.famEra)) return false;
  if (state.famQuery && !FAM_TEXT[f.id].includes(norm(state.famQuery))) return false;
  return true;
}

function renderFamilies() {
  $$('#famGroups .chip-toggle').forEach((b) => {
    const on = b.dataset.fgroup === state.famGroup;
    b.classList.toggle('on', on);
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
  });
  const list = FAMILIES.filter(famMatches);
  $('#famCount').textContent = `Menampilkan ${list.length} dari 16 keluarga`;
  $('#famGrid').innerHTML = list.length ? list.map(famCard).join('') :
    `<p class="empty">Tidak ada keluarga yang cocok. Coba kata kunci lain atau reset filter.</p>`;
}

function famCard(f) {
  const ms = splitList(f.metode);
  const shown = ms.slice(0, 5);
  return `
  <article class="fcard" role="button" tabindex="0" data-fam="${f.id}" style="--c:${gc(f.group)}" data-modern="${MODERN_FAMS.has(f.id) ? 1 : 0}" aria-label="Buka detail ${esc(f.nama)}">
    <header class="fc-top">
      <span class="fno">${String(f.id).padStart(2, '0')}</span>
      <span class="ftag">${esc(GROUPS[f.group].short)}</span>
      <span class="fper mono">${esc(f.periode)}</span>
    </header>
    <h3>${esc(f.short)}</h3>
    <p class="fidea">${md(f.gagasan)}</p>
    <p class="fassume"><b>Asumsi</b>${md(f.asumsi)}</p>
    <div class="chips fchips">${shown.map((m) => `<span class="chip">${esc(m)}</span>`).join('')}${ms.length > 5 ? `<span class="chip chip-more">+${ms.length - 5}</span>` : ''}</div>
    <dl class="fpros">
      <div class="prob"><dt>Masalah yang diselesaikan</dt><dd>${md(f.masalah)}</dd></div>
      <div class="pro"><dt>Kekuatan metodologis</dt><dd>${md(f.kelebihan)}</dd></div>
      <div class="con"><dt>Keterbatasan metodologis</dt><dd>${md(f.kelemahan)}</dd></div>
      <div class="rel"><dt>Turunan berikutnya</dt><dd>${md(f.turunan)}</dd></div>
    </dl>
    <p class="expert-only fsrc"><b>Pengusul:</b> ${md(f.pengusul)}</p>
    <span class="fmore">Cara kerja &amp; relasi →</span>
  </article>`;
}

/* ---------- Modal keluarga ---------- */
function openFamily(id, tab) {
  if (!FAM[id]) return;
  state.openFam = +id;
  if (tab) state.famTab = tab;
  renderFamilyModal();
  openModal();
}

function detailBlock([label, content]) {
  const wide = typeof content !== 'string' || content.length > 260;
  const cls = label === 'Kondisi yang sesuai' ? 'db-good' : label === 'Kondisi kurang sesuai' ? 'db-bad' : label === 'Analogi' ? 'db-analog' : label === 'Intuisi' ? 'db-intu' : label === 'Asumsi dasar' ? 'db-assume' : '';
  let body;
  if (typeof content === 'string') body = `<p>${md(content)}</p>`;
  else body = `<div class="table-wrap"><table class="mini"><thead><tr>${content.head.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${content.rows.map((r) => `<tr>${r.map((c, i) => i === 0 ? `<th>${md(c)}</th>` : `<td>${md(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  return `<section class="dblock ${cls} ${wide ? 'wide' : ''}"><h4>${esc(label)}</h4>${body}</section>`;
}

function refLine(r, opts = {}) {
  const st = STATUS[r.s];
  return `<li class="pitem ${r.f ? 'is-verify' : ''}">
    <div class="ptext">
      <span class="p-title">${r.url ? `<a href="${r.url}" target="_blank" rel="noopener">${esc(r.t)}</a>` : esc(r.t)}</span>
      <span class="p-meta">${esc(r.a)} · ${esc(r.y)} · ${esc(r.v)}</span>
      <span class="p-badges"><span class="st-badge" style="--sc:${st.c}">${st.l}</span>${r.doi ? `<span class="doi-chip mono">DOI ${esc(r.doi)}</span>` : ''}${r.f ? '<span class="verify">perlu verifikasi bibliografis</span>' : ''}</span>
    </div>
    ${opts.copy === false ? '' : `<button type="button" class="copy-btn" data-copy-ref="${r.idx}" aria-label="Salin rujukan">Salin</button>`}
  </li>`;
}

function renderFamilyModal() {
  const f = FAM[state.openFam];
  if (!f) return;
  const prev = FAM[f.id - 1] || FAM[16];
  const next = FAM[f.id + 1] || FAM[1];
  const tabs = [['jelas', 'Penjelasan metodologis'], ['relasi', 'Relasi'], ['ringkas', 'Ringkasan tabel'], ['profil', 'Profil kebutuhan'], ['paper', 'Paper kunci']];
  let panel = '';

  if (state.famTab === 'jelas') {
    const all = [f.detail[0], ['Asumsi dasar', f.asumsi], ...f.detail.slice(1)];
    const items = state.expert ? all : all.filter((d) => SIMPLE_LABELS.has(d[0]));
    panel = `<div class="dgrid">${items.map(detailBlock).join('')}</div>` +
      (state.expert ? '' : `<p class="mode-note">Mode Sederhana menampilkan intuisi, asumsi, analogi, dan kondisi berlaku. <button type="button" class="link" data-set-mode="expert">Beralih ke mode Ahli</button> untuk cara kerja dan algoritma penting.</p>`);
  } else if (state.famTab === 'relasi') {
    const st = famStage(f.id);
    const si = STAGE_ORDER.indexOf(st.id);
    const prevS = STAGE[STAGE_ORDER[si - 1]];
    const nextS = STAGE[STAGE_ORDER[si + 1]];
    const sib = st.fams.filter((x) => x !== f.id);
    const linBlock = f.lin.length ? f.lin.map((k) => {
      const par = LIN_PARENTS[k], kid = LIN_KIDS[k];
      return `<div class="rel-lin"><span class="lnode static" style="--c:${gc(LIN_NODES[k][1])}">${esc(LIN_NODES[k][0])}</span>
        <div><span class="mini-label">mewarisi dari</span>${par.length ? par.map((p) => `<span class="chip">${esc(LIN_NODES[p][0])}</span>`).join(' ') : '<span class="muted">—</span>'}</div>
        <div><span class="mini-label">mewariskan ke</span>${kid.length ? kid.map((p) => `<span class="chip">${esc(LIN_NODES[p][0])}</span>`).join(' ') : '<span class="muted">—</span>'}</div></div>`;
    }).join('') : '<p class="muted">Keluarga ini tidak memiliki simpul tersendiri pada diagram silsilah.</p>';
    panel = `
      <div class="rel-chain">
        <div class="rc-box ${prevS ? '' : 'empty'}">${prevS ? `<span>Tahap sebelumnya</span><button type="button" class="link" data-goto-stage="${prevS.id}">${prevS.no}. ${esc(prevS.nama)}</button>` : '<span>Titik awal</span>'}</div>
        <i>→</i>
        <div class="rc-box rc-now" style="--c:${gc(st.group)}"><span>Tahap paradigma</span><button type="button" class="link" data-goto-stage="${st.id}">${st.no}. ${esc(st.nama)}</button><small>Menjawab: ${md(st.inn || 'titik awal')}</small></div>
        <i>→</i>
        <div class="rc-box ${nextS ? '' : 'empty'}">${nextS ? `<span>Tahap berikutnya</span><button type="button" class="link" data-goto-stage="${nextS.id}">${nextS.no}. ${esc(nextS.nama)}</button><small>Dipicu oleh: ${md(st.out)}</small>` : '<span>Garis depan</span>'}</div>
      </div>
      <div class="dgrid">
        ${detailBlock(['Turunan / perkembangan berikutnya', f.turunan])}
        ${detailBlock(['Hubungan dengan metode modern', f.detail.find((d) => d[0] === 'Hubungan dengan metode modern')[1]])}
      </div>
      <h4 class="sub-h">Silsilah ide (diagram I4)</h4>
      ${linBlock}
      ${sib.length ? `<h4 class="sub-h">Keluarga pada tahap paradigma yang sama</h4><div class="chips">${sib.map((x) => `<button type="button" class="chip chip-link" data-fam="${x}" style="--c:${gc(FAM[x].group)}">${esc(FAM[x].short)} ↗</button>`).join('')}</div>` : ''}`;
  } else if (state.famTab === 'ringkas') {
    panel = `
      <div class="cycle">
        <div><span>Masalah</span>${md(f.masalah)}</div><i>→</i>
        <div><span>Gagasan</span>${md(f.gagasan)}</div><i>→</i>
        <div class="c-bad"><span>Kelemahan baru</span>${md(f.kelemahan)}</div><i>→</i>
        <div><span>Turunan berikutnya</span>${md(f.turunan)}</div>
      </div>
      <dl class="cfields">
        <div><dt>Periode</dt><dd class="mono">${esc(f.periode)}</dd></div>
        <div><dt>Paradigma pembelajaran</dt><dd>${esc(PARADIGMS[f.pkey])}</dd></div>
        <div class="full"><dt>Algoritma penting</dt><dd><div class="chips">${splitList(f.metode).map((m) => `<span class="chip">${esc(m)}</span>`).join('')}</div></dd></div>
        <div class="full"><dt>Pengusul / paper kunci (atribusi dokumen sumber)</dt><dd>${md(f.pengusul)}</dd></div>
        <div><dt>Kekuatan metodologis</dt><dd>${md(f.kelebihan)}</dd></div>
        <div><dt>Keterbatasan metodologis</dt><dd>${md(f.kelemahan)}</dd></div>
        <div class="full"><dt>Relevansi modern</dt><dd>${md(f.relevansi)}</dd></div>
        <div class="full muted-row"><dt>Contoh aplikasi (ringkas)</dt><dd>${esc(f.contohR)}</dd></div>
      </dl>`;
  } else if (state.famTab === 'profil') {
    panel = `
      <h4 class="sub-h">Kebutuhan dan karakter</h4>
      <div class="meters">${F1_COLS.map((c, i) => {
        const r = rankF1(f.f1[i]);
        return `<div class="meter"><span class="m-label">${esc(c)}</span><span class="m-bar"><i style="width:${Math.max(6, (r / 3.5) * 100)}%"></i></span><span class="m-val">${esc(f.f1[i])}</span></div>`;
      }).join('')}</div>
      <dl class="cfields">
        <div><dt>Jenis input utama</dt><dd>${esc(f.input)}</dd></div>
        <div><dt>Cocok sebagai baseline?</dt><dd>${esc(f.baseline[0])}</dd></div>
      </dl>
      <p class="note">Skala Rendah / Sedang / Tinggi; "label" = label tingkat piksel untuk pelatihan.</p>
      <button type="button" class="btn btn-ghost btn-sm" data-goto-cmp="${f.id}">Lihat di tabel perbandingan →</button>`;
  } else {
    const rs = REFS.filter((r) => r.k === String(f.id));
    panel = `<ol class="plist">${rs.map((r) => refLine(r)).join('')}</ol>
      <div class="m-actions">
        <button type="button" class="btn btn-ghost btn-sm" data-goto-papers="${f.id}">Buka di Paper Kunci →</button>
        <button type="button" class="btn btn-ghost btn-sm" data-goto-valid="${f.id}">Lihat jejak validasi →</button>
      </div>`;
  }

  $('#modalBody').innerHTML = `
    <header class="m-head" style="--c:${gc(f.group)}">
      <div class="m-meta">
        <span class="fno">${String(f.id).padStart(2, '0')}</span>
        <span class="ftag">${esc(GROUPS[f.group].label)}</span>
        <span class="mono">${esc(f.periode)}</span>
        ${f.eras.map((e) => `<button type="button" class="chip chip-link chip-sm" data-goto-era="${e}" style="--c:${ERAS[e - 1].color}">Era ${e}</button>`).join('')}
      </div>
      <h2 id="modalTitle">${esc(f.nama)}</h2>
      <p class="m-idea">${md(f.gagasan)}</p>
    </header>
    <div class="tabs tabs-sm" role="tablist">
      ${tabs.map(([k, l]) => `<button type="button" role="tab" data-famtab="${k}" aria-selected="${state.famTab === k}">${l}</button>`).join('')}
    </div>
    <div class="m-panel" style="--c:${gc(f.group)}">${panel}</div>
    <footer class="m-foot">
      <button type="button" class="btn btn-ghost btn-sm" data-fam="${prev.id}">← ${esc(prev.short)}</button>
      <span class="muted mono">${f.id} / 16</span>
      <button type="button" class="btn btn-ghost btn-sm" data-fam="${next.id}">${esc(next.short)} →</button>
    </footer>`;
  $('.modal-dialog').scrollTop = 0;
}

/* =====================================================================
   D. EVOLUSI PARADIGMA
   ===================================================================== */
function pnode(id) {
  const s = STAGE[id];
  return `<button type="button" class="pnode" data-stage="${id}" style="--c:${gc(s.group)}" data-modern="${MODERN_STAGES.has(id) ? 1 : 0}">
    <span class="pn-top"><span class="pn-no">${s.no}</span><span class="pn-era">${esc(s.era)}</span></span>
    <span class="pn-name">${esc(s.nama)}</span>
    <span class="pn-sub">${esc(s.sub)}</span>
    <span class="pn-ex">${esc(s.contoh)}</span>
  </button>`;
}
function parrow(to) {
  return `<div class="parrow" data-arrow-to="${to}"><span class="pa-label">${esc(STAGE[to].inn)}</span><span class="pa-line" aria-hidden="true"></span></div>`;
}
function pturn(to) {
  return `<div class="flow-turn" data-arrow-to="${to}">
    <span class="ft-path" aria-hidden="true"></span><span class="ft-path2" aria-hidden="true"></span>
    <span class="pa-label">${esc(STAGE[to].inn)}</span>
  </div>`;
}

function renderParadigm() {
  const row = (ids) => `<div class="flow-row">${ids.map((id, i) => (i ? parrow(id) : '') + pnode(id)).join('')}</div>`;
  $('#flow').innerHTML = row(['A', 'B', 'C']) + pturn('D') + row(['D', 'E', 'F']) + pturn('G') + row(['G', 'H', 'I']) +
    `<p class="flow-foot">Tahap 9 bukan arsitektur tersendiri: strateginya dipasang kembali pada tahap 6–8 (CNN, Transformer/hybrid, foundation model).</p>`;
  selectStage(state.stage, false);
}

function selectStage(id, userAction = true) {
  const s = STAGE[id];
  if (!s) return;
  state.stage = id;
  $$('.pnode').forEach((n) => n.classList.toggle('sel', n.dataset.stage === id));
  $$('[data-arrow-to]').forEach((a) => a.classList.toggle('sel', a.dataset.arrowTo === id));
  const idx = STAGE_ORDER.indexOf(id);
  const nextS = STAGE[STAGE_ORDER[idx + 1]];
  const outLabel = id === 'I' ? 'Hubungan dengan tahap lain' : `Kelemahan yang mendorong tahap berikutnya${nextS ? ` (${esc(nextS.nama)})` : ''}`;
  $('#stagePanel').style.setProperty('--c', gc(s.group));
  $('#stagePanel').innerHTML = `
    <header>
      <span class="sp-no">${s.no}</span>
      <div><p class="eyebrow">Tahap ${s.no} dari 9 · ${esc(s.era)}</p><h3>${esc(s.nama)}</h3><p class="sp-sub">${esc(s.sub)}</p></div>
    </header>
    <div class="sp-grid">
      <div class="sp-card sp-prev"><span>Kelemahan tahap sebelumnya</span><p>${s.inn ? md(s.inn) : 'Titik awal: keputusan diambil dari nilai satu piksel.'}</p></div>
      <div class="sp-card sp-sol"><span>Solusi metodologis tahap ini</span><p>${md(s.solusi)}</p></div>
      <div class="sp-card sp-ex"><span>Metode contoh</span><div class="chips">${splitList(s.contoh).map((m) => `<span class="chip">${esc(m)}</span>`).join('')}</div>
        <span class="sp-fams-l">Keluarga terkait</span>
        <div class="chips">${s.fams.map((f) => `<button type="button" class="chip chip-link" data-fam="${f}" style="--c:${gc(FAM[f].group)}">${esc(FAM[f].short)} ↗</button>`).join('')}</div>
      </div>
      <div class="sp-card sp-next"><span>${outLabel}</span><p>${md(s.out)}</p></div>
    </div>
    ${state.expert ? `<div class="sp-expert"><span class="mini-label">Asumsi dasar keluarga terkait</span><ul>${s.fams.map((f) => `<li><b>${esc(FAM[f].short)}:</b> ${md(FAM[f].asumsi)}</li>`).join('')}</ul></div>` : ''}`;
  if (userAction) flash($('#stagePanel'));
}

function stepStage(d) {
  const i = STAGE_ORDER.indexOf(state.stage);
  const n = (i + d + STAGE_ORDER.length) % STAGE_ORDER.length;
  selectStage(STAGE_ORDER[n]);
}

function togglePlay(force) {
  const btn = $('#stagePlay');
  const on = force === undefined ? !state.playTimer : force;
  clearInterval(state.playTimer);
  state.playTimer = null;
  if (on) {
    state.playTimer = setInterval(() => stepStage(1), 3200);
    stepStage(state.stage === 'I' ? 1 : 0);
  }
  btn.setAttribute('aria-pressed', on ? 'true' : 'false');
  btn.textContent = on ? '❚❚ Jeda' : '▶ Putar alur';
}

function setEvoTab(k) {
  $$('#evoTabs [data-evotab]').forEach((b) => b.setAttribute('aria-selected', b.dataset.evotab === k ? 'true' : 'false'));
  $$('[data-evopanel]').forEach((p) => { p.hidden = p.dataset.evopanel !== k; });
  if (k !== 'alur') togglePlay(false);
}

function goToStage(id) {
  closeModal();
  setEvoTab('alur');
  selectStage(id);
  scrollToEl($('#evolusi'));
}

/* ---------- Silsilah ---------- */
function renderLineage() {
  const tree = (id) => {
    const [label, g] = LIN_NODES[id];
    const kids = LIN_KIDS[id];
    return `<li><button type="button" class="lnode" data-lin="${id}" style="--c:${gc(g)}">${esc(label)}</button>${kids.length ? `<ul>${kids.map(tree).join('')}</ul>` : ''}</li>`;
  };
  $('#linGrid').innerHTML = LIN_ROOTS.map((r) => `
    <div class="lin-tree" style="--c:${gc(LIN_NODES[r][1])}"><ul>${tree(r)}</ul></div>`).join('');
  updateLineage();
}
function linCollect(id, map, acc = new Set()) {
  map[id].forEach((x) => { if (!acc.has(x)) { acc.add(x); linCollect(x, map, acc); } });
  return acc;
}
function updateLineage() {
  const id = state.lin;
  const info = $('#linInfo');
  if (!id) {
    $$('.lnode').forEach((b) => b.classList.remove('l-self', 'l-anc', 'l-desc', 'l-dim'));
    info.innerHTML = `<span class="muted">Belum ada metode dipilih. Metode yang muncul di lebih dari satu pohon (mis. DeepLab, SAM, hybrid) mewarisi ide dari beberapa leluhur.</span>`;
    return;
  }
  const anc = linCollect(id, LIN_PARENTS);
  const desc = linCollect(id, LIN_KIDS);
  $$('.lnode').forEach((b) => {
    const k = b.dataset.lin;
    b.classList.toggle('l-self', k === id);
    b.classList.toggle('l-anc', anc.has(k));
    b.classList.toggle('l-desc', desc.has(k));
    b.classList.toggle('l-dim', k !== id && !anc.has(k) && !desc.has(k));
  });
  const names = (set) => set.size ? [...set].map((k) => `<b>${esc(LIN_NODES[k][0])}</b>`).join(', ') : '<span class="muted">—</span>';
  info.innerHTML = `
    <div><span class="mini-label">Dipilih</span><b>${esc(LIN_NODES[id][0])}</b></div>
    <div><span class="mini-label l-anc-t">Mewarisi ide dari</span>${names(anc)}</div>
    <div><span class="mini-label l-desc-t">Mewariskan ide ke</span>${names(desc)}</div>
    <button type="button" class="btn btn-ghost btn-sm" data-lin-clear>Hapus sorotan</button>`;
}

/* ---------- Kuadran ---------- */
function renderQuadrant() {
  const W = 680, H = 470, pl = 70, pr = 24, pt = 24, pb = 60;
  const iw = W - pl - pr, ih = H - pt - pb;
  const X = (v) => pl + v * iw, Y = (v) => pt + (1 - v) * ih;
  let s = `<svg viewBox="0 0 ${W} ${H}" class="quad-svg" role="img" aria-label="Kuadran kebutuhan label versus pemahaman semantik">`;
  const quads = [
    [0, 0.5, 'Ideal', 'q-ideal', 'start'], [0.5, 0.5, 'Akurat tapi mahal', 'q-a', 'end'],
    [0, 0, 'Murah tapi buta makna', 'q-b', 'end'], [0.5, 0, 'Mahal dan terbatas', 'q-c', 'end']
  ];
  quads.forEach(([qx, qy, label, cls, anchor]) => {
    s += `<rect x="${X(qx)}" y="${Y(qy + 0.5)}" width="${iw / 2}" height="${ih / 2}" class="q-bg ${cls}"/>`;
    const tx = anchor === 'start' ? X(qx) + 12 : X(qx + 0.5) - 12;
    const ty = qy === 0.5 ? Y(1) + 22 : Y(0) - 12;
    s += `<text x="${tx}" y="${ty}" class="q-label" text-anchor="${anchor}">${esc(label)}</text>`;
  });
  s += `<line x1="${X(0.5)}" x2="${X(0.5)}" y1="${Y(0)}" y2="${Y(1)}" class="q-mid"/>`;
  s += `<line x1="${X(0)}" x2="${X(1)}" y1="${Y(0.5)}" y2="${Y(0.5)}" class="q-mid"/>`;
  s += `<rect x="${X(0)}" y="${Y(1)}" width="${iw}" height="${ih}" class="q-frame"/>`;
  s += `<text x="${X(0.5)}" y="${H - 18}" class="q-axis" text-anchor="middle">Sedikit label  →  Banyak label</text>`;
  s += `<text transform="translate(24 ${Y(0.5)}) rotate(-90)" class="q-axis" text-anchor="middle">Hanya kemiripan  →  Paham makna kelas</text>`;
  const crowd = ['Graph Cut', 'K-Means', 'Chan-Vese', 'Watershed', 'Edge', 'Threshold'];
  QUAD_POINTS.forEach((p) => {
    const cx = X(p.x), cy = Y(p.y);
    let label;
    const ci = crowd.indexOf(p.n);
    if (ci >= 0) {
      const lx = X(0.3), ly = Y(0.38) + ci * 19;
      label = `<line x1="${cx}" y1="${cy}" x2="${lx - 6}" y2="${ly - 4}" class="q-leader"/><text x="${lx}" y="${ly}" class="q-pt-label">${esc(p.n)}</text>`;
    } else if (p.x > 0.85) {
      label = `<text x="${cx - 12}" y="${cy + 4}" class="q-pt-label" text-anchor="end">${esc(p.n)}</text>`;
    } else {
      label = `<text x="${cx + 12}" y="${cy + 4}" class="q-pt-label">${esc(p.n)}</text>`;
    }
    s += `<g class="q-pt" data-fam="${p.f}" style="--c:${gc(p.g)}" tabindex="0" role="button" aria-label="${esc(p.n)}">${label}<circle cx="${cx}" cy="${cy}" r="${p.n === 'SAM 3' ? 9 : 7}"/><title>${esc(p.n)} — klik untuk detail keluarga</title></g>`;
  });
  s += `</svg>`;
  $('#quad').innerHTML = s + `<div class="legend legend-sm">${Object.values(GROUPS).map((g) => `<span class="lg" style="--c:${g.color}"><i></i>${esc(g.short)}</span>`).join('')}</div>`;
}

/* =====================================================================
   F. PERBANDINGAN METODE
   ===================================================================== */
function renderCompareControls() {
  $('#cmpGroup').innerHTML = `<option value="all">Semua rumpun</option>` +
    Object.entries(GROUPS).map(([k, g]) => `<option value="${k}">${esc(g.label)}</option>`).join('');
  $('#cmpParadigm').innerHTML = `<option value="all">Semua paradigma</option>` +
    Object.entries(PARADIGMS).map(([k, l]) => `<option value="${k}">${esc(l)}</option>`).join('');
  $('#cmpCols').innerHTML = `<span class="fb-label">Kolom</span>` + CMP_GROUPS.map(([k, l]) =>
    `<button type="button" class="chip-toggle" data-cmpcol="${k}">${esc(l)}</button>`).join('');
}

function renderCompare() {
  const q = state.cmpQuery.trim();
  const cols = CMP_COLS.filter((c) => state.cmpCols.has(c.grp));
  $$('#cmpCols [data-cmpcol]').forEach((b) => {
    const on = state.cmpCols.has(b.dataset.cmpcol);
    b.classList.toggle('on', on);
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
  });

  let rows = FAMILIES.filter((f) => {
    const g = state.cmpGroup;
    if (g !== 'all' && !(f.group === g || (g === 'dl' && f.rumpun === 4))) return false;
    if (state.cmpParadigm !== 'all' && f.pkey !== state.cmpParadigm) return false;
    if (q) {
      const hay = norm([f.nama, f.short, ...CMP_COLS.map((c) => c.get(f))].join(' '));
      if (!hay.includes(norm(q))) return false;
    }
    return true;
  });
  const { col, dir } = state.cmpSort;
  if (col !== null) {
    const cdef = CMP_COLS.find((c) => c.k === col);
    rows = rows.slice().sort((a, b) => {
      if (col === 'nama') return (a.id - b.id) * dir;
      if (cdef.rank) return ((cdef.rank(a) - cdef.rank(b)) * dir) || a.id - b.id;
      return cdef.get(a).localeCompare(cdef.get(b), 'id') * dir;
    });
  }
  const mark = (k) => (col === k ? (dir > 0 ? ' ▲' : ' ▼') : '');

  const head = `<thead><tr>
    <th scope="col" class="c-name"><button type="button" data-sort="nama">Keluarga${mark('nama')}</button></th>
    ${cols.map((c) => `<th scope="col" class="${c.wide ? 'w-wide' : ''} ${c.muted ? 'th-muted' : ''}" aria-sort="${col === c.k ? (dir > 0 ? 'ascending' : 'descending') : 'none'}"><button type="button" data-sort="${c.k}">${esc(c.h)}${c.rank ? ' <span class="sort-ico">↕</span>' : ''}${mark(c.k)}</button></th>`).join('')}
  </tr></thead>`;

  const body = rows.map((f) => {
    const cells = cols.map((c) => {
      const t = c.get(f);
      let cls = c.wide ? 'w-wide' : '';
      if (c.heat) cls += ' ' + heatClass(c.rank(f));
      if (c.base) cls += ' base-' + f.baseline[1];
      if (c.muted) cls += ' td-muted';
      return `<td class="${cls}">${hl(t, q)}</td>`;
    }).join('');
    const hit = q ? ' row-hit' : '';
    return `<tr data-fam="${f.id}" data-modern="${MODERN_FAMS.has(f.id) ? 1 : 0}" style="--c:${gc(f.group)}" tabindex="0" class="${hit}">
      <th scope="row" class="c-name"><span class="dot"></span><span class="cn-no">${f.id}</span>${hl(f.short, q)}</th>${cells}</tr>`;
  }).join('');

  $('#cmpTable').innerHTML = head + `<tbody>${body || `<tr><td colspan="${cols.length + 1}" class="empty">Tidak ada baris yang cocok.</td></tr>`}</tbody>`;
}

function goToCompare(id) {
  closeModal();
  state.cmpGroup = 'all'; state.cmpParadigm = 'all'; state.cmpQuery = ''; state.cmpSort = { col: null, dir: 1 };
  $('#cmpGroup').value = 'all'; $('#cmpParadigm').value = 'all'; $('#cmpSearch').value = '';
  renderCompare();
  scrollToEl($('#perbandingan'));
  setTimeout(() => flash($(`#cmpTable tr[data-fam="${id}"]`)), 450);
}

/* =====================================================================
   H. IMPLIKASI METODOLOGIS
   ===================================================================== */
function renderImplications() {
  $('#axes').innerHTML = IMP_AXES.map((a, i) => `
    <div class="axis" style="--c:${gc(a.g)}"><span class="ax-no">${i + 1}</span><div><b>${esc(a.t)}</b><span>${esc(a.d)}</span></div></div>`).join('<span class="ax-x" aria-hidden="true">×</span>');
  $('#impTabs').innerHTML = IMP_TABS.map(([k, l], i) =>
    `<button type="button" role="tab" data-imptab="${k}" aria-selected="${state.impTab === k}"><span class="mono">${i + 1}</span> ${esc(l)}</button>`).join('');
  renderImpPanel();
}

function miniChain(markId) {
  return `<ol class="mini-chain">${STAGES.map((s, i) => `
    <li style="--c:${gc(s.group)}" class="${markId === s.id ? 'marked' : ''}">
      ${i ? `<span class="mc-arrow" title="${esc(s.inn)}">→</span>` : ''}
      <button type="button" data-goto-stage="${s.id}"><b>${s.no}</b>${esc(s.nama)}</button>
      ${markId === s.id ? '<span class="mc-here">posisi metode ini</span>' : ''}
    </li>`).join('')}</ol>`;
}

function compareTwo() {
  const a = FAM[state.cmpA], b = FAM[state.cmpB];
  const rows = [
    ['Rumpun', (f) => GROUPS[f.group].label],
    ['Paradigma pembelajaran', (f) => PARADIGMS[f.pkey]],
    ['Butuh label', (f) => f.f1[0]],
    ['Jenis input utama', (f) => f.input],
    ['Asumsi dasar', (f) => f.asumsi],
    ['Masalah yang diselesaikan', (f) => f.masalah],
    ['Kekuatan', (f) => f.kelebihan],
    ['Keterbatasan', (f) => f.kelemahan],
    ['Kompleksitas komputasi', (f) => f.f1[4]],
    ['Tahap paradigma', (f) => { const s = famStage(f.id); return `${s.no}. ${s.nama}`; }]
  ];
  return `<div class="table-wrap"><table class="mini cmp2"><thead><tr><th></th>
    <th style="--c:${gc(a.group)}"><span class="dot"></span> ${esc(a.short)}</th><th style="--c:${gc(b.group)}"><span class="dot"></span> ${esc(b.short)}</th></tr></thead>
    <tbody>${rows.map(([l, g]) => `<tr><th>${esc(l)}</th><td>${md(g(a))}</td><td>${md(g(b))}</td></tr>`).join('')}</tbody></table></div>`;
}

function renderImpPanel() {
  $$('#impTabs [data-imptab]').forEach((b) => b.setAttribute('aria-selected', b.dataset.imptab === state.impTab ? 'true' : 'false'));
  const famOpts = (sel) => FAMILIES.map((f) => `<option value="${f.id}" ${sel === f.id ? 'selected' : ''}>${f.id}. ${esc(f.short)}</option>`).join('');
  let h = '';
  switch (state.impTab) {
    case 'baca':
      h = `<h3>Membaca evolusi metode</h3>
        <ol class="steps">${IMP_READ.map((s, i) => `<li><span class="st-no">${i + 1}</span><p>${md(s)}</p></li>`).join('')}</ol>
        <p class="mini-label">Rantai sembilan tahap (klik untuk membuka di diagram paradigma)</p>
        ${miniChain(null)}
        <div class="res-links"><button type="button" class="btn btn-ghost btn-sm" data-goto="keluarga">Lihat siklus tiap keluarga →</button></div>`;
      break;
    case 'banding':
      h = `<h3>Membandingkan keluarga metode</h3>
        <p>Bandingkan keluarga pada dimensi metodologis yang sama, bukan pada hasil satu dataset:</p>
        <div class="dims">${IMP_COMPARE_DIMS.map(([t, d]) => `<div class="dim"><b>${esc(t)}</b><span>${esc(d)}</span></div>`).join('')}</div>
        <p class="callout">Polanya konsisten: makin modern sebuah keluarga, makin tinggi kebutuhan label, data, dan komputasi, tetapi makin tahan noise dan makin bermakna semantik hasilnya. Rumpun strategi pelatihan lahir untuk menurunkan kebutuhan label tersebut.</p>
        <div class="two-pick">
          <p class="mini-label">Bandingkan dua keluarga</p>
          <div class="f-inputs f2">
            <label><span>Keluarga A</span><select data-cmp2="A">${famOpts(state.cmpA)}</select></label>
            <label><span>Keluarga B</span><select data-cmp2="B">${famOpts(state.cmpB)}</select></label>
          </div>
          <div id="cmp2Out">${compareTwo()}</div>
        </div>
        <div class="res-links"><button type="button" class="btn btn-ghost btn-sm" data-goto="perbandingan">Buka tabel perbandingan lengkap →</button></div>`;
      break;
    case 'baseline':
      h = `<h3>Memilih baseline metodologis</h3>
        <p>Baseline yang meyakinkan biasanya mencakup <strong>satu wakil per generasi</strong> yang relevan dengan tugas yang dikaji:</p>
        <div class="bases">${IMP_BASE.map((b) => `
          <div class="base" style="--c:${gc(b.g)}"><span class="base-l">${esc(b.label)}${b.note ? `<small>(${esc(b.note)})</small>` : ''}</span><p>${md(b.text)}</p></div>`).join('')}</div>
        <p class="callout">Gunakan protokol yang sama (pembagian data, augmentasi, metrik, seed acak) dan laporkan rata-rata ± simpangan baku dari beberapa kali run. Kolom "Cocok sebagai baseline?" pada tabel perbandingan merangkum peran tiap keluarga.</p>`;
      break;
    case 'gap':
      h = `<h3>Memahami gap metodologis</h3>
        <p>Gunakan kombinasi keluarga × strategi pelatihan × dimensi tugas untuk mencari sel yang belum terisi. Enam jenis celah yang umum:</p>
        <div class="gaps">${IMP_GAPS.map(([t, q, e]) => `
          <article class="gap"><span class="gap-t">${esc(t)}</span><p class="gap-q">${esc(q)}</p><p class="gap-e"><span>Contoh pola celah</span>${md(e)}</p></article>`).join('')}</div>
        <p class="callout">Verifikasi tiap celah dengan pencarian sistematis (Scopus/IEEE/Google Scholar, kata kunci keluarga + tugas), bukan dari kesan.</p>`;
      break;
    default:
      h = `<h3>Menempatkan metode baru dalam peta evolusi</h3>
        <ul class="pos-list">${IMP_POS.map((p) => `<li>${md(p)}</li>`).join('')}</ul>
        <div class="pos-tool">
          <p class="mini-label">Penanda posisi pada peta (alat bantu)</p>
          <div class="f-inputs f3">
            <label><span>Keluarga induk</span><select data-pos="induk"><option value="">—</option>${famOpts(null)}</select></label>
            <label><span>Keluarga yang dikritisi</span><select data-pos="kritik"><option value="">—</option>${famOpts(null)}</select></label>
            <label><span>Keluarga yang dipinjam idenya</span><select data-pos="pinjam"><option value="">—</option>${famOpts(null)}</select></label>
          </div>
          <div class="pos-out" id="posOut"></div>
          <div id="posChain"></div>
        </div>
        <h4 class="sub-h">Tingkat novelty (dari paling kuat ke paling lemah)</h4>
        <ol class="ladder">${IMP_NOVELTY.map(([t, d], i) => `<li style="--w:${100 - i * 12}%"><span class="ld-no">${i + 1}</span><div><b>${esc(t)}</b><span>${md(d)}</span></div></li>`).join('')}</ol>
        <div class="formula">
          <p class="mini-label">Rumus kalimat novelty — isi kotak untuk merangkai kalimat</p>
          <div class="f-inputs">
            <label><span>Keluarga/metode terdahulu</span><input data-nov="a" placeholder="keluarga/metode terdahulu"></label>
            <label><span>Kelemahan</span><input data-nov="b" placeholder="kelemahan"></label>
            <label><span>Mekanisme baru</span><input data-nov="c" placeholder="mekanisme baru"></label>
            <label><span>Manfaat terukur</span><input data-nov="d" placeholder="manfaat terukur"></label>
            <label><span>Data/tugas uji</span><input data-nov="e" placeholder="data/tugas uji"></label>
          </div>
          <blockquote class="f-out" id="novOut"></blockquote>
          <button type="button" class="btn btn-ghost btn-sm" id="novCopy">Salin kalimat</button>
        </div>`;
  }
  $('#impPanel').innerHTML = h;
  if (state.impTab === 'tempat') { updateNovelty(); updatePosition(); }
}

function updateNovelty() {
  const v = (k, d) => {
    const el = $(`[data-nov="${k}"]`);
    const t = el && el.value.trim();
    return t ? `<b>${esc(t)}</b>` : `<span class="ph">[${d}]</span>`;
  };
  $('#novOut').innerHTML = `"Berbeda dengan ${v('a', 'keluarga/metode terdahulu')} yang ${v('b', 'kelemahan')}, metode ini ${v('c', 'mekanisme baru')} sehingga ${v('d', 'manfaat terukur')} pada ${v('e', 'data/tugas uji')}."`;
}

function updatePosition() {
  const get = (k) => { const el = $(`[data-pos="${k}"]`); return el && el.value ? FAM[+el.value] : null; };
  const items = [['induk', 'Keluarga induk'], ['kritik', 'Dikritisi'], ['pinjam', 'Dipinjam idenya']];
  $('#posOut').innerHTML = items.map(([k, l]) => {
    const f = get(k);
    return `<div class="pos-chip ${f ? '' : 'empty'}" ${f ? `style="--c:${gc(f.group)}"` : ''}><span>${l}</span>${f ? `<button type="button" class="link" data-fam="${f.id}">${esc(f.short)}</button><small>Tahap ${famStage(f.id).no} · ${esc(f.periode)}</small>` : '<em>belum dipilih</em>'}</div>`;
  }).join('');
  const induk = get('induk');
  $('#posChain').innerHTML = induk ? `<p class="mini-label">Posisi pada rantai paradigma</p>${miniChain(famStage(induk.id).id)}` : '';
}

/* =====================================================================
   PAPER KUNCI
   ===================================================================== */
function renderPaperChips() {
  $('#paperChips').innerHTML =
    `<button type="button" class="chip-toggle" data-pkey="all">Semua</button>` +
    `<button type="button" class="chip-toggle" data-pkey="survei">Survei umum</button>` +
    FAMILIES.map((f) => `<button type="button" class="chip-toggle" data-pkey="${f.id}" style="--c:${gc(f.group)}"><span class="dot"></span>${f.id}. ${esc(f.short)}</button>`).join('');
}
function refHay(r) { return norm([r.t, r.a, r.y, r.v, r.doi || '', r.via || '', r.n || ''].join(' ')); }
function renderPapers() {
  $$('#paperChips .chip-toggle').forEach((b) => {
    const on = b.dataset.pkey === state.paperKey;
    b.classList.toggle('on', on);
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
  });
  const q = norm(state.paperQuery.trim());
  const items = REFS.filter((r) =>
    (state.paperKey === 'all' || r.k === state.paperKey) &&
    (!state.paperVerify || r.f || r.s === 'ver') &&
    (!q || refHay(r).includes(q)));
  $('#paperCount').textContent = `${items.length} rujukan ditampilkan · ${REFS.filter((r) => r.f || r.s === 'ver').length} memuat catatan perlu verifikasi`;
  const keys = REF_KEYS.filter((k) => items.some((r) => r.k === k));
  $('#paperList').innerHTML = keys.length ? keys.map((k) => {
    const color = k === 'survei' ? 'var(--muted)' : gc(FAM[k].group);
    return `<section class="pgroup" style="--c:${color}">
      <header><h3><span class="dot"></span>${esc(refFamLabel(k))}</h3>${k !== 'survei' ? `<button type="button" class="link" data-fam="${k}">detail keluarga ↗</button>` : ''}</header>
      <ol class="plist">${items.filter((r) => r.k === k).map((r) => refLine(r)).join('')}</ol>
    </section>`;
  }).join('') : `<p class="empty">Tidak ada rujukan yang cocok.</p>`;
}
function goToPapers(k) {
  closeModal();
  state.paperKey = String(k); state.paperQuery = ''; state.paperVerify = false;
  $('#paperSearch').value = ''; $('#paperVerify').checked = false;
  renderPapers();
  scrollToEl($('#paper'));
}
function refCitation(r) {
  return `${r.a} (${r.y}). ${r.t}. ${r.v}.${r.doi ? ' https://doi.org/' + r.doi : r.url ? ' ' + r.url : ''}`;
}

/* =====================================================================
   VALIDASI REFERENSI
   ===================================================================== */
function renderValidationStatic() {
  const total = REFS.length;
  const counts = Object.fromEntries(Object.keys(STATUS).map((k) => [k, REFS.filter((r) => r.s === k).length]));
  const flagged = REFS.filter((r) => r.f).length;
  const withDoi = REFS.filter((r) => r.doi).length;
  $('#vSummary').innerHTML = `
    <div class="vs-stats">
      <div><b>${total}</b><span>rujukan pada daftar</span></div>
      <div><b>${total - counts.ver}</b><span>terlacak ke sumber resmi</span></div>
      <div><b>${withDoi}</b><span>DOI terlihat langsung</span></div>
      <div><b>${flagged}</b><span>catatan perlu verifikasi</span></div>
    </div>
    <div class="vs-bar" role="img" aria-label="Sebaran status akses">${Object.entries(STATUS).map(([k, s]) => counts[k] ? `<span style="--sc:${s.c};flex:${counts[k]}" title="${s.l}: ${counts[k]}"></span>` : '').join('')}</div>
    <div class="vs-legend">${Object.entries(STATUS).map(([k, s]) => `<span><i style="--sc:${s.c}"></i>${s.l} <b>${counts[k]}</b></span>`).join('')}</div>`;

  $('#vMethod').innerHTML = `
    <ul>
      <li><b>Sumber yang dipakai:</b> metadata Crossref per DOI, resolver doi.org, dan halaman resmi penerbit atau prosiding (IEEE Xplore, Springer, ACM Digital Library, ScienceDirect, nature.com, CVF Open Access, NeurIPS Proceedings, PMLR, OpenReview, arXiv), serta repositori institusi dan katalog perpustakaan untuk buku/tesis.</li>
      <li><b>Aturan DOI:</b> DOI hanya ditulis bila terlihat langsung di Crossref, di URL resmi penerbit, atau di halaman arXiv. Bila tidak, kolom DOI berbunyi "tidak tersedia / belum diverifikasi" dan dipakai URL resmi.</li>
      <li><b>Kendala:</b> API Crossref, OpenAlex, dan resolver doi.org sempat menolak permintaan karena batas laju, sehingga sebagian DOI IEEE belum dapat dikonfirmasi walaupun judulnya cocok di IEEE Xplore.</li>
      <li><b>Sumber klasik tanpa publikasi resmi</b> (mis. Sobel & Feldman 1968) dicatat sebagai catatan bibliografis, bukan dipaksakan menjadi artikel jurnal.</li>
      <li><b>Cakupan:</b> validasi mencakup daftar paper kunci. Atribusi nama–tahun di timeline dan tabel keluarga mengikuti dokumen sumber.</li>
    </ul>
    <p class="mini-label">Arti status akses</p>
    <dl class="st-def">
      <div><dt><span class="st-badge" style="--sc:${STATUS.oa.c}">Open access</span></dt><dd>Teks lengkap tersedia bebas di situs resmi atau repositori institusi.</dd></div>
      <div><dt><span class="st-badge" style="--sc:${STATUS.pre.c}">Preprint/arXiv</span></dt><dd>Hanya ditemukan sebagai preprint; versi publikasi final belum jelas atau belum diverifikasi.</dd></div>
      <div><dt><span class="st-badge" style="--sc:${STATUS.pay.c}">Publisher berbayar</span></dt><dd>Tervalidasi melalui publisher/metadata; full-text mungkin berbayar.</dd></div>
      <div><dt><span class="st-badge" style="--sc:${STATUS.meta.c}">Metadata tersedia</span></dt><dd>Buku, tesis, atau prosiding lama yang tercatat di katalog; teks lengkap tidak dicek.</dd></div>
      <div><dt><span class="st-badge" style="--sc:${STATUS.ver.c}">Perlu verifikasi</span></dt><dd>Tidak ditemukan sumber primer; dicatat sebagai catatan bibliografis.</dd></div>
    </dl>`;

  $('#vFamily').innerHTML = `<option value="all">Semua keluarga</option>` +
    REF_KEYS.map((k) => `<option value="${k}">${esc(refFamLabel(k))}</option>`).join('');
  $('#vStatus').innerHTML = `<span class="fb-label">Status akses</span>` + Object.entries(STATUS).map(([k, s]) =>
    `<button type="button" class="chip-toggle" data-vstatus="${k}" style="--c:${s.c}"><span class="dot"></span>${s.l} <span class="count">${counts[k]}</span></button>`).join('');
}

function renderValidation() {
  $$('#vStatus [data-vstatus]').forEach((b) => {
    const on = state.vStatus.has(b.dataset.vstatus);
    b.classList.toggle('on', on);
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
  });
  const q = norm(state.vQuery.trim());
  const items = REFS.filter((r) =>
    (state.vFamily === 'all' || r.k === state.vFamily) &&
    state.vStatus.has(r.s) &&
    (!state.vVerify || r.f || r.s === 'ver') &&
    (!q || refHay(r).includes(q)));
  $('#vCount').textContent = `Menampilkan ${items.length} dari ${REFS.length} rujukan`;
  const qq = state.vQuery.trim();
  $('#vTable').innerHTML = `
    <thead><tr>
      <th>Keluarga metode</th><th class="w-wide">Paper / referensi</th><th>Penulis</th><th>Tahun</th><th>Venue</th><th>DOI / URL resmi</th><th>Status akses</th><th class="w-wide">Catatan validasi</th>
    </tr></thead>
    <tbody>${items.length ? items.map((r) => {
      const st = STATUS[r.s];
      const notes = refNotes(r);
      return `<tr class="${r.f || r.s === 'ver' ? 'v-flag' : ''}" data-ref="${r.idx}">
        <td class="v-fam">${r.k === 'survei' ? '<span class="muted">Survei umum</span>' : `<button type="button" class="link" data-fam="${r.k}">${esc(refFamLabel(r.k))}</button>`}</td>
        <td class="w-wide"><span class="v-title">${hl(r.t, qq)}</span><small class="v-type">${esc(r.tp)}</small></td>
        <td>${hl(r.a, qq)}</td>
        <td class="mono">${esc(r.y)}</td>
        <td>${hl(r.v, qq)}</td>
        <td class="v-link">${r.doi ? `<span class="mono v-doi">${hl(r.doi, qq)}</span>` : '<span class="muted">tidak tersedia / belum diverifikasi</span>'}${r.url ? `<a href="${r.url}" target="_blank" rel="noopener">tautan resmi ↗</a>` : '<span class="muted">tidak ada tautan</span>'}</td>
        <td><span class="st-badge" style="--sc:${st.c}">${st.l}</span></td>
        <td class="w-wide v-notes"><span class="v-via">Divalidasi via: ${esc(r.via || '—')}</span>${notes.map((n) => `<span>${md(n)}</span>`).join('')}</td>
      </tr>`;
    }).join('') : `<tr><td colspan="8" class="empty">Tidak ada rujukan yang cocok.</td></tr>`}</tbody>`;
}

function goToValidation(k) {
  closeModal();
  state.vFamily = String(k); state.vQuery = ''; state.vVerify = false; state.vStatus = new Set(Object.keys(STATUS));
  $('#vFamily').value = state.vFamily; $('#vSearch').value = ''; $('#vVerify').checked = false;
  renderValidation();
  scrollToEl($('#validasi'));
}

/* =====================================================================
   GLOSARIUM
   ===================================================================== */
function openGlossary(q = '') {
  state.openFam = null;
  $('#modalBody').innerHTML = `
    <header class="m-head" style="--c:var(--accent)">
      <p class="eyebrow">Pengantar</p>
      <h2 id="modalTitle">Glosarium istilah dasar</h2>
    </header>
    <label class="input-search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
      <input id="glossSearch" type="search" placeholder="Cari istilah…" value="${esc(q)}" autocomplete="off"></label>
    <div class="gloss" id="glossList"></div>`;
  const draw = () => {
    const v = norm($('#glossSearch').value.trim());
    const rows = GLOSSARY.filter((g) => !v || norm(g.join(' ')).includes(v));
    $('#glossList').innerHTML = rows.length ? rows.map(([t, d, a]) => `
      <article class="g-item"><h4>${esc(t)}</h4><p>${md(d)}</p><p class="g-an"><span>Analogi</span>${md(a)}</p></article>`).join('') : '<p class="empty">Istilah tidak ditemukan.</p>';
  };
  openModal();
  draw();
  $('#glossSearch').addEventListener('input', draw);
}

/* =====================================================================
   MODAL UMUM
   ===================================================================== */
function openModal() {
  const m = $('#modal');
  if (m.hidden) state.lastFocus = document.activeElement;
  m.hidden = false;
  document.body.classList.add('no-scroll');
  requestAnimationFrame(() => $('.modal-dialog').focus());
}
function closeModal() {
  const m = $('#modal');
  if (m.hidden) return;
  m.hidden = true;
  state.openFam = null;
  document.body.classList.remove('no-scroll');
  if (state.lastFocus && document.contains(state.lastFocus)) state.lastFocus.focus({ preventScroll: true });
}

/* =====================================================================
   PENCARIAN GLOBAL
   ===================================================================== */
let SEARCH_INDEX = [];
function buildSearchIndex() {
  const idx = [];
  FAMILIES.forEach((f) => {
    idx.push({ type: 'Keluarga', label: `${f.id}. ${f.nama}`, sub: f.gagasan, text: FAM_TEXT[f.id], color: gc(f.group), act: () => openFamily(f.id, 'jelas') });
    idx.push({ type: 'Asumsi', label: `Asumsi ${f.short}`, sub: plain(f.asumsi), text: norm(f.asumsi), color: gc(f.group), act: () => openFamily(f.id, 'jelas') });
    splitList(f.metode).forEach((m) => idx.push({ type: 'Metode', label: m, sub: `Keluarga ${f.id} · ${f.short}`, text: norm(m), color: gc(f.group), act: () => openFamily(f.id, 'jelas') }));
  });
  RUMPUN.forEach((r) => r.subs.forEach((s) => s.alg.forEach((a) => {
    idx.push({ type: 'Algoritma', label: a, sub: `${s.label} · Rumpun ${r.no}`, text: norm(a), color: gc(FAM[s.f].group), act: () => openFamily(s.f, 'jelas') });
  })));
  TIMELINE.forEach((t) => idx.push({ type: 'Timeline', label: `${t.th} — ${plain(t.m)}`, sub: plain(t.t), text: norm([t.th, t.m, t.t, t.i].join(' ')), color: ERAS[t.era - 1].color, act: () => {
    state.tlEras = new Set(ERAS.map((e) => e.id)); state.tlSel = t.idx; updateTimeline(); scrollToEl($('#timeline')); setTimeout(() => flash($('#tlDetail')), 400);
  } }));
  STAGES.forEach((s) => idx.push({ type: 'Paradigma', label: `${s.no}. ${s.nama}`, sub: s.sub, text: norm([s.nama, s.sub, s.contoh, s.solusi].join(' ')), color: gc(s.group), act: () => goToStage(s.id) }));
  REFS.forEach((r) => idx.push({ type: 'Paper', label: r.t, sub: `${r.a} · ${r.y}`, text: refHay(r), color: r.k === 'survei' ? 'var(--muted)' : gc(FAM[r.k].group), act: () => {
    state.paperKey = 'all'; state.paperVerify = false; $('#paperVerify').checked = false;
    state.paperQuery = r.t.split(':')[0]; $('#paperSearch').value = state.paperQuery; renderPapers(); scrollToEl($('#paper'));
  } }));
  GLOSSARY.forEach((g) => idx.push({ type: 'Istilah', label: g[0], sub: plain(g[1]), text: norm(g.join(' ')), color: 'var(--accent)', act: () => openGlossary(g[0]) }));
  const seen = new Set();
  SEARCH_INDEX = idx.filter((e) => { const k = e.type + '|' + norm(e.label) + '|' + e.sub; if (seen.has(k)) return false; seen.add(k); return true; });
}

let paletteResults = [];
let paletteSel = 0;
function openPalette(prefill = '') {
  $('#palette').hidden = false;
  document.body.classList.add('no-scroll');
  const inp = $('#paletteInput');
  inp.value = prefill;
  runPalette();
  requestAnimationFrame(() => inp.focus());
}
function closePalette() {
  $('#palette').hidden = true;
  if ($('#modal').hidden) document.body.classList.remove('no-scroll');
}
function runPalette() {
  const raw = $('#paletteInput').value.trim();
  const q = norm(raw);
  if (!q) {
    paletteResults = [];
    $('#paletteResults').innerHTML = `<div class="pal-empty">
      <p>Ketik nama metode, algoritma, asumsi, tokoh, tahun, atau istilah. Contoh:</p>
      <div class="chips">${['Otsu', 'watershed', 'energi', 'SAM 3', 'Chan-Vese', 'nnU-Net', 'domain shift', '1986'].map((s) => `<button type="button" class="chip chip-link" data-pal-try="${s}">${s}</button>`).join('')}</div></div>`;
    return;
  }
  const scored = SEARCH_INDEX.map((e) => {
    const l = norm(e.label);
    let sc = 0;
    if (l === q) sc = 100; else if (l.startsWith(q)) sc = 70; else if (l.includes(q)) sc = 50; else if (e.text.includes(q)) sc = 20;
    if (sc && (e.type === 'Keluarga' || e.type === 'Algoritma' || e.type === 'Metode')) sc += 5;
    return { e, sc };
  }).filter((x) => x.sc > 0).sort((a, b) => b.sc - a.sc).slice(0, 30);
  paletteResults = scored.map((x) => x.e);
  paletteSel = 0;
  $('#paletteResults').innerHTML = paletteResults.length ? paletteResults.map((e, i) => `
    <button type="button" class="pal-item ${i === 0 ? 'sel' : ''}" data-pal="${i}" role="option" style="--c:${e.color}">
      <span class="pal-type">${esc(e.type)}</span>
      <span class="pal-main"><span class="pal-label">${hl(e.label, raw)}</span><span class="pal-sub">${esc(e.sub)}</span></span>
      <span class="pal-go" aria-hidden="true">↵</span>
    </button>`).join('') : `<div class="pal-empty"><p>Tidak ada hasil untuk "<b>${esc(raw)}</b>".</p></div>`;
}
function palMove(d) {
  if (!paletteResults.length) return;
  paletteSel = (paletteSel + d + paletteResults.length) % paletteResults.length;
  $$('.pal-item').forEach((b, i) => b.classList.toggle('sel', i === paletteSel));
  const el = $(`.pal-item[data-pal="${paletteSel}"]`);
  if (el) el.scrollIntoView({ block: 'nearest' });
}
function palChoose(i) {
  const e = paletteResults[i];
  if (!e) return;
  closePalette();
  e.act();
}

/* =====================================================================
   JALUR EVOLUSI MODERN
   ===================================================================== */
const MODERN_PATH = [[10, 'CNN'], [11, 'U-Net family'], [12, 'Transformer/hybrid'], [14, 'Foundation model'], [15, 'Strategi pelatihan & generalisasi']];
function renderModernPath() {
  $('#modernPath').innerHTML = MODERN_PATH.map(([f, l]) =>
    `<li><button type="button" data-fam="${f}" style="--c:${gc(FAM[f].group)}">${esc(l)}</button></li>`).join('');
}
function setModern(on) {
  state.modern = on;
  document.body.classList.toggle('modern-on', on);
  $('#modernBanner').hidden = !on;
  $$('[data-modern-toggle].btn-modern').forEach((b) => {
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
    b.lastChild.textContent = on ? 'Sembunyikan Jalur Evolusi Modern' : 'Tampilkan Jalur Evolusi Modern';
  });
  if (on) {
    setEvoTab('alur');
    selectStage('F', false);
    scrollToEl($('#evolusi'));
    toast('Jalur modern disorot di seluruh halaman');
  }
}

/* =====================================================================
   MODE & TEMA
   ===================================================================== */
function setMode(expert) {
  state.expert = expert;
  store.set('pes-expert', expert);
  document.body.classList.toggle('expert', expert);
  $$('[data-mode]').forEach((b) => b.setAttribute('aria-pressed', (b.dataset.mode === 'expert') === expert ? 'true' : 'false'));
  selectStage(state.stage, false);
  if (state.openFam && !$('#modal').hidden) renderFamilyModal();
}
function currentTheme() {
  const t = document.documentElement.getAttribute('data-theme');
  if (t) return t;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}
function toggleTheme() {
  const next = currentTheme() === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  try { localStorage.setItem('pes-theme', next); } catch (e) { /* abaikan */ }
}

/* =====================================================================
   SCROLLSPY
   ===================================================================== */
function initScrollSpy() {
  const links = $$('#mainnav a');
  const map = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        links.forEach((l) => l.classList.remove('active'));
        const a = map.get(en.target.id);
        if (a) {
          a.classList.add('active');
          const nav = $('#mainnav');
          const left = a.offsetLeft - nav.clientWidth / 2 + a.clientWidth / 2;
          nav.scrollTo({ left, behavior: reduceMotion ? 'auto' : 'smooth' });
        }
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach((s) => obs.observe(s));
}

/* =====================================================================
   CLIPBOARD
   ===================================================================== */
function copyText(t) {
  const done = () => toast('Disalin ke clipboard');
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(t).then(done, () => fallbackCopy(t, done));
  } else fallbackCopy(t, done);
}
function fallbackCopy(t, cb) {
  const ta = document.createElement('textarea');
  ta.value = t; ta.style.position = 'fixed'; ta.style.opacity = '0';
  document.body.appendChild(ta); ta.select();
  try { document.execCommand('copy'); cb(); } catch (e) { toast('Gagal menyalin'); }
  ta.remove();
}

/* =====================================================================
   EVENT
   ===================================================================== */
function onClick(e) {
  const t = e.target;
  let el;
  if (t.closest('a[href]') && !t.closest('[data-fam]')) return;

  if ((el = t.closest('[data-close]'))) { closeModal(); return; }
  if ((el = t.closest('[data-pclose]'))) { closePalette(); return; }
  if ((el = t.closest('[data-pal]'))) { palChoose(+el.dataset.pal); return; }
  if ((el = t.closest('[data-pal-try]'))) { $('#paletteInput').value = el.dataset.palTry; runPalette(); $('#paletteInput').focus(); return; }
  if ((el = t.closest('[data-copy-ref]'))) { copyText(refCitation(REFS[+el.dataset.copyRef])); return; }
  if ((el = t.closest('[data-modern-toggle]'))) { setModern(!state.modern); return; }
  if ((el = t.closest('[data-set-mode]'))) { setMode(el.dataset.setMode === 'expert'); return; }
  if ((el = t.closest('[data-mode]'))) { setMode(el.dataset.mode === 'expert'); return; }
  if ((el = t.closest('[data-goto-stage]'))) { goToStage(el.dataset.gotoStage); return; }
  if ((el = t.closest('[data-goto-era]'))) { goToEra(el.dataset.gotoEra); return; }
  if ((el = t.closest('[data-goto-cmp]'))) { goToCompare(+el.dataset.gotoCmp); return; }
  if ((el = t.closest('[data-goto-papers]'))) { goToPapers(el.dataset.gotoPapers); return; }
  if ((el = t.closest('[data-goto-valid]'))) { goToValidation(el.dataset.gotoValid); return; }
  if ((el = t.closest('[data-goto]'))) { scrollToEl($('#' + el.dataset.goto)); return; }
  if ((el = t.closest('[data-gloss]'))) { openGlossary(el.dataset.gloss); return; }
  if ((el = t.closest('[data-close-rumpun]'))) { closeRumpun(); return; }
  if ((el = t.closest('[data-open-rumpun]'))) { openRumpun(el.dataset.openRumpun); return; }
  if ((el = t.closest('[data-famtab]'))) { state.famTab = el.dataset.famtab; renderFamilyModal(); return; }
  if ((el = t.closest('[data-fam]'))) { openFamily(+el.dataset.fam); return; }

  if ((el = t.closest('[data-era]'))) { toggleEra(el.dataset.era); return; }
  if ((el = t.closest('[data-tl-step]'))) { stepTimeline(+el.dataset.tlStep); return; }
  if ((el = t.closest('[data-tl]'))) { state.tlSel = +el.dataset.tl; renderTlDetail(); if (el.classList.contains('tl-item')) flash($('#tlDetail')); return; }

  if ((el = t.closest('[data-fgroup]'))) { state.famGroup = el.dataset.fgroup; renderFamilies(); return; }

  if ((el = t.closest('[data-stage]'))) { togglePlay(false); selectStage(el.dataset.stage); return; }
  if ((el = t.closest('[data-evotab]'))) { setEvoTab(el.dataset.evotab); return; }
  if ((el = t.closest('[data-lin-clear]'))) { state.lin = null; updateLineage(); return; }
  if ((el = t.closest('[data-lin]'))) { state.lin = state.lin === el.dataset.lin ? null : el.dataset.lin; updateLineage(); return; }

  if ((el = t.closest('[data-cmpcol]'))) {
    const k = el.dataset.cmpcol;
    if (state.cmpCols.has(k)) { if (state.cmpCols.size > 1) state.cmpCols.delete(k); } else state.cmpCols.add(k);
    renderCompare(); return;
  }
  if ((el = t.closest('[data-sort]'))) {
    const c = el.dataset.sort;
    if (state.cmpSort.col === c) state.cmpSort.dir *= -1; else state.cmpSort = { col: c, dir: 1 };
    renderCompare(); return;
  }

  if ((el = t.closest('[data-imptab]'))) { state.impTab = el.dataset.imptab; renderImpPanel(); return; }
  if ((el = t.closest('#novCopy'))) { copyText(plain($('#novOut').textContent)); return; }

  if ((el = t.closest('[data-pkey]'))) { state.paperKey = el.dataset.pkey; renderPapers(); return; }
  if ((el = t.closest('[data-vstatus]'))) {
    const k = el.dataset.vstatus;
    const all = state.vStatus.size === Object.keys(STATUS).length;
    if (all) state.vStatus = new Set([k]);
    else if (state.vStatus.has(k)) { state.vStatus.delete(k); if (!state.vStatus.size) state.vStatus = new Set(Object.keys(STATUS)); }
    else state.vStatus.add(k);
    renderValidation(); return;
  }
}

function onKey(e) {
  const tag = (e.target.tagName || '').toLowerCase();
  const itype = (e.target.type || '').toLowerCase();
  const typing = (tag === 'input' && !['checkbox', 'radio', 'button'].includes(itype)) || tag === 'textarea' || tag === 'select';

  if (!$('#palette').hidden) {
    if (e.key === 'Escape') { e.preventDefault(); closePalette(); return; }
    if (e.key === 'ArrowDown') { e.preventDefault(); palMove(1); return; }
    if (e.key === 'ArrowUp') { e.preventDefault(); palMove(-1); return; }
    if (e.key === 'Enter') { e.preventDefault(); palChoose(paletteSel); return; }
    return;
  }
  if (e.key === 'Escape') { if (!$('#modal').hidden) { closeModal(); return; } }
  if (!typing && (e.key === '/' || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k'))) {
    e.preventDefault(); openPalette(); return;
  }
  if (!typing && (e.key === 'Enter' || e.key === ' ')) {
    const el = e.target.closest('[role="button"][data-fam], [role="button"][data-tl], tr[data-fam], .q-pt');
    if (el) { e.preventDefault(); el.dispatchEvent(new MouseEvent('click', { bubbles: true })); }
  }
  if (!$('#modal').hidden && state.openFam && !typing) {
    if (e.key === 'ArrowRight') openFamily(state.openFam === 16 ? 1 : state.openFam + 1);
    if (e.key === 'ArrowLeft') openFamily(state.openFam === 1 ? 16 : state.openFam - 1);
  }
}

function bindInputs() {
  let t1;
  $('#famSearch').addEventListener('input', (e) => { clearTimeout(t1); t1 = setTimeout(() => { state.famQuery = e.target.value.trim(); renderFamilies(); }, 120); });
  $('#famEra').addEventListener('change', (e) => { state.famEra = e.target.value; renderFamilies(); });
  $('#cmpSearch').addEventListener('input', (e) => { state.cmpQuery = e.target.value; renderCompare(); });
  $('#cmpGroup').addEventListener('change', (e) => { state.cmpGroup = e.target.value; renderCompare(); });
  $('#cmpParadigm').addEventListener('change', (e) => { state.cmpParadigm = e.target.value; renderCompare(); });
  $('#cmpReset').addEventListener('click', () => {
    state.cmpGroup = 'all'; state.cmpParadigm = 'all'; state.cmpQuery = ''; state.cmpSort = { col: null, dir: 1 };
    state.cmpCols = new Set(['karakter', 'evaluasi', 'contoh']);
    $('#cmpGroup').value = 'all'; $('#cmpParadigm').value = 'all'; $('#cmpSearch').value = '';
    renderCompare();
  });
  $('#paperSearch').addEventListener('input', (e) => { state.paperQuery = e.target.value; renderPapers(); });
  $('#paperVerify').addEventListener('change', (e) => { state.paperVerify = e.target.checked; renderPapers(); });
  $('#vSearch').addEventListener('input', (e) => { state.vQuery = e.target.value; renderValidation(); });
  $('#vFamily').addEventListener('change', (e) => { state.vFamily = e.target.value; renderValidation(); });
  $('#vVerify').addEventListener('change', (e) => { state.vVerify = e.target.checked; renderValidation(); });
  $('#vReset').addEventListener('click', () => {
    state.vFamily = 'all'; state.vQuery = ''; state.vVerify = false; state.vStatus = new Set(Object.keys(STATUS));
    $('#vFamily').value = 'all'; $('#vSearch').value = ''; $('#vVerify').checked = false;
    renderValidation();
  });
  $('#paletteInput').addEventListener('input', runPalette);
  $('#searchOpen').addEventListener('click', () => openPalette());
  $('#glossaryOpen').addEventListener('click', () => openGlossary());
  $('#themeToggle').addEventListener('click', toggleTheme);
  $('#stagePrev').addEventListener('click', () => { togglePlay(false); stepStage(-1); });
  $('#stageNext').addEventListener('click', () => { togglePlay(false); stepStage(1); });
  $('#stagePlay').addEventListener('click', () => togglePlay());
  $('#impPanel').addEventListener('input', (e) => { if (e.target.matches('[data-nov]')) updateNovelty(); });
  $('#impPanel').addEventListener('change', (e) => {
    if (e.target.matches('[data-pos]')) updatePosition();
    if (e.target.matches('[data-cmp2]')) {
      if (e.target.dataset.cmp2 === 'A') state.cmpA = +e.target.value; else state.cmpB = +e.target.value;
      $('#cmp2Out').innerHTML = compareTwo();
    }
  });
  $('#tlChart').addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); stepTimeline(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); stepTimeline(-1); }
  });
}

/* =====================================================================
   INIT
   ===================================================================== */
function init() {
  document.body.classList.toggle('expert', state.expert);
  $$('[data-mode]').forEach((b) => b.setAttribute('aria-pressed', (b.dataset.mode === 'expert') === state.expert ? 'true' : 'false'));

  renderHero();
  renderMap();
  renderTimeline();
  renderFamilyControls();
  renderFamilies();
  renderParadigm();
  renderLineage();
  renderQuadrant();
  renderCompareControls();
  renderCompare();
  renderImplications();
  renderPaperChips();
  renderPapers();
  renderValidationStatic();
  renderValidation();
  renderModernPath();
  buildSearchIndex();

  document.addEventListener('click', onClick);
  document.addEventListener('keydown', onKey);
  bindInputs();
  initScrollSpy();
}

document.addEventListener('DOMContentLoaded', init);
