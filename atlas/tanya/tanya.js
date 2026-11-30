/* Tanya Atlas, Tingkat A.
   Bukan AI generatif: jawaban hanya disusun dari KUTIPAN data Atlas (window.TAKSO dari
   taksonomi-segmentasi/data.js dan window.SLR dari atlas/slr/slr.js), memakai templat kalimat tetap.
   Tanpa jaringan, tanpa dependensi. Semua teks ke DOM lewat textContent.
   Inti (createEngine/answer) murni dan dapat diuji di Node: lihat uji.cjs. */
(function () {
  'use strict';

  /* ================= 1. Normalisasi teks ================= */
  function fold(s) { return String(s == null ? '' : s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }

  /* Frasa disatukan dulu agar kueri dan data memakai bentuk yang sama. */
  var PHRASES = [
    [/\bfuture works?\b/g, ' gap '], [/\bfuture directions?\b/g, ' gap '], [/\bresearch gaps?\b/g, ' gap '],
    [/\bremote sensing\b/g, ' penginderaan '], [/\bpenginderaan jauh\b/g, ' penginderaan '],
    [/\bdomain[\s-]generali[sz]ation\b/g, ' dg '], [/\bgeneralisasi domain\b/g, ' dg '],
    [/\bunsupervised domain adaptation\b/g, ' uda '], [/\bdomain[\s-]adaptation\b/g, ' uda '], [/\badaptasi domain\b/g, ' uda '],
    [/\bdomain shift\b/g, ' domainshift '], [/\bpergeseran domain\b/g, ' domainshift '], [/\bpindah domain\b/g, ' domainshift '],
    [/\bsegment anything\b/g, ' sam '], [/\bsam[\s-]*([123])\b/g, ' sam$1 '],
    [/\bfoundation[\s-]models?\b/g, ' foundation sam '], [/\bmodel fondasi\b/g, ' foundation sam '], [/\bfoundation\b/g, ' foundation '],
    [/\bdeep[\s-]learning\b/g, ' deeplearning '], [/\bmachine[\s-]learning\b/g, ' machinelearning '], [/\bpembelajaran mesin\b/g, ' machinelearning '],
    [/\bactive[\s-]contours?\b/g, ' activecontour '], [/\bkontur aktif\b/g, ' activecontour '], [/\blevel[\s-]set\b/g, ' levelset '],
    [/\bgraph[\s-]cuts?\b/g, ' graphcut '], [/\bnormali[sz]ed[\s-]cuts?\b/g, ' ncut '], [/\bsuper[\s-]?pixels?\b/g, ' superpixel '],
    [/\bmask[\s-]?r[\s-]?cnn\b/g, ' maskrcnn '], [/\bself[\s-]supervised\b/g, ' selfsupervised '], [/\bsemi[\s-]supervised\b/g, ' semisupervised '],
    [/\bweakly[\s-]supervised\b/g, ' weaklysupervised '], [/\bk[\s-]means\b/g, ' kmeans '], [/\bc[\s-]means\b/g, ' cmeans '],
    [/\bnnu[\s-]net\b/g, ' nnunet '], [/\bu[\s-]?mamba\b/g, ' umamba '], [/\bu[\s-]net\b/g, ' unet '], [/\bswin[\s-]unet\b/g, ' swinunet '],
    [/\bdeeplab\s*v?(\d)\s*\+/g, ' deeplab deeplabv$1plus '], [/\bdeeplab\s*v(\d)\b/g, ' deeplab deeplabv$1 '],
    [/\bcara\s+kerja(nya)?\b/g, ' carakerja '], [/\bencoder[\s-–]+decoder\b/g, ' encoderdecoder '], [/\bstate[\s-]space\b/g, ' statespace '],
    [/\bmean[\s-]shift\b/g, ' meanshift '], [/\bmean[\s-]teacher\b/g, ' meanteacher '], [/\bregion[\s-]growing\b/g, ' regiongrowing '],
    [/\bsplit\s*(&|and|dan)\s*merge\b/g, ' splitmerge '], [/\bsystematic (literature )?reviews?\b/g, ' slr '], [/\btinjauan (pustaka )?sistematis\b/g, ' slr '],
    [/\bgrounding[\s-]dino\b/g, ' groundingdino '], [/\bgrounded[\s-]sam\b/g, ' groundedsam '], [/\bhq[\s-]sam\b/g, ' hqsam '],
    [/\bmobile[\s-]?sam\b/g, ' mobilesam '], [/\bfast[\s-]?sam\b/g, ' fastsam '], [/\bmed[\s-]?sam\b/g, ' medsam '],
    [/\bchan[\s-–]+vese\b/g, ' chanvese '], [/\bmumford[\s-–]+shah\b/g, ' mumfordshah '], [/\bgmm[\s-–]+em\b/g, ' gmm em '],
    [/\bmask2former\b/g, ' mask2former '], [/\bpanopti[ck]\b/g, ' panoptic '], [/\bmorfologi matematis\b/g, ' morfologi ']
  ];

  var SYN = {
    semantic: 'semantik', semantis: 'semantik', landslide: 'longsor', landslides: 'longsor', tanah: 'longsor',
    celah: 'gap', gaps: 'gap', kekosongan: 'gap',
    keunggulan: 'kelebihan', pros: 'kelebihan', kekuatan: 'kelebihan', advantage: 'kelebihan', advantages: 'kelebihan', unggulnya: 'kelebihan',
    keterbatasan: 'kelemahan', cons: 'kelemahan', kekurangan: 'kelemahan', limitation: 'kelemahan', limitations: 'kelemahan', weakness: 'kelemahan', weaknesses: 'kelemahan', batasan: 'kelemahan',
    perbedaan: 'beda', berbeda: 'beda', bedanya: 'beda', banding: 'beda', bandingkan: 'beda', perbandingan: 'beda', dibanding: 'beda', dibandingkan: 'beda', membandingkan: 'beda', versus: 'beda', vs: 'beda', compare: 'beda', difference: 'beda', differences: 'beda', membedakan: 'beda',
    pengusul: 'siapa', penemu: 'siapa', mengusulkan: 'siapa', diusulkan: 'siapa', penggagas: 'siapa', pencipta: 'siapa', menemukan: 'siapa', ditemukan: 'siapa', who: 'siapa',
    tahun: 'kapan', year: 'kapan', when: 'kapan',
    rujukan: 'sumber', referensi: 'sumber', paper: 'sumber', papers: 'sumber', makalah: 'sumber', sitasi: 'sumber', pustaka: 'sumber', reference: 'sumber', references: 'sumber', artikel: 'sumber', bacaan: 'sumber', literatur: 'sumber',
    instans: 'instance', panoptik: 'panoptic', segmentation: 'segmentasi', segment: 'segmentasi', segmen: 'segmentasi',
    threshold: 'ambang', thresholding: 'ambang', pengambangan: 'ambang', edge: 'tepi', edges: 'tepi', region: 'wilayah', regions: 'wilayah',
    cluster: 'clustering', klaster: 'clustering', klastering: 'clustering', klasterisasi: 'clustering', pengklasteran: 'clustering',
    graf: 'graph', transformers: 'transformer', hybrid: 'hibrida', hibrid: 'hibrida', ensemble: 'hibrida', fusi: 'hibrida', fusion: 'hibrida',
    generalization: 'generalisasi', generalisation: 'generalisasi', adaptation: 'adaptasi',
    hipotesa: 'hipotesis', hypothesis: 'hipotesis', hypotheses: 'hipotesis', peluang: 'hipotesis', novelty: 'hipotesis', kebaruan: 'hipotesis',
    medical: 'medis', medik: 'medis', image: 'citra', images: 'citra', gambar: 'citra',
    anotasi: 'label', labels: 'label', labeling: 'label', pelabelan: 'label',
    efficient: 'efisien', efisiensi: 'efisien', lightweight: 'efisien', ringan: 'efisien', boundary: 'batas', boundaries: 'batas',
    uncertainty: 'ketidakpastian', accuracy: 'akurasi', performa: 'kinerja', performance: 'kinerja',
    task: 'tugas', tasks: 'tugas', history: 'sejarah', asal: 'sejarah', lahir: 'sejarah', muncul: 'sejarah', asalnya: 'sejarah',
    example: 'contoh', examples: 'contoh', aplikasi: 'contoh', penerapan: 'contoh', diterapkan: 'contoh', dipakai: 'contoh', digunakan: 'contoh',
    morphology: 'morfologi', interactive: 'interaktif', survey: 'survei', surveys: 'survei', review: 'tinjauan', reviews: 'tinjauan',
    bekerja: 'carakerja', langkah: 'carakerja', mekanisme: 'carakerja', prinsip: 'carakerja', how: 'carakerja', works: 'carakerja',
    ketahanan: 'tahan', robust: 'tahan', robustness: 'tahan', bertahan: 'tahan',
    relevansi: 'modern', relevan: 'modern', kini: 'modern', binary: 'biner', polyp: 'polip', tumor: 'tumor'
  };
  var STOP = {};
  ('apa itu yang dan di ke dari adalah ialah untuk dengan pada ini the of a an and or for in on to is are by as be it its what which ' +
   'jelaskan sebutkan terangkan uraikan bagaimana menurut tentang apakah mana saja semua dalam atau ada bisa dapat juga akan oleh sebagai ' +
   'lebih para kah sih dong tolong mohon saya kami kita anda aku berapa seperti antara yaitu yakni serta sudah maksud dimaksud arti ' +
   'pengertian definisi beri berikan tunjukkan ceritakan dkk et al hal tersebut nya pun lah do does did can about list daftar membahas dibahas ' +
   'terkait mengenai soal hanya cukup secara sebuah suatu satu kalau jika agar supaya terhadap punya memiliki mempunyai tiap setiap').split(' ').forEach(function (w) { STOP[w] = 1; });
  /* Kata umum: ikut dicari, tetapi tidak dihitung sebagai bukti cakupan. */
  var GENERIC = {};
  ('segmentasi citra metode model data riset penelitian algoritma teknik pendekatan keluarga atlas peta method methods approach ' +
   'slr survei tinjauan jenis macam utama baru modern umum bidang studi baik bagus buruk kuat hebat').split(' ').forEach(function (w) { GENERIC[w] = 1; });
  /* Kata maksud: dipakai untuk mendeteksi maksud, bukan untuk cakupan. */
  var INTENTW = {};
  'beda siapa kapan sumber kelebihan kelemahan carakerja hipotesis gap kinerja contoh sejarah tugas terbaik modern'.split(' ').forEach(function (w) { INTENTW[w] = 1; });
  var METRIC = { miou: 1, iou: 1, dice: 1, f1: 1, akurasi: 1, kinerja: 1, persen: 1, skor: 1, nilai: 1, angka: 1, presisi: 1, recall: 1 };

  function stem(t) {
    if (t.length > 6 && /nya$/.test(t)) t = t.slice(0, -3);
    if (t.length > 4 && /s$/.test(t) && !/(ss|us|is|as)$/.test(t)) t = t.slice(0, -1);
    return t;
  }
  function prep(s) { var x = ' ' + fold(s) + ' '; for (var i = 0; i < PHRASES.length; i++) x = x.replace(PHRASES[i][0], PHRASES[i][1]); return x; }
  /* Token kanonik; stopword dibuang. */
  function tokens(s) {
    var raw = prep(s).replace(/[^a-z0-9]+/g, ' ').trim().split(' '), out = [];
    for (var i = 0; i < raw.length; i++) {
      var t = raw[i]; if (!t || STOP[t]) continue;
      if (SYN[t]) t = SYN[t]; else { t = stem(t); if (SYN[t]) t = SYN[t]; }
      if (t.length < 2 && !/\d/.test(t)) continue;
      out.push(t);
    }
    return out;
  }
  function isNum(t) { return /^\d+$/.test(t); }

  function lev1(a, b) { /* jarak edit <= 1 ? */
    if (a === b) return true; var la = a.length, lb = b.length; if (Math.abs(la - lb) > 1) return false;
    var i = 0, j = 0, e = 0;
    while (i < la && j < lb) { if (a[i] === b[j]) { i++; j++; continue; } if (++e > 1) return false; if (la > lb) i++; else if (lb > la) j++; else { i++; j++; } }
    return e + (la - i) + (lb - j) <= 1;
  }

  /* ================= 2. Mesin ================= */
  function createEngine(T, SLRD) {
    T = T || {}; var rows = (SLRD && SLRD.rows) || [], THEMES = (SLRD && SLRD.themes) || {};
    var S = T.S || {}, NODES = T.N || [], G = T.G || {}, H = T.H || [], OLDF = T.OLDF || {}, OLDF_COLS = T.OLDF_COLS || [];
    var FAM = {}, famList = NODES.filter(function (n) { return n.idea; });
    famList.forEach(function (n) { FAM[n.id] = n; });

    var STAT = { v: 'metadata cocok', r: 'register', u: 'belum diverifikasi' };
    function srcObj(k) { var s = S[k]; return s ? { key: k, t: s.t, v: s.v, u: /^https?:\/\//.test(s.u || '') ? s.u : '', s: s.s, status: STAT[s.s] || s.s, n: s.n || '' } : null; }

    /* Baris SLR -> kunci S (lewat DOI atau nomor arXiv). Tidak ada kecocokan = tidak ada sitasi S. */
    function slrKey(r) {
      var d = (r.doi || '').toLowerCase(), ax = /arxiv\s+(\d{4}\.\d{4,5})/i.exec(r.v || ''), hits = [];
      Object.keys(S).forEach(function (k) { var u = (S[k].u || '').toLowerCase(); if ((d && u.indexOf(d) >= 0) || (ax && u.indexOf(ax[1]) >= 0)) hits.push(k); });
      return hits;
    }
    rows.forEach(function (r) { r._src = slrKey(r); });
    function bacaLevel(b) {
      b = fold(b);
      if (/pdf penuh/.test(b)) return 'PDF penuh'; if (/pdf: isi utama|pdf isi utama/.test(b)) return 'PDF isi utama'; if (/pdf/.test(b)) return 'PDF sebagian';
      if (/abstrak/.test(b)) return 'abstrak'; if (/ringkasan web/.test(b)) return 'ringkasan web'; if (/judul/.test(b)) return 'judul'; return b || 'belum diketahui';
    }
    function ownLabel(text, dflt) { var m = /\[(Fakta[^\]]*|Interpretasi[^\]]*|Dugaan[^\]]*|Usulan[^\]]*)\]/.exec(text || ''); return m ? m[1] : dflt; }

    /* ---- 2a. Potong basis menjadi chunk ---- */
    var CH = [];
    var KIND = {
      'keluarga-ide': 'Ide keluarga', 'keluarga-cara-kerja': 'Cara kerja', 'kelebihan': 'Kelebihan', 'kelemahan': 'Kelemahan', 'sejarah': 'Sejarah/lahir',
      'algoritma': 'Algoritma & tahun', 'relevansi-modern': 'Relevansi modern', 'contoh': 'Contoh', 'hipotesis': 'Hipotesis', 'sumber': 'Sumber',
      'baris-SLR': 'Baris Tabel SLR', 'gap-SLR': 'Gap menurut artikel SLR', 'tugas': 'Jenis tugas', 'glosarium': 'Glosarium', 'linimasa': 'Linimasa',
      'rincian-lama': 'Rincian peta lama', 'kelompok': 'Kelompok', 'era': 'Era sejarah', 'celah-umum': 'Panduan celah/novelty', 'taksonomi-pembanding': 'Taksonomi pembanding', 'koreksi': 'Koreksi tahun'
    };
    function add(c) {
      c.i = CH.length; c.text = String(c.text || ''); c.list = c.list || null; c.src = (c.src || []).filter(function (k) { return S[k]; });
      var tk = tokens((c.title || '') + ' ' + c.text + ' ' + (c.extra || '')); c.tf = {}; tk.forEach(function (t) { c.tf[t] = (c.tf[t] || 0) + 1; }); c.len = tk.length || 1;
      CH.push(c); return c;
    }
    function famLink(id) { return { href: '../index.html#n=' + id, text: 'Buka di Atlas' }; }
    famList.forEach(function (n) {
      var t = n.l, base = { fam: n.id, title: t, link: famLink(n.id) }, refs = n.refs || [];
      function fc(kind, field, text, extra) { var c = {}; for (var k in base) c[k] = base[k]; c.kind = kind; c.field = field; c.ref = 'N:' + n.id + '.' + field; for (k in extra || {}) c[k] = extra[k]; c.text = text; c.label = c.label || ownLabel(Array.isArray(c.list) ? c.list.join(' ') : text, 'Interpretasi'); return add(c); }
      fc('keluarga-ide', 'idea', n.idea, { src: refs }); /* refs = daftar rujukan keluarga ini di data; ikut hanya bila ide dikutip */
      if (n.ana) fc('keluarga-ide', 'ana', 'Analogi: ' + n.ana);
      if (n.how && n.how.length) fc('keluarga-cara-kerja', 'how', n.how.join(' '), { list: n.how });
      if (n.pros && n.pros.length) fc('kelebihan', 'pros', n.pros.join('; '), { list: n.pros });
      if (n.cons && n.cons.length) fc('kelemahan', 'cons', n.cons.join('; '), { list: n.cons });
      if (n.lahir) fc('sejarah', 'lahir', 'Lahir karena: ' + n.lahir);
      if (n.per) fc('sejarah', 'per', 'Periode: ' + n.per, { label: 'Data peta' });
      if (n.modern) fc('relevansi-modern', 'modern', n.modern);
      if (n.ex) fc('contoh', 'ex', n.ex);
      (n.algos || []).forEach(function (a, ai) { fc('algoritma', 'algos[' + ai + ']', a[0] + ' (' + a[1] + ')', { src: [a[2]], label: 'Data peta (nama & tahun)', algo: a[0], year: a[1] }); });
      var o = OLDF[n.id];
      if (o) {
        [['pengusul', 'sejarah'], ['asumsi', 'rincian-lama'], ['input', 'rincian-lama'], ['masalah', 'rincian-lama'], ['baseline', 'rincian-lama'], ['kelebihan', 'kelebihan'], ['kelemahan', 'kelemahan'], ['turunan', 'rincian-lama'], ['relevansi', 'relevansi-modern'], ['contoh', 'contoh'], ['periode', 'sejarah']].forEach(function (p) {
          if (o[p[0]]) fc(p[1], 'OLDF.' + p[0], p[0].charAt(0).toUpperCase() + p[0].slice(1) + ' (peta lama): ' + o[p[0]], { ref: 'OLDF:' + n.id + '.' + p[0], label: 'Interpretasi · peta lama', old: true });
        });
        if (o.f1 && o.f1.length) fc('rincian-lama', 'OLDF.f1', OLDF_COLS.map(function (c, i) { return c + ': ' + o.f1[i]; }).join('; '), { ref: 'OLDF:' + n.id + '.f1', label: 'Interpretasi · peta lama', list: OLDF_COLS.map(function (c, i) { return c + ': ' + o.f1[i]; }), old: true, f1: o.f1 });
      }
    });
    Object.keys(G).forEach(function (g) {
      var kids = famList.filter(function (n) { return n.g === g; });
      add({ kind: 'kelompok', field: 'note', ref: 'G:' + g, grp: g, title: G[g].n, text: G[g].note + ' Keluarga: ' + kids.map(function (n) { return n.l; }).join(', ') + '.', label: 'Interpretasi', link: { href: '../index.html#taksonomi', text: 'Buka Taksonomi' } });
    });
    H.forEach(function (h) {
      [['klaim', 'Klaim'], ['dasar', 'Dasar'], ['sanggah', 'Sanggahan'], ['uji', 'Cara menguji']].forEach(function (p) {
        if (h[p[0]]) add({ kind: 'hipotesis', field: p[0], ref: 'H:' + h.id + '.' + p[0], hyp: h.id, title: h.id + ' · ' + h.t, text: p[1] + ': ' + h[p[0]], label: 'Dugaan', read: h.baca, src: h.src, extra: (h.nodes || []).map(function (x) { return FAM[x] ? FAM[x].l : ''; }).join(' '), link: { href: '../index.html#peluang', text: 'Buka Peluang' } });
      });
    });
    Object.keys(S).forEach(function (k) {
      var s = S[k]; add({ kind: 'sumber', field: 't', ref: 'S:' + k, skey: k, title: s.t, text: s.t + ' — ' + (s.v || '') + (s.n ? ' Catatan: ' + s.n : ''), label: STAT[s.s] || s.s, src: [k], link: { href: '../index.html#sumber', text: 'Buka Sumber' } });
    });
    rows.forEach(function (r) {
      var lvl = bacaLevel(r.baca), base = { row: r.id, title: r.a + ' — ' + r.t, label: 'Tingkat baca: ' + lvl, read: r.baca, src: r._src, link: { href: '../slr/index.html', text: 'Buka Tabel SLR' } };
      function rc(field, name, text) { var c = {}; for (var k in base) c[k] = base[k]; c.kind = 'baris-SLR'; c.field = field; c.ref = 'SLR:' + r.id + '.' + field; c.text = name + ': ' + text; c.extra = r.dom + ' ' + (r.rel || []).join(' ') + ' ' + r.j; return add(c); }
      rc('t', 'Identitas', r.a + ', "' + r.t + '", ' + r.v + '. Jenis: ' + r.j + '; domain: ' + r.dom + '.');
      if (r.tm && r.tm !== '—') rc('tm', 'Temuan', r.tm);
      if (r.tx) rc('tx', 'Pengelompokan', r.tx);
      if (r.ns || r.db) rc('ns', 'Jumlah studi & database', (r.ns || '?') + ' | ' + (r.db || '?'));
      if (r.cl && r.cl !== '—') rc('cl', 'Keterbatasan & catatan mutu', r.cl);
      if (r.ct) rc('ct', 'Untuk proyek kita', r.ct);
      (r.gp || []).forEach(function (g, gi) {
        add({ kind: 'gap-SLR', field: 'gp[' + gi + ']', ref: 'SLR:' + r.id + '.gp[' + gi + ']', row: r.id, title: 'Gap menurut ' + r.a, text: g.t, theme: THEMES[g.th] || g.th, extra: (THEMES[g.th] || g.th) + ' ' + r.dom + ' ' + (r.rel || []).join(' '), label: 'Tingkat baca: ' + lvl, read: r.baca, src: r._src, link: { href: '../slr/index.html', text: 'Buka Tabel SLR' } });
      });
    });
    var GLOS = T.GLOS || [];
    GLOS.forEach(function (g, i) { add({ kind: 'glosarium', field: 'GLOS[' + i + ']', ref: 'GLOS:' + g.t, title: g.t, text: g.t + ': ' + g.d + (g.c ? ' (Ibarat: ' + g.c + ')' : ''), label: 'Interpretasi', link: { href: '../index.html#taksonomi', text: 'Buka Atlas' } }); });
    (T.TUGAS || []).forEach(function (t) {
      add({ kind: 'tugas', field: 'note', ref: 'TUGAS:' + t.id, task: t.id, title: t.l, text: t.l + ': ' + t.note + ' Keluarga terkait: ' + (t.fam || []).map(function (f) { return FAM[f] ? FAM[f].l : f; }).join(', ') + '.', label: 'Interpretasi', link: { href: '../index.html#taksonomi', text: 'Buka Taksonomi' } });
    });
    (T.TL || []).forEach(function (x, i) { add({ kind: 'linimasa', field: 'TL[' + i + ']', ref: 'TL:' + i, title: x[2], text: x[1] + ' — ' + x[2] + ': ' + x[3] + '. ' + (x[4] || ''), label: 'Data peta (linimasa)', link: { href: '../index.html#sejarah', text: 'Buka Sejarah' } }); });
    (T.ERAS || []).forEach(function (e, i) { add({ kind: 'era', field: 'ERAS[' + i + ']', ref: 'ERAS:' + i, title: e.n, text: e.n + ' (' + e.a + '–' + e.b + '). Pertanyaan: ' + e.q + ' Jawaban: ' + e.r + '. Kelemahan: ' + e.g, label: 'Interpretasi', link: { href: '../index.html#sejarah', text: 'Buka Sejarah' } }); });
    (T.CORR || []).forEach(function (c, i) { add({ kind: 'koreksi', field: 'CORR[' + i + ']', ref: 'CORR:' + i, title: 'Koreksi', text: c, label: 'Koreksi tercatat', link: { href: '../index.html#sejarah', text: 'Buka Sejarah' } }); });
    var IMP = T.IMP || {};
    (IMP.gaps || []).forEach(function (g, i) { add({ kind: 'celah-umum', field: 'IMP.gaps[' + i + ']', ref: 'IMP:gaps[' + i + ']', title: g[0], text: g[0] + ' — pertanyaan: ' + g[1] + ' Contoh: ' + g[2], label: 'Interpretasi', link: { href: '../index.html#peluang', text: 'Buka Peluang' } }); });
    (IMP.novelty || []).forEach(function (g, i) { add({ kind: 'celah-umum', field: 'IMP.novelty[' + i + ']', ref: 'IMP:novelty[' + i + ']', title: 'Jenis kebaruan: ' + g[0], text: g[0] + ': ' + g[1], extra: 'hipotesis', label: 'Interpretasi', link: { href: '../index.html#peluang', text: 'Buka Peluang' } }); });
    (T.REFTAX || []).forEach(function (r) { add({ kind: 'taksonomi-pembanding', field: 'REFTAX', ref: 'REFTAX:' + r.id, title: r.judul, text: r.judul + ' (' + r.fig + '). Sumbu: ' + r.sumbu + '. Batas: ' + r.batas + ' Pelajaran: ' + r.pelajaran, extra: (r.isi || []).join(' '), label: 'Interpretasi', src: [r.id], link: { href: '../index.html#literatur', text: 'Buka Pembanding' } }); });

    /* ---- 2b. Indeks BM25 ---- */
    var DF = {}, AVG = 0;
    CH.forEach(function (c) { AVG += c.len; for (var t in c.tf) DF[t] = (DF[t] || 0) + 1; });
    AVG /= CH.length || 1;
    function idf(t) { var d = DF[t] || 0; return Math.log(1 + (CH.length - d + 0.5) / (d + 0.5)); }
    function bm25(c, qt) {
      var s = 0, k1 = 1.2, b = 0.75;
      for (var i = 0; i < qt.length; i++) { var t = qt[i].t, f = c.tf[t]; if (!f) continue; s += qt[i].w * idf(t) * f * (k1 + 1) / (f + k1 * (1 - b + b * c.len / AVG)); }
      return s;
    }
    function search(qt, filter, boost) {
      var res = [];
      CH.forEach(function (c) { if (filter && !filter(c)) return; var s = bm25(c, qt); if (boost) s += boost(c, s); if (s > 0) res.push({ c: c, s: s }); });
      res.sort(function (a, b) { return b.s - a.s; }); return res;
    }

    /* ---- 2c. Kamus entitas (nama keluarga, algoritma, tugas, kelompok, artikel SLR, hipotesis) ---- */
    var FAM_ALIAS = {
      thr: ['ambang', 'thresholding', 'otsu ambang'], edge: ['deteksi tepi', 'tepi', 'edge detection', 'canny sobel'], reg: ['wilayah', 'regiongrowing', 'watershed', 'splitmerge', 'segmentasi wilayah'],
      clu: ['clustering', 'kmeans', 'fuzzy cmeans', 'cmeans', 'meanshift', 'gmm'], gra: ['graph', 'graphcut', 'ncut', 'grabcut', 'segmentasi graph'],
      act: ['activecontour', 'snake', 'levelset', 'variasional', 'chanvese', 'mumfordshah'], mlf: ['fitur rancangan', 'klasifier', 'random forest', 'svm', 'textonboost', 'glcm'],
      crf: ['crf', 'mrf', 'markov random field', 'conditional random field'], cnn: ['cnn', 'fcn', 'deeplab', 'segnet', 'pspnet', 'hrnet', 'cnn semantik'],
      unet: ['unet', 'encoderdecoder'], trf: ['transformer', 'vit', 'swin', 'segformer', 'maskformer', 'vision transformer'], hyb: ['hibrida cnn transformer', 'cnn transformer', 'transunet', 'unetr', 'swinunet', 'hibrida'],
      mam: ['mamba', 'statespace', 'umamba'], inst: ['maskrcnn', 'instance panoptic'], sam: ['sam', 'sam1'], samv: ['turunan sam', 'hqsam', 'fastsam', 'mobilesam', 'medsam', 'varian sam'],
      sam2: ['sam2'], sam3: ['sam3'], gdsam: ['groundedsam', 'groundingdino', 'teks deteksi mask'], semi: ['semisupervised', 'meanteacher', 'unimatch'], weak: ['weaklysupervised', 'weakly', 'weak supervision'],
      unsup: ['unsupervised', 'selfsupervised', 'stego', 'dino'], uda: ['uda', 'adaptsegnet', 'daformer'], dg: ['dg'], morf: ['morfologi', 'mathematical morphology', 'morfologi matematis'], sp: ['superpixel', 'slic']
    };
    var TASK_ALIAS = { sem: ['semantik', 'semantic segmentasi'], ins: ['instance', 'instance segmentasi'], pan: ['panoptic'], int: ['interaktif', 'promptable'], bin: ['biner', 'segmentasi biner'], wil: ['wilayah tanpa kelas'] };
    var GRP_ALIAS = { g1: ['klasik', 'klasik aturan piksel'], g2: ['klasik', 'klasik optimasi energi', 'optimasi energi'], g3: ['machinelearning', 'machinelearning klasik', 'ml klasik'], g4: ['deeplearning', 'dl'], g5: ['foundation', 'promptable foundation'], g6: ['strategi pelatihan'], g7: ['komponen pipeline'] };
    var ENT = {}; /* kunci = token kanonik dipisah spasi */
    function entKey(s) { return tokens(s).filter(function (t) { return !GENERIC[t]; }).join(' '); }
    function addEnt(alias, target) { var k = entKey(alias); if (!k) return; (ENT[k] = ENT[k] || []); if (!ENT[k].some(function (x) { return x.type === target.type && x.id === target.id && x.algo === target.algo; })) ENT[k].push(target); }
    Object.keys(TASK_ALIAS).forEach(function (id) { TASK_ALIAS[id].forEach(function (a) { addEnt(a, { type: 'tugas', id: id }); }); });
    Object.keys(FAM_ALIAS).forEach(function (id) { if (!FAM[id]) return; FAM_ALIAS[id].forEach(function (a) { addEnt(a, { type: 'fam', id: id }); }); addEnt(FAM[id].l, { type: 'fam', id: id }); });
    addEnt('instance', { type: 'fam', id: 'inst' }); addEnt('panoptic', { type: 'fam', id: 'inst' });
    famList.forEach(function (n) { (n.algos || []).forEach(function (a) { addEnt(a[0], { type: 'fam', id: n.id, algo: a[0] }); var short = a[0].replace(/\s*\(.*\)/, ''); if (short !== a[0]) addEnt(short, { type: 'fam', id: n.id, algo: a[0] }); }); });
    Object.keys(GRP_ALIAS).forEach(function (g) { if (G[g]) GRP_ALIAS[g].forEach(function (a) { addEnt(a, { type: 'grp', id: g }); }); });
    var COMMON = { jelas: 1, zhang: 0, yu: 1, wang: 1, md: 1 };
    rows.forEach(function (r) {
      var parts = tokens(r.a).filter(function (t) { return !isNum(t) && t !== 'mfhist'; });
      if (parts[0] && parts[0].length >= 4 && !COMMON[parts[0]]) addEnt(parts[0], { type: 'slr', id: r.id });
      if (parts.length >= 2) addEnt(parts.slice(0, 2).join(' '), { type: 'slr', id: r.id });
      if (/mfhist/i.test(r.a)) addEnt('mfhist', { type: 'slr', id: r.id });
    });
    H.forEach(function (h) { addEnt(h.id, { type: 'hyp', id: h.id }); });
    GLOS.forEach(function (g, i) {
      addEnt(g.t, { type: 'glos', id: i }); g.t.split(/\s*[\/()]\s*/).forEach(function (p) { if (p && p !== g.t) addEnt(p, { type: 'glos', id: i }); });
      if (/iou/i.test(g.t)) ['iou', 'miou', 'dice', 'metrik'].forEach(function (p) { addEnt(p, { type: 'glos', id: i }); });
    });
    var ENT_KEYS = Object.keys(ENT).sort(function (a, b) { return b.split(' ').length - a.split(' ').length || b.length - a.length; });
    var SINGLE = ENT_KEYS.filter(function (k) { return k.indexOf(' ') < 0 && k.length >= 4 && !/^h\d$/.test(k); });

    function findEntities(seq) {
      var used = [], ents = [], fuzzy = [];
      for (var n = 4; n >= 1; n--) {
        for (var i = 0; i + n <= seq.length; i++) {
          var free = true; for (var j = i; j < i + n; j++) if (used[j]) free = false; if (!free) continue;
          var k = seq.slice(i, i + n).join(' ');
          if (ENT[k]) { for (j = i; j < i + n; j++) used[j] = true; ents.push({ key: k, pos: i, targets: ENT[k] }); }
        }
      }
      /* ejaan mirip (jarak edit 1) untuk token panjang yang tidak dikenal */
      seq.forEach(function (t, i) {
        if (used[i] || t.length < 5 || DF[t] || INTENTW[t] || GENERIC[t]) return;
        var cand = SINGLE.filter(function (s) { return lev1(t, s); }).sort(function (x, y) { return (t.indexOf(y) === 0 || y.indexOf(t) === 0 ? 1 : 0) - (t.indexOf(x) === 0 || x.indexOf(t) === 0 ? 1 : 0); });
        if (cand.length) { used[i] = true; ents.push({ key: cand[0], pos: i, targets: ENT[cand[0]], fuzzy: t }); fuzzy.push(t + ' → ' + cand[0]); }
      });
      ents.sort(function (a, b) { return a.pos - b.pos; });
      return { ents: ents, fuzzy: fuzzy };
    }

    /* ---- 2d. Analisis pertanyaan & maksud ---- */
    var FIXW = Object.keys(SYN).concat(Object.keys(INTENTW)).filter(function (w) { return w.length >= 6; });
    function analyze(q) {
      var f = fold(q), tk = tokens(q), set = {}, typo = [];
      /* salah ketik pada kata maksud/sinonim (mis. "kelemahn" -> kelemahan), hanya bila kata itu tidak ada di basis */
      tk = tk.map(function (t) {
        if (t.length < 5 || DF[t] || ENT[t] || INTENTW[t] || isNum(t)) return t;
        for (var i = 0; i < FIXW.length; i++) if (lev1(t, FIXW[i])) { var c = SYN[FIXW[i]] || FIXW[i]; typo.push(t + ' → ' + FIXW[i]); f += ' ' + FIXW[i]; return c; }
        return t;
      });
      tk.forEach(function (t) { set[t] = 1; });
      var seq = tk.filter(function (t) { return !GENERIC[t]; });
      var fe = findEntities(seq);
      var content = [], generic = [];
      tk.forEach(function (t) { if (INTENTW[t] || METRIC[t] || isNum(t)) return; if (GENERIC[t]) { if (generic.indexOf(t) < 0) generic.push(t); } else if (content.indexOf(t) < 0) content.push(t); });
      var it = {
        best: /terbaik|paling (bagus|baik|akurat|unggul|hebat|canggih|efektif|tepat)|\bbest\b|nomor satu|juara|mana yang lebih (baik|bagus|unggul|akurat)|lebih unggul|sebaiknya (saya )?pakai|harus pakai/.test(f),
        compare: !!set.beda || /\bvs\.?\b|\bversus\b/.test(f),
        kinerja: /\bmiou\b|\biou\b|\bdice\b|\bf1\b|akurasi|accuracy|kinerja|performa|performance|persen|\bskor\b|berapa (nilai|angka)/.test(f) &&
          (/berapa|angka|nilai|skor|persen|tertinggi|terendah|mencapai|capai|hasil/.test(f) || !/apa itu|apa yang dimaksud|definisi|pengertian|jelaskan|\barti\b|maksud/.test(f)),
        sumber: !!set.sumber || /membahas|dibahas|dibaca apa|baca apa/.test(f),
        sejarah: !!(set.siapa || set.kapan || set.sejarah) || /tahun berapa|\bsiapa\b|\bkapan\b/.test(f),
        kelebihan: !!set.kelebihan, kelemahan: !!set.kelemahan,
        carakerja: !!set.carakerja,
        hipotesis: !!set.hipotesis || /ide riset|topik riset|pertanyaan riset/.test(f),
        gap: !!set.gap || /arah riset|arah masa depan|tantangan|open problem|masalah terbuka/.test(f),
        slr: !!(set.slr || set.survei || set.tinjauan),
        daftar: /sebutkan|\bdaftar|apa saja|\bsemua\b|\blist\b|ada berapa|berapa banyak|berapa jumlah/.test(f),
        contoh: !!set.contoh, modern: !!set.modern,
        definisi: /apa itu|apa yang dimaksud|definisi|pengertian|jelaskan|\barti\b|maksud|what is/.test(f),
        tugas: !!set.tugas,
        /* pertanyaan klaim ya/tidak tentang sifat: "apakah X lebih tahan ...", "benarkah ... jarang ..." */
        klaim: /^\s*(apakah|apa\s+benar|apa\s+betul|benarkah|betulkah|sungguhkah|is|are|does|do|can)\b/.test(f) &&
          /\b(lebih|kurang|tahan|robust|ketahanan|unggul|mengungguli|mengalahkan|kalah|baik|buruk|benar|terbukti|efektif|akurat|cepat|lambat|mampu|bisa|dapat|perlu|butuh|jarang|sering|masih|selalu|gagal|berhasil|better|outperform|beat)\b/.test(f),
        stat: /\bberapa\b|\bjumlah\b|\bbanyaknya\b|\bhitung|\bhow many\b/.test(f)
      };
      return { q: q, f: f, tokens: tk, set: set, seq: seq, ents: fe.ents, fuzzy: typo.concat(fe.fuzzy), content: content, generic: generic, it: it };
    }
    function qWeights(a, extra) {
      var w = {}, out = [];
      a.tokens.forEach(function (t) { var v = GENERIC[t] ? 0.35 : INTENTW[t] ? 0.25 : isNum(t) ? 0.5 : 1; w[t] = Math.max(w[t] || 0, v); });
      (extra || []).forEach(function (t) { w[t] = Math.max(w[t] || 0, 0.6); });
      for (var t in w) out.push({ t: t, w: w[t] }); return out;
    }
    function coverage(list, toks) {
      if (!toks.length) return 1; var hit = 0;
      toks.forEach(function (t) { if (list.some(function (r) { return r.c.tf[t]; })) hit++; });
      return hit / toks.length;
    }

    /* ---- 2e. Penyusun jawaban ---- */
    function item(c, opts) { opts = opts || {}; return { text: c.text, list: c.list, label: c.label, kind: c.kind, kindLabel: KIND[c.kind] || c.kind, ref: c.ref, title: c.title, link: c.link, read: c.read || '', src: c.src, theme: c.theme || '', fam: c.fam || '', row: c.row || '', hyp: c.hyp || '', note: opts.note || '' }; }
    function byRef(prefix) { return CH.filter(function (c) { return c.ref.indexOf(prefix) === 0; }); }
    function famChunks(id, kinds, opts) { opts = opts || {}; return CH.filter(function (c) { return c.fam === id && kinds.indexOf(c.kind) >= 0 && (opts.old !== false || !c.old); }); }
    function rowById(id) { for (var i = 0; i < rows.length; i++) if (rows[i].id === id) return rows[i]; return null; }
    function hypById(id) { for (var i = 0; i < H.length; i++) if (H[i].id === id) return H[i]; return null; }

    /* Koreksi (CORR) yang relevan dengan kata kunci pertanyaan ditaruh paling atas; kutipan yang dikoreksi diberi catatan. */
    function relatedCorr(a) {
      var need = a.content; if (!need.length) return [];
      var qw = qWeights(a);
      return CH.filter(function (c) { return c.kind === 'koreksi'; }).map(function (c) { return { c: c, hit: need.filter(function (t) { return c.tf[t]; }).length, s: bm25(c, qw) }; })
        .filter(function (x) { return x.hit >= Math.max(1, Math.ceil(need.length * 0.5)) && x.s >= 2; })
        .sort(function (x, y) { return y.s - x.s; }).slice(0, 2).map(function (x) { return x.c; });
    }
    function corrTargets(it, cr) {
      var tk = [];
      if (it.row) { var r = rowById(it.row); if (r) tk = tokens(r.a).filter(function (t) { return !isNum(t); }); }
      if (it.hyp) tk.push(fold(it.hyp));
      if (/^S:/.test(it.ref)) { var s = S[it.ref.slice(2)]; if (s) tk = tk.concat(tokens(s.t).slice(0, 1)); }
      return cr.filter(function (c) { return tk.some(function (t) { return c.tf[t]; }); });
    }
    function priorCorr(a, ans) {
      var cr = relatedCorr(a); if (!cr.length) return;
      var refs = cr.map(function (c) { return c.ref; });
      (ans.blocks || []).forEach(function (b) {
        b.items = b.items.filter(function (it) { return refs.indexOf(it.ref) < 0; });
        b.items.forEach(function (it) { if (corrTargets(it, cr).length) it.note = 'Lihat koreksi tercatat di atas; klaim ini sudah diluruskan atau dilengkapi.'; });
      });
      ans.blocks = ans.blocks.filter(function (b) { return b.items.length || b.table; });
      ans.blocks.unshift({ heading: 'Koreksi tercatat yang terkait (baca lebih dulu)', items: cr.map(function (c) { return item(c); }) });
    }
    function finish(a, ans) {
      ans.q = a.q; ans.status = ans.status || 'ok';
      if (ans.status === 'ok') priorCorr(a, ans);
      var basis = [], seen = {}, srcSeen = {}, sources = [];
      (ans.blocks || []).forEach(function (b) { b.items.forEach(function (it) {
        if (!seen[it.ref]) { seen[it.ref] = 1; basis.push({ ref: it.ref, kindLabel: it.kindLabel, label: it.label, title: it.title, read: it.read }); }
        (it.src || []).forEach(function (k) { if (!srcSeen[k]) { var o = srcObj(k); if (o) { srcSeen[k] = 1; sources.push(o); } } });
      }); });
      /* Sumber hanya dari potongan yang benar-benar dikutip (extraSrc sengaja diabaikan). */
      ans.basis = basis; ans.sources = sources; ans.links = ans.links || [];
      ans.notes = ans.notes || [];
      if (a.fuzzy && a.fuzzy.length) ans.notes.push('Ejaan dibaca mirip: ' + a.fuzzy.join(', ') + '. Periksa apakah itu maksud Anda.');
      delete ans.extraSrc; return ans;
    }
    function nearest(a) {
      var res = search(qWeights(a), function (c) { return c.fam || c.kind === 'tugas'; }), out = [], seen = {};
      res.forEach(function (r) { var k = r.c.fam || r.c.task; if (k && !seen[k] && out.length < 3) { seen[k] = 1; out.push(r.c.fam ? 'Apa itu ' + FAM[r.c.fam].l + '?' : 'Jelaskan ' + r.c.title); } });
      if (out.length < 3) ['Apa itu U-Net?', 'Apa gap penelitian menurut SLR longsor?', 'Sebutkan semua hipotesis'].forEach(function (s) { if (out.length < 3 && out.indexOf(s) < 0) out.push(s); });
      return out;
    }
    var PAGE_LINKS = [{ href: '../index.html#taksonomi', text: 'Taksonomi' }, { href: '../index.html#sejarah', text: 'Sejarah' }, { href: '../index.html#peluang', text: 'Peluang riset' }, { href: '../index.html#sumber', text: 'Daftar sumber' }, { href: '../slr/index.html', text: 'Tabel SLR' }];
    function refuse(a, why, extraSugg) {
      var sugg = (extraSugg || []).concat(nearest(a)).filter(function (v, i, arr) { return arr.indexOf(v) === i; }).slice(0, 4);
      return finish(a, { status: 'none', intent: 'tidak-ada', intentLabel: 'di luar data', title: 'Tidak ada di data Atlas', lead: why, blocks: [], suggestions: sugg, links: PAGE_LINKS });
    }

    function famProfile(id, intent, algo) {
      var n = FAM[id], blocks = [], lead, it = intent || {};
      var g = G[n.g] ? G[n.g].n : '';
      function blk(h, cs) { if (cs.length) blocks.push({ heading: h, items: cs.map(function (c) { return item(c); }) }); }
      var any = false;
      if (it.sejarah) {
        any = true;
        var al = famChunks(id, ['algoritma']); if (algo) al = al.filter(function (c) { return c.algo === algo; }).concat(al.filter(function (c) { return c.algo !== algo; }));
        var a0 = algo && al[0] && al[0].algo === algo ? al[0] : null;
        lead = a0 ? 'Menurut peta Atlas, ' + a0.algo + ' tercatat bertahun ' + a0.year + ' dalam keluarga "' + n.l + '". Rincian yang tercatat:' : 'Menurut peta Atlas, sejarah keluarga "' + n.l + '" tercatat sebagai berikut:';
        blk(algo ? 'Algoritma yang ditanyakan dan saudaranya' : 'Algoritma & tahun', al);
        blk('Asal-usul', famChunks(id, ['sejarah']));
        var keys = algo ? [entKey(algo)] : FAM_ALIAS[id].slice(0, 2).map(entKey);
        var tl = CH.filter(function (c) { return (c.kind === 'linimasa' || c.kind === 'koreksi') && keys.some(function (k) { return k && k.split(' ').every(function (t) { return c.tf[t]; }); }); });
        blk('Linimasa & koreksi', tl.slice(0, 4));
      }
      if (it.carakerja) { any = true; lead = lead || 'Menurut peta Atlas, cara kerja "' + n.l + '" diringkas dalam langkah berikut:'; blk('Cara kerja', famChunks(id, ['keluarga-cara-kerja'])); blk('Ide pokok', famChunks(id, ['keluarga-ide']).slice(0, 1)); }
      if (it.kelebihan && it.kelemahan) lead = lead || 'Menurut peta Atlas, kelebihan dan kelemahan "' + n.l + '" yang tercatat:';
      if (it.kelebihan) { any = true; lead = lead || 'Menurut peta Atlas, kelebihan "' + n.l + '" yang tercatat:';blk('Kelebihan', famChunks(id, ['kelebihan'])); }
      if (it.kelemahan) { any = true; lead = lead || 'Menurut peta Atlas, kelemahan "' + n.l + '" yang tercatat:'; blk('Kelemahan', famChunks(id, ['kelemahan'])); var asm = CH.filter(function (c) { return c.ref === 'OLDF:' + id + '.asumsi'; }); blk('Asumsi yang bila dilanggar menimbulkan kelemahan', asm); }
      if (it.contoh) { any = true; lead = lead || 'Menurut peta Atlas, contoh pemakaian "' + n.l + '":'; blk('Contoh', famChunks(id, ['contoh'])); }
      if (it.modern) { any = true; lead = lead || 'Menurut peta Atlas, relevansi modern "' + n.l + '":'; blk('Relevansi modern', famChunks(id, ['relevansi-modern'])); }
      if (it.hipotesis) {
        any = true; var hs = H.filter(function (h) { return (h.nodes || []).indexOf(id) >= 0; });
        lead = lead || (hs.length ? 'Menurut peta Atlas, ada ' + hs.length + ' hipotesis [Dugaan] yang menyentuh "' + n.l + '":' : 'Peta Atlas tidak mencatat hipotesis yang menautkan "' + n.l + '".');
        hs.forEach(function (h) { blk(h.id + ' · ' + h.t + ' [Dugaan]', byRef('H:' + h.id + '.').filter(function (c) { return c.field === 'klaim' || c.field === 'sanggah'; })); });
      }
      if (!any) {
        lead = 'Menurut peta Atlas, "' + n.l + '" adalah keluarga dalam kelompok "' + g + '" (periode ' + n.per + '). Ide pokoknya dikutip di bawah.';
        blk('Ide pokok', famChunks(id, ['keluarga-ide']));
        blk('Cara kerja', famChunks(id, ['keluarga-cara-kerja']));
        blk('Kelebihan & kelemahan', famChunks(id, ['kelebihan', 'kelemahan'], { old: false }));
        blk('Relevansi modern', famChunks(id, ['relevansi-modern'], { old: false }));
        if (algo) blk('Algoritma yang disebut', famChunks(id, ['algoritma']).filter(function (c) { return c.algo === algo; }));
      }
      return { lead: lead, blocks: blocks, extraSrc: n.refs || [], links: [famLink(id)] };
    }
    function taskProfile(id) {
      var c = CH.filter(function (x) { return x.kind === 'tugas' && x.task === id; }), t = (T.TUGAS || []).filter(function (x) { return x.id === id; })[0];
      var key = { sem: 'semantik', ins: 'instance', pan: 'panoptic', int: 'interaktif', bin: 'biner' }[id];
      var gl = CH.filter(function (x) { return x.kind === 'glosarium' && key && (x.tf[key] || (id === 'int' && x.tf.promptable)) && fold(x.title).indexOf(key === 'semantik' ? 'semantic' : key === 'interaktif' ? 'interactive' : key) >= 0; });
      return { lead: 'Menurut peta Atlas, jenis tugas "' + (t ? t.l : id) + '" dijelaskan sebagai berikut:', blocks: [{ heading: 'Jenis tugas', items: c.map(function (x) { return item(x); }) }].concat(gl.length ? [{ heading: 'Glosarium', items: gl.map(function (x) { return item(x); }) }] : []), links: [{ href: '../index.html#taksonomi', text: 'Buka Taksonomi' }] };
    }
    function groupProfile(g) {
      var c = CH.filter(function (x) { return x.ref === 'G:' + g; });
      return { lead: 'Menurut peta Atlas, kelompok "' + G[g].n + '" berisi keluarga yang idenya dikutip di bawah.',blocks: [{ heading: 'Kelompok', items: c.map(function (x) { return item(x); }) }, { heading: 'Ide tiap keluarga', items: famList.filter(function (n) { return n.g === g; }).map(function (n) { return item(CH.filter(function (x) { return x.fam === n.id && x.field === 'idea'; })[0]); }) }], links: [{ href: '../index.html#taksonomi', text: 'Buka Taksonomi' }] };
    }
    function rowProfile(r, a) {
      var it = a.it, fields = ['t', 'tm', 'tx', 'ns', 'cl', 'ct'], blocks = [];
      if (it.kinerja) fields = ['t', 'tm', 'cl'];
      else if (it.gap) fields = ['t'];
      else if (it.kelemahan) fields = ['t', 'cl'];
      var cs = CH.filter(function (c) { return c.row === r.id && c.kind === 'baris-SLR' && fields.indexOf(c.field) >= 0; });
      blocks.push({ heading: r.a + ' (' + r.j + ', ' + r.dom + ')', items: cs.map(function (c) { return item(c); }) });
      var gp = CH.filter(function (c) { return c.row === r.id && c.kind === 'gap-SLR'; });
      if (it.gap || !it.kinerja) {
        if (gp.length) blocks.push({ heading: 'Gap / future works menurut artikel', items: gp.map(function (c) { return item(c); }) });
      }
      var notes = [];
      if ((it.gap || !it.kinerja) && r.gp === undefined) notes.push('Gap ' + r.a + ': belum diketahui (bagian terkait belum dibaca).');
      if ((it.gap || !it.kinerja) && r.gp && !r.gp.length) notes.push('Gap ' + r.a + ': tidak ada yang dinyatakan di bagian yang dibaca.');
      if (!r._src.length) notes.push(r.a + ' belum ada di daftar sumber S Atlas; identitasnya hanya dari Tabel SLR' + (r.doi ? ' (DOI tercatat di tabel: ' + r.doi + ')' : '') + '.');
      return { blocks: blocks, notes: notes };
    }

    function compareAns(a, e1, e2) {
      function pick(e, other) {
        var ts = e.targets, ot = other.targets.map(function (x) { return x.type; });
        var pref = ['tugas', 'fam', 'grp', 'glos', 'slr', 'hyp'];
        var same = ts.filter(function (x) { return ot.indexOf(x.type) >= 0; });
        var pool = same.length ? same : ts; pool = pool.slice().sort(function (x, y) { return pref.indexOf(x.type) - pref.indexOf(y.type) || (x.algo ? 1 : 0) - (y.algo ? 1 : 0); });
        return pool[0];
      }
      var t1 = pick(e1, e2), t2 = pick(e2, e1), sameFam = false;
      if (t1.type === t2.type && t1.id === t2.id) {
        if (t1.type !== 'fam' || (t1.algo || '') === (t2.algo || '')) return null;
        sameFam = true;
      }
      function algoChunks(t) { var al = famChunks(t.id, ['algoritma']).filter(function (c) { return c.algo === t.algo; }); return al.concat(al.length ? CH.filter(function (c) { return c.kind === 'sumber' && c.skey === al[0].src[0]; }) : []); }
      function name(t) { return t.type === 'fam' ? (t.algo && t.algo !== FAM[t.id].l ? t.algo + ' (' + FAM[t.id].l + ')' : FAM[t.id].l) : t.type === 'tugas' ? ((T.TUGAS || []).filter(function (x) { return x.id === t.id; })[0] || {}).l : t.type === 'grp' ? G[t.id].n : t.type === 'slr' ? rowById(t.id).a : t.type === 'glos' ? GLOS[t.id].t : t.id; }
      function prof(t) {
        if (t.type === 'fam' && sameFam) return t.algo ? algoChunks(t) : famChunks(t.id, ['keluarga-ide', 'kelebihan', 'kelemahan'], { old: false }).filter(function (c) { return c.field !== 'ana'; });
        if (t.type === 'glos') return CH.filter(function (c) { return c.ref === 'GLOS:' + GLOS[t.id].t; });
        if (t.type === 'fam') return (t.algo ? algoChunks(t) : []).concat(famChunks(t.id, ['keluarga-ide', 'keluarga-cara-kerja', 'kelebihan', 'kelemahan'], { old: false }).filter(function (c) { return c.field !== 'ana'; }).concat(famChunks(t.id, ['sejarah']).filter(function (c) { return c.field === 'per'; })));
        if (t.type === 'tugas') return CH.filter(function (c) { return c.kind === 'tugas' && c.task === t.id; }).concat(taskProfile(t.id).blocks[1] ? CH.filter(function (c) { return taskProfile(t.id).blocks[1].items.some(function (i) { return i.ref === c.ref; }); }) : []);
        if (t.type === 'grp') return CH.filter(function (c) { return c.ref === 'G:' + t.id; });
        if (t.type === 'slr') return CH.filter(function (c) { return c.row === t.id && c.kind === 'baris-SLR' && ['t', 'ns', 'tx', 'tm'].indexOf(c.field) >= 0; });
        if (t.type === 'hyp') return byRef('H:' + t.id + '.');
        return [];
      }
      var blocks = [t1, t2].map(function (t) { return { heading: name(t), items: prof(t).map(function (c) { return item(c); }) }; });
      if (t1.type === 'fam' && t2.type === 'fam' && !sameFam) {
        var f1 = CH.filter(function (c) { return c.ref === 'OLDF:' + t1.id + '.f1'; })[0], f2 = CH.filter(function (c) { return c.ref === 'OLDF:' + t2.id + '.f1'; })[0];
        if (f1 && f2) blocks.push({ heading: 'Profil kualitatif berdampingan (peta lama)', table: { cols: [name(t1), name(t2)], rows: OLDF_COLS.map(function (c, i) { return [c, f1.f1[i], f2.f1[i]]; }) }, items: [item(f1), item(f2)] });
        var hs = H.filter(function (h) { return (h.nodes || []).indexOf(t1.id) >= 0 && (h.nodes || []).indexOf(t2.id) >= 0; });
        hs.forEach(function (h) { blocks.push({ heading: 'Hipotesis yang menautkan keduanya: ' + h.id + ' [Dugaan]', items: byRef('H:' + h.id + '.klaim').map(function (c) { return item(c); }) }); });
      }
      var src = [];
      [t1, t2].forEach(function (t) { if (t.type === 'fam') src = src.concat((FAM[t.id].refs || []).slice(0, 4)); });
      var links = [t1, t2].filter(function (t) { return t.type === 'fam'; }).map(function (t) { return { href: '../index.html#n=' + t.id, text: 'Buka ' + FAM[t.id].l + ' di Atlas' }; });
      return finish(a, { intent: 'perbandingan', intentLabel: 'perbandingan dua hal', lead: 'Menurut peta Atlas, berikut kutipan berdampingan untuk "' + name(t1) + '" dan "' + name(t2) + '". Atlas tidak menyimpulkan mana yang lebih baik; bandingkan bidang demi bidang.', blocks: blocks, extraSrc: src, links: links, compare: [t1, t2], notes: sameFam ? ['Keduanya berada dalam keluarga yang sama di peta Atlas ("' + FAM[t1.id].l + '"); untuk algoritma, Atlas hanya mencatat nama, tahun, dan sumber, bukan perbedaan rinci.'] : [] });
    }

    var METRIC_RE = /(\d+[,.]?\d*\s*%)|miou[^.;]{0,60}\d{2}|dice[^.;]{0,40}\d{2}/i;
    function kinerjaAns(a) {
      var need = a.content.filter(function (t) { return !METRIC[t]; }), ents = a.ents;
      var cands = CH.filter(function (c) { return METRIC_RE.test(c.text); });
      var ok = cands.filter(function (c) {
        var row = c.row ? rowById(c.row) : null, rowTok = row ? tokens(row.a + ' ' + row.t + ' ' + row.dom + ' ' + (row.rel || []).join(' ')) : [];
        var has = function (t) { return c.tf[t] || rowTok.indexOf(t) >= 0; };
        var eOk = ents.every(function (e) { return e.targets.some(function (t) { return t.type === 'slr' ? c.row === t.id : t.type === 'hyp' ? c.hyp === t.id : false; }) || e.key.split(' ').every(has); });
        return eOk && need.every(has) && (need.length || ents.length);
      });
      if (!ok.length) {
        var where = cands.map(function (c) { return c.row ? rowById(c.row).a : c.hyp ? c.hyp : c.title; }).filter(function (v, i, arr) { return arr.indexOf(v) === i; });
        return refuse(a, 'Angka kinerja yang ditanyakan tidak ada di data Atlas. Atlas tidak menyimpan peringkat atau angka umum; angka hanya tercatat bila dikutip dari artikel yang dibaca. Angka yang ada saat ini hanya di: ' + where.join('; ') + '.', where.slice(0, 2).map(function (w) { return 'Berapa angka kinerja menurut ' + w + '?'; }));
      }
      var blocks = [], notes = ['Angka di bawah dikutip apa adanya dari bagian yang dibaca; jangan dibaca sebagai peringkat umum metode.'];
      ok.forEach(function (c) {
        var its = [item(c)];
        if (c.row) { var cl = CH.filter(function (x) { return x.ref === 'SLR:' + c.row + '.cl'; })[0]; if (cl) its.push(item(cl)); }
        blocks.push({ heading: c.title, items: its });
      });
      return finish(a, { intent: 'kinerja', intentLabel: 'angka kinerja', lead: 'Menurut data Atlas, angka kinerja yang tercatat untuk pertanyaan ini ada di ' + ok.length + ' potongan berikut, beserta catatan mutunya:', blocks: blocks, notes: notes, links: [{ href: '../slr/index.html', text: 'Buka Tabel SLR' }] });
    }

    function listAns(a) {
      var f = a.f, ents = a.ents, blocks;
      var grp = ents.filter(function (e) { return e.targets.some(function (t) { return t.type === 'grp'; }); })[0];
      if (a.it.hipotesis) {
        return finish(a, { intent: 'daftar', intentLabel: 'daftar hipotesis', lead: 'Menurut peta Atlas, ada ' + H.length + ' hipotesis; semuanya berlabel [Dugaan] (pertanyaan riset, bukan temuan):', blocks: [{ heading: 'Hipotesis', items: H.map(function (h) { return item(byRef('H:' + h.id + '.klaim')[0]); }) }], links: [{ href: '../index.html#peluang', text: 'Buka Peluang' }] });
      }
      if (a.it.slr && !a.content.length) {
        var rs = /\bslr\b|sistematis|systematic/.test(f) && !a.set.survei ? rows.filter(function (r) { return r.j === 'SLR'; }) : rows;
        return finish(a, { intent: 'daftar', intentLabel: 'daftar artikel SLR', lead: 'Menurut Tabel SLR Atlas, ada ' + rs.length + ' artikel' + (rs.length !== rows.length ? ' berlabel SLR' : '') + ':', blocks: [{ heading: 'Artikel', items: rs.map(function (r) { return item(CH.filter(function (c) { return c.ref === 'SLR:' + r.id + '.t'; })[0]); }) }], links: [{ href: '../slr/index.html', text: 'Buka Tabel SLR' }] });
      }
      if (grp) { var g = grp.targets.filter(function (t) { return t.type === 'grp'; }).map(function (t) { return t.id; }); var p = groupProfile(g[0]); if (g[1]) { var p2 = groupProfile(g[1]); p.blocks = p.blocks.concat(p2.blocks); } p.intent = 'daftar'; p.intentLabel = 'daftar keluarga'; return finish(a, p); }
      if (a.it.tugas) return finish(a, { intent: 'daftar', intentLabel: 'daftar jenis tugas', lead: 'Menurut peta Atlas, jenis tugas segmentasi yang dipetakan:', blocks: [{ heading: 'Jenis tugas', items: CH.filter(function (c) { return c.kind === 'tugas'; }).map(function (c) { return item(c); }) }], links: [{ href: '../index.html#taksonomi', text: 'Buka Taksonomi' }] });
      var fam = ents.filter(function (e) { return e.targets.some(function (t) { return t.type === 'fam'; }); })[0];
      if (fam && /algoritma|varian|turunan|contoh/.test(f)) { var id = fam.targets.filter(function (t) { return t.type === 'fam'; })[0].id; return finish(a, { intent: 'daftar', intentLabel: 'daftar algoritma', lead: 'Menurut peta Atlas, algoritma yang tercatat untuk "' + FAM[id].l + '":', blocks: [{ heading: 'Algoritma', items: famChunks(id, ['algoritma']).map(function (c) { return item(c); }) }], links: [famLink(id)] }); }
      if (!ents.length && /keluarga|metode/.test(f) && !a.content.length) {
        blocks = Object.keys(G).map(function (g) { return { heading: G[g].n, items: famList.filter(function (n) { return n.g === g; }).map(function (n) { return item(CH.filter(function (c) { return c.fam === n.id && c.field === 'idea'; })[0]); }) }; });
        return finish(a, { intent: 'daftar', intentLabel: 'daftar keluarga', lead: 'Menurut peta Atlas, ada ' + famList.length + ' keluarga metode dalam ' + Object.keys(G).length + ' kelompok:', blocks: blocks, links: [{ href: '../index.html#taksonomi', text: 'Buka Taksonomi' }] });
      }
      return null;
    }

    function rowFilterByContent(a) {
      var need = a.content.filter(function (t) { return !INTENTW[t]; });
      if (!need.length) return null;
      return rows.filter(function (r) { var tk = tokens(r.a + ' ' + r.t + ' ' + r.dom + ' ' + (r.rel || []).join(' ')); return need.some(function (t) { return tk.indexOf(t) >= 0; }); });
    }
    function gapAns(a) {
      var slrRows = a.ents.filter(function (e) { return e.targets.some(function (t) { return t.type === 'slr'; }); });
      var blocks = [], notes = [], rs;
      if (slrRows.length || a.it.slr) {
        rs = slrRows.length ? slrRows.map(function (e) { return rowById(e.targets.filter(function (t) { return t.type === 'slr'; })[0].id); }) : rowFilterByContent(a);
        if (rs === null) rs = rows.filter(function (r) { return r.gp && r.gp.length; });
        if (!rs.length) return null;
        rs = rs.slice().sort(function (x, y) { return y.y - x.y; });
        rs.forEach(function (r) {
          var gp = CH.filter(function (c) { return c.row === r.id && c.kind === 'gap-SLR'; });
          if (gp.length) blocks.push({ heading: r.a + ' — ' + r.dom, items: gp.map(function (c) { return item(c); }) });
          else notes.push(r.a + ': ' + (r.gp === undefined ? 'gap belum diketahui (bagian terkait belum dibaca, ' + bacaLevel(r.baca) + ').' : 'tidak ada gap yang dinyatakan di bagian yang dibaca.'));
        });
        if (!blocks.length && !notes.length) return null;
        return finish(a, { intent: 'gap', intentLabel: 'gap / future works', lead: 'Menurut Tabel SLR Atlas, gap atau future works yang dinyatakan oleh ' + rs.length + ' artikel yang cocok (hanya dari bagian yang sudah dibaca):', blocks: blocks, notes: notes, links: [{ href: '../slr/index.html', text: 'Buka Tabel SLR' }] });
      }
      var need = a.content;
      var res = search(qWeights(a), function (c) { return c.kind === 'gap-SLR' || c.kind === 'celah-umum'; });
      if (need.length) res = res.filter(function (r) { return need.some(function (t) { return r.c.tf[t]; }); });
      if (!res.length) return null;
      var top = res.slice(0, 8);
      var g1 = top.filter(function (r) { return r.c.kind === 'gap-SLR'; }), g2 = top.filter(function (r) { return r.c.kind === 'celah-umum'; });
      if (g1.length) blocks.push({ heading: 'Gap menurut artikel SLR/survei', items: g1.map(function (r) { return item(r.c); }) });
      if (g2.length) blocks.push({ heading: 'Panduan celah di peta Atlas', items: g2.map(function (r) { return item(r.c); }) });
      return finish(a, { intent: 'gap', intentLabel: 'gap / celah', lead: 'Menurut data Atlas, potongan tentang celah yang paling cocok dengan pertanyaan Anda:', blocks: blocks, links: [{ href: '../slr/index.html', text: 'Buka Tabel SLR' }, { href: '../index.html#peluang', text: 'Buka Peluang' }] });
    }

    function hypAns(a, ids) {
      var hs;
      if (ids && ids.length) hs = ids.map(hypById).filter(Boolean);
      else {
        var famIds = [];
        a.ents.forEach(function (e) { e.targets.forEach(function (t) { if (t.type === 'fam') famIds.push(t.id); }); });
        var res = search(qWeights(a), function (c) { return c.kind === 'hipotesis'; }, function (c) { var h = hypById(c.hyp); return h && famIds.some(function (f) { return (h.nodes || []).indexOf(f) >= 0; }) ? 2 : 0; });
        if (a.content.length) res = res.filter(function (r) { return a.content.some(function (t) { return r.c.tf[t]; }) || famIds.length; });
        var seen = {}; hs = [];
        res.forEach(function (r) { if (!seen[r.c.hyp] && hs.length < 3 && r.s > 1) { seen[r.c.hyp] = 1; hs.push(hypById(r.c.hyp)); } });
      }
      if (!hs.length) return null;
      var blocks = hs.map(function (h) { return { heading: h.id + ' · ' + h.t + ' [Dugaan]', items: byRef('H:' + h.id + '.').map(function (c) { return item(c); }), read: h.baca }; });
      return finish(a, { intent: 'hipotesis', intentLabel: 'hipotesis / peluang', lead: 'Menurut peta Atlas, hipotesis berikut paling terkait. Semua berlabel [Dugaan]: pertanyaan untuk diuji, bukan temuan.', blocks: blocks, notes: hs.map(function (h) { return h.id + ' dibaca sejauh: ' + h.baca; }), links: [{ href: '../index.html#peluang', text: 'Buka Peluang' }] });
    }

    function sumberAns(a) {
      var famIds = [], rowIds = [];
      a.ents.forEach(function (e) { e.targets.forEach(function (t) { if (t.type === 'fam' && famIds.indexOf(t.id) < 0) famIds.push(t.id); if (t.type === 'slr') rowIds.push(t.id); }); });
      var blocks = [], keys = [];
      famIds.slice(0, 2).forEach(function (id) { (FAM[id].refs || []).forEach(function (k) { if (keys.indexOf(k) < 0 && S[k]) keys.push(k); }); });
      var res = search(qWeights(a), function (c) { return c.kind === 'sumber'; });
      var need = a.content;
      res = res.filter(function (r) { return need.length ? need.some(function (t) { return r.c.tf[t]; }) : true; });
      res.slice(0, 6).forEach(function (r) { if (keys.indexOf(r.c.skey) < 0) keys.push(r.c.skey); });
      if (keys.length) blocks.push({ heading: 'Entri daftar sumber Atlas (S)', items: keys.slice(0, 10).map(function (k) { return item(CH.filter(function (c) { return c.ref === 'S:' + k; })[0]); }) });
      var rr = rowIds.length ? rowIds.map(rowById) : rows.filter(function (r) {
        var tk = tokens(r.a + ' ' + r.t + ' ' + r.dom + ' ' + (r.rel || []).join(' ') + ' ' + (r.tx || '') + ' ' + (r.tm || ''));
        return need.length && need.every(function (t) { return tk.indexOf(t) >= 0; }) || famIds.some(function (id) { return FAM_ALIAS[id].some(function (al) { var k = entKey(al); return k && k.split(' ').every(function (t) { return tk.indexOf(t) >= 0; }); }); });
      });
      if (rr.length) blocks.push({ heading: 'Artikel di Tabel SLR', items: rr.slice(0, 6).map(function (r) { return item(CH.filter(function (c) { return c.ref === 'SLR:' + r.id + '.t'; })[0]); }) });
      if (!blocks.length) return null;
      var top = res[0] ? res[0].s : 0;
      if (!famIds.length && !rowIds.length && (coverage(res.slice(0, 3), need) < 0.67 || top < 2)) return null;
      return finish(a, { intent: 'sumber', intentLabel: 'sumber / rujukan', lead: 'Menurut daftar sumber Atlas, rujukan berikut tercatat untuk topik ini. Status tiap sumber ditandai (metadata cocok, register, atau belum diverifikasi):', blocks: blocks, links: [{ href: '../index.html#sumber', text: 'Buka Daftar sumber' }].concat(famIds.slice(0, 2).map(famLink)) });
    }

    function slrTopicAns(a) {
      var rs = rowFilterByContent(a); if (!rs || !rs.length) return null;
      var blocks = rs.slice(0, 6).map(function (r) { return { heading: r.a + ' (' + r.j + ', ' + r.dom + ')', items: CH.filter(function (c) { return c.row === r.id && c.kind === 'baris-SLR' && ['t', 'tm'].indexOf(c.field) >= 0; }).map(function (c) { return item(c); }) }; });
      return finish(a, { intent: 'slr', intentLabel: 'artikel SLR/survei', lead: 'Menurut Tabel SLR Atlas, ada ' + rs.length + ' artikel yang cocok' + (rs.length > 6 ? ' (6 pertama ditampilkan)' : '') + ':', blocks: blocks, links: [{ href: '../slr/index.html', text: 'Buka Tabel SLR' }] });
    }

    /* Pertanyaan klaim ya/tidak: Atlas tidak memutus ya/tidak; tampilkan hipotesis, koreksi, dan bukti artikel. */
    function claimAns(a) {
      var need = a.content; if (!need.length) return null;
      var famIds = [];
      a.ents.forEach(function (e) { e.targets.forEach(function (t) { if (t.type === 'fam') famIds.push(t.id); }); });
      var qw = qWeights(a), minHit = Math.max(1, Math.ceil(need.length * 0.5));
      function hits(c) { return need.filter(function (t) { return c.tf[t]; }).length; }
      var res = search(qw, function (c) { return ['hipotesis', 'baris-SLR', 'gap-SLR', 'koreksi'].indexOf(c.kind) >= 0; }, function (c) {
        var h = c.hyp ? hypById(c.hyp) : null; return h && famIds.some(function (f) { return (h.nodes || []).indexOf(f) >= 0; }) ? 1.5 : 0; })
        .filter(function (r) { return hits(r.c) >= minHit; });
      if (!res.length || coverage(res.slice(0, 5), need) < 0.67) return null;
      var blocks = [], hs = [], rowsSeen = [], gaps = [], hTop = 0;
      res.forEach(function (r) {
        var c = r.c;
        if (c.kind === 'hipotesis' && hs.indexOf(c.hyp) < 0 && hs.length < 2 && r.s >= hTop * 0.75) { hs.push(c.hyp); hTop = Math.max(hTop, r.s); }
      });
      /* bukti: dahulukan artikel yang sumbernya dikutip oleh hipotesis terpilih, lalu artikel dengan skor tertinggi */
      var hsrc = []; hs.forEach(function (id) { hsrc = hsrc.concat(hypById(id).src || []); });
      rows.forEach(function (r) { if (r._src.some(function (k) { return hsrc.indexOf(k) >= 0; }) && rowsSeen.indexOf(r.id) < 0) rowsSeen.push(r.id); });
      var linked = rowsSeen.length;
      res.forEach(function (r) {
        var c = r.c;
        if (c.kind === 'baris-SLR' && rowsSeen.indexOf(c.row) < 0 && rowsSeen.length < linked + 2) rowsSeen.push(c.row);
        if (c.kind === 'gap-SLR' && gaps.length < 4) gaps.push(c);
      });
      hs.forEach(function (id) { var h = hypById(id); blocks.push({ heading: h.id + ' · ' + h.t + ' [Dugaan]', items: byRef('H:' + id + '.').map(function (c) { return item(c); }) }); });
      rowsSeen.forEach(function (id) {
        var r = rowById(id); blocks.push({ heading: 'Bukti artikel: ' + r.a + ' (' + r.j + ')', items: CH.filter(function (c) { return c.row === id && c.kind === 'baris-SLR' && ['t', 'tm', 'cl'].indexOf(c.field) >= 0; }).map(function (c) { return item(c); }) });
      });
      if (gaps.length) blocks.push({ heading: 'Gap yang dinyatakan artikel', items: gaps.map(function (c) { return item(c); }) });
      if (!blocks.length) return null; /* koreksi saja akan ditambahkan oleh finish bila relevan */
      return finish(a, { intent: 'klaim', intentLabel: 'klaim ya/tidak', lead: 'Atlas tidak memutus ya atau tidak. Pertanyaan ini berupa klaim; berikut koreksi, hipotesis [Dugaan], dan bukti dari artikel yang tercatat beserta tingkat bacanya.', blocks: blocks, notes: hs.map(function (id) { return id + ' dibaca sejauh: ' + hypById(id).baca; }), links: [{ href: '../index.html#peluang', text: 'Buka Peluang' }, { href: '../slr/index.html', text: 'Buka Tabel SLR' }] });
    }

    /* Statistik: hitung langsung dari data. */
    function statAns(a) {
      var f = a.f, it = [], lead = '', n;
      function st(ref, text, how) { return { text: text, label: 'Dihitung dari data', kind: 'statistik', kindLabel: 'Hitungan langsung', ref: 'HITUNG:' + ref, title: how, src: [], read: '' }; }
      function cnt(arr, fn) { var o = {}; arr.forEach(function (x) { var k = fn(x); o[k] = (o[k] || 0) + 1; }); return o; }
      if (a.ents.some(function (e) { return e.targets.every(function (t) { return t.type === 'slr'; }); })) return null; /* mis. jumlah studi satu artikel */
      if (/tabel slr|\bslr\b|survei|survey|tinjauan|baris/.test(f)) {
        var bj = cnt(rows, function (r) { return r.j; }), bb = cnt(rows, function (r) { return bacaLevel(r.baca); });
        it.push(st('SLR.rows', rows.length + ' artikel di Tabel SLR. Per jenis: ' + Object.keys(bj).map(function (k) { return k + ' ' + bj[k]; }).join(', ') + '.', 'jumlah elemen SLR.rows, dikelompokkan menurut bidang j'));
        it.push(st('SLR.baca', 'Menurut tingkat baca: ' + Object.keys(bb).map(function (k) { return k + ' ' + bb[k]; }).join(', ') + '.', 'bidang baca tiap baris, diringkas ke tingkat baca'));
        it.push(st('SLR.gp', rows.filter(function (r) { return r.gp !== undefined; }).length + ' artikel sudah terbaca bagian gap-nya; ' + rows.filter(function (r) { return r.gp === undefined; }).length + ' belum diketahui.', 'baris dengan gp terdefinisi'));
        lead = 'Menurut hitungan langsung atas Tabel SLR Atlas:';
      } else if (a.it.hipotesis || /hipotesis/.test(f)) {
        it.push(st('H', H.length + ' hipotesis (' + H.map(function (h) { return h.id; }).join(', ') + '), semuanya berlabel [Dugaan].', 'jumlah elemen TAKSO.H'));
        lead = 'Menurut hitungan langsung atas daftar hipotesis Atlas:';
      } else if (/keluarga|metode/.test(f)) {
        var bg = Object.keys(G).map(function (g) { return G[g].n + ': ' + famList.filter(function (x) { return x.g === g; }).length; });
        it.push(st('N.keluarga', famList.length + ' keluarga metode dalam ' + Object.keys(G).length + ' kelompok. ' + bg.join('; ') + '.', 'simpul TAKSO.N yang punya bidang idea, dikelompokkan menurut g'));
        lead = 'Menurut hitungan langsung atas peta Atlas:';
      } else if (/kelompok/.test(f)) {
        it.push(st('G', Object.keys(G).length + ' kelompok: ' + Object.keys(G).map(function (g) { return G[g].n; }).join('; ') + '.', 'jumlah kunci TAKSO.G')); lead = 'Menurut hitungan langsung atas peta Atlas:';
      } else if (/algoritma/.test(f)) {
        n = famList.reduce(function (s, x) { return s + (x.algos || []).length; }, 0);
        it.push(st('N.algos', n + ' entri algoritma tercatat di ' + famList.filter(function (x) { return (x.algos || []).length; }).length + ' keluarga (nama yang muncul di dua keluarga dihitung dua kali).', 'jumlah semua algos pada simpul keluarga')); lead = 'Menurut hitungan langsung atas peta Atlas:';
      } else if (/glosarium|istilah/.test(f)) {
        it.push(st('GLOS', (T.GLOS || []).length + ' istilah glosarium.', 'jumlah elemen TAKSO.GLOS')); lead = 'Menurut hitungan langsung atas glosarium Atlas:';
      } else if (/koreksi/.test(f)) {
        it.push(st('CORR', (T.CORR || []).length + ' catatan koreksi.', 'jumlah elemen TAKSO.CORR')); lead = 'Menurut hitungan langsung atas data Atlas:';
      } else if (a.set.sumber || /verifik|cocok|register/.test(f)) {
        var bs = cnt(Object.keys(S), function (k) { return S[k].s; });
        it.push(st('S.s', Object.keys(S).length + ' entri di daftar sumber: ' + (bs.v || 0) + ' metadata cocok (s:"v", metadata cocok di Crossref/arXiv), ' + (bs.r || 0) + ' register (s:"r"), ' + (bs.u || 0) + ' belum diverifikasi (s:"u").', 'jumlah kunci TAKSO.S menurut bidang s'));
        lead = 'Menurut hitungan langsung atas daftar sumber Atlas:';
        if (/terverifikasi|verified|diverifikasi/.test(f) && !/belum/.test(f)) it.push(st('S.istilah', 'Atlas tidak memakai kata "terverifikasi". Status terdekat adalah "metadata cocok" (' + (bs.v || 0) + ' entri): identitas cocok dengan Crossref/arXiv, bukan berarti isi sudah diperiksa.', 'aturan istilah Atlas'));
      } else return null;
      return finish(a, { intent: 'statistik', intentLabel: 'statistik data', lead: lead, blocks: [{ heading: 'Hitungan', items: it }], notes: ['Angka dihitung langsung dari data saat halaman dimuat; bukan klaim tentang bidang riset secara umum.'], links: [{ href: '../index.html#sumber', text: 'Buka Daftar sumber' }, { href: '../slr/index.html', text: 'Buka Tabel SLR' }] });
    }

    function genericAns(a) {
      var famIds = [];
      a.ents.forEach(function (e) { e.targets.forEach(function (t) { if (t.type === 'fam') famIds.push(t.id); }); });
      var res = search(qWeights(a), null, function (c) { return c.fam && famIds.indexOf(c.fam) >= 0 ? 1.5 : 0; });
      var need = a.content;
      if (!need.length && !a.generic.length) return refuse(a, 'Pertanyaan tidak memuat kata kunci yang dapat dicari di data Atlas.');
      if (!need.length && a.generic.indexOf('segmentasi') >= 0) {
        var gs = Object.keys(G).map(function (g) { return item(CH.filter(function (c) { return c.ref === 'G:' + g; })[0]); });
        return finish(a, { intent: 'definisi', intentLabel: 'gambaran umum', lead: 'Menurut peta Atlas, segmentasi citra dipetakan ke ' + gs.length + ' kelompok berikut:', blocks: [{ heading: 'Kelompok', items: gs }], links: [{ href: '../index.html#taksonomi', text: 'Buka Taksonomi' }] });
      }
      var top = res.slice(0, 3), cov = coverage(top, need), best = res[0] ? res[0].s : 0;
      if (!res.length || best < 2.5 || (need.length && cov < (need.length <= 2 ? 1 : 0.67)) || (!need.length)) {
        return refuse(a, 'Kata kunci pertanyaan ini tidak cukup cocok dengan data Atlas (skor ' + best.toFixed(1) + ', cakupan kata kunci ' + Math.round(cov * 100) + '%). Atlas tidak menebak di luar datanya.');
      }
      var minHit = Math.max(1, Math.ceil(need.length * 0.67));
      var out = res.filter(function (r) { return r.s >= best * 0.45 && need.filter(function (t) { return r.c.tf[t]; }).length >= minHit; }).slice(0, 5);
      if (!out.length) return refuse(a, 'Tidak ada satu potongan pun yang memuat cukup banyak kata kunci pertanyaan ini. Atlas tidak menebak di luar datanya.');
      return finish(a, { intent: 'umum', intentLabel: 'pencarian kata kunci', lead: 'Tidak ada entri tunggal yang persis. Menurut data Atlas, potongan yang paling cocok dengan kata kunci Anda:', blocks: [{ heading: 'Potongan paling cocok', items: out.map(function (r) { return item(r.c); }) }], links: out.filter(function (r) { return r.c.fam; }).slice(0, 2).map(function (r) { return famLink(r.c.fam); }) });
    }

    function intentName(it) {
      return it.sejarah ? 'sejarah / pengusul' : it.carakerja ? 'cara kerja' : it.kelebihan && it.kelemahan ? 'kelebihan & kelemahan' : it.kelebihan ? 'kelebihan' : it.kelemahan ? 'kelemahan' : it.contoh ? 'contoh' : it.modern ? 'relevansi modern' : it.hipotesis ? 'hipotesis' : 'definisi';
    }

    function answer(q) {
      q = String(q == null ? '' : q).slice(0, 300).trim();
      var a = analyze(q);
      if (!q || !a.tokens.length) return refuse(a, 'Pertanyaan kosong atau tidak memuat kata yang dapat dicari.');
      if (a.it.best) return refuse(a, 'Atlas tidak menyimpan dasar untuk menyebut satu metode "terbaik". Yang tersedia hanyalah kelebihan, kelemahan, dan angka yang dikutip dari artikel tertentu dengan catatan mutunya.', ['Apa beda U-Net dan Transformer?', 'Berapa mIoU menurut Schwonberg?']);
      var ents = a.ents;
      if (a.it.stat && !a.it.kinerja) { var sa = statAns(a); if (sa) return sa; }
      if (a.it.klaim) {
        var ka = claimAns(a); if (ka) return ka;
        /* tidak ada hipotesis/bukti: jangan jawab dengan definisi */
        if (ents.length >= 2) { var kc = compareAns(a, ents[0], ents[1]); if (kc) { kc.notes.unshift('Pertanyaan ini berupa klaim; Atlas tidak memiliki hipotesis atau bukti artikel yang menjawabnya, jadi hanya kutipan berdampingan yang ditampilkan.'); return kc; } }
        /* satu keluarga: cari bidang keluarga itu (selain definisi) yang memuat kata sifat yang ditanyakan */
        var fe = ents.length === 1 ? ents[0].targets.filter(function (t) { return t.type === 'fam'; })[0] : null;
        if (fe) {
          var ek = ents[0].key.split(' '), rest = a.tokens.filter(function (t) { return ek.indexOf(t) < 0 && !STOP[t]; });
          var fr = rest.length ? search(rest.map(function (t) { return { t: t, w: GENERIC[t] ? 0.5 : 1 }; }), function (c) { return c.fam === fe.id && c.field !== 'idea' && c.field !== 'ana'; }).slice(0, 3) : [];
          if (fr.length) return finish(a, { intent: 'klaim', intentLabel: 'klaim ya/tidak', lead: 'Atlas tidak memutus ya atau tidak, dan tidak ada hipotesis atau bukti artikel untuk klaim ini. Bidang "' + FAM[fe.id].l + '" yang memuat kata kunci pertanyaan dikutip di bawah.', blocks: [{ heading: 'Kutipan terkait dari peta', items: fr.map(function (r) { return item(r.c); }) }], links: [famLink(fe.id)] });
        }
        return refuse(a, 'Pertanyaan ini berupa klaim ya/tidak, dan Atlas tidak memiliki hipotesis, koreksi, atau bukti artikel yang cukup cocok untuk menjawabnya. Atlas tidak menebak.');
      }
      if (a.it.compare && ents.length >= 2) { var c = compareAns(a, ents[0], ents[1]); if (c) return c; }
      if (a.it.kinerja) return kinerjaAns(a);
      var hypE = ents.filter(function (e) { return e.targets[0].type === 'hyp'; });
      if (hypE.length) return hypAns(a, hypE.map(function (e) { return e.targets[0].id; }));
      if (a.it.daftar) { var l = listAns(a); if (l) return l; }
      var slrE = ents.filter(function (e) { return e.targets.every(function (t) { return t.type === 'slr'; }); });
      if (a.it.gap) { var g = gapAns(a); if (g) return g; }
      if (slrE.length && !a.it.sumber) {
        var blocks = [], notes = [], src = [];
        slrE.forEach(function (e) { e.targets.forEach(function (t) { var r = rowById(t.id), p = rowProfile(r, a); blocks = blocks.concat(p.blocks); notes = notes.concat(p.notes); }); });
        return finish(a, { intent: 'slr', intentLabel: 'artikel SLR', lead: 'Menurut Tabel SLR Atlas, isi yang tercatat untuk artikel ini (tingkat baca ditandai pada tiap kutipan):', blocks: blocks, notes: notes, extraSrc: src, links: [{ href: '../slr/index.html', text: 'Buka Tabel SLR' }] });
      }
      if (a.it.sumber) { var s = sumberAns(a); if (s) return s; }
      if (a.it.hipotesis) { var h = hypAns(a); if (h) return h; }
      var main = ents.filter(function (e) { return e.targets.some(function (t) { return t.type === 'fam' || t.type === 'tugas' || t.type === 'grp' || t.type === 'glos'; }); });
      if (main.length) {
        var out = { blocks: [], extraSrc: [], links: [], notes: [] }, leads = [], done = {};
        main.slice(0, 2).forEach(function (e) {
          var ts = e.targets, tg = ts.filter(function (t) { return t.type === 'tugas'; })[0], fm = ts.filter(function (t) { return t.type === 'fam' && t.algo; })[0] || ts.filter(function (t) { return t.type === 'fam'; })[0], gr = ts.filter(function (t) { return t.type === 'grp'; })[0], gl = ts.filter(function (t) { return t.type === 'glos'; })[0];
          var specific = a.it.sejarah || a.it.carakerja || a.it.kelebihan || a.it.kelemahan || a.it.contoh || a.it.hipotesis || a.it.modern;
          var p, key;
          if (tg && !(specific && fm)) { key = 'T' + tg.id; if (done[key]) return; p = taskProfile(tg.id); }
          else if (fm) { key = 'F' + fm.id; if (done[key]) return; p = famProfile(fm.id, a.it, fm.algo); }
          else if (gr) { key = 'G' + gr.id; if (done[key]) return; p = groupProfile(gr.id); }
          else if (gl) {
            key = 'L' + gl.id; if (done[key]) return; var gc = CH.filter(function (c) { return c.ref === 'GLOS:' + GLOS[gl.id].t; });
            var rel = search(qWeights(a), function (c) { return c.kind !== 'glosarium' && c.kind !== 'sumber'; }).slice(0, 3).filter(function (r) { return r.s > 3; });
            p = { lead: 'Menurut glosarium Atlas, "' + GLOS[gl.id].t + '" dijelaskan sebagai berikut:', blocks: [{ heading: 'Glosarium', items: gc.map(function (c) { return item(c); }) }].concat(rel.length ? [{ heading: 'Potongan lain yang menyebut istilah ini', items: rel.map(function (r) { return item(r.c); }) }] : []), links: [{ href: '../index.html#taksonomi', text: 'Buka Atlas' }] };
          }
          else return;
          done[key] = 1; leads.push(p.lead); out.blocks = out.blocks.concat(p.blocks); out.extraSrc = out.extraSrc.concat(p.extraSrc || []); out.links = out.links.concat(p.links || []);
        });
        if (out.blocks.length) {
          out.lead = leads.join(' '); out.intent = intentName(a.it); out.intentLabel = out.intent;
          if (a.it.compare) out.notes.push('Perbandingan butuh dua hal yang dikenali; hanya satu yang ditemukan di data Atlas.');
          return finish(a, out);
        }
      }
      if (a.it.slr) { var st = slrTopicAns(a); if (st) return st; }
      return genericAns(a);
    }

    return { answer: answer, analyze: analyze, tokens: tokens, chunks: CH, kinds: KIND, stats: { chunks: CH.length, families: famList.length, sources: Object.keys(S).length, rows: rows.length, hyps: H.length } };
  }

  /* ================= 3. Antarmuka (hanya di peramban) ================= */
  function initUI() {
    var doc = document;
    function h(tag, a, kids) { var e = doc.createElement(tag), k; for (k in a || {}) { if (k === 'text') e.textContent = a[k]; else e.setAttribute(k, a[k]); } (kids || []).forEach(function (c) { if (c) e.appendChild(typeof c === 'string' ? doc.createTextNode(c) : c); }); return e; }
    function clear(e) { while (e.firstChild) e.removeChild(e.firstChild); return e; }
    try { var th = localStorage.getItem('atlas-theme'); if (th) doc.documentElement.setAttribute('data-theme', th); } catch (e) {}
    var tb = doc.getElementById('theme');
    if (tb) tb.addEventListener('click', function () { var r = doc.documentElement, d = r.getAttribute('data-theme') ? r.getAttribute('data-theme') === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches; r.setAttribute('data-theme', d ? 'light' : 'dark'); try { localStorage.setItem('atlas-theme', d ? 'light' : 'dark'); } catch (e) {} });

    var form = doc.getElementById('tanya-form'), input = doc.getElementById('q'), list = doc.getElementById('jawaban'), live = doc.getElementById('live'), clr = doc.getElementById('hapus'), info = doc.getElementById('info');
    if (!window.TAKSO) { list.appendChild(h('p', { 'class': 'warn', text: 'Data Atlas (taksonomi-segmentasi/data.js) tidak termuat, jadi pertanyaan tidak dapat dijawab.' })); return; }
    var eng = createEngine(window.TAKSO, window.SLR);
    if (info) info.textContent = 'Basis: ' + eng.stats.chunks + ' potongan dari ' + eng.stats.families + ' keluarga, ' + eng.stats.hyps + ' hipotesis, ' + eng.stats.sources + ' sumber, ' + eng.stats.rows + ' baris Tabel SLR' + (window.SLR ? '' : ' (Tabel SLR tidak termuat)') + '.';
    var hist = [], seq = 0;
    try { var sv = JSON.parse(sessionStorage.getItem('tanya-atlas-riwayat') || '[]'); if (Array.isArray(sv)) hist = sv.filter(function (x) { return typeof x === 'string'; }).slice(-20); } catch (e) { hist = []; }
    function save() { try { sessionStorage.setItem('tanya-atlas-riwayat', JSON.stringify(hist)); } catch (e) {} }
    function safeHref(u) { return /^https?:\/\//.test(u) || /^\.\.\//.test(u) ? u : ''; }

    function quote(it) {
      var body = it.list && it.list.length > 1 ? h('ul', {}, it.list.map(function (x) { return h('li', { text: x }); })) : h('p', { text: it.text });
      var meta = h('p', { 'class': 'meta' }, [
        h('span', { 'class': 'lbl ' + (/^Dugaan/.test(it.label) ? 'l-d' : /^Interpretasi/.test(it.label) ? 'l-i' : /^Tingkat baca/.test(it.label) ? 'l-b' : 'l-o'), text: '[' + it.label + ']' }),
        h('span', { 'class': 'from', text: it.kindLabel + ' · ' + it.title + (it.theme ? ' · tema: ' + it.theme : '') })
      ]);
      if (it.link && safeHref(it.link.href)) meta.appendChild(h('a', { href: it.link.href, text: it.link.text }));
      if (it.note) meta.appendChild(h('span', { 'class': 'qnote', text: it.note }));
      return h('li', { 'class': 'qt' }, [h('blockquote', {}, [body]), meta]);
    }
    function card(res) {
      var id = 'k' + (++seq), art = h('article', { 'class': 'card' + (res.status === 'none' ? ' none' : ''), 'aria-labelledby': id + '-q', tabindex: '-1' });
      art.appendChild(h('header', { 'class': 'card-h' }, [h('p', { 'class': 'eyebrow', text: 'Pertanyaan' }), h('h2', { id: id + '-q', text: res.q }), h('span', { 'class': 'pill', text: 'maksud: ' + (res.intentLabel || res.intent) })]));
      var body = h('div', { 'class': 'card-b' });
      if (res.status === 'none') body.appendChild(h('p', { 'class': 'none-t', text: res.title }));
      body.appendChild(h('p', { 'class': 'lead-a', text: res.lead }));
      (res.blocks || []).forEach(function (b) {
        if (!b.items.length && !b.table) return;
        var sec = h('section', { 'class': 'blk' }, [h('h3', { text: b.heading })]);
        if (b.table) {
          var tbl = h('table', { 'class': 'cmp' }), tr = h('tr', {}, [h('th', { scope: 'col', text: 'Bidang' })].concat(b.table.cols.map(function (c) { return h('th', { scope: 'col', text: c }); })));
          tbl.appendChild(h('thead', {}, [tr])); var bd = h('tbody');
          b.table.rows.forEach(function (r) { bd.appendChild(h('tr', {}, [h('th', { scope: 'row', text: r[0] }), h('td', { text: r[1] }), h('td', { text: r[2] })])); });
          tbl.appendChild(bd); sec.appendChild(h('div', { 'class': 'tw' }, [tbl])); sec.appendChild(h('p', { 'class': 'muted small', text: '[Interpretasi · peta lama] Profil kualitatif dari peta lama, bukan hasil uji.' }));
        } else sec.appendChild(h('ul', { 'class': 'quotes' }, b.items.map(quote)));
        body.appendChild(sec);
      });
      if (res.notes && res.notes.length) body.appendChild(h('ul', { 'class': 'notes' }, res.notes.map(function (n) { return h('li', { text: n }); })));
      if (res.suggestions && res.suggestions.length) {
        var sg = h('div', { 'class': 'sugg' }, [h('p', { text: 'Topik terdekat yang ada di data:' })]), ch = h('div', { 'class': 'chips' });
        res.suggestions.forEach(function (s) { var b = h('button', { type: 'button', text: s }); b.addEventListener('click', function () { ask(s); }); ch.appendChild(b); });
        sg.appendChild(ch); body.appendChild(sg);
      }
      var src = h('section', { 'class': 'srcs-a' }, [h('h3', { text: 'Sumber' })]);
      if (res.sources.length) {
        src.appendChild(h('ul', {}, res.sources.map(function (s) {
          var t = safeHref(s.u) ? h('a', { href: s.u, target: '_blank', rel: 'noopener noreferrer', text: s.t }) : h('span', { text: s.t });
          return h('li', {}, [t, h('span', { 'class': 'muted', text: ' — ' + (s.v || '') + ' ' }), h('span', { 'class': 'badge st-' + s.s, text: s.status }), h('code', { text: s.key })].concat(s.n ? [h('small', { 'class': 'sn', text: s.n })] : []));
        })));
      } else src.appendChild(h('p', { 'class': 'muted', text: 'Tidak ada entri daftar sumber (S) yang tertaut pada potongan ini; tidak ada sitasi yang dibuat.' }));
      body.appendChild(src);
      var det = h('details', { 'class': 'basis' }, [h('summary', { text: 'Dasar jawaban (' + res.basis.length + ' potongan)' })]);
      if (res.basis.length) det.appendChild(h('ol', {}, res.basis.map(function (b) { return h('li', {}, [h('code', { text: b.ref }), h('span', { text: ' ' + b.kindLabel + ' · ' + b.title + ' · label: ' + b.label + (b.read ? ' · dibaca: ' + b.read : '') })]); })));
      else det.appendChild(h('p', { text: 'Tidak ada potongan yang dipakai.' }));
      body.appendChild(det);
      if (res.links && res.links.length) body.appendChild(h('p', { 'class': 'links' }, res.links.filter(function (l) { return safeHref(l.href); }).map(function (l) { return h('a', { 'class': 'btn small', href: l.href, text: l.text }); })));
      art.appendChild(body);
      return art;
    }
    function render(q, announce) {
      var res = eng.answer(q), c = card(res);
      list.insertBefore(c, list.firstChild);
      if (announce) live.textContent = (res.status === 'none' ? 'Tidak ada di data Atlas. ' : 'Jawaban baru. ') + res.lead;
      clr.disabled = false;
      return c;
    }
    function ask(q) {
      q = String(q || '').trim(); if (!q) { input.focus(); return; }
      hist.push(q); if (hist.length > 20) hist.shift(); save();
      render(q, true); input.value = ''; input.focus();
    }
    form.addEventListener('submit', function (e) { e.preventDefault(); ask(input.value); });
    Array.prototype.forEach.call(doc.querySelectorAll('#contoh button'), function (b) { b.addEventListener('click', function () { input.value = b.textContent; ask(b.textContent); }); });
    clr.addEventListener('click', function () { hist = []; save(); clear(list); live.textContent = 'Riwayat dihapus.'; clr.disabled = true; input.focus(); });
    doc.addEventListener('keydown', function (e) { if (e.key === '/' && doc.activeElement !== input && !/INPUT|TEXTAREA|SELECT/.test((doc.activeElement || {}).tagName || '')) { e.preventDefault(); input.focus(); } });
    hist.forEach(function (q) { render(q, false); });
    clr.disabled = !hist.length;
    /* tautan langsung: tanya/index.html?q=Apa+itu+U-Net%3F */
    var m = /[?&]q=([^&]*)/.exec(location.search || '');
    if (m) { var qq = ''; try { qq = decodeURIComponent(m[1].replace(/\+/g, ' ')); } catch (e) { qq = ''; } if (qq && hist[hist.length - 1] !== qq) ask(qq); }
  }

  var api = { createEngine: createEngine, tokens: function (s) { return tokens(s); } };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (typeof window !== 'undefined') window.TanyaAtlas = api;
  if (typeof document !== 'undefined' && document.getElementById && document.getElementById('tanya-form')) initUI();
})();
