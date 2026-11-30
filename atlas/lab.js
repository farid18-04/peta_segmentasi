/* Lab segmentasi: algoritma klasik nyata (Otsu, Sobel, K-Means) dijalankan pada citra SINTETIS buatan sendiri.
 * Mode semantic/instance/panoptic memakai mask buatan dari definisi adegan: ILUSTRASI jenis tugas, bukan keluaran model. */
(function () {
  'use strict';
  var W = 320, H = 200;
  var scene, label, base, gray, noisy, noisyGray, work;
  var CLS = { 1: 'langit', 2: 'bukit', 3: 'jalan', 4: 'mobil', 5: 'pohon' };
  var INST = { 11: 'mobil-1', 12: 'mobil-2', 13: 'pohon-1' };
  var cssVar = function (n) { return getComputedStyle(document.documentElement).getPropertyValue(n).trim(); };

  function draw(ctx, flat) {
    var C = function (col, cls, inst) { return flat ? 'rgb(' + (cls * 40) + ',' + (inst ? (inst - 10) * 40 : 0) + ',0)' : col; };
    if (flat) { ctx.fillStyle = C(0, 1, 0); ctx.fillRect(0, 0, W, H); }
    else { var g = ctx.createLinearGradient(0, 0, 0, 130); g.addColorStop(0, '#6db8f5'); g.addColorStop(1, '#dff1fd'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
    ctx.fillStyle = C('#ffd54a', 1, 0); ctx.beginPath(); ctx.arc(250, 38, 17, 0, 7); ctx.fill();
    ctx.fillStyle = C('#63b25f', 2, 0); ctx.beginPath(); ctx.ellipse(70, 150, 150, 42, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(250, 156, 140, 36, 0, 0, 7); ctx.fill();
    ctx.fillStyle = C('#5b5d63', 3, 0); ctx.beginPath(); ctx.moveTo(0, 152); ctx.lineTo(W, 144); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.fill();
    if (!flat) { ctx.fillStyle = '#f1f1ea'; for (var x = 8; x < W; x += 44) ctx.fillRect(x, 176, 24, 3); }
    // pohon
    ctx.fillStyle = C('#6b4a2f', 5, 13); ctx.fillRect(284, 112, 10, 40);
    ctx.fillStyle = C('#2e7d32', 5, 13); ctx.beginPath(); ctx.arc(289, 100, 25, 0, 7); ctx.fill();
    // mobil 1 (merah)
    car(ctx, 52, 134, 82, 30, '#d9423a', 4, 11, C);
    // mobil 2 (biru)
    car(ctx, 168, 148, 80, 32, '#2f6fd6', 4, 12, C);
  }
  function car(ctx, x, y, w, h, col, cls, inst, C) {
    ctx.fillStyle = C(col, cls, inst); ctx.fillRect(x, y + h * 0.3, w, h * 0.55);
    ctx.beginPath(); ctx.moveTo(x + w * 0.2, y + h * 0.3); ctx.lineTo(x + w * 0.32, y); ctx.lineTo(x + w * 0.7, y); ctx.lineTo(x + w * 0.85, y + h * 0.3); ctx.fill();
    if (!ctx.__flat) { ctx.fillStyle = '#dff1fd'; ctx.fillRect(x + w * 0.36, y + 3, w * 0.3, h * 0.24); }
    ctx.fillStyle = C('#1d1d1f', cls, inst); [0.24, 0.76].forEach(function (f) { ctx.beginPath(); ctx.arc(x + w * f, y + h * 0.88, h * 0.2, 0, 7); ctx.fill(); });
  }
  function mk() { var c = document.createElement('canvas'); c.width = W; c.height = H; return c; }
  function prng(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

  function build() {
    scene = mk(); var sc = scene.getContext('2d', { willReadFrequently: true }); draw(sc, false);
    var lc = mk(), lx = lc.getContext('2d', { willReadFrequently: true }); lx.__flat = true; draw(lx, true);
    var ld = lx.getImageData(0, 0, W, H).data; label = { cls: new Uint8Array(W * H), inst: new Uint8Array(W * H) };
    var pc = 1, pi = 0;
    for (var i = 0; i < W * H; i++) {
      var r = ld[i * 4], g = ld[i * 4 + 2 - 1];
      var rc = Math.round(r / 40), gc = Math.round(g / 40), okr = Math.abs(r - rc * 40) < 7 && rc >= 1 && rc <= 5, okg = Math.abs(g - gc * 40) < 7;
      if (okr && okg) { pc = rc; pi = gc ? gc + 10 : 0; }
      label.cls[i] = pc; label.inst[i] = pi;
    }
    base = sc.getImageData(0, 0, W, H);
    gray = new Float32Array(W * H);
    for (var j = 0; j < W * H; j++) gray[j] = 0.299 * base.data[j * 4] + 0.587 * base.data[j * 4 + 1] + 0.114 * base.data[j * 4 + 2];
  }
  var lastNoise = -1;
  function applyNoise(sigma) {
    if (sigma === lastNoise && noisy) return; lastNoise = sigma;
    noisy = new ImageData(new Uint8ClampedArray(base.data), W, H); noisyGray = new Float32Array(W * H);
    var rnd = prng(7);
    for (var i = 0; i < W * H; i++) {
      var n = sigma ? (rnd() + rnd() + rnd() - 1.5) * 2 * sigma : 0;
      for (var k = 0; k < 3; k++) noisy.data[i * 4 + k] = Math.max(0, Math.min(255, base.data[i * 4 + k] + n));
      noisyGray[i] = 0.299 * noisy.data[i * 4] + 0.587 * noisy.data[i * 4 + 1] + 0.114 * noisy.data[i * 4 + 2];
    }
  }
  function otsu(g) {
    var h = new Array(256).fill(0), i; for (i = 0; i < g.length; i++) h[g[i] | 0]++;
    var tot = g.length, sum = 0; for (i = 0; i < 256; i++) sum += i * h[i];
    var sB = 0, wB = 0, best = 0, th = 128;
    for (i = 0; i < 256; i++) { wB += h[i]; if (!wB) continue; var wF = tot - wB; if (!wF) break; sB += i * h[i]; var mB = sB / wB, mF = (sum - sB) / wF, v = wB * wF * (mB - mF) * (mB - mF); if (v > best) { best = v; th = i; } }
    return th;
  }
  function sobel(g) {
    var out = new Float32Array(W * H), mx = 0;
    for (var y = 1; y < H - 1; y++) for (var x = 1; x < W - 1; x++) {
      var i = y * W + x, gx = -g[i - W - 1] - 2 * g[i - 1] - g[i + W - 1] + g[i - W + 1] + 2 * g[i + 1] + g[i + W + 1], gy = -g[i - W - 1] - 2 * g[i - W] - g[i - W + 1] + g[i + W - 1] + 2 * g[i + W] + g[i + W + 1];
      var m = Math.sqrt(gx * gx + gy * gy); out[i] = m; if (m > mx) mx = m;
    }
    return { m: out, max: mx };
  }
  function kmeans(img, k) {
    var n = W * H, idx = new Array(n), i; for (i = 0; i < n; i++) idx[i] = i;
    idx.sort(function (a, b) { return gray[a] - gray[b]; }); // pusat awal = kuantil kecerahan (deterministik)
    var cen = [], lab = new Uint8Array(n);
    for (i = 0; i < k; i++) { var p = idx[Math.floor((i + 0.5) / k * n)]; cen.push([img.data[p * 4], img.data[p * 4 + 1], img.data[p * 4 + 2]]); }
    for (var it = 0; it < 10; it++) {
      var s = cen.map(function () { return [0, 0, 0, 0]; });
      for (i = 0; i < n; i++) {
        var r = img.data[i * 4], g = img.data[i * 4 + 1], b = img.data[i * 4 + 2], bj = 0, bd = 1e12;
        for (var j = 0; j < k; j++) { var d = (r - cen[j][0]) * (r - cen[j][0]) + (g - cen[j][1]) * (g - cen[j][1]) + (b - cen[j][2]) * (b - cen[j][2]); if (d < bd) { bd = d; bj = j; } }
        lab[i] = bj; s[bj][0] += r; s[bj][1] += g; s[bj][2] += b; s[bj][3]++;
      }
      for (j = 0; j < k; j++) if (s[j][3]) cen[j] = [s[j][0] / s[j][3], s[j][1] / s[j][3], s[j][2] / s[j][3]];
    }
    return { lab: lab, cen: cen };
  }
  function hex(h) { return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]; }
  function rgbVar(n) { var v = cssVar(n); return v.charAt(0) === '#' ? hex(v) : [128, 128, 128]; }

  function render(state, cv) {
    applyNoise(state.noise);
    var ctx = cv.getContext('2d'), out = ctx.createImageData(W, H), d = out.data, i, notes = '', legend = [];
    var fg = rgbVar('--c1'), ink = [20, 20, 19], paper = [246, 245, 241];
    if (state.mode === 'asli') { out = noisy; notes = 'Citra sintetis buatan sendiri: langit, matahari, bukit, jalan, dua mobil, satu pohon.'; }
    else if (state.mode === 'ambang') {
      var th = state.auto ? otsu(noisyGray) : state.th; state.lastTh = th;
      for (i = 0; i < W * H; i++) { var on = noisyGray[i] > th, c = on ? paper : ink; d[i * 4] = c[0]; d[i * 4 + 1] = c[1]; d[i * 4 + 2] = c[2]; d[i * 4 + 3] = 255; }
      notes = 'Ambang ' + th + (state.auto ? ' (dipilih otomatis oleh Otsu)' : ' (manual)') + '. Hanya kecerahan satu piksel yang dilihat: langit dan jalan terbaca, tetapi mobil terbelah dan banyak bagian berbeda ikut satu warna. Naikkan noise: bintik muncul.';
    } else if (state.mode === 'tepi') {
      var s = sobel(noisyGray), cut = s.max * state.edge / 100;
      for (i = 0; i < W * H; i++) { var e = s.m[i] > cut, c2 = e ? paper : ink; d[i * 4] = c2[0]; d[i * 4 + 1] = c2[1]; d[i * 4 + 2] = c2[2]; d[i * 4 + 3] = 255; }
      notes = 'Sobel menandai perubahan kecerahan tajam. Hasilnya garis, bukan daerah: banyak tepi putus, tidak ada nama objek, dan noise ikut tertandai sebagai tepi.';
    } else if (state.mode === 'klaster') {
      var km = kmeans(noisy, state.k);
      for (i = 0; i < W * H; i++) { var cc = km.cen[km.lab[i]]; d[i * 4] = cc[0]; d[i * 4 + 1] = cc[1]; d[i * 4 + 2] = cc[2]; d[i * 4 + 3] = 255; }
      km.cen.forEach(function (c, j) { legend.push(['Klaster ' + (j + 1), 'rgb(' + (c[0] | 0) + ',' + (c[1] | 0) + ',' + (c[2] | 0) + ')']); });
      notes = 'K-Means mengelompokkan warna menjadi ' + state.k + ' klaster tanpa label. Objek berwarna sama tergabung (bukit dan pohon), dan klaster belum punya nama kelas.';
    } else {
      var slots = ['--c1', '--c2', '--c3', '--c4', '--c5'], pal = slots.map(rgbVar);
      var stuffTint = [150, 150, 146];
      for (i = 0; i < W * H; i++) {
        var cl = label.cls[i], ins = label.inst[i], col, a = 0.62;
        if (state.mode === 'semantic') { col = pal[cl - 1]; }
        else if (state.mode === 'instance') { if (ins) col = ins === 11 ? pal[1] : ins === 12 ? pal[3] : pal[2]; else { col = stuffTint; a = 0.18; } }
        else { if (ins) { col = ins === 11 ? pal[1] : ins === 12 ? pal[3] : pal[2]; a = 0.7; } else { col = pal[cl - 1]; a = 0.34; } }
        d[i * 4] = noisy.data[i * 4] * (1 - a) + col[0] * a; d[i * 4 + 1] = noisy.data[i * 4 + 1] * (1 - a) + col[1] * a; d[i * 4 + 2] = noisy.data[i * 4 + 2] * (1 - a) + col[2] * a; d[i * 4 + 3] = 255;
      }
      if (state.mode === 'semantic') { Object.keys(CLS).forEach(function (k) { legend.push([CLS[k], 'rgb(' + pal[k - 1].join(',') + ')']); }); notes = 'ILUSTRASI tugas (mask buatan dari definisi adegan, bukan keluaran model): setiap piksel diberi kelas. Dua mobil tetap satu label "mobil".'; }
      else if (state.mode === 'instance') { Object.keys(INST).forEach(function (k) { legend.push([INST[k], 'rgb(' + (k == 11 ? pal[1] : k == 12 ? pal[3] : pal[2]).join(',') + ')']); }); notes = 'ILUSTRASI tugas: hanya benda yang bisa dihitung yang dibedakan per individu (mobil-1, mobil-2, pohon-1). Langit dan jalan tidak diberi label.'; }
      else { legend.push(['benda (per individu)', 'rgb(' + pal[1].join(',') + ')'], ['area latar (per kelas)', 'rgb(' + pal[0].join(',') + ')']); notes = 'ILUSTRASI tugas: gabungan keduanya. Benda dibedakan per individu, area latar (langit, bukit, jalan) diberi kelas.'; }
    }
    ctx.putImageData(out, 0, 0);
    return { notes: notes, legend: legend };
  }
  window.AtlasLab = { init: function () { build(); }, render: render, W: W, H: H };
})();
