/* Galeri 26 metode. Sepuluh keluarga dijalankan sungguhan pada citra sintetis; enam belas hanya skema konsep beranimasi (bukan keluaran model).
   Semua teks lewat textContent. Data: ../../taksonomi-segmentasi/data.js */
(function () {
  'use strict';
  var D = window.TAKSO, NS = 'http://www.w3.org/2000/svg';
  function h(tag, a, kids, svg) {
    var e = svg ? document.createElementNS(NS, tag) : document.createElement(tag), k;
    for (k in a || {}) { if (k === 'text') e.textContent = a[k]; else if (k === 'cs') { for (var p in a[k]) e.style.setProperty(p, a[k][p]); } else e.setAttribute(k, a[k]); }
    (kids || []).forEach(function (c) { if (c) e.appendChild(c); });
    return e;
  }
  if (!D) { document.body.textContent = 'Data tidak termuat.'; return; }
  var byId = {}; D.N.forEach(function (n) { byId[n.id] = n; });
  try { var t = localStorage.getItem('atlas-theme'); if (t) document.documentElement.setAttribute('data-theme', t); } catch (e) {}
  document.getElementById('theme').addEventListener('click', function () {
    var r = document.documentElement, dark = r.getAttribute('data-theme') ? r.getAttribute('data-theme') === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    r.setAttribute('data-theme', dark ? 'light' : 'dark'); try { localStorage.setItem('atlas-theme', dark ? 'light' : 'dark'); } catch (e) {}
  });

  /* ---------- citra sintetis: langit, jalan, mobil A (kotak), mobil B (elips) ---------- */
  var W = 160, H = 100, N = W * H;
  function rng(s) { s = s >>> 0; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  function gauss(r) { return Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r()); }
  var MU = [210, 100, 40, 150], TR = new Uint8Array(N), G = new Float32Array(N), NZ = new Float32Array(N);
  (function () {
    var r = rng(7), r2 = rng(99), x, y, l;
    for (y = 0; y < H; y++) for (x = 0; x < W; x++) {
      l = y >= 60 ? 1 : 0;
      if (x >= 20 && x < 70 && y >= 45 && y < 85) l = 2;
      if (Math.pow((x - 115) / 30, 2) + Math.pow((y - 62) / 20, 2) <= 1) l = 3;
      TR[y * W + x] = l; G[y * W + x] = MU[l] + gauss(r) * 10; NZ[y * W + x] = MU[l] + gauss(r2) * 45;
    }
  })();
  function blur(a) { var o = new Float32Array(N), x, y, dx, dy, s, c; for (y = 0; y < H; y++) for (x = 0; x < W; x++) { s = 0; c = 0; for (dy = -1; dy <= 1; dy++) for (dx = -1; dx <= 1; dx++) { if (x + dx >= 0 && x + dx < W && y + dy >= 0 && y + dy < H) { s += a[(y + dy) * W + x + dx]; c++; } } o[y * W + x] = s / c; } return o; }
  var GB = blur(G);
  var PAL = [[42, 120, 214], [235, 104, 52], [27, 175, 122], [237, 161, 0], [232, 123, 164], [98, 80, 214], [0, 131, 0], [126, 111, 137]];

  function Img(w) { this.w = w; this.d = new Uint8ClampedArray(w * H * 4); }
  Img.prototype.s = function (x, y, r, g, b) { var i = (y * this.w + x) * 4; this.d[i] = r; this.d[i + 1] = g; this.d[i + 2] = b; this.d[i + 3] = 255; };
  function show(cv, im) { cv.width = im.w; cv.height = H; cv.getContext('2d').putImageData(new ImageData(im.d, im.w, H), 0, 0); }
  function gray(im, a, x0) { var x, y, v; for (y = 0; y < H; y++) for (x = 0; x < W; x++) { v = Math.max(0, Math.min(255, a[y * W + x])); im.s(x0 + x, y, v, v, v); } }
  function labs(im, l, x0) { var x, y, c; for (y = 0; y < H; y++) for (x = 0; x < W; x++) { c = PAL[Math.abs(l[y * W + x]) % 8]; im.s(x0 + x, y, c[0], c[1], c[2]); } }

  /* ---------- algoritma ---------- */
  function otsu(g) {
    var hh = new Array(256).fill(0), i, sum = 0, wB = 0, sB = 0, best = 0, t = 0;
    for (i = 0; i < g.length; i++) hh[Math.max(0, Math.min(255, Math.round(g[i])))]++;
    for (i = 0; i < 256; i++) sum += i * hh[i];
    for (i = 0; i < 256; i++) { wB += hh[i]; if (!wB) continue; var wF = g.length - wB; if (!wF) break; sB += i * hh[i]; var mB = sB / wB, mF = (sum - sB) / wF, v = wB * wF * (mB - mF) * (mB - mF); if (v > best) { best = v; t = i; } }
    return t;
  }
  function sobel(g) {
    var m = new Float32Array(N), x, y, i, gx, gy;
    for (y = 1; y < H - 1; y++) for (x = 1; x < W - 1; x++) {
      i = y * W + x;
      gx = -g[i - W - 1] - 2 * g[i - 1] - g[i + W - 1] + g[i - W + 1] + 2 * g[i + 1] + g[i + W + 1];
      gy = -g[i - W - 1] - 2 * g[i - W] - g[i - W + 1] + g[i + W - 1] + 2 * g[i + W] + g[i + W + 1];
      m[i] = Math.sqrt(gx * gx + gy * gy);
    }
    return m;
  }
  function kmeans(g, k) {
    var s = Array.prototype.slice.call(g).sort(function (a, b) { return a - b; }), c = [], j, it, i, lab = new Int32Array(N), sum, cnt, best, d;
    for (j = 0; j < k; j++) c.push(s[Math.floor((j + 0.5) / k * N)]);
    for (it = 0; it < 12; it++) {
      sum = new Array(k).fill(0); cnt = new Array(k).fill(0);
      for (i = 0; i < N; i++) { best = 0; d = 1e9; for (j = 0; j < k; j++) { if (Math.abs(g[i] - c[j]) < d) { d = Math.abs(g[i] - c[j]); best = j; } } lab[i] = best; sum[best] += g[i]; cnt[best]++; }
      for (j = 0; j < k; j++) if (cnt[j]) c[j] = sum[j] / cnt[j];
    }
    return { lab: lab, c: c };
  }
  function grow(seed, tol) {
    var v0 = GB[seed[1] * W + seed[0]], inR = new Uint8Array(N), st = [seed[1] * W + seed[0]], i, x, y, n, cnt = 0;
    inR[st[0]] = 1;
    while (st.length) {
      i = st.pop(); cnt++; x = i % W; y = (i / W) | 0;
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { var nx = x + d[0], ny = y + d[1]; if (nx < 0 || ny < 0 || nx >= W || ny >= H) return; n = ny * W + nx; if (!inR[n] && Math.abs(GB[n] - v0) <= tol) { inR[n] = 1; st.push(n); } });
    }
    return { m: inR, n: cnt, v: v0 };
  }
  function felz(k, minSz) {
    var g = GB, ed = [], i, x, y;
    for (y = 0; y < H; y++) for (x = 0; x < W; x++) { i = y * W + x; if (x < W - 1) ed.push([i, i + 1, Math.abs(g[i] - g[i + 1])]); if (y < H - 1) ed.push([i, i + W, Math.abs(g[i] - g[i + W])]); }
    ed.sort(function (a, b) { return a[2] - b[2]; });
    var p = new Int32Array(N), sz = new Int32Array(N).fill(1), th = new Float32Array(N).fill(k);
    for (i = 0; i < N; i++) p[i] = i;
    function f(a) { while (p[a] !== a) { p[a] = p[p[a]]; a = p[a]; } return a; }
    function un(a, b, w) { if (sz[a] < sz[b]) { var t = a; a = b; b = t; } p[b] = a; sz[a] += sz[b]; th[a] = w + k / sz[a]; }
    ed.forEach(function (e) { var a = f(e[0]), b = f(e[1]); if (a !== b && e[2] <= th[a] && e[2] <= th[b]) un(a, b, e[2]); });
    ed.forEach(function (e) { var a = f(e[0]), b = f(e[1]); if (a !== b && (sz[a] < minSz || sz[b] < minSz)) un(a, b, e[2]); });
    var lab = new Int32Array(N), ids = {}, cnt = 0;
    for (i = 0; i < N; i++) { var r = f(i); if (ids[r] === undefined) ids[r] = cnt++; lab[i] = ids[r]; }
    return { lab: lab, n: cnt };
  }
  var EB = (function () { var m = sobel(GB), mx = 0, i; for (i = 0; i < N; i++) mx = Math.max(mx, m[i]); for (i = 0; i < N; i++) m[i] /= mx; return blur(blur(m)); })();
  function snake(it) {
    var n = 48, pts = [], i, t, cx = 115, cy = 62;
    for (i = 0; i < n; i++) pts.push([cx + 36 * Math.cos(2 * Math.PI * i / n), cy + 36 * Math.sin(2 * Math.PI * i / n)]);
    for (t = 0; t < it; t++) {
      for (i = 0; i < n; i++) {
        var p = pts[i], a = pts[(i + n - 1) % n], b = pts[(i + 1) % n], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, best = 1e9, bx = p[0], by = p[1], dx, dy, qx, qy, e;
        for (dy = -1; dy <= 1; dy++) for (dx = -1; dx <= 1; dx++) {
          qx = Math.max(0, Math.min(W - 1, p[0] + dx)); qy = Math.max(0, Math.min(H - 1, p[1] + dy));
          e = (qx - mx) * (qx - mx) + (qy - my) * (qy - my) + 0.6 * Math.hypot(qx - cx, qy - cy) - 6 * EB[Math.round(qy) * W + Math.round(qx)] * 10;
          if (e < best) { best = e; bx = qx; by = qy; }
        }
        pts[i] = [bx, by];
      }
    }
    return pts;
  }
  function feats() {
    var F = [], x, y, dx, dy, s, s2, c, v, i;
    for (y = 0; y < H; y++) for (x = 0; x < W; x++) {
      s = 0; s2 = 0; c = 0;
      for (dy = -2; dy <= 2; dy++) for (dx = -2; dx <= 2; dx++) { if (x + dx >= 0 && x + dx < W && y + dy >= 0 && y + dy < H) { v = G[(y + dy) * W + x + dx]; s += v; s2 += v * v; c++; } }
      i = y * W + x; F.push([G[i] / 255, (s / c) / 255, Math.sqrt(Math.max(0, s2 / c - (s / c) * (s / c))) / 40, y / H, x / W]);
    }
    return F;
  }
  var FT = feats();
  function knn(nPer) {
    var r = rng(5), tr = [], c, j, i, lab = new Uint8Array(N), k = 5;
    for (c = 0; c < 4; c++) { var idx = []; for (i = 0; i < N; i++) if (TR[i] === c) idx.push(i); for (j = 0; j < nPer; j++) tr.push([idx[Math.floor(r() * idx.length)], c]); }
    for (i = 0; i < N; i++) {
      var ds = tr.map(function (q) { var f = FT[q[0]], g = FT[i], d = 0, u; for (u = 0; u < 4; u++) d += (f[u] - g[u]) * (f[u] - g[u]); return [d, q[1]]; }).sort(function (a, b) { return a[0] - b[0]; }), vote = [0, 0, 0, 0];
      for (j = 0; j < Math.min(k, ds.length); j++) vote[ds[j][1]]++;
      lab[i] = vote.indexOf(Math.max.apply(null, vote));
    }
    return lab;
  }
  function icm(beta) {
    var lab = new Uint8Array(N), i, c, it, x, y, best, e, bl, nb, d, s2 = 2 * 45 * 45;
    for (i = 0; i < N; i++) { best = 1e9; for (c = 0; c < 4; c++) { d = (NZ[i] - MU[c]) * (NZ[i] - MU[c]); if (d < best) { best = d; lab[i] = c; } } }
    var init = lab.slice(0);
    for (it = 0; it < 6; it++) for (y = 0; y < H; y++) for (x = 0; x < W; x++) {
      i = y * W + x; best = 1e9; bl = lab[i];
      for (c = 0; c < 4; c++) {
        e = (NZ[i] - MU[c]) * (NZ[i] - MU[c]) / s2; nb = 0;
        if (x > 0 && lab[i - 1] !== c) nb++; if (x < W - 1 && lab[i + 1] !== c) nb++; if (y > 0 && lab[i - W] !== c) nb++; if (y < H - 1 && lab[i + W] !== c) nb++;
        e += beta * nb; if (e < best) { best = e; bl = c; }
      }
      lab[i] = bl;
    }
    return { init: init, lab: lab };
  }
  function slic(K, m) {
    var S = Math.max(4, Math.round(Math.sqrt(N / K))), cs = [], x, y, it, i, lab = new Int32Array(N), dist = new Float32Array(N), wgt = (m / S) * (m / S);
    for (y = S >> 1; y < H; y += S) for (x = S >> 1; x < W; x += S) cs.push([x, y, GB[y * W + x]]);
    for (it = 0; it < 5; it++) {
      dist.fill(1e9);
      cs.forEach(function (c, ci) {
        for (var yy = Math.max(0, Math.round(c[1]) - S); yy <= Math.min(H - 1, Math.round(c[1]) + S); yy++) for (var xx = Math.max(0, Math.round(c[0]) - S); xx <= Math.min(W - 1, Math.round(c[0]) + S); xx++) {
          var j = yy * W + xx, dc = GB[j] - c[2], d = dc * dc + wgt * ((xx - c[0]) * (xx - c[0]) + (yy - c[1]) * (yy - c[1]));
          if (d < dist[j]) { dist[j] = d; lab[j] = ci; }
        }
      });
      var acc = cs.map(function () { return [0, 0, 0, 0]; });
      for (i = 0; i < N; i++) { var a = acc[lab[i]]; a[0] += i % W; a[1] += (i / W) | 0; a[2] += GB[i]; a[3]++; }
      cs.forEach(function (c, ci) { var a = acc[ci]; if (a[3]) { c[0] = a[0] / a[3]; c[1] = a[1] / a[3]; c[2] = a[2] / a[3]; } });
    }
    return { lab: lab, n: cs.length };
  }
  function morph(op, r) {
    var b = new Uint8Array(N), i;
    for (i = 0; i < N; i++) b[i] = NZ[i] > 125 ? 1 : 0;
    function er(a, want) { var o = new Uint8Array(N), x, y, dx, dy, v; for (y = 0; y < H; y++) for (x = 0; x < W; x++) { v = want; for (dy = -r; dy <= r && v === want; dy++) for (dx = -r; dx <= r; dx++) { var xx = x + dx, yy = y + dy; if (xx < 0 || yy < 0 || xx >= W || yy >= H) continue; if (a[yy * W + xx] !== want) { v = 1 - want; break; } } o[y * W + x] = v; } return o; }
    var ero = function (a) { return er(a, 1); }, dil = function (a) { var inv = a.map(function (v) { return 1 - v; }); return er(inv, 1).map(function (v) { return 1 - v; }); };
    var out = op === 'erosi' ? ero(b) : op === 'dilasi' ? dil(b) : op === 'tutup' ? ero(dil(b)) : dil(ero(b));
    return { inp: b, out: out };
  }

  /* ---------- demo yang dijalankan ---------- */
  function bin(im, a, x0) { var x, y, c; for (y = 0; y < H; y++) for (x = 0; x < W; x++) { c = a[y * W + x] ? [237, 161, 0] : [40, 30, 60]; im.s(x0 + x, y, c[0], c[1], c[2]); } }
  var seed = [115, 62];
  var RUN = {
    thr: { cap: 'Piksel lebih terang dari T → satu kelas, sisanya kelas lain. Otsu memilih T otomatis dari histogram.', ctrls: [{ k: 'T', l: 'Ambang T', min: 0, max: 255, step: 1, val: otsu(G) }],
      run: function (s, cv, o) { var im = new Img(W), x; for (x = 0; x < N; x++) { var c = G[x] > s.T ? PAL[0] : PAL[1]; im.s(x % W, (x / W) | 0, c[0], c[1], c[2]); } show(cv, im); o.note = 'Otsu menghitung T = ' + otsu(G) + ' (hanya memisahkan 2 kelompok).'; } },
    edge: { cap: 'Sobel menghitung gradien intensitas; tepi = gradien di atas ambang. Citra dihaluskan 3×3 dulu.', ctrls: [{ k: 'T', l: 'Ambang gradien', min: 20, max: 400, step: 5, val: 110 }],
      run: function (s, cv) { var m = sobel(GB), im = new Img(W), i; for (i = 0; i < N; i++) { var v = m[i] > s.T ? 245 : 25; im.s(i % W, (i / W) | 0, v, v, v); } show(cv, im); } },
    reg: { cap: 'Tumbuh dari titik awal ke tetangga yang intensitasnya mirip. Klik citra untuk memindah titik awal.', click: true, ctrls: [{ k: 'tol', l: 'Toleransi', min: 2, max: 120, step: 1, val: 25 }],
      run: function (s, cv, o) { var r = grow(seed, s.tol), im = new Img(W); gray(im, G, 0); for (var i = 0; i < N; i++) if (r.m[i]) { var x = i % W, y = (i / W) | 0, g = G[i]; im.s(x, y, 0.4 * g + 0.6 * 237, 0.4 * g + 0.6 * 161, 0.4 * g); } for (var d = -3; d <= 3; d++) { im.s(seed[0] + d, seed[1], 255, 255, 255); im.s(seed[0], seed[1] + d, 255, 255, 255); } show(cv, im); o.note = 'Wilayah: ' + r.n + ' piksel dari ' + N + '.'; } },
    clu: { cap: 'K-Means mengelompokkan intensitas piksel ke k pusat, tanpa label dan tanpa memakai posisi.', ctrls: [{ k: 'k', l: 'Jumlah klaster k', min: 2, max: 6, step: 1, val: 4 }],
      run: function (s, cv) { var r = kmeans(G, s.k), ord = r.c.map(function (v, i) { return [v, i]; }).sort(function (a, b) { return a[0] - b[0]; }), rk = {}, im = new Img(W), i; ord.forEach(function (q, j) { rk[q[1]] = j; }); var l = new Int32Array(N); for (i = 0; i < N; i++) l[i] = rk[r.lab[i]]; labs(im, l, 0); show(cv, im); } },
    gra: { cap: 'Piksel = simpul graf; gabungkan tetangga yang bedanya kecil (Felzenszwalb–Huttenlocher, versi sederhana).', ctrls: [{ k: 'k', l: 'Skala k (besar = wilayah besar)', min: 30, max: 900, step: 10, val: 250 }],
      run: function (s, cv, o) { var r = felz(s.k, 30), im = new Img(W); labs(im, r.lab, 0); show(cv, im); o.note = r.n + ' wilayah.'; } },
    act: { cap: 'Kontur awal (lingkaran) bergerak piksel demi piksel ke tepi terkuat sambil tetap mulus (snake greedy sederhana).', ctrls: [{ k: 'it', l: 'Iterasi', min: 0, max: 80, step: 1, val: 40 }],
      run: function (s, cv) { var im = new Img(W), p = snake(s.it), i; gray(im, G, 0); show(cv, im); var c = cv.getContext('2d'); c.strokeStyle = '#ffcc00'; c.lineWidth = 1.5; c.beginPath(); p.forEach(function (q, j) { if (j) c.lineTo(q[0] + 0.5, q[1] + 0.5); else c.moveTo(q[0] + 0.5, q[1] + 0.5); }); c.closePath(); c.stroke(); } },
    mlf: { cap: 'Fitur rancangan (intensitas, rata-rata & simpangan 5×5, posisi) + k-NN, dilatih dari contoh piksel berlabel.', ctrls: [{ k: 'n', l: 'Contoh latih per kelas', min: 2, max: 60, step: 1, val: 12 }],
      run: function (s, cv, o) { var l = knn(s.n), im = new Img(W), ok = 0, i; labs(im, l, 0); show(cv, im); for (i = 0; i < N; i++) if (l[i] === TR[i]) ok++; o.note = 'Kecocokan dengan kebenaran citra sintetis: ' + (100 * ok / N).toFixed(1) + '% (citra mudah, bukan ukuran kinerja nyata).'; } },
    crf: { cap: 'Kiri: citra sangat berderau. Kanan: label per piksel dihaluskan dengan MRF (ICM): hukuman bila tetangga beda label.', ctrls: [{ k: 'b', l: 'Kekuatan penghalusan β', min: 0, max: 3, step: 0.25, val: 2 }],
      run: function (s, cv) { var r = icm(s.b), im = new Img(2 * W); gray(im, NZ, 0); labs(im, r.lab, W); show(cv, im); } },
    sp: { cap: 'SLIC: kelompokkan piksel yang dekat dalam posisi dan intensitas menjadi superpiksel (garis merah = batas).', ctrls: [{ k: 'K', l: 'Perkiraan jumlah superpiksel', min: 20, max: 300, step: 10, val: 100 }, { k: 'm', l: 'Kekompakan m', min: 1, max: 60, step: 1, val: 20 }],
      run: function (s, cv, o) { var r = slic(s.K, s.m), im = new Img(W), x, y, i; gray(im, GB, 0); for (y = 0; y < H; y++) for (x = 0; x < W; x++) { i = y * W + x; if ((x < W - 1 && r.lab[i] !== r.lab[i + 1]) || (y < H - 1 && r.lab[i] !== r.lab[i + W])) im.s(x, y, 235, 60, 60); } show(cv, im); o.note = r.n + ' pusat awal.'; } },
    morf: { cap: 'Kiri: biner dari citra berderau. Kanan: operasi morfologi dengan elemen kotak membersihkan bintik atau menutup lubang.', ctrls: [{ k: 'op', l: 'Operasi', opts: ['buka', 'tutup', 'erosi', 'dilasi'], val: 'buka' }, { k: 'r', l: 'Radius elemen', min: 1, max: 4, step: 1, val: 1 }],
      run: function (s, cv) { var r = morph(s.op, s.r), im = new Img(2 * W); bin(im, r.inp, 0); bin(im, r.out, W); show(cv, im); } }
  };

  /* ---------- diagram konsep (tanpa keluaran model) ---------- */
  var ILU = {
    cnn: { cap: 'Jaringan konvolusi penuh: seluruh lapisan konvolusi, keluaran berupa peta kelas per piksel.', st: ['Citra', 'Konvolusi + pooling (fitur makin abstrak)', 'Tanpa lapisan padat (fully convolutional)', 'Upsampling ke resolusi citra', 'Peta kelas per piksel'] },
    unet: { cap: 'Encoder memperkecil, decoder memperbesar; skip connection membawa detail dari encoder ke decoder.', st: ['Citra', 'Encoder: perkecil, perkaya fitur', 'Bottleneck', 'Decoder: perbesar', 'Peta kelas'], skip: [1, 3] },
    trf: { cap: 'Citra dipotong menjadi patch, lalu self-attention menghubungkan semua patch.', st: ['Citra', 'Potong menjadi patch', 'Embedding + posisi', 'Self-attention × N', 'Kepala segmentasi', 'Peta kelas'] },
    hyb: { cap: 'CNN menangkap detail lokal, Transformer menangkap konteks global; digabung lewat decoder.', st: ['Citra', 'Encoder CNN (detail lokal)', 'Transformer (konteks global)', 'Decoder + skip', 'Peta kelas'], skip: [1, 3] },
    mam: { cap: 'Blok state-space (Mamba) memproses urutan patch sebagai alternatif atensi.', st: ['Citra', 'Patch menjadi urutan', 'Blok state-space (Mamba)', 'Decoder', 'Peta kelas'] },
    inst: { cap: 'Memisahkan objek sekelas (dua-tahap Mask R-CNN, satu-tahap real-time YOLACT/YOLO-seg, atau query Mask2Former); panoptic menambah "stuff".', st: ['Citra', 'Cari objek / prototype', 'Mask per objek', 'ID instans berbeda', 'Panoptic: gabung dengan stuff'] },
    sam: { cap: 'Encoder besar dijalankan sekali; prompt (titik/kotak) diproses decoder ringan menjadi mask.', st: ['Citra', 'Image encoder (besar, sekali)', 'Prompt: titik / kotak', 'Mask decoder ringan', 'Mask kandidat'] },
    samv: { cap: 'Varian SAM mengubah satu aspek: kualitas batas, kecepatan, atau domain khusus.', st: ['SAM dasar', 'Ubah: batas / efisiensi / domain', 'Contoh: HQ-SAM, FastSAM, MobileSAM, MedSAM'] },
    sam2: { cap: 'Menambahkan memori antar-bingkai agar mask konsisten pada video.', st: ['Bingkai video', 'Encoder bingkai', 'Memori bingkai sebelumnya', 'Prompt + memori', 'Mask per bingkai'] },
    sam3: { cap: 'Prompt berupa konsep (teks atau contoh), bukan hanya titik atau kotak.', st: ['Citra', 'Prompt konsep teks / contoh', 'Temukan semua instans konsep', 'Mask per instans'] },
    gdsam: { cap: 'Teks → kotak oleh detektor, lalu kotak menjadi prompt untuk segmenter.', st: ['Citra + teks', 'Detektor teks → kotak', 'Kotak sebagai prompt', 'Segmenter (mis. SAM)', 'Mask'] },
    semi: { cap: 'Label sedikit, data tak berlabel banyak: model memberi pseudo-label lalu dilatih ulang.', st: ['Data berlabel (sedikit)', 'Latih model awal', 'Pseudo-label pada data tak berlabel', 'Latih ulang gabungan', 'Model akhir'] },
    weak: { cap: 'Label lemah (kotak, coretan, label citra) dipakai untuk memperkirakan mask.', st: ['Label lemah: kotak / coretan / label citra', 'Latih dengan pengawasan lemah', 'Mask perkiraan', 'Perhalus mask', 'Model akhir'] },
    unsup: { cap: 'Belajar representasi tanpa label, lalu kelompokkan piksel menjadi segmen.', st: ['Citra tanpa label', 'Tugas pretext / kontras', 'Representasi fitur', 'Klasterisasi piksel', 'Segmen tanpa label'] },
    uda: { cap: 'Menyelaraskan domain sumber (berlabel) dengan domain target (tak berlabel).', st: ['Domain sumber (berlabel)', 'Domain target (tak berlabel)', 'Selaraskan fitur / gaya', 'Latih bersama', 'Model untuk domain target'] },
    dg: { cap: 'Melatih agar model tahan terhadap domain baru yang belum pernah dilihat.', st: ['Beberapa domain sumber', 'Augmentasi / fitur invarian domain', 'Latih satu model', 'Uji di domain baru'] }
  };
  /* ---------- skema konsep beranimasi (SVG + SMIL; tanpa keluaran model) ----------
     Keadaan dasar tiap elemen = bingkai akhir. Animasi hanya ditambahkan bila gerak diizinkan,
     sehingga prefers-reduced-motion otomatis mendapat bingkai akhir yang diam. */
  var RM = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  function mk(D) {
    var svg = h('svg', { 'class': 'an', viewBox: RM ? '0 0 300 146' : '0 0 300 168', role: 'img' }, [], true), S = { svg: svg, D: D, ph: [] };
    S.el = function (tag, a, par) { var e = h(tag, a, [], true); (par || svg).appendChild(e); return e; };
    S.g = function (par) { return S.el('g', {}, par); };
    S.box = function (x, y, w, hh, c, par) { return S.el('rect', { x: x, y: y, width: w, height: hh, rx: 3, 'class': c || 'f' }, par); };
    S.tx = function (x, y, s, c, anc, par) { return S.el('text', { x: x, y: y, 'class': c || 't', 'text-anchor': anc || 'middle', text: s }, par); };
    S.ln = function (d, c, par) { return S.el('path', { d: d, 'class': c || 'ar' }, par); };
    S.dot = function (x, y, r, c, par) { return S.el('circle', { cx: x, cy: y, r: r, 'class': c || 'pd2' }, par); };
    S.arr = function (p, c, par) { /* garis patah berujung panah */
      var n = p.length, a = p[n - 2], b = p[n - 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L, r = function (v) { return Math.round(v * 10) / 10; };
      var d = 'M' + p.map(function (q) { return q[0] + ' ' + q[1]; }).join(' L') + ' M' + r(b[0] - ux * 5 - uy * 3) + ' ' + r(b[1] - uy * 5 + ux * 3) + ' L' + b[0] + ' ' + b[1] + ' L' + r(b[0] - ux * 5 + uy * 3) + ' ' + r(b[1] - uy * 5 - ux * 3);
      return S.ln(d, c, par);
    };
    S.lbox = function (x, y, w, hh, lines, c, par) { /* kotak berlabel 1–2 baris */
      var g = S.g(par); S.box(x, y, w, hh, c, g);
      if (lines.length === 1) S.tx(x + w / 2, y + hh / 2 + 3.3, lines[0], 't', 'middle', g);
      else { S.tx(x + w / 2, y + hh / 2 - 1.5, lines[0], 't', 'middle', g); S.tx(x + w / 2, y + hh / 2 + 9, lines[1], 'ts', 'middle', g); }
      return g;
    };
    S.tile = function (x, y, s, t, c, par) { var g = S.g(par); S.box(x, y, s, s, c, g); if (t) S.tx(x + s / 2, y + s / 2 + 3, t, 'ts', 'middle', g); return g; };
    /* pts = [[detik, nilai], ...]; awal dan akhir putaran selalu sama agar loop mulus */
    S.key = function (el, attr, pts) {
      if (RM) return;
      var p = pts.slice(), tr = attr === 'translate', last = 0, a;
      if (p[0][0] > 0) p.unshift([0, p[0][1]]);
      if (p[p.length - 1][0] < D) p.push([D, p[0][1]]);
      a = { attributeName: tr ? 'transform' : attr, dur: D + 's', repeatCount: 'indefinite',
        values: p.map(function (q) { return q[1]; }).join(';'),
        keyTimes: p.map(function (q, i) { last = i === p.length - 1 ? 1 : Math.max(last, Math.min(1, q[0] / D)); return last.toFixed(4); }).join(';') };
      if (tr) a.type = 'translate';
      el.appendChild(h(tr ? 'animateTransform' : 'animate', a, [], true));
    };
    S.show = function (el, t0, t1) { var e = t1 == null ? D - 0.7 : t1; S.key(el, 'opacity', [[0, 0], [t0, 0], [t0 + 0.3, 1], [e, 1], [e + 0.3, 0]]); return el; };
    S.only = function (el, t0, t1) { if (RM) { el.parentNode.removeChild(el); return el; } return S.show(el, t0, t1); }; /* hanya sementara; tak ada di bingkai akhir */
    S.glow = function (el, iv, lo, st) { /* redup (lo) lalu menyala pada selang iv */
      var p = [[0, lo]]; iv.forEach(function (q) { p.push([q[0], lo], [q[0] + 0.2, 1], [q[1], 1], [q[1] + 0.2, lo]); });
      if (RM) { if (st != null) el.setAttribute('opacity', st); return el; }
      S.key(el, 'opacity', p); return el;
    };
    S.move = function (el, pts) { S.key(el, 'translate', pts.map(function (q) { return [q[0], q[1] + ',' + q[2]]; })); return el; };
    S.pulse = function (pts, t0, t1, sq) { /* butir data yang berjalan sepanjang jalur */
      if (RM) return;
      var len = [0], i, tot, e = sq ? S.el('rect', { x: -6, y: -4, width: 12, height: 8, rx: 2, 'class': 'pd' }) : S.el('circle', { r: 3.2, 'class': 'pd' });
      for (i = 1; i < pts.length; i++) len.push(len[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
      tot = len[len.length - 1] || 1;
      S.key(e, 'translate', pts.map(function (q, j) { return [t0 + (t1 - t0) * len[j] / tot, q[0] + ',' + q[1]]; }));
      S.key(e, 'opacity', [[0, 0], [t0, 0], [t0 + 0.08, 1], [t1 - 0.08, 1], [t1, 0]]);
    };
    S.phase = function (t0, t1, s) { /* keterangan tahap di dasar skema */
      S.ph.push(s); if (RM) return;
      S.key(S.tx(150, 160, s, 'ph'), 'opacity', [[0, 0], [t0, 0], [t0 + 0.25, 1], [t1 - 0.25, 1], [t1, 0]]);
    };
    return S;
  }
  var DUR = { cnn: 8, unet: 9, trf: 9, hyb: 8, mam: 8.2, inst: 8, sam: 10, samv: 8, sam2: 9.5, sam3: 8, gdsam: 8.5, semi: 9, weak: 8, unsup: 8, uda: 9, dg: 8 };
  var SC = {
    cnn: function (S) {
      var cy = 70, sz = [60, 44, 30, 18], xs = [10, 84, 144, 190], lab = ['citra', 'konv + pool', 'konv + pool', 'konv'], i, j, g, s, x, k, kp = [], o;
      for (i = 0; i < 4; i++) {
        g = S.g(); s = sz[i]; x = xs[i];
        for (j = i; j >= 0; j--) S.box(x + j * 3, cy - s / 2 - j * 3, s, s, 'f', g);
        S.tx(x + s / 2 + i * 1.5, 116, lab[i], 'ts', 'middle', g);
        if (i) { S.arr([[xs[i - 1] + sz[i - 1] + (i - 1) * 3 + 2, cy], [x - 2, cy]]); S.show(g, 0.6 + i * 1.2); }
      }
      k = S.el('rect', { x: 0, y: 0, width: 16, height: 16, rx: 2, 'class': 'kw' });
      for (i = 0; i < 9; i++) kp.push([0.3 + i * 0.17, (10 + (i % 3) * 22) + ',' + (40 + ((i / 3) | 0) * 22)]);
      S.key(k, 'translate', kp); S.only(k, 0.1, 1.7);
      S.arr([[219, cy], [232, cy]]);
      o = S.g(); S.box(255, 61, 18, 18, 'f', o); S.show(o, 5.4);
      o = S.g(); S.box(245, 51, 38, 38, 'fo', o); S.show(o, 5.9);
      o = S.g(); S.box(234, 40, 60, 60, 'fo', o); S.ln('M254 40 V100 M274 40 V100 M234 60 H294 M234 80 H294', 'gl', o); S.tx(264, 116, 'peta kelas', 'ts', 'middle', o); S.tx(264, 33, 'upsampling', 'ts', 'middle', o); S.show(o, 6.4);
      S.pulse([[72, cy], [84, cy]], 1.5, 1.9); S.pulse([[133, cy], [144, cy]], 2.7, 3.1); S.pulse([[182, cy], [190, cy]], 3.9, 4.3); S.pulse([[219, cy], [234, cy]], 5.0, 5.5);
      S.phase(0, 1.8, 'Filter konvolusi menyapu citra');
      S.phase(1.8, 4.2, 'Pooling: peta mengecil, kanal bertambah');
      S.phase(4.2, 5.4, 'Fitur paling abstrak, resolusi terkecil');
      S.phase(5.4, 7.4, 'Upsampling kembali ke ukuran citra');
    },
    unet: function (S) {
      var L = [[25, 20, 70], [35, 50, 50], [44, 80, 32]], R = [[205, 20, 70], [215, 50, 50], [224, 80, 32]], i, b, out;
      S.tx(60, 14, 'citra', 'ts'); out = S.tx(240, 14, 'peta kelas', 'ts tb');
      S.arr([[60, 36], [60, 48]]); S.arr([[60, 66], [60, 78]]); S.arr([[60, 96], [60, 120], [137, 120]]);
      S.arr([[161, 120], [240, 120], [240, 98]]); S.arr([[240, 78], [240, 68]]); S.arr([[240, 48], [240, 38]]);
      for (i = 0; i < 3; i++) S.ln('M' + (L[i][0] + L[i][2]) + ' ' + (L[i][1] + 8) + ' H' + R[i][0], 'lkd');
      S.tx(150, 24, 'skip connection', 'ts'); S.tx(60, 134, 'encoder', 'ts'); S.tx(240, 134, 'decoder', 'ts'); S.tx(150, 107, 'bottleneck', 'ts');
      for (i = 0; i < 3; i++) {
        S.show(S.box(L[i][0], L[i][1], L[i][2], 16, 'f'), 0.2 + i * 0.7);
        S.show(S.box(R[i][0], R[i][1], R[i][2], 16, 'f'), 6.0 - i * 1.2);
      }
      b = S.show(S.box(139, 112, 22, 16, 'fs'), 2.4);
      S.pulse([[60, 96], [60, 120], [139, 120]], 1.9, 2.5); S.pulse([[161, 120], [240, 120], [240, 96]], 3.0, 3.6);
      for (i = 2; i >= 0; i--) S.pulse([[L[i][0] + L[i][2], L[i][1] + 8], [R[i][0], R[i][1] + 8]], 6.0 - i * 1.2, 6.8 - i * 1.2, 1);
      S.pulse([[240, 78], [240, 66]], 4.4, 4.8); S.pulse([[240, 48], [240, 36]], 5.6, 6.0);
      S.glow(out, [[7.0, 8.3]], 0.35);
      S.phase(0, 2.4, 'Encoder: resolusi turun, fitur makin kaya');
      S.phase(2.4, 3.6, 'Bottleneck: ringkasan paling padat');
      S.phase(3.6, 7.0, 'Decoder membesar; skip membawa detail');
      S.phase(7.0, 8.3, 'Keluaran: peta kelas seukuran citra');
    },
    trf: function (S) {
      var k, j, g, q = [0, 4, 8, 2], n, px = function (i) { return 14 + (i % 3) * 18; }, py = function (i) { return 14 + ((i / 3) | 0) * 18; }, tx = function (i) { return 92 + i * 15; }, t, xa, xb;
      S.only(S.box(14, 14, 52, 52, 'f'), 0, 0.8);
      for (k = 0; k < 9; k++) { S.show(S.box(px(k), py(k), 16, 16, 'f'), 0.9 + k * 0.04); S.show(S.box(tx(k), 34, 12, 12, 'f'), 1.6 + k * 0.15); }
      S.tx(40, 80, 'citra → patch', 'ts'); S.tx(158, 26, 'token = patch + posisi', 'ts'); S.tx(158, 100, 'self-attention × N', 'ts');
      S.arr([[70, 40], [88, 40]]);
      for (n = 0; n < 4; n++) {
        g = S.g(); xa = tx(q[n]) + 6;
        for (j = 0; j < 9; j++) if (j !== q[n]) { xb = tx(j) + 6; S.ln('M' + xa + ' 47 Q' + (xa + xb) / 2 + ' ' + (59 + Math.abs(j - q[n]) * 6) + ' ' + xb + ' 47', 'lk1', g); }
        S.box(tx(q[n]) - 2, 32, 16, 16, 'hl', g);
        t = 3.2 + n * 0.85; S.glow(g, [[t, t + 0.65]], 0, n === 1 ? 0.6 : 0);
      }
      g = S.lbox(232, 31, 60, 18, ['kepala seg.']); S.show(g, 6.6);
      g = S.g(); S.arr([[262, 49], [262, 65]], 'ar', g); for (k = 0; k < 9; k++) S.box(244 + (k % 3) * 13, 68 + ((k / 3) | 0) * 13, 11, 11, 'f', g); S.tx(262, 119, 'peta kelas', 'ts', 'middle', g); S.show(g, 7.0);
      S.arr([[226, 40], [231, 40]]);
      for (k = 0; k < 9; k++) S.pulse([[px(k) + 8, py(k) + 8], [tx(k) + 6, 40]], 1.3 + k * 0.15, 1.8 + k * 0.15);
      S.pulse([[262, 49], [262, 68]], 6.8, 7.2);
      S.phase(0, 1.3, 'Citra dipotong menjadi patch');
      S.phase(1.3, 3.2, 'Tiap patch menjadi token (+ posisi)');
      S.phase(3.2, 6.6, 'Self-attention: satu token melihat semua');
      S.phase(6.6, 8.3, 'Kepala segmentasi → peta kelas');
    },
    hyb: function (S) {
      var i, a, b, w, wp = [], arcs = [[0, 5], [1, 4], [0, 3], [2, 5]], dec, out, x1, x2;
      S.lbox(10, 58, 40, 36, ['citra']);
      S.arr([[52, 68], [76, 40]]); S.arr([[52, 84], [76, 106]]); S.arr([[198, 38], [214, 60]]); S.arr([[198, 106], [214, 84]]);
      a = S.g(); S.box(78, 14, 118, 44, 'fn', a); S.tx(137, 26, 'CNN: detail lokal', 'ts', 'middle', a);
      b = S.g(); S.box(78, 84, 118, 48, 'fn', b); S.tx(137, 96, 'Transformer: global', 'ts', 'middle', b);
      for (i = 0; i < 6; i++) { S.box(90 + i * 17, 34, 12, 12, 'f', a); S.box(90 + i * 17, 114, 12, 12, 'f', b); }
      w = S.el('rect', { x: 0, y: 0, width: 33, height: 18, rx: 2, 'class': 'kw' }, a);
      for (i = 0; i < 5; i++) wp.push([1.4 + i * 0.4, (88 + i * 17) + ',31'], [1.4 + i * 0.4 + 0.25, (88 + i * 17) + ',31']);
      S.key(w, 'translate', wp); S.only(w, 1.2, 3.3);
      arcs.forEach(function (q, n) { x1 = 96 + q[0] * 17; x2 = 96 + q[1] * 17; S.glow(S.ln('M' + x1 + ' 113 Q' + (x1 + x2) / 2 + ' ' + (104 - (q[1] - q[0]) * 2) + ' ' + x2 + ' 113', 'lk', b), [[3.4 + n * 0.5, 3.8 + n * 0.5]], 0.12, 1); });
      S.glow(a, [[0.9, 3.4], [5.4, 6.2]], 0.45); S.glow(b, [[3.4, 6.2]], 0.45);
      dec = S.lbox(216, 54, 72, 34, ['Decoder:', 'gabung']); S.glow(dec, [[6.0, 7.2]], 0.45);
      out = S.g(); S.arr([[252, 88], [252, 104]], 'ar', out); S.tx(252, 116, 'peta kelas', 'ts', 'middle', out); S.show(out, 6.4);
      S.pulse([[52, 68], [78, 38]], 0.5, 1.1); S.pulse([[52, 84], [78, 108]], 0.5, 1.1);
      S.pulse([[196, 36], [216, 62]], 5.4, 6.0); S.pulse([[196, 108], [216, 82]], 5.4, 6.0);
      S.phase(0, 1.4, 'Citra masuk ke dua jalur');
      S.phase(1.4, 3.4, 'CNN: jendela kecil menangkap detail lokal');
      S.phase(3.4, 5.4, 'Transformer: hubungan jarak jauh (global)');
      S.phase(5.4, 7.3, 'Decoder menggabungkan keduanya');
    },
    mam: function (S) {
      var k, st, mp = [], out, px = function (i) { return 14 + (i % 3) * 18; }, py = function (i) { return 22 + ((i / 3) | 0) * 18; }, tx = function (i) { return 92 + i * 18; };
      for (k = 0; k < 9; k++) {
        S.tile(px(k), py(k), 16, String(k + 1), 'f');
        S.show(S.tile(tx(k), 66, 14, String(k + 1), 'f'), 0.3 + k * 0.12);
        S.show(S.box(tx(k), 83, 14, 3, 'fs'), 1.7 + k * 0.5);
      }
      S.tx(40, 88, 'patch', 'ts'); S.tx(150, 101, 'urutan patch (garis = sudah dibaca)', 'ts');
      S.arr([[70, 73], [89, 73]]);
      st = S.g(); S.box(229, 38, 28, 16, 'hl', st); S.tx(243, 49, 'state', 'ts', 'middle', st); S.ln('M243 54 V63', 'lk', st);
      for (k = 0; k < 9; k++) mp.push([1.5 + k * 0.5, (k - 8) * 18, 0], [1.5 + k * 0.5 + 0.3, (k - 8) * 18, 0]);
      mp.push([S.D - 0.3, 0, 0]); S.move(st, mp); S.show(st, 1.3);
      out = S.g(); S.arr([[258, 90], [258, 122], [214, 122]], 'ar', out); S.lbox(150, 112, 62, 20, ['Decoder'], 'f', out); S.arr([[148, 122], [124, 122]], 'ar', out); S.tx(118, 125, 'peta kelas', 'ts', 'end', out); S.show(out, 6.2);
      for (k = 0; k < 9; k++) S.pulse([[px(k) + 8, py(k) + 8], [tx(k) + 7, 73]], 0.2 + k * 0.12, 0.7 + k * 0.12);
      S.phase(0, 1.5, 'Patch disusun menjadi satu urutan');
      S.phase(1.5, 6.1, 'State membaca berurutan, membawa ringkasan');
      S.phase(6.1, 7.4, 'Hasil urutan → decoder → peta kelas');
    },
    inst: function (S) {
      var g;
      S.box(30, 12, 240, 128, 'fn');
      g = S.g(); S.el('rect', { x: 31, y: 13, width: 238, height: 53, 'class': 'z1' }, g); S.tx(150, 32, 'langit (stuff)', 't', 'middle', g); S.show(g, 4.7);
      g = S.g(); S.el('rect', { x: 31, y: 66, width: 238, height: 73, 'class': 'z2' }, g); S.tx(150, 130, 'jalan (stuff)', 't', 'middle', g); S.show(g, 5.3);
      S.box(56, 58, 74, 44, 'f'); S.box(170, 58, 74, 44, 'f');
      S.show(S.box(170, 58, 74, 44, 'fx'), 2.4);
      S.only(S.tx(93, 84, 'mobil', 't'), 0.2, 2.0); S.only(S.tx(207, 84, 'mobil', 't'), 0.2, 2.0);
      S.show(S.tx(93, 84, 'mobil #1', 't tb'), 2.4); S.show(S.tx(207, 84, 'mobil #2', 't tb'), 2.4);
      S.phase(0, 2.3, 'Semantik: dua objek, satu label “mobil”');
      S.phase(2.3, 4.6, 'Instans: objek sekelas diberi ID berbeda');
      S.phase(4.6, 7.3, 'Panoptic: tambah “stuff” (langit, jalan)');
    },
    sam: function (S) {
      var enc, bar, emb, dec, cand, chips = [], cx = [76, 124, 180], n, T, i;
      S.lbox(10, 32, 44, 32, ['citra']); S.arr([[54, 48], [72, 48]]); S.arr([[150, 48], [170, 48]]); S.arr([[198, 48], [220, 48]]);
      enc = S.lbox(74, 18, 76, 60, ['Image encoder', '(besar)']);
      bar = S.el('rect', { x: 80, y: 68, width: 64, height: 4, rx: 2, 'class': 'fs' }, enc); S.key(bar, 'width', [[0, 0], [0.8, 0], [2.6, 64], [S.D - 0.5, 64]]);
      S.glow(enc, [[0.5, 2.8]], 0.45);
      S.show(S.tx(112, 90, 'dijalankan sekali', 'ts tb'), 2.6);
      emb = S.g(); S.box(172, 38, 26, 20, 'fs', emb); S.tx(185, 70, 'embedding', 'ts', 'middle', emb); S.show(emb, 2.8);
      dec = S.lbox(222, 32, 68, 32, ['Decoder', 'ringan']);
      cand = S.g(); for (i = 0; i < 3; i++) S.box(246 + i * 13, 72, 10, 10, 'f', cand); S.tx(266, 96, 'mask kandidat', 'ts', 'middle', cand);
      S.tx(14, 120, 'prompt:', 'ts', 'start');
      chips.push(S.lbox(56, 108, 40, 16, ['titik'], 'fn'), S.lbox(104, 108, 40, 16, ['kotak'], 'fn'), S.lbox(152, 108, 56, 16, ['titik lain'], 'fn'));
      for (n = 0; n < 3; n++) {
        T = 3.8 + n * 1.8;
        S.glow(chips[n], [[T, T + 1.6]], 0.35);
        S.pulse([[cx[n], 108], [cx[n], 100], [230, 100], [230, 64]], T + 0.1, T + 0.9);
        S.pulse([[198, 48], [222, 48]], T + 0.5, T + 0.9);
      }
      S.glow(dec, [[4.7, 5.3], [6.5, 7.1], [8.3, 8.9]], 0.45);
      S.glow(cand, [[4.9, 5.4], [6.7, 7.2], [8.5, 9.0]], 0.2);
      S.pulse([[54, 48], [74, 48]], 0.3, 0.8); S.pulse([[150, 48], [172, 48]], 2.5, 2.9);
      S.phase(0, 2.8, 'Encoder besar memproses citra, sekali saja');
      S.phase(2.8, 3.8, 'Embedding citra disimpan');
      S.phase(3.8, 5.6, 'Prompt titik → decoder ringan → kandidat');
      S.phase(5.6, 7.4, 'Ganti prompt (kotak): encoder tidak diulang');
      S.phase(7.4, 9.3, 'Prompt lain lagi: tetap hanya decoder');
    },
    samv: function (S) {
      var rows = ['Kualitas batas: sisi decoder (mis. HQ-SAM)', 'Efisiensi: lebih ringan (mis. MobileSAM, FastSAM)', 'Domain khusus: fine-tuning (mis. MedSAM)'], rg = [[185, 13, 104, 34], [11, 13, 96, 34], [8, 10, 284, 40]], i, t;
      S.lbox(14, 16, 90, 28, ['Image encoder']); S.lbox(116, 16, 60, 28, ['Prompt'], 'fn'); S.lbox(188, 16, 98, 28, ['Mask decoder']);
      S.arr([[104, 30], [115, 30]]); S.arr([[176, 30], [187, 30]]);
      for (i = 0; i < 3; i++) {
        t = 1.6 + i * 2;
        S.glow(S.lbox(14, 62 + i * 24, 272, 18, [rows[i]], 'fn'), [[t, t + 1.8]], 0.3);
        S.only(S.el('rect', { x: rg[i][0], y: rg[i][1], width: rg[i][2], height: rg[i][3], rx: 5, 'class': 'hl2' }), t, t + 1.6);
      }
      S.phase(0, 1.6, 'SAM dasar: encoder, prompt, decoder');
      S.phase(1.6, 3.6, 'Varian kualitas: ubah sisi decoder');
      S.phase(3.6, 5.6, 'Varian efisiensi: encoder/model lebih ringan');
      S.phase(5.6, 7.4, 'Varian domain: disetel pada data khusus');
    },
    sam2: function (S) {
      var i, T, fr = [], pr, dec, x;
      for (i = 0; i < 4; i++) fr.push(S.lbox(14 + i * 46, 14, 38, 28, ['t' + (i + 1)], 'fn'));
      S.ln('M33 42 V52 H171 V42 M79 42 V52 M125 42 V52'); S.arr([[49, 52], [49, 61]]);
      pr = S.lbox(206, 14, 80, 16, ['prompt di t1'], 'fn'); S.arr([[246, 30], [246, 60]]);
      S.lbox(14, 62, 70, 20, ['Encoder']); dec = S.lbox(200, 62, 86, 20, ['Decoder']); S.arr([[84, 72], [198, 72]]);
      S.box(100, 90, 100, 36, 'fn'); S.tx(150, 101, 'Memori', 't');
      S.arr([[150, 90], [150, 75]]); S.tx(146, 86, 'baca', 'ts', 'end');
      S.arr([[210, 82], [210, 112], [202, 112]]); S.tx(214, 95, 'tulis', 'ts', 'start');
      S.arr([[258, 82], [258, 98]]); S.tx(252, 126, 'mask per bingkai', 'ts');
      for (i = 0; i < 4; i++) {
        T = 0.4 + i * 2; x = 33 + i * 46;
        S.glow(fr[i], [[T, T + 1.7]], 0.35);
        S.show(S.box(222 + i * 16, 100, 12, 12, 'f'), T + 1.2);
        S.show(S.box(110 + i * 21, 105, 16, 14, 'fs'), T + 1.7);
        S.pulse([[x, 42], [x, 52], [49, 52], [49, 62]], T, T + 0.5);
        S.pulse([[84, 72], [200, 72]], T + 0.5, T + 1.0);
        if (i) S.pulse([[150, 92], [150, 72], [200, 72]], T + 0.4, T + 1.0, 1); else S.pulse([[246, 30], [246, 62]], T + 0.5, T + 1.0);
        S.pulse([[210, 82], [210, 112], [200, 112]], T + 1.3, T + 1.7, 1);
      }
      S.glow(pr, [[0.4, 2.2]], 0.35);
      S.glow(dec, [[1.4, 1.9], [3.4, 3.9], [5.4, 5.9], [7.4, 7.9]], 0.5);
      S.phase(0, 2.4, 'Bingkai pertama: prompt menunjuk objek');
      S.phase(2.4, 6.4, 'Bingkai berikutnya: memori menggantikan prompt');
      S.phase(6.4, 8.9, 'Memori diperbarui tiap bingkai');
    },
    sam3: function (S) {
      var tl = [[120, 24, 'mobil', 1], [176, 24, 'pohon', 0], [232, 24, 'mobil', 1], [146, 70, 'orang', 0], [206, 70, 'mobil', 1]], pr, sc, n = 0, g;
      S.tx(14, 13, 'prompt konsep', 'ts', 'start');
      pr = S.lbox(14, 20, 70, 20, ['“mobil”'], 'f'); S.glow(pr, [[0.2, 3.4]], 0.5);
      S.arr([[49, 40], [49, 56]]); S.lbox(14, 58, 70, 24, ['Model']); S.arr([[84, 70], [108, 70]]);
      S.tx(49, 100, 'tanpa titik / kotak', 'ts');
      S.box(110, 14, 176, 108, 'fn'); S.tx(198, 135, 'citra', 'ts');
      tl.forEach(function (q) {
        g = S.lbox(q[0], q[1], 44, 24, [q[2]], q[3] ? 'f' : 'fd');
        if (q[3]) { n++; S.show(S.el('rect', { x: q[0] - 3, y: q[1] - 3, width: 50, height: 30, rx: 5, 'class': 'hl2' }), 3.5 + n * 0.5 - 0.5); S.show(S.tx(q[0] + 22, q[1] + 37, 'instans #' + n, 'ts tb'), 3.5 + n * 0.5 - 0.5); }
        else if (RM) g.setAttribute('opacity', 0.4); else S.key(g, 'opacity', [[0, 1], [3.4, 1], [3.8, 0.35], [S.D - 0.7, 0.35]]);
      });
      sc = S.ln('M0 16 V120', 'lk'); S.key(sc, 'translate', [[1.4, '113,0'], [3.4, '283,0']]); S.only(sc, 1.4, 3.2);
      S.pulse([[49, 40], [49, 58]], 0.6, 1.1); S.pulse([[84, 70], [110, 70]], 1.0, 1.4);
      S.phase(0, 1.4, 'Prompt berupa konsep: teks “mobil”');
      S.phase(1.4, 3.4, 'Model mencari semua yang cocok di citra');
      S.phase(3.4, 5.6, 'Semua instans konsep ditemukan sekaligus');
      S.phase(5.6, 7.3, 'Tiap instans → mask sendiri (tidak digambar)');
    },
    gdsam: function (S) {
      var tk, ci, det, seg, out;
      S.tx(40, 14, 'teks', 'ts');
      tk = S.lbox(10, 20, 60, 20, ['“mobil”'], 'f'); ci = S.lbox(10, 84, 60, 26, ['citra'], 'fn');
      S.arr([[70, 30], [98, 30]]); S.arr([[70, 88], [98, 42]]); S.arr([[70, 100], [98, 100]]);
      det = S.lbox(100, 16, 80, 28, ['Detektor', 'teks → kotak']); S.arr([[180, 30], [212, 30]]);
      S.box(214, 16, 66, 28, 'fn'); S.show(S.box(220, 21, 22, 14, 'fd2'), 2.6); S.show(S.box(248, 25, 24, 14, 'fd2'), 3.0);
      S.arr([[247, 44], [247, 64], [140, 64], [140, 80]]); S.tx(194, 60, 'kotak = prompt', 'ts');
      seg = S.lbox(100, 82, 80, 30, ['Segmenter', '(mis. SAM)']); S.arr([[180, 97], [212, 97]]);
      out = S.g(); S.box(214, 82, 66, 30, 'fd', out); S.tx(247, 95, 'mask', 't', 'middle', out); S.tx(247, 106, 'per kotak', 'ts', 'middle', out); S.show(out, 6.2);
      S.glow(tk, [[0.2, 1.4]], 0.5); S.glow(ci, [[0.2, 1.4], [3.6, 5.0]], 0.5);
      S.glow(det, [[1.4, 3.4]], 0.45); S.glow(seg, [[5.2, 7.6]], 0.45);
      S.pulse([[70, 30], [100, 30]], 0.6, 1.3); S.pulse([[70, 88], [100, 40]], 0.6, 1.3);
      S.pulse([[180, 30], [214, 30]], 2.2, 2.7);
      S.pulse([[247, 44], [247, 64], [140, 64], [140, 82]], 3.6, 5.0, 1); S.pulse([[70, 100], [100, 100]], 4.2, 5.0);
      S.pulse([[180, 97], [214, 97]], 5.8, 6.3);
      S.phase(0, 1.4, 'Masukan: citra + teks bebas');
      S.phase(1.4, 3.4, 'Detektor mengubah teks menjadi kotak');
      S.phase(3.4, 5.4, 'Kotak dipakai sebagai prompt segmenter');
      S.phase(5.4, 7.7, 'Segmenter memberi mask untuk tiap kotak');
    },
    semi: function (S) {
      var lab, unl, mod, lp, i, cls = ['a', 'b', 'a', 'b', 'b', 'a'];
      S.tx(12, 14, 'berlabel (sedikit)', 'ts', 'start'); lab = S.g(); S.tile(12, 20, 18, 'a', 'f', lab); S.tile(34, 20, 18, 'b', 'f', lab);
      S.tx(12, 67, 'tak berlabel (banyak)', 'ts', 'start'); unl = S.g();
      for (i = 0; i < 6; i++) { S.tile(12 + (i % 3) * 22, 72 + ((i / 3) | 0) * 22, 18, '?', 'fd', unl); S.show(S.tile(224 + (i % 3) * 22, 72 + ((i / 3) | 0) * 22, 18, cls[i] + '?', 'fd2'), 3.5 + i * 0.1); }
      S.tx(255, 126, 'pseudo-label', 'ts');
      mod = S.lbox(128, 50, 68, 30, ['Model']);
      S.arr([[54, 30], [126, 58]]); S.arr([[78, 92], [126, 72]]); S.arr([[196, 68], [222, 86]]);
      lp = S.g(); S.arr([[255, 70], [255, 28], [162, 28], [162, 48]], 'ar', lp); S.tx(208, 23, 'latih ulang', 'ts', 'middle', lp);
      S.glow(lab, [[0.2, 2.0], [4.6, 6.4]], 0.45); S.glow(unl, [[2.0, 4.4]], 0.45);
      S.glow(mod, [[1.3, 2.0], [2.9, 3.6], [5.6, 6.4]], 0.45); S.glow(lp, [[4.6, 8.2]], 0.3);
      S.pulse([[54, 30], [128, 59]], 0.5, 1.3); S.pulse([[78, 92], [128, 71]], 2.2, 2.9); S.pulse([[196, 68], [224, 87]], 3.0, 3.6);
      S.pulse([[255, 70], [255, 28], [162, 28], [162, 50]], 4.6, 5.6, 1); S.pulse([[54, 30], [128, 59]], 4.8, 5.6);
      S.pulse([[255, 70], [255, 28], [162, 28], [162, 50]], 6.9, 7.9, 1);
      S.phase(0, 2.0, 'Latih model awal dari sedikit label');
      S.phase(2.0, 4.4, 'Model menebak label data tak berlabel');
      S.phase(4.4, 6.6, 'Pseudo-label + label asli → latih ulang');
      S.phase(6.6, 8.3, 'Siklus diulang; tebakan salah bisa ikut terbawa');
    },
    weak: function (S) {
      var t = [], g, mod, lp;
      g = S.g(); S.box(12, 14, 44, 26, 'fn', g); S.tx(34, 30, '“mobil”', 'ts', 'middle', g); S.tx(62, 30, 'label citra', 'ts', 'start', g); t.push(g);
      g = S.g(); S.box(12, 46, 44, 26, 'fn', g); S.box(20, 51, 28, 16, 'fd2', g); S.tx(62, 62, 'kotak', 'ts', 'start', g); t.push(g);
      g = S.g(); S.box(12, 78, 44, 26, 'fn', g); S.ln('M19 96 q6 -12 12 -4 t12 -6', 'lk', g); S.tx(62, 94, 'coretan', 'ts', 'start', g); t.push(g);
      S.tx(12, 120, 'label lemah (murah)', 'ts', 'start');
      S.arr([[112, 28], [134, 50]]); S.arr([[92, 59], [134, 59]]); S.arr([[102, 90], [134, 68]]);
      mod = S.lbox(136, 44, 60, 30, ['Model']); S.arr([[196, 59], [224, 59]]);
      S.tx(257, 30, 'mask perkiraan', 'ts');
      g = S.g(); S.box(226, 36, 62, 46, 'fd', g); S.tx(257, 58, 'perkiraan', 't', 'middle', g); S.tx(257, 69, 'kasar', 'ts', 'middle', g); S.only(g, 3.4, 4.3);
      g = S.g(); S.box(226, 36, 62, 46, 'f', g); S.tx(257, 58, 'diperhalus', 't', 'middle', g); S.tx(257, 69, 'jadi label', 'ts', 'middle', g); S.show(g, 4.6);
      lp = S.g(); S.arr([[257, 82], [257, 112], [166, 112], [166, 76]], 'ar', lp); S.tx(212, 108, 'latih ulang', 'ts', 'middle', lp); S.glow(lp, [[5.8, 7.3]], 0.3);
      t.forEach(function (q, i) { S.glow(q, [[0.2 + i * 0.7, 0.8 + i * 0.7]], 0.45); });
      S.glow(mod, [[2.4, 3.2], [6.8, 7.3]], 0.45);
      S.pulse([[112, 28], [136, 52]], 0.3, 0.9); S.pulse([[92, 59], [136, 59]], 1.0, 1.6); S.pulse([[102, 90], [136, 67]], 1.7, 2.3);
      S.pulse([[196, 59], [226, 59]], 2.9, 3.4); S.pulse([[257, 82], [257, 112], [166, 112], [166, 74]], 5.8, 6.8, 1);
      S.phase(0, 2.4, 'Label lemah: murah, tetapi tidak per piksel');
      S.phase(2.4, 4.3, 'Model memperkirakan mask dari petunjuk lemah');
      S.phase(4.3, 5.8, 'Perkiraan kasar diperhalus');
      S.phase(5.8, 7.4, 'Mask perkiraan dipakai melatih ulang');
    },
    unsup: function (S) {
      var c = [[196, 50], [256, 58], [222, 98]], of = [[-7, -4], [6, -5], [0, 7]], st = [[250, 106], [214, 74], [178, 92], [180, 32], [226, 112], [272, 30], [270, 100], [186, 62], [240, 28]], cl = ['pd2', 'pn', 'pi'], i, j, d, fx, fy, n = 0;
      for (i = 0; i < 9; i++) S.tile(12 + (i % 3) * 18, 22 + ((i / 3) | 0) * 18, 16, '?', 'fd');
      S.tx(38, 88, 'tanpa label', 'ts'); S.arr([[66, 49], [82, 49]]); S.lbox(84, 36, 58, 26, ['Encoder']); S.arr([[142, 49], [162, 49]]);
      S.box(164, 14, 124, 110, 'fn'); S.tx(226, 136, 'ruang fitur', 'ts');
      for (i = 0; i < 3; i++) {
        S.show(S.el('circle', { cx: c[i][0], cy: c[i][1], r: 17, 'class': 'fd' }), 4.3 + i * 0.3);
        for (j = 0; j < 3; j++, n++) {
          fx = c[i][0] + of[j][0]; fy = c[i][1] + of[j][1]; d = S.dot(fx, fy, 3.5, cl[i]);
          S.move(d, [[0, st[n][0] - fx, st[n][1] - fy], [1.8, st[n][0] - fx, st[n][1] - fy], [4.0, 0, 0], [S.D - 0.3, 0, 0]]); S.show(d, 1.0 + n * 0.06);
        }
      }
      S.show(S.tx(196, 28, 'klaster 1', 'ts tb'), 5.9); S.show(S.tx(256, 36, 'klaster 2', 'ts tb'), 5.9); S.show(S.tx(244, 102, 'klaster 3', 'ts tb', 'start'), 5.9);
      S.pulse([[66, 49], [84, 49]], 0.3, 0.8); S.pulse([[142, 49], [164, 49]], 0.7, 1.1);
      S.phase(0, 1.7, 'Citra tanpa label masuk ke encoder');
      S.phase(1.7, 4.2, 'Belajar mandiri: fitur yang mirip mendekat');
      S.phase(4.2, 5.8, 'Fitur dikelompokkan (klasterisasi)');
      S.phase(5.8, 7.3, 'Segmen terbentuk, tetapi tanpa nama kelas');
    },
    uda: function (S) {
      var src = S.g(), tg = S.g(), enc, of = [[-8, -6], [7, -7], [-5, 7], [8, 6]], i, d, pr;
      S.tx(12, 14, 'sumber: berlabel', 'ts', 'start'); S.tx(12, 84, 'target: tak berlabel', 'ts', 'start');
      for (i = 0; i < 3; i++) { S.tile(12 + i * 22, 20, 18, 'aba'.charAt(i), 'f', src); S.tile(12 + i * 22, 90, 18, '?', 'fd', tg); }
      S.arr([[76, 30], [102, 54]]); S.arr([[76, 98], [102, 72]]);
      enc = S.lbox(104, 48, 56, 30, ['Encoder', 'bersama']); S.arr([[160, 63], [178, 63]]);
      S.box(180, 14, 108, 98, 'fn'); S.tx(234, 27, 'ruang fitur', 'ts');
      S.dot(190, 124, 3.5, 'pd2'); S.tx(197, 127, 'sumber', 'ts', 'start'); S.dot(240, 124, 3.5, 'pn'); S.tx(247, 127, 'target', 'ts', 'start');
      for (i = 0; i < 4; i++) {
        S.show(S.dot(212 + of[i][0], 58 + of[i][1], 3.5, 'pd2'), 1.3);
        d = S.dot(222 + of[i][1], 62 + of[i][0], 3.5, 'pn');
        S.move(d, [[0, 38, 28], [2.4, 38, 28], [4.4, 0, 0], [S.D - 0.3, 0, 0]]); S.show(d, 1.5);
      }
      pr = S.tx(12, 124, 'target kini bisa diprediksi', 'ts tb', 'start'); S.show(pr, 7.2);
      S.glow(src, [[0.2, 1.2], [4.6, 6.4]], 0.45); S.glow(tg, [[0.2, 1.2], [6.4, 8.2]], 0.45); S.glow(enc, [[5.6, 6.4], [7.2, 8.0]], 0.5);
      S.pulse([[76, 30], [104, 56]], 0.3, 0.9); S.pulse([[76, 98], [104, 70]], 0.5, 1.1); S.pulse([[160, 63], [180, 63]], 1.0, 1.4);
      S.pulse([[76, 30], [104, 56]], 4.8, 5.6); S.pulse([[76, 98], [104, 70]], 6.5, 7.2);
      S.phase(0, 2.2, 'Fitur sumber & target awalnya terpisah');
      S.phase(2.2, 4.6, 'Penyelarasan: fitur target didekatkan');
      S.phase(4.6, 6.4, 'Label hanya dari domain sumber');
      S.phase(6.4, 8.3, 'Model dipakai di domain target');
    },
    dg: function (S) {
      var nm = ['domain A', 'domain B', 'domain C'], cl = ['f', 'fn', 'fd'], ys = [14, 42, 70], ch = [], i, mod, au, nw, out, w = [[3, -2], [-2, 2], [3, 1], [-3, -1], [2, 2]];
      for (i = 0; i < 3; i++) ch.push(S.lbox(12, ys[i], 70, 20, [nm[i]], cl[i]));
      au = S.tx(47, 106, 'augmentasi', 'ts');
      S.arr([[82, 24], [120, 46]]); S.arr([[82, 52], [120, 53]]); S.arr([[82, 80], [120, 60]]);
      mod = S.lbox(122, 38, 60, 30, ['Satu model']);
      S.show(S.tx(152, 30, 'fitur invarian domain', 'ts tb'), 3.2);
      nw = S.g(); S.box(216, 40, 72, 26, 'fd', nw); S.tx(252, 57, 'domain baru', 't', 'middle', nw); S.tx(252, 79, 'belum pernah dilihat', 'ts', 'middle', nw); S.arr([[214, 53], [184, 53]], 'ar', nw); S.tx(199, 48, 'uji', 'ts', 'middle', nw); S.show(nw, 5.6);
      out = S.g(); S.arr([[152, 68], [152, 88]], 'ar', out); S.tx(152, 100, 'prediksi', 'ts', 'middle', out); S.show(out, 6.6);
      ch.forEach(function (c, n) {
        var p = [[2.6, 0, 0]]; w.forEach(function (q, j) { p.push([2.9 + j * 0.3, q[(n + j) % 2] * (n === 1 ? -1 : 1), q[(n + j + 1) % 2]]); }); p.push([4.4, 0, 0]);
        S.move(c, p); S.glow(c, [[0.3 + n * 0.7, 0.9 + n * 0.7], [2.6, 4.6]], 0.45);
        S.pulse([[82, [24, 52, 80][n]], [122, [47, 53, 59][n]]], 0.3 + n * 0.7, 1.0 + n * 0.7);
      });
      S.glow(au, [[2.6, 4.6]], 0.3); S.glow(mod, [[1.0, 2.6], [6.4, 7.2]], 0.45);
      S.pulse([[214, 53], [182, 53]], 5.9, 6.5); S.pulse([[152, 68], [152, 90]], 6.5, 6.9);
      S.phase(0, 2.6, 'Satu model dilatih dari beberapa domain sumber');
      S.phase(2.6, 4.6, 'Augmentasi → fitur tak bergantung domain');
      S.phase(4.6, 5.6, 'Tidak ada data domain baru saat pelatihan');
      S.phase(5.6, 7.3, 'Uji langsung di domain baru, tanpa adaptasi');
    }
  };
  var anims = [];
  function sync(a) { if (!a.svg.pauseAnimations) return; if (a.vis && !a.user) a.svg.unpauseAnimations(); else a.svg.pauseAnimations(); }
  function illus(id, name) {
    var S = mk(DUR[id] || 8), ctl = h('div', { 'class': 'anc' }), a, tg, rs, ol;
    SC[id](S);
    S.svg.setAttribute('aria-label', 'Skema konsep ' + name + ' (ilustrasi, bukan keluaran model). Tahap: ' + S.ph.join('; ') + '.');
    if (RM) {
      ol = h('ol', { 'class': 'anl' }); S.ph.forEach(function (p) { ol.appendChild(h('li', { text: p })); });
      ctl.appendChild(h('p', { 'class': 'cap', text: 'Gerak dimatikan mengikuti pengaturan perangkat; skema menampilkan bingkai akhir. Tahapnya:' })); ctl.appendChild(ol);
      return { svg: S.svg, ctl: ctl };
    }
    a = { svg: S.svg, vis: false, user: false }; anims.push(a);
    tg = h('button', { type: 'button', 'aria-label': 'Jeda animasi ' + name, text: 'Jeda' });
    rs = h('button', { type: 'button', 'aria-label': 'Ulang animasi ' + name + ' dari awal', text: 'Ulang' });
    function lab() { tg.textContent = a.user ? 'Putar' : 'Jeda'; tg.setAttribute('aria-label', (a.user ? 'Putar' : 'Jeda') + ' animasi ' + name); }
    tg.addEventListener('click', function () { a.user = !a.user; lab(); sync(a); });
    rs.addEventListener('click', function () { if (a.svg.setCurrentTime) a.svg.setCurrentTime(0); a.user = false; lab(); sync(a); });
    ctl.setAttribute('role', 'group'); ctl.setAttribute('aria-label', 'Kendali animasi ' + name);
    ctl.appendChild(tg); ctl.appendChild(rs);
    return { svg: S.svg, ctl: ctl };
  }
  function watch() { /* animasi hanya berjalan saat skemanya terlihat */
    var io = null;
    if ('IntersectionObserver' in window) io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { anims.forEach(function (a) { if (a.svg === e.target) { a.vis = e.isIntersecting; sync(a); } }); });
    }, { threshold: 0.05 });
    anims.forEach(function (a) { if (io) { sync(a); io.observe(a.svg); } else { a.vis = true; sync(a); } });
  }

  /* ---------- susunan halaman ---------- */
  var root = document.getElementById('gal'), cards = [];
  D.N.filter(function (n) { return /^g\d$/.test(n.id); }).forEach(function (g) {
    var col = 'var(--c' + D.G[g.id].c + ')', grid = h('div', { 'class': 'grid' });
    root.appendChild(h('section', { 'class': 'gsec', id: g.id, cs: { '--gc': col } }, [h('h2', {}, [h('i'), document.createTextNode(g.l)]), h('p', { text: D.G[g.id].note }), grid]));
    g.kids.forEach(function (id) {
      var n = byId[id], run = !!RUN[id], spec = run ? RUN[id] : ILU[id], st = {}, out = h('p', { 'class': 'cap' }), note = h('p', { 'class': 'cap' }), vis, cv, il = null;
      var ctrls = h('div', { 'class': 'ct' });
      function redo() { var o = { note: '' }; if (run) { spec.run(st, cv, o); note.textContent = o.note || ''; } }
      if (run) {
        cv = h('canvas', { width: W, height: H, role: 'img', 'aria-label': 'Hasil ' + n.l + ' pada citra sintetis' }); vis = cv;
        if (spec.click) { cv.className = 'clk'; cv.addEventListener('click', function (e) { var r = cv.getBoundingClientRect(); seed = [Math.max(0, Math.min(W - 1, Math.floor((e.clientX - r.left) / r.width * W))), Math.max(0, Math.min(H - 1, Math.floor((e.clientY - r.top) / r.height * H)))]; redo(); }); }
        spec.ctrls.forEach(function (c) {
          st[c.k] = c.val; var lab = h('label', {}, [h('span', { text: c.l }), h('b', { text: String(c.val) })]), inp, vb = lab.lastChild;
          if (c.opts) { inp = h('select', { 'aria-label': c.l }); c.opts.forEach(function (o) { inp.appendChild(h('option', { value: o, text: o })); }); inp.value = c.val; inp.addEventListener('change', function () { st[c.k] = inp.value; vb.textContent = inp.value; redo(); }); }
          else { inp = h('input', { type: 'range', min: c.min, max: c.max, step: c.step, value: c.val, 'aria-label': c.l }); inp.addEventListener('input', function () { st[c.k] = +inp.value; vb.textContent = inp.value; redo(); }); }
          ctrls.appendChild(lab); ctrls.appendChild(inp);
        });
      } else { il = illus(id, n.l); vis = il.svg; }
      out.textContent = spec.cap;
      var card = h('article', { 'class': 'mc', 'data-k': run ? 'run' : 'ilu', cs: { '--gc': col } }, [
        h('div', { 'class': 'mc-top' }, [h('h3', { text: n.l }), h('span', { 'class': 'bd ' + (run ? 'run' : 'ilu'), text: run ? 'dijalankan' : 'ilustrasi' })]),
        h('span', { 'class': 'per', text: n.per || '' }), vis, il && il.ctl, out, il && h('p', { 'class': 'cap sk', text: 'Skema konsep [Interpretasi], bukan keluaran model.' }), ctrls, note, h('a', { 'class': 'more', href: '../index.html#n=' + id, text: 'Rincian di Atlas →' })]);
      grid.appendChild(card); cards.push(card);
      if (run) redo();
    });
  });
  watch();
  var flt = document.getElementById('flt');
  [['all', 'Semua (26)'], ['run', 'Dijalankan (10)'], ['ilu', 'Ilustrasi (16)']].forEach(function (f, i) {
    var b = h('button', { type: 'button', 'aria-pressed': i === 0 ? 'true' : 'false', text: f[1] });
    b.addEventListener('click', function () { Array.prototype.forEach.call(flt.children, function (x) { x.setAttribute('aria-pressed', 'false'); }); b.setAttribute('aria-pressed', 'true'); cards.forEach(function (c) { c.hidden = f[0] !== 'all' && c.getAttribute('data-k') !== f[0]; }); });
    flt.appendChild(b);
  });
})();
