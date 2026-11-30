/* Peta Taksonomi Segmentasi Citra — tampilan. Lokal penuh, tanpa CDN/jaringan. Semua teks via textContent. */
(function () {
  'use strict';
  var D = window.TAKSO, NS = 'http://www.w3.org/2000/svg';
  var byId = {}, algoById = {};
  D.N.forEach(function (n) {
    byId[n.id] = n;
    (n.algos || []).forEach(function (a, i) {
      algoById[n.id + ':' + i] = { id: n.id + ':' + i, p: n.id, g: n.g, l: a[0], y: a[1], src: a[2], algo: true };
    });
  });
  var TOPDOWN = [
    { l: 'Tanpa label pelatihan (klasik)', g: 'g0', k: ['thr', 'edge', 'reg', 'clu', 'gra', 'act', 'morf', 'sp'] },
    { l: 'Berlabel (supervised)', g: 'g0', k: ['mlf', 'crf', 'cnn', 'unet', 'trf', 'hyb', 'mam', 'inst'] },
    { l: 'Label terbatas / lintas domain', g: 'g0', k: ['semi', 'weak', 'unsup', 'uda', 'dg'] },
    { l: 'Model pralatih & prompt', g: 'g0', k: ['sam', 'samv', 'sam2', 'sam3', 'gdsam'] }
  ];
  var SHORT = { g1: 'Klasik: aturan', g2: 'Klasik: energi', g3: 'ML klasik', g4: 'Deep learning', g5: 'Foundation', g6: 'Strategi', g7: 'Komponen' };
  var VIEWS = [
    ['tree', 'Pohon taksonomi'], ['tugas', 'Menurut tugas'], ['top', 'Pohon top-down (gaya referensi)'], ['mind', 'Mind map'],
    ['hist', 'Sejarah & silsilah'], ['opp', 'Peluang riset'], ['src', 'Sumber & koreksi']
  ];
  var state = { view: 'tree', sel: 'root', open: { root: true } };
  D.N.forEach(function (n) { if (n.id.charAt(0) === 'g' && n.id.length === 2) state.open[n.id] = true; });

  function el(tag, attrs, parent, text) {
    var isSvg = ['svg', 'g', 'path', 'rect', 'circle', 'text', 'line', 'defs', 'marker', 'title', 'tspan'].indexOf(tag) >= 0;
    var e = isSvg ? document.createElementNS(NS, tag) : document.createElement(tag);
    for (var k in attrs || {}) e.setAttribute(k, attrs[k]);
    if (text != null) e.textContent = text;
    if (parent) parent.appendChild(e);
    return e;
  }
  function kids(id) {
    if (algoById[id]) return [];
    var n = byId[id];
    if (!n) return [];
    if (n.kids) return n.kids;
    return (n.algos || []).map(function (a, i) { return id + ':' + i; });
  }
  function vkids(id) { return state.open[id] ? kids(id) : []; }
  function leaves(id) { var k = vkids(id); return k.length ? k.reduce(function (s, c) { return s + leaves(c); }, 0) : 1; }
  function nodeOf(id) { return byId[id] || algoById[id]; }
  function label(id) { return nodeOf(id).l; }
  function gcls(id) { var n = nodeOf(id); return n && n.g ? n.g : 'g0'; }

  /* ---------- pilih & render ---------- */
  function select(id, noScroll) {
    state.sel = id;
    var n = nodeOf(id);
    if (n && !n.algo && kids(id).length) state.open[id] = state.open[id] === undefined ? true : state.open[id];
    if (n && n.algo) state.open[n.p] = true;
    render();
    detail(id);
    if (!noScroll) document.getElementById('detail').focus({ preventScroll: true });
  }
  function toggle(id) {
    if (!kids(id).length) return;
    state.open[id] = !state.open[id];
  }
  function mkNode(parent, id, x, y, w, h, opts) {
    opts = opts || {};
    var g = el('g', { 'class': 'node ' + gcls(id) + (id === 'root' ? ' root' : '') + (state.sel === id ? ' sel' : ''), tabindex: '0', role: 'button', 'aria-label': label(id) + (kids(id).length ? (state.open[id] ? ', terbuka' : ', tertutup') : '') }, parent);
    el('rect', { x: x, y: y, width: w, height: h, rx: 8 }, g);
    var t = el('text', { x: x + 8, y: y + (opts.two ? 15 : h / 2 + 4) }, g, trunc(label(id), Math.floor(w / 6.4)));
    if (opts.two) el('text', { x: x + 8, y: y + 31, 'class': 'sub' }, g, trunc(opts.two, Math.floor(w / 5.4)));
    el('title', {}, g, label(id));
    var kk = kids(id).length;
    if (kk) el('text', { x: x + w - 8, y: y + (opts.two ? 15 : h / 2 + 4), 'text-anchor': 'end', 'class': 'sub' }, g, state.open[id] ? '−' : '+' + kk);
    g.addEventListener('click', function () { if (state.sel === id && kk) { toggle(id); } select(id, true); });
    g.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); g.dispatchEvent(new Event('click')); }
      if (e.key === 'ArrowRight' && kk && !state.open[id]) { state.open[id] = true; select(id, true); }
      if (e.key === 'ArrowLeft' && kk && state.open[id]) { state.open[id] = false; select(id, true); }
    });
    return g;
  }
  function trunc(s, n) { return s.length > n ? s.slice(0, Math.max(1, n - 1)) + '…' : s; }

  function legend(parent) {
    var p = el('p', { 'class': 'legend' }, parent);
    Object.keys(D.G).forEach(function (k) {
      var s = el('span', { 'class': k }, p);
      var i = el('i', {}, s); i.style.color = 'var(--c' + D.G[k].c + ')'; i.style.background = 'color-mix(in srgb, var(--c' + D.G[k].c + ') 20%, var(--surface))';
      s.appendChild(document.createTextNode(D.G[k].n));
    });
  }

  /* ---------- tampilan 1: pohon horizontal ---------- */
  function drawTree(st) {
    legend(st);
    var NW = 214, GAP = 40, RH = 34, cnt = 0, pos = {}, depthMax = 0;
    (function place(id, d) {
      var k = vkids(id); depthMax = Math.max(depthMax, d);
      if (!k.length) { pos[id] = { d: d, y: cnt * RH }; cnt++; return; }
      k.forEach(function (c) { place(c, d + 1); });
      pos[id] = { d: d, y: (pos[k[0]].y + pos[k[k.length - 1]].y) / 2 };
    })('root', 0);
    var W = (depthMax + 1) * (NW + GAP) + 10, H = Math.max(cnt * RH + 10, 200);
    var svg = el('svg', { 'class': 'fit', width: W, height: H, viewBox: '0 0 ' + W + ' ' + H, role: 'group', 'aria-label': 'Pohon taksonomi segmentasi' }, st);
    svg.style.minWidth = Math.min(W, Math.max(320, Math.round(W * 0.6))) + 'px';
    var eg = el('g', {}, svg), ng = el('g', {}, svg);
    (function edges(id) {
      vkids(id).forEach(function (c) {
        var a = pos[id], b = pos[c], x1 = a.d * (NW + GAP) + NW, x2 = b.d * (NW + GAP), y1 = a.y + 14, y2 = b.y + 14, mx = (x1 + x2) / 2;
        el('path', { 'class': 'edge', d: 'M' + x1 + ' ' + y1 + ' C' + mx + ' ' + y1 + ' ' + mx + ' ' + y2 + ' ' + x2 + ' ' + y2 }, eg);
        edges(c);
      });
    })('root');
    Object.keys(pos).forEach(function (id) {
      var p = pos[id], n = nodeOf(id), two = null;
      if (n.algo) two = null;
      mkNode(ng, id, p.d * (NW + GAP), p.y, NW, 28, {});
    });
  }

  /* ---------- tampilan 1b: pembagian menurut tugas (adaptif) ---------- */
  function drawTugas(st) {
    el('p', { 'class': 'muted small' }, st, 'Segmentasi semantik adalah TUGAS (memberi nama kelas per piksel), bukan satu algoritma tunggal. Tampilan adaptif ini mengelompokkan ke-26 keluarga metode menurut jenis keluaran tugasnya [Interpretasi]. Klik metode untuk melihat rincian di panel kanan/bawah.');
    legend(st);
    var grid = el('div', { 'class': 'task-grid' }, st);
    (D.TUGAS || []).forEach(function (t) {
      var card = el('div', { 'class': 'task-card' + (t.id === 'sem' ? ' task-wide' : '') }, grid);
      el('h3', {}, card, t.l);
      el('p', { 'class': 'muted small' }, card, t.note);
      if (t.id === 'sem') {
        var subGrid = el('div', { 'class': 'task-subgrid' }, card);
        [
          ['1. ML Klasik (Fitur Rancangan)', ['mlf', 'crf']],
          ['2. Arsitektur Deep Learning (End-to-End)', ['cnn', 'unet', 'trf', 'hyb', 'mam']],
          ['3. Strategi Pelatihan (Hemat Label & Lintas Domain)', ['semi', 'weak', 'unsup', 'uda', 'dg']]
        ].forEach(function (sub) {
          var box = el('div', { 'class': 'task-subbox' }, subGrid);
          el('h4', {}, box, sub[0]);
          var chips = el('div', {}, box);
          sub[1].forEach(function (fid) { chip(chips, fid); });
        });
      } else {
        var chips2 = el('div', { 'class': 'task-chips' }, card);
        (t.fam || []).forEach(function (fid) { chip(chips2, fid); });
      }
    });
  }

  /* ---------- tampilan 2: top-down gaya referensi ---------- */
  function drawTop(st) {
    var intro = el('p', { 'class': 'muted small' }, st, 'Susunan ini meniru gaya gambar referensi (pembagian pertama menurut kebutuhan label), tetapi isinya diperbarui: ada U-Net, Transformer, hibrida, dan foundation model. Perhatikan bahwa pembagian menurut label mencampur sumbu; lihat catatan perbandingan di bawah.');
    var CW = 232, RH = 52, colH = 0, W = TOPDOWN.length * CW + 20;
    TOPDOWN.forEach(function (c) { colH = Math.max(colH, c.k.length); });
    var H = 150 + colH * RH + 20;
    var svg = el('svg', { 'class': 'fit', width: W, height: H, viewBox: '0 0 ' + W + ' ' + H, role: 'group', 'aria-label': 'Pohon top-down' }, st);
    svg.style.minWidth = Math.min(W, 620) + 'px';
    var defs = el('defs', {}, svg), m = el('marker', { id: 'ar', viewBox: '0 0 10 10', refX: '9', refY: '5', markerWidth: '7', markerHeight: '7', orient: 'auto-start-reverse' }, defs);
    el('path', { d: 'M0 0L10 5L0 10z', fill: 'var(--muted)' }, m);
    var rw = 240, rx = (W - rw) / 2;
    var r = el('g', { 'class': 'node root g0' }, svg); el('rect', { x: rx, y: 8, width: rw, height: 34, rx: 8 }, r); el('text', { x: W / 2, y: 30, 'text-anchor': 'middle' }, r, 'Segmentasi citra');
    r.setAttribute('tabindex', '0'); r.setAttribute('role', 'button'); r.addEventListener('click', function () { select('root', true); });
    var ch = el('g', {}, svg);
    TOPDOWN.forEach(function (c, i) {
      var x = i * CW + 10, cx = x + (CW - 20) / 2;
      el('path', { 'class': 'edge', d: 'M' + W / 2 + ' 42 L' + W / 2 + ' 62 L' + cx + ' 62 L' + cx + ' 78', 'marker-end': 'url(#ar)' }, ch);
      var g = el('g', { 'class': 'node g0' }, svg); el('rect', { x: x, y: 80, width: CW - 20, height: 40, rx: 8 }, g); el('text', { x: cx, y: 105, 'text-anchor': 'middle' }, g, c.l);
      c.k.forEach(function (id, j) {
        var y = 140 + j * RH;
        el('path', { 'class': 'edge', d: 'M' + cx + ' ' + (j === 0 ? 120 : y - 12) + ' L' + cx + ' ' + (y), 'marker-end': 'url(#ar)' }, ch);
        var n = byId[id], names = (n.algos || []).map(function (a) { return a[0]; }).join(', ');
        mkNode(svg, id, x, y, CW - 20, 40, { two: names || n.per });
      });
    });
    var co = el('div', { 'class': 'callout' }, st);
    el('h3', {}, co, 'Gambar referensi vs peta ini [Interpretasi]. Gambar 1 = Figure 2 di Gupta & Bhadauria 2022 (paper ILD paru-paru, bukan survei); gambar 2 = Fig. 2 di Ranjbarzadeh dkk. 2023 (tinjauan tumor payudara, bukan survei taksonomi)');
    var ul = el('ul', {}, co);
    ['Pembagian atas Unsupervised / Supervised / Deep learning menaruh deep learning sejajar dengan supervised, padahal sebagian besar model deep learning dilatih secara supervised. Tiga cabang itu bukan satu sumbu yang sama.',
      'Gambar kedua memuat regresi (linear regression, SVR, GPR) di bawah Supervised. Itu metode prediksi umum, bukan metode segmentasi khusus; di peta ini tidak dimasukkan kecuali ada bukti pemakaian untuk segmentasi.',
      'Daftar deep learning di gambar kedua (CNN, RNN, LSTM, GAN, RBFN, DBN) adalah jenis jaringan umum. U-Net, Transformer, hibrida, dan foundation model yang dominan kini tidak muncul, jadi gambar itu tampak lebih tua dari kondisi terbaru.',
      'Gambar pertama menyusun rantai vertikal (Global Threshold → Otsu → Dynamic Threshold; Region Growing → Fuzzy connectedness → Graph Cut → Random Walk → Watershed). Rantai ini mudah dibaca sebagai urutan sejarah atau hubungan turunan, padahal itu hanya daftar anggota keluarga. Di peta ini hubungan turunan dipisah di tampilan Sejarah & silsilah.',
      'Gambar pertama mencampur "ROI based" dengan Graph Cut dan Watershed; sedangkan peta ini menaruh Graph Cut di keluarga graph/energi. Batas keluarga memang tumpang tindih (audit repo temuan #4 dan #5).',
      'Kelebihan kedua gambar: ringkas, mudah dibaca sekilas, dan memperlihatkan kebutuhan label di level paling atas. Itu dipertahankan di tampilan ini sebagai pintu masuk, tetapi sumbu lain (tugas, arsitektur, ruang label, akses domain) dipisah di taksonomi usulan.',
      '[Fakta bersumber: PDF Gupta & Bhadauria 2022] Pohon itu dibuat untuk membenarkan fokus paper pada clustering (teksnya menyebut "major concern ... clustering-based segmentation"), bukan sebagai taksonomi umum. Paper menyebut klasifikasi "broadly" supervised vs unsupervised tanpa sumber taksonomi.',
      '[Fakta bersumber: membandingkan angka di gambar dengan daftar pustaka paper yang sama] Angka sitasi di Figure 2 tidak cocok dengan daftarnya: "Clustering Based [32-34]" menunjuk Boykov & Jolly (graph cut), Grady (random walk), dan paper watershed pada makanan; "K-Means [40-54]" dimulai dari [40] Krizhevsky (AlexNet); "Threshold Based [9,10,11]" dimulai dari [9] paper active contour/level set. Teks paper sendiri juga bergeser satu nomor ("random walks [32]", "watershed [33]" padahal [32] graph cut, [33] random walk). Jadi angka di gambar tidak dapat dipakai sebagai rujukan.',
      'Label di gambar mengandung salah ketik ("Treshold", "Watershade", "Text Segmentation" yang kemungkinan maksudnya texture), dan "Shape Based" hanya berisi rantai Snakes → Active Contours → Level Set → Bayesian → HMRF yang bukan satu garis keturunan.',
      '[Interpretasi] Evaluasi di paper itu lemah sebagai contoh: citra "sehat" dipakai sebagai ground truth untuk membandingkan hasil segmentasi, 91 citra, DICOM diubah ke JPG, dan pemilihan klaster dilakukan manual (semi-otomatis). Jadi angka akurasi 99,28% jangan dikutip sebagai bukti keunggulan metode. Pernyataan "ILD is a case of COPD" juga perlu diverifikasi sebelum dipakai; saya menduga keduanya biasanya dianggap penyakit paru yang berbeda ([Dugaan], belum diverifikasi).'
    ].forEach(function (t) { el('li', {}, ul, t); });
  }

  /* ---------- tampilan 3: mind map radial ---------- */
  function drawMind(st) {
    legend(st);
    var S = 1000, C = S / 2, R1 = 140, R2 = 285;
    var svg = el('svg', { 'class': 'fit', width: S, height: S, viewBox: '0 0 ' + S + ' ' + S, role: 'group', 'aria-label': 'Mind map taksonomi' }, st);
    var eg = el('g', {}, svg), ng = el('g', {}, svg), groups = kids('root'), total = 0;
    groups.forEach(function (g) { total += kids(g).length; });
    var a = -Math.PI / 2 - 0.2, step = (2 * Math.PI) / total, gm = {};
    groups.forEach(function (g) {
      var ks = kids(g), a0 = a;
      ks.forEach(function (id) {
        var ang = a + step / 2, x = C + R2 * Math.cos(ang), y = C + R2 * Math.sin(ang);
        gm[id] = { x: x, y: y, ang: ang }; a += step;
      });
      var mid = (a0 + a) / 2 - 0; gm[g] = { x: C + R1 * Math.cos(mid), y: C + R1 * Math.sin(mid), ang: mid };
    });
    groups.forEach(function (g) {
      var P = gm[g];
      el('path', { 'class': 'edge', d: 'M' + C + ' ' + C + ' L' + P.x + ' ' + P.y }, eg);
      kids(g).forEach(function (id) { el('path', { 'class': 'edge', d: 'M' + P.x + ' ' + P.y + ' L' + gm[id].x + ' ' + gm[id].y }, eg); });
    });
    function circ(id, x, y, r, txt) {
      var n = el('g', { 'class': 'node ' + gcls(id) + (id === 'root' ? ' root' : '') + (state.sel === id ? ' sel' : ''), tabindex: '0', role: 'button', 'aria-label': label(id) }, ng);
      el('circle', { cx: x, cy: y, r: r }, n);
      if (txt) { var w = txt.split(' '); var half = Math.ceil(w.length / 2); var t = el('text', { x: x, y: y - (w.length > 1 ? 2 : -4), 'text-anchor': 'middle' }, n, w.slice(0, half).join(' ')); if (w.length > 1) el('text', { x: x, y: y + 12, 'text-anchor': 'middle' }, n, w.slice(half).join(' ')); }
      el('title', {}, n, label(id));
      n.addEventListener('click', function () { select(id, true); });
      n.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(id, true); } });
      return n;
    }
    circ('root', C, C, 52, 'Segmentasi citra');
    groups.forEach(function (g) { circ(g, gm[g].x, gm[g].y, 38, SHORT[g]); });
    groups.forEach(function (g) {
      kids(g).forEach(function (id) {
        var P = gm[id], deg = P.ang * 180 / Math.PI, flip = Math.cos(P.ang) < 0;
        circ(id, P.x, P.y, 8, null);
        var t = el('text', { transform: 'translate(' + P.x + ' ' + P.y + ') rotate(' + (flip ? deg + 180 : deg) + ')', x: flip ? -14 : 14, y: 4, 'text-anchor': flip ? 'end' : 'start' }, ng, label(id));
        t.addEventListener('click', function () { select(id, true); }); t.setAttribute('class', 'node ' + gcls(id)); t.style.cursor = 'pointer';
      });
    });
  }

  /* ---------- tampilan 4: sejarah & silsilah ---------- */
  function drawHist(st) {
    var intro = el('p', { 'class': 'muted small' }, st, 'Tiap baris adalah satu keluarga metode. Pita = sejak kapan mulai dipakai (perkiraan; bukan "berhenti dipakai"). Titik = paper/metode kunci (titik penuh = metadata cocok di Crossref/arXiv; titik kosong = belum diverifikasi). Garis lengkung = "lahir dari" [Interpretasi].');
    legend(st);
    var order = []; kids('root').forEach(function (g) { kids(g).forEach(function (id) { order.push(id); }); });
    var X0 = 210, Y0 = 70, RH = 28, Y1 = 1960, Y2 = 2028, PX = 11, W = X0 + (Y2 - Y1) * PX + 20, H = Y0 + order.length * RH + 20;
    var svg = el('svg', { width: W, height: H, viewBox: '0 0 ' + W + ' ' + H, role: 'group', 'aria-label': 'Garis waktu dan silsilah metode' }, st);
    function xy(y) { return X0 + (y - Y1) * PX; }
    D.ERAS.forEach(function (e, i) {
      el('rect', { 'class': 'era', x: xy(Math.max(e.a, Y1)), y: 8, width: (Math.min(e.b, Y2) - Math.max(e.a, Y1)) * PX - 2, height: H - 16, rx: 6, opacity: i % 2 ? '0.5' : '1' }, svg);
      var t = el('text', { 'class': 'eralab', x: xy(Math.max(e.a, Y1)) + 4, y: 24 }, svg, e.n.replace(/^\d+\.\s*/, ''));
      el('title', {}, t, e.n + ' — Masalah: ' + e.q + ' Kelemahan: ' + e.g);
    });
    for (var y = 1960; y <= 2020; y += 10) { el('line', { 'class': 'grid', x1: xy(y), x2: xy(y), y1: 34, y2: H - 8 }, svg); el('text', { x: xy(y) + 3, y: 52, 'class': 'sub' }, svg, String(y)); }
    var row = {}; order.forEach(function (id, i) { row[id] = Y0 + i * RH + RH / 2; });
    var lg = el('g', {}, svg);
    order.forEach(function (id) {
      (byId[id].from || []).forEach(function (f) {
        if (row[f] == null) return;
        var x1 = xy(byId[f].s), y1 = row[f], x2 = xy(byId[id].s), y2 = row[id], mx = (x1 + x2) / 2;
        var p = el('path', { 'class': 'lin' + (state.sel === id || state.sel === f ? ' on' : ''), d: 'M' + x1 + ' ' + y1 + ' C' + (x1 + 20) + ' ' + y1 + ' ' + (x2 - 20) + ' ' + y2 + ' ' + x2 + ' ' + y2 }, lg);
        el('title', {}, p, label(f) + ' → ' + label(id));
      });
    });
    order.forEach(function (id) {
      var n = byId[id], y = row[id];
      var g = el('g', { 'class': 'node ' + n.g + (state.sel === id ? ' sel' : ''), tabindex: '0', role: 'button', 'aria-label': n.l + ', mulai sekitar ' + n.s }, svg);
      el('text', { x: X0 - 8, y: y + 4, 'text-anchor': 'end' }, g, trunc(n.l, 30));
      el('rect', { 'class': 'bar', x: xy(n.s), y: y - 7, width: xy(2026) - xy(n.s), height: 14, rx: 7, fill: 'none', stroke: 'none' }, g);
      g.addEventListener('click', function () { select(id, true); });
      g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(id, true); } });
    });
    order.forEach(function (id) {
      var n = byId[id], y = row[id];
      var gg = el('g', { 'class': n.g }, svg);
      el('rect', { 'class': 'bar', x: xy(n.s), y: y - 7, width: xy(2026) - xy(n.s), height: 14, rx: 7 }, gg);
      (n.algos || []).forEach(function (a, i) {
        var u = D.S[a[2]] && D.S[a[2]].s === 'u';
        var d = el('circle', { 'class': 'dot' + (u ? ' u' : ''), cx: xy(a[1]), cy: y, r: 6, tabindex: '0', role: 'button', 'aria-label': a[0] + ' ' + a[1] }, gg);
        el('title', {}, d, a[0] + ' (' + a[1] + ')' + (u ? ' — belum diverifikasi' : ''));
        d.addEventListener('click', function () { select(id + ':' + i, true); });
        d.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(id + ':' + i, true); } });
      });
    });
    var co = el('div', { 'class': 'callout' }, st);
    el('h3', {}, co, 'Tujuh babak sejarah: tiap babak lahir dari kelemahan babak sebelumnya [Interpretasi; narasi dari peta lama]');
    var ol = el('ol', {}, co);
    D.ERAS.forEach(function (e) {
      var li = el('li', {}, ol); el('strong', {}, li, e.n.replace(/^\d+\.\s*/, '') + ' (' + e.a + '–' + Math.min(e.b, 2026) + '). ');
      li.appendChild(document.createTextNode('Pertanyaan: ' + e.q + ' Jawaban: ' + e.r + '. Keterbatasan: ' + e.g));
    });
    el('p', { 'class': 'small muted' }, co, 'Catatan: klaim sebab-akibat antar-babak adalah narasi orientasi, bukan bukti tren (audit repo temuan #11).');
  }

  /* ---------- tampilan 5: peluang ---------- */
  function drawOpp(st) {
    el('p', { 'class': 'muted small' }, st, 'Angka di sel = jumlah sumber yang SUDAH tertaut di repo ini untuk pasangan keluarga × tantangan. Sel 0 berarti belum dipetakan di sini, BUKAN belum diteliti. Penautan sumber ke sel adalah [Interpretasi] berdasarkan judul/abstrak, bukan bukti bahwa paper itu membahas tantangan tersebut. ★ = ada hipotesis peluang (semuanya [Dugaan]). H3 (audit hibrida vs nnU-Net) tidak terikat satu kolom; lihat daftar hipotesis di bawah. Klik sel untuk melihat sumber dan hipotesis.');
    var tb = el('table', { 'class': 'mx' }, st), hr = el('tr', {}, el('thead', {}, tb));
    el('th', { 'class': 'r' }, hr, 'Keluarga \\ Tantangan');
    D.COLS.forEach(function (c) { el('th', { scope: 'col' }, hr, c.n); });
    var body = el('tbody', {}, tb), out = el('div', { 'aria-live': 'polite' }, st);
    D.ROWS.forEach(function (r) {
      var tr = el('tr', {}, body); el('th', { 'class': 'r', scope: 'row' }, tr, r.n);
      D.COLS.forEach(function (c) {
        var list = (r.cells[c.id] || []), n = list.length, key = r.id + '|' + c.id, h = D.CELLH[key];
        var td = el('td', {}, tr), b = el('button', { type: 'button', 'class': 'h' + Math.min(n, 3) + (h ? ' star' : ''), 'aria-label': r.n + ', ' + c.n + ', ' + n + ' sumber' + (h ? ', ada hipotesis ' + h : '') }, td, String(n));
        b.addEventListener('click', function () {
          out.textContent = '';
          el('h3', {}, out, r.n + ' × ' + c.n);
          if (!n) el('p', { 'class': 'muted' }, out, 'Belum dipetakan di repo ini. Ini bukan bukti bahwa topiknya belum diteliti.');
          var ul = el('ul', {}, out);
          list.forEach(function (k) { var li = el('li', {}, ul); srcLine(li, k); });
          if (h) { var hh = D.H.filter(function (x) { return x.id === h; })[0]; if (hh) hypCard(out, hh); }
        });
      });
    });
    el('h3', {}, st, 'Sembilan hipotesis peluang [Dugaan]');
    el('p', { 'class': 'muted small' }, st, 'Format lima kolom sesuai audit repo: klaim, sumber pendukung, kemungkinan sanggahan, kedalaman baca, uji berikutnya. Ini bahan diskusi dengan kopromotor, bukan temuan atau novelty yang sudah terbukti.');
    D.H.forEach(function (h) { hypCard(st, h); });
  }
  function hypCard(parent, h) {
    var c = el('div', { 'class': 'hyp' }, parent); el('h4', {}, c, h.id + '. ' + h.t + ' [Dugaan]');
    var dl = el('dl', {}, c);
    [['Klaim', h.klaim], ['Dasar', h.dasar], ['Mungkin disanggah oleh', h.sanggah], ['Kedalaman baca', h.baca], ['Uji berikutnya', h.uji]].forEach(function (p) { el('dt', {}, dl, p[0]); el('dd', {}, dl, p[1]); });
    var d = el('div', {}, c); h.nodes.forEach(function (id) { chip(d, id); });
    var s = el('div', { 'class': 'small' }, c); el('span', { 'class': 'muted' }, s, 'Sumber: '); h.src.forEach(function (k) { var a = D.S[k]; if (!a) return; var sp = el('span', { 'class': 'chip' }, s, k); sp.title = a.t; });
  }

  /* ---------- tampilan 6: sumber ---------- */
  function drawSrc(st) {
    el('p', { 'class': 'muted small' }, st, 'Cara baca status: "metadata cocok" = judul, tahun, dan penulis pertama cocok dengan Crossref/arXiv pada ' + D.AKSES + ' (BUKAN berarti isi dibaca). "register repo" = dari catatan/slr/register-sumber-taksonomi. "belum diverifikasi" = hanya dari peta lama.');
    var co = el('div', { 'class': 'callout' }, st); el('h3', {}, co, 'Koreksi terhadap peta lama (hasil pencocokan metadata)');
    var ul = el('ul', {}, co); D.CORR.forEach(function (t) { el('li', {}, ul, t); });
    el('h3', {}, st, 'Daftar sumber (' + Object.keys(D.S).length + ')');
    var ol = el('ul', { 'class': 'src' }, st);
    Object.keys(D.S).forEach(function (k) { var li = el('li', {}, ol); srcLine(li, k); });
  }
  function srcLine(li, k) {
    var s = D.S[k]; if (!s) { li.textContent = k; return; }
    el('strong', {}, li, k + ' '); li.appendChild(document.createTextNode(s.t + ' — ' + s.v + ' '));
    if (s.u) { var a = el('a', { href: s.u, target: '_blank', rel: 'noopener noreferrer' }, li, 'tautan'); }
    var map = { v: ['b-v', 'metadata cocok'], r: ['b-r', 'register repo'], u: ['b-u', 'belum diverifikasi'] };
    el('span', { 'class': 'badge ' + map[s.s][0] }, li, map[s.s][1]);
    if (s.n) el('div', { 'class': 'muted small' }, li, s.n);
  }

  /* ---------- panel rincian ---------- */
  function chip(parent, id, txt) {
    var b = el('button', { type: 'button', 'class': 'chip ' + gcls(id) }, parent, txt || label(id)); b.style.borderColor = 'var(--c)';
    b.addEventListener('click', function () { select(id); });
    return b;
  }
  function sec(parent, title, kind) { var s = el('div', { 'class': kind || '' }, parent); el('h3', {}, s, title); return s; }
  function detail(id) {
    var d = document.getElementById('detail'); d.textContent = '';
    var n = nodeOf(id);
    if (!n) return;
    if (id === 'root') {
      el('h2', {}, d, 'Segmentasi citra');
      el('p', {}, d, 'Membagi citra menjadi bagian-bagian bermakna. Ada dua hal yang sering tercampur: (1) membagi citra menjadi wilayah, dan (2) memberi identitas kelas pada wilayah itu. Metode klasik umumnya hanya melakukan (1); metode semantik juga melakukan (2) [Interpretasi; definisi akhir menunggu pembacaan Szeliski/Csurka dkk.].');
      sec(d, 'Cara memakai peta ini');
      var ol = el('ol', {}, d);
      ['Mulai di Pohon taksonomi atau Mind map; klik kelompok untuk membuka metode.', 'Klik sebuah metode untuk membaca ide, analogi, cara kerja, kelebihan, kelemahan, dan sumbernya.', 'Buka Sejarah & silsilah untuk memahami mengapa tiap keluarga lahir.', 'Buka Peluang riset untuk melihat bahan bacaan yang sudah tertaut dan hipotesis yang bisa didiskusikan.'].forEach(function (t) { el('li', {}, ol, t); });
      sec(d, 'Tujuh kelompok'); kids('root').forEach(function (g) { chip(d, g); });
      el('p', { 'class': 'muted small' }, d, 'Pengelompokan ini adalah [Usulan] dan tidak saling lepas; satu metode dapat berada di beberapa sumbu (tugas, arsitektur, supervisi, ruang label, domain).');
      return;
    }
    if (n.algo) {
      var par = byId[n.p];
      el('span', { 'class': 'gtag ' + n.g }, d, par.l).style.borderColor = 'var(--c)';
      el('h2', {}, d, n.l + ' (' + n.y + ')');
      el('p', {}, d, 'Termasuk keluarga: '); chip(d, n.p);
      var s = D.S[n.src];
      sec(d, 'Sumber'); var ul2 = el('ul', { 'class': 'src' }, d); var li = el('li', {}, ul2); srcLine(li, n.src);
      el('p', { 'class': 'muted small' }, d, 'Tahun = tahun rilis pertama menurut metadata (preprint atau jurnal); bisa berbeda dari tahun venue.');
      return;
    }
    if (n.kids && n.id.length === 2 && n.id !== 'root') {
      el('span', { 'class': 'gtag ' + n.g }, d, 'Kelompok').style.borderColor = 'var(--c)';
      el('h2', {}, d, n.l); el('p', {}, d, D.G[n.g].note);
      sec(d, 'Isi'); n.kids.forEach(function (k) { chip(d, k); });
      return;
    }
    el('span', { 'class': 'gtag ' + n.g }, d, D.G[n.g].n).style.borderColor = 'var(--c)';
    el('h2', {}, d, n.l); el('p', { 'class': 'muted' }, d, 'Periode: ' + n.per);
    sec(d, 'Ide dalam satu kalimat'); el('p', {}, d, n.idea);
    sec(d, 'Analogi'); el('p', {}, d, n.ana);
    sec(d, 'Cara kerja'); var o = el('ol', {}, d); n.how.forEach(function (t) { el('li', {}, o, t); });
    var two = el('div', { 'class': 'two' }, d);
    var p1 = sec(two, 'Kelebihan', 'pro'); var u1 = el('ul', {}, p1); n.pros.forEach(function (t) { el('li', {}, u1, t); });
    var p2 = sec(two, 'Kelemahan', 'con'); var u2 = el('ul', {}, p2); n.cons.forEach(function (t) { el('li', {}, u2, t); });
    sec(d, 'Lahir karena apa'); el('p', {}, d, n.lahir);
    sec(d, 'Relevansi masa kini'); el('p', {}, d, n.modern);
    sec(d, 'Contoh penggunaan'); el('p', {}, d, n.ex);
    if (n.algos.length) { sec(d, 'Metode/paper kunci'); n.algos.forEach(function (a, i) { chip(d, n.id + ':' + i, a[0] + ' (' + a[1] + ')'); }); }
    var par2 = byId[n.id] && D.N.filter(function (x) { return (x.from || []).indexOf(n.id) >= 0; });
    if ((n.from || []).length) { sec(d, 'Lahir dari'); n.from.forEach(function (f) { chip(d, f); }); }
    if (par2 && par2.length) { sec(d, 'Melahirkan / diteruskan oleh'); par2.forEach(function (x) { chip(d, x.id); }); }
    var hs = D.H.filter(function (h) { return h.nodes.indexOf(n.id) >= 0; });
    if (hs.length) { sec(d, 'Hipotesis peluang terkait [Dugaan]'); hs.forEach(function (h) { var b = el('button', { type: 'button', 'class': 'chip' }, d, h.id + ' ' + h.t); b.addEventListener('click', function () { state.view = 'opp'; render(); document.getElementById('stage').scrollTop = 99999; }); }); }
    sec(d, 'Sumber'); var ul = el('ul', { 'class': 'src' }, d); (n.refs || []).forEach(function (k) { var li = el('li', {}, ul); srcLine(li, k); });
    el('p', { 'class': 'muted small' }, d, 'Penjelasan di atas adalah [Interpretasi] penyusun berdasarkan pengetahuan umum dan peta lama; sumber primer belum dibaca isi penuhnya.');
  }

  /* ---------- kerangka ---------- */
  function render() {
    var tabs = document.getElementById('tabs'); tabs.textContent = '';
    VIEWS.forEach(function (v) {
      var b = el('button', { role: 'tab', type: 'button', 'aria-selected': state.view === v[0] ? 'true' : 'false' }, tabs, v[1]);
      b.addEventListener('click', function () { state.view = v[0]; render(); });
    });
    var st = document.getElementById('stage'); st.textContent = '';
    ({ tree: drawTree, tugas: drawTugas, top: drawTop, mind: drawMind, hist: drawHist, opp: drawOpp, src: drawSrc })[state.view](st);
  }
  function search(q) {
    var r = document.getElementById('qres'); r.textContent = '';
    q = q.trim().toLowerCase(); if (q.length < 2) return;
    var hits = [];
    D.N.forEach(function (n) { if (n.id !== 'root' && n.l.toLowerCase().indexOf(q) >= 0) hits.push([n.id, n.l]); });
    Object.keys(algoById).forEach(function (k) { if (algoById[k].l.toLowerCase().indexOf(q) >= 0) hits.push([k, algoById[k].l + ' (' + algoById[k].y + ')']); });
    if (!hits.length) { el('span', { 'class': 'muted small' }, r, 'Tidak ada hasil.'); return; }
    hits.slice(0, 12).forEach(function (h) { var b = el('button', { type: 'button' }, r, h[1]); b.addEventListener('click', function () { select(h[0]); r.textContent = ''; }); });
  }
  function init() {
    document.getElementById('akses').textContent = D.AKSES;
    var hv = location.hash.replace('#', '');
    if (VIEWS.some(function (v) { return v[0] === hv; })) state.view = hv;
    document.getElementById('q').addEventListener('input', function (e) { search(e.target.value); });
    document.getElementById('open-all').addEventListener('click', function () { D.N.forEach(function (n) { if (kids(n.id).length) state.open[n.id] = true; }); render(); });
    document.getElementById('close-all').addEventListener('click', function () { state.open = { root: true }; render(); });
    render(); detail('root');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
