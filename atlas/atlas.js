hhhhhhhhhb\/* Atlas Segmentasi — antarmuka. Semua teks dipasang lewat textContent. Data: ../taksonomi-segmentasi/data.js */
(function () {
  'use strict';
  document.documentElement.classList.add('js');
  var D = window.TAKSO, NS = 'http://www.w3.org/2000/svg';
  if (!D) { document.body.textContent = 'Data tidak termuat (taksonomi-segmentasi/data.js).'; return; }
  var byId = {}, algo = {};
  D.N.forEach(function (n) { byId[n.id] = n; (n.algos || []).forEach(function (a, i) { algo[n.id + ':' + i] = { id: n.id + ':' + i, p: n.id, l: a[0], y: a[1], src: a[2] }; }); });
  var GROUPS = D.N.filter(function (n) { return /^g\d$/.test(n.id); });
  var METHODS = D.N.filter(function (n) { return n.p && /^g\d$/.test(n.p); });
  var SHORT = { g1: 'Aturan', g2: 'Energi', g3: 'ML klasik', g4: 'Deep learning', g5: 'Foundation', g6: 'Strategi', g7: 'Komponen' };

  function h(tag, attrs, kids, ns) {
    var e = ns ? document.createElementNS(NS, tag) : document.createElement(tag), k;
    for (k in attrs || {}) { if (k === 'text') e.textContent = attrs[k]; else if (k === 'cs') { for (var p in attrs[k]) e.style.setProperty(p, attrs[k][p]); } else e.setAttribute(k, attrs[k]); }
    (kids || []).forEach(function (c) { if (c != null) e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return e;
  }
  function clear(e) { while (e.firstChild) e.removeChild(e.firstChild); return e; }
  function $(s) { return document.querySelector(s); }
  function gcol(id) { var n = byId[id] || algo[id]; var g = n ? (n.g || (algo[id] ? byId[algo[id].p].g : null)) : null; return g ? 'var(--c' + D.G[g].c + ')' : 'var(--ink)'; }
  function lbl(id) { return (byId[id] || algo[id] || {}).l || id; }

  /* ---------- tema ---------- */
  (function () {
    var b = $('#theme'), root = document.documentElement;
    try { var t = localStorage.getItem('atlas-theme'); if (t) root.setAttribute('data-theme', t); } catch (e) { }
    b.addEventListener('click', function () {
      var dark = root.getAttribute('data-theme') ? root.getAttribute('data-theme') === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
      var nt = dark ? 'light' : 'dark'; root.setAttribute('data-theme', nt);
      try { localStorage.setItem('atlas-theme', nt); } catch (e) { }
      redrawAll();
    });
  })();

  /* ---------- statistik ---------- */
  (function () {
    var s = $('#stats'), cnt = { v: 0, r: 0, u: 0 }; Object.keys(D.S).forEach(function (k) { cnt[D.S[k].s]++; });
    [[GROUPS.length, 'kelompok'], [METHODS.length, 'keluarga metode'], [Object.keys(D.S).length, 'sumber, ' + cnt.v + ' cocok metadata'], [D.H.length, 'hipotesis [Dugaan]']].forEach(function (x) { s.appendChild(h('div', {}, [h('dd', { text: String(x[0]) }), h('dt', { text: x[1] })])); });
  })();

  /* ---------- drawer ---------- */
  var drawer = $('#drawer'), scrim = $('#scrim'), opener = null, curTabs = [];
  function openDrawer(spec, from) {
    opener = from || document.activeElement;
    $('#dr-title').textContent = spec.title; $('#dr-per').textContent = spec.sub || '';
    var tag = $('#dr-tag'); tag.textContent = spec.tag; drawer.style.setProperty('--gc', spec.color || 'var(--accent)'); tag.style.setProperty('--gc', spec.color || 'var(--accent)');
    var tabs = clear($('#dr-tabs')), body = clear($('#dr-body'));
    function show(i) {
      Array.prototype.forEach.call(tabs.children, function (b, j) { b.setAttribute('aria-selected', j === i ? 'true' : 'false'); });
      clear(body); spec.tabs[i][1](body); body.scrollTop = 0;
    }
    spec.tabs.forEach(function (t, i) { var b = h('button', { type: 'button', role: 'tab', text: t[0] }); b.addEventListener('click', function () { show(i); }); tabs.appendChild(b); });
    tabs.style.display = spec.tabs.length > 1 ? '' : 'none';
    show(spec.start || 0);
    drawer.hidden = false; scrim.hidden = false;
    requestAnimationFrame(function () { drawer.classList.add('on'); scrim.classList.add('on'); });
    setTimeout(function () { $('#dr-close').focus(); }, 60);
  }
  function closeDrawer() {
    drawer.classList.remove('on'); scrim.classList.remove('on');
    setTimeout(function () { drawer.hidden = true; scrim.hidden = true; }, 260);
    if (opener && opener.focus) try { opener.focus(); } catch (e) { }
  }
  $('#dr-close').addEventListener('click', closeDrawer); scrim.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', function (e) {
    if (drawer.hidden) return;
    if (e.key === 'Escape') closeDrawer();
    if (e.key === 'Tab') { var f = drawer.querySelectorAll('button,a[href],[tabindex="0"]'); if (!f.length) return; var a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
  });

  function chipBtn(id, text) { var b = h('button', { type: 'button', cs: { '--cc': gcol(id) } }, [h('span', { 'class': 'chip-dot' }), text || lbl(id)]); b.addEventListener('click', function () { openNode(id, b); }); return b; }
  function srcLine(k) {
    var s = D.S[k]; if (!s) return h('li', { text: k });
    var map = { v: ['b-v', 'metadata cocok'], r: ['b-r', 'register repo'], u: ['b-u', 'belum diverifikasi'] }[s.s];
    var li = h('li', {}, [h('b', { text: k + ' ' }), s.t + ' — ' + s.v + ' ']);
    if (s.u) li.appendChild(h('a', { href: s.u, target: '_blank', rel: 'noopener noreferrer', text: 'tautan' }));
    li.appendChild(h('span', { 'class': 'badge ' + map[0], text: map[1] }));
    if (s.n) li.appendChild(h('span', { 'class': 'n', text: s.n }));
    return li;
  }
  function section(body, title, content) { body.appendChild(h('h4', { text: title })); body.appendChild(content); }
  function ul(items, tag) { return h(tag || 'ul', {}, items.map(function (t) { return h('li', { text: t }); })); }

  function openNode(id, from) {
    var start = 0;
    if (algo[id]) { start = 3; id = algo[id].p; }
    var n = byId[id]; if (!n) return;
    var gk = n.g, color = 'var(--c' + D.G[gk].c + ')';
    if (/^g\d$/.test(id)) {
      openDrawer({
        title: n.l, sub: 'Kelompok', tag: 'Kelompok', color: color, tabs: [['Ringkasan', function (b) {
          b.appendChild(h('p', { text: D.G[id].note }));
          section(b, 'Isi kelompok', h('div', { 'class': 'chips' }, n.kids.map(function (k) { return chipBtn(k); })));
        }]]
      }, from); return;
    }
    var parents = D.N.filter(function (x) { return (x.from || []).indexOf(id) >= 0; });
    var hs = D.H.filter(function (x) { return x.nodes.indexOf(id) >= 0; });
    openDrawer({
      title: n.l, sub: 'Periode ' + n.per, tag: D.G[gk].n, color: color, start: start, tabs: [
        ['Pahami', function (b) {
          section(b, 'Ide dalam satu kalimat', h('p', { text: n.idea }));
          section(b, 'Analogi', h('p', { 'class': 'ana', text: n.ana }));
          section(b, 'Cara kerja', ul(n.how, 'ol'));
          section(b, 'Lahir karena apa', h('p', { text: n.lahir }));
          section(b, 'Relevansi masa kini', h('p', { text: n.modern }));
          section(b, 'Contoh penggunaan', h('p', { text: n.ex }));
        }],
        ['Kelebihan & kelemahan', function (b) {
          var two = h('div', { 'class': 'two' }, [h('div', { 'class': 'pro' }, [h('h4', { text: 'Kelebihan' }), ul(n.pros)]), h('div', { 'class': 'con' }, [h('h4', { text: 'Kelemahan' }), ul(n.cons)])]);
          b.appendChild(two);
          b.appendChild(h('p', { 'class': 'muted', text: 'Penjelasan = [Interpretasi] penyusun dari pengetahuan umum dan peta lama; belum diverifikasi ke isi sumber primer.' }));
        }],
        ['Silsilah & peluang', function (b) {
          if (n.algos.length) section(b, 'Metode/paper kunci', h('div', { 'class': 'chips' }, n.algos.map(function (a, i) { return chipBtn(id + ':' + i, a[0] + ' (' + a[1] + ')'); })));
          if ((n.from || []).length) section(b, 'Lahir dari', h('div', { 'class': 'chips' }, n.from.map(function (f) { return chipBtn(f); })));
          if (parents.length) section(b, 'Melahirkan / diteruskan oleh', h('div', { 'class': 'chips' }, parents.map(function (x) { return chipBtn(x.id); })));
          var tg = (D.TUGAS || []).filter(function (t) { return t.fam.indexOf(id) >= 0; });
          if (tg.length) section(b, 'Tugas yang dapat dicapai [Interpretasi]', h('div', { 'class': 'chips' }, tg.map(function (t) { return h('span', { 'class': 'tag', text: t.l }); })));
          if (hs.length) section(b, 'Hipotesis peluang terkait [Dugaan]', h('div', {}, hs.map(function (x) { var bb = h('button', { type: 'button', 'class': 'btn small', text: x.id + ' · ' + x.t }); bb.addEventListener('click', function () { closeDrawer(); location.hash = '#peluang'; }); return h('p', {}, [bb]); })));
        }],
        D.OLDF && D.OLDF[id] ? ['Dari peta lama', function (b) {
          var o = D.OLDF[id];
          b.appendChild(h('p', { 'class': 'muted', text: 'Isi dibawa dari peta lama (' + o.lama + '); belum diverifikasi ulang ke sumber primer [Interpretasi].' }));
          [['Pengusul / tokoh', o.pengusul], ['Asumsi', o.asumsi], ['Input', o.input], ['Masalah yang diatasi', o.masalah], ['Baseline', o.baseline], ['Turunan', o.turunan], ['Relevansi', o.relevansi], ['Contoh', o.contoh]].forEach(function (x) { if (x[1]) section(b, x[0], h('p', { text: x[1] })); });
          var tb = h('table', { 'class': 'f1' }, [h('tbody', {}, D.OLDF_COLS.map(function (c, i) { return h('tr', {}, [h('th', { scope: 'row', text: c }), h('td', { text: (o.f1 || [])[i] || '—' })]); }))]);
          section(b, 'Profil ringkas (peta lama)', tb);
        }] : null,
        ['Sumber', function (b) { b.appendChild(h('ul', { 'class': 'src' }, (n.refs || []).map(srcLine))); if (!(n.refs || []).length) b.appendChild(h('p', { text: 'Belum ada sumber tertaut.' })); }]
      ].filter(Boolean)
    }, from);
  }

  /* ---------- lab ---------- */
  var LAB = { mode: 'asli', noise: 0, auto: true, th: 128, edge: 22, k: 4 };
  var MODES = [['asli', 'Asli'], ['ambang', 'Ambang (Otsu)'], ['tepi', 'Tepi (Sobel)'], ['klaster', 'Klaster (K-Means)'], ['semantic', 'Semantic'], ['instance', 'Instance'], ['panoptic', 'Panoptic']];
  var MODE_NODE = { ambang: 'thr', tepi: 'edge', klaster: 'clu', semantic: 'cnn', instance: 'inst', panoptic: 'inst' };
  function drawLab() {
    var r = AtlasLab.render(LAB, $('#lab-cv'));
    $('#lab-note').textContent = r.notes;
    var lg = clear($('#lab-legend')); r.legend.forEach(function (x) { lg.appendChild(h('li', {}, [h('i', { cs: { background: x[1] } }), x[0]])); });
    var more = $('#lab-more'); more.hidden = !MODE_NODE[LAB.mode];
  }
  function buildCtrls() {
    var c = clear($('#ctrls'));
    function slider(label, key, min, max, step) {
      var out = h('output', { text: String(LAB[key]) }), inp = h('input', { type: 'range', min: min, max: max, step: step, value: LAB[key] });
      inp.addEventListener('input', function () { LAB[key] = +inp.value; out.textContent = inp.value; schedule(); });
      return h('label', {}, [h('span', { 'class': 'row' }, [label, out]), inp]);
    }
    c.appendChild(slider('Noise pada citra', 'noise', 0, 60, 2));
    if (LAB.mode === 'ambang') {
      var cb = h('input', { type: 'checkbox' }); cb.checked = LAB.auto; cb.addEventListener('change', function () { LAB.auto = cb.checked; schedule(); });
      c.appendChild(h('label', { 'class': 'chk' }, [cb, 'Pilih ambang otomatis (Otsu)'])); c.appendChild(slider('Ambang manual', 'th', 0, 255, 1));
    }
    if (LAB.mode === 'tepi') c.appendChild(slider('Sensitivitas tepi (%) — makin kecil makin banyak tepi', 'edge', 3, 60, 1));
    if (LAB.mode === 'klaster') c.appendChild(slider('Jumlah klaster K', 'k', 2, 6, 1));
  }
  var raf = 0; function schedule() { cancelAnimationFrame(raf); raf = requestAnimationFrame(drawLab); }
  function buildLab() {
    AtlasLab.init();
    var m = clear($('#modes'));
    MODES.forEach(function (x) {
      var b = h('button', { type: 'button', role: 'tab', text: x[1], 'aria-selected': x[0] === LAB.mode ? 'true' : 'false' });
      b.addEventListener('click', function () { LAB.mode = x[0]; Array.prototype.forEach.call(m.children, function (c) { c.setAttribute('aria-selected', c === b ? 'true' : 'false'); }); buildCtrls(); drawLab(); });
      m.appendChild(b);
    });
    $('#lab-more').addEventListener('click', function () { openNode(MODE_NODE[LAB.mode], $('#lab-more')); });
    buildCtrls(); drawLab();
  }
  /* hero: tampilan 3D isometrik exploded-view (otomatis slow-motion + responsif terhadap scroll, tanpa penggeser) */
  var heroLayers = [], curExp = 0, targetExp = 0, pulseT = 0, heroRaf = 0, scrollActiveUntil = 0;
  var LAYER_META = [
    { mode: 'asli', rim: '#7e6f89', title: '1 · Citra Asli (Piksel RGB)', sub: 'Masukan mentah' },
    { mode: 'tepi', rim: '#ff7600', title: '2 · Gradien & Garis Tepi', sub: 'Era 1–2 (Sobel / Kontur)' },
    { mode: 'klaster', rim: '#2a78d6', title: '3 · Klaster & Wilayah', sub: 'Era 3–4 (K-Means / SLIC)' },
    { mode: 'semantic', rim: '#ffcc00', title: '4 · Atensi & Kelas Semantik', sub: 'Era 5–6 (CNN / Transformer)' },
    { mode: 'panoptic', rim: '#e87ba4', title: '5 · Panoptic & Prompt SAM', sub: 'Era 7 (Foundation Model)' }
  ];
  function buildHeroLayers() {
    heroLayers = LAYER_META.map(function (m) {
      var c = document.createElement('canvas'); c.width = 320; c.height = 200;
      AtlasLab.render({ mode: m.mode, noise: 0, auto: true, th: 128, edge: 20, k: 4 }, c);
      var x = c.getContext('2d');
      if (m.mode === 'semantic') {
        x.strokeStyle = 'rgba(255, 190, 0, 0.55)'; x.lineWidth = 1.2;
        for (var gx = 40; gx < 320; gx += 40) { x.beginPath(); x.moveTo(gx, 0); x.lineTo(gx, 200); x.stroke(); }
        for (var gy = 40; gy < 200; gy += 40) { x.beginPath(); x.moveTo(0, gy); x.lineTo(320, gy); x.stroke(); }
        x.strokeStyle = '#ff7600'; x.lineWidth = 2;
        [[92, 148, 208, 162], [92, 148, 289, 100], [92, 148, 160, 170]].forEach(function (ln) {
          x.beginPath(); x.moveTo(ln[0], ln[1]); x.lineTo(ln[2], ln[3]); x.stroke();
        });
      }
      if (m.mode === 'panoptic') {
        x.strokeStyle = '#ffcc00'; x.lineWidth = 2.2;
        x.strokeRect(50, 132, 86, 34);
        x.beginPath(); x.arc(208, 162, 10, 0, Math.PI * 2); x.stroke();
        x.fillStyle = '#ff7600'; x.beginPath(); x.arc(208, 162, 4, 0, Math.PI * 2); x.fill();
      }
      return c;
    });
  }
  function isoPt(u, v, yOff) {
    var ox = 52, oy = 398 - yOff;
    return [ox + 0.68 * u + 0.48 * v, oy - 0.24 * u + 0.31 * v];
  }
  function heroDraw() {
    var cv = $('#hero-cv'); if (!cv || !heroLayers.length) return;
    var ctx = cv.getContext('2d'), W = cv.width, H = cv.height;
    ctx.clearRect(0, 0, W, H);
    var dark = document.documentElement.getAttribute('data-theme') ? document.documentElement.getAttribute('data-theme') === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    var textCol = dark ? '#f6eef9' : '#1d0b26', subCol = dark ? '#b8a3c4' : '#5a4a66';
    var e = curExp;
    var baseStart = 32 + (1 - e) * 120;
    var stepY = 4 + e * 68;

    /* pancaran ambient glow oranye-ungu yang menyatu mulus dengan latar */
    var grd = ctx.createRadialGradient(230, 250, 10, 230, 250, 220);
    grd.addColorStop(0, dark ? 'rgba(255,118,0,0.18)' : 'rgba(255,150,0,0.14)');
    grd.addColorStop(0.55, dark ? 'rgba(102,0,102,0.12)' : 'rgba(102,0,102,0.06)');
    grd.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grd; ctx.fillRect(0, 0, W, H);

    for (var i = 0; i < heroLayers.length; i++) {
      var yOff = baseStart + i * stepY;
      var ox = 52, oy = 398 - yOff;
      var meta = LAYER_META[i];

      ctx.save();
      ctx.setTransform(0.68, -0.24, 0.48, 0.31, ox, oy + 6);
      ctx.fillStyle = dark ? 'rgba(0,0,0,0.38)' : 'rgba(29,11,38,0.14)';
      ctx.fillRect(0, 0, 320, 200);
      ctx.restore();

      ctx.save();
      ctx.setTransform(0.68, -0.24, 0.48, 0.31, ox, oy);
      ctx.globalAlpha = i === 0 || e < 0.08 ? 0.98 : 0.88;
      ctx.drawImage(heroLayers[i], 0, 0);

      var shineX = ((pulseT * 1.6 + i * 40) % 480) - 80;
      var lg = ctx.createLinearGradient(shineX - 50, 0, shineX + 50, 200);
      lg.addColorStop(0, 'rgba(255,255,255,0)');
      lg.addColorStop(0.5, e < 0.2 ? 'rgba(255,204,0,0.32)' : 'rgba(255,150,40,0.2)');
      lg.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = lg; ctx.fillRect(0, 0, 320, 200);

      ctx.strokeStyle = meta.rim;
      ctx.lineWidth = e > 0.15 ? 3.2 : 2;
      ctx.strokeRect(0, 0, 320, 200);
      ctx.restore();

      if (e > 0.12 && i > 0) {
        var prevOff = baseStart + (i - 1) * stepY;
        [[92, 148], [208, 162], [289, 100]].forEach(function (pt) {
          var p0 = isoPt(pt[0], pt[1], prevOff), p1 = isoPt(pt[0], pt[1], yOff);
          ctx.save();
          ctx.strokeStyle = 'rgba(255, 118, 0, ' + (0.45 * e).toFixed(2) + ')';
          ctx.setLineDash([3, 3]); ctx.lineWidth = 1.3;
          ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.stroke();
          ctx.restore();
        });
      }

      if (e > 0.22) {
        var rightEdge = isoPt(320, 115, yOff);
        var lx = 374, ly = rightEdge[1];
        ctx.save();
        ctx.globalAlpha = Math.min(1, (e - 0.22) / 0.45);
        ctx.strokeStyle = meta.rim; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(rightEdge[0] - 4, rightEdge[1]); ctx.lineTo(lx - 6, ly); ctx.stroke();
        ctx.fillStyle = meta.rim; ctx.beginPath(); ctx.arc(lx - 6, ly, 3, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = textCol; ctx.font = '700 11.5px Inter, system-ui, sans-serif';
        ctx.fillText(meta.title, lx, ly - 2);
        ctx.fillStyle = subCol; ctx.font = '500 10px Inter, system-ui, sans-serif';
        ctx.fillText(meta.sub, lx, ly + 11);
        ctx.restore();
      }
    }
  }
  function heroLoop(now) {
    if (!document.hidden) {
      pulseT = (pulseT + 1) % 2400;
      if ((now || 0) > scrollActiveUntil) {
        /* siklus slow-motion otomatis: utuh -> membelah halus -> melayang -> menyatu kembali */
        var phase = (pulseT % 420) / 420;
        var wave = 0.5 - 0.5 * Math.cos(phase * Math.PI * 2);
        targetExp = Math.max(0, Math.min(1, (wave - 0.08) / 0.78));
      }
      curExp += (targetExp - curExp) * 0.08;
      heroDraw();
    }
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      heroRaf = requestAnimationFrame(heroLoop);
    }
  }
  function heroStart() {
    buildHeroLayers();
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      curExp = 0.85;
      heroDraw();
      return;
    }
    window.addEventListener('scroll', function () {
      if (window.scrollY <= 520) {
        scrollActiveUntil = performance.now() + 1800;
        var p = Math.max(0, Math.min(1, window.scrollY / 420));
        targetExp = Math.sin(p * Math.PI);
      }
    }, { passive: true });
    heroRaf = requestAnimationFrame(heroLoop);
  }

  /* ---------- sejarah ---------- */
  function buildEras() {
    var ol = clear($('#eras'));
    D.ERAS.forEach(function (e, i) {
      var items = [];
      METHODS.forEach(function (n) { n.algos.forEach(function (a, j) { if (a[1] >= e.a && a[1] < e.b) items.push([n.id + ':' + j, a[0] + ' ' + a[1]]); }); });
      var chips = h('div', { 'class': 'chips' }, items.slice(0, 9).map(function (x) { return chipBtn(x[0], x[1]); }));
      ol.appendChild(h('li', { 'class': 'era reveal', cs: { '--ec': 'var(--c' + (i + 1) + ')' } }, [
        h('div', { 'class': 'yr', text: e.a + '–' + Math.min(e.b, 2026) }), h('h3', { text: e.n.replace(/^\d+\.\s*/, '') }),
        h('dl', {}, [h('dt', { text: 'Pertanyaan' }), h('dd', { text: e.q }), h('dt', { text: 'Jawaban' }), h('dd', { text: e.r }), h('dt', { text: 'Keterbatasan' }), h('dd', { text: e.g })]), chips]));
    });
  }

  /* ---------- sunburst ---------- */
  var sel = null, hidden = {}, sunEls = {};
  function arcPath(cx, cy, r0, r1, a0, a1) {
    var large = a1 - a0 > Math.PI ? 1 : 0, p = function (r, a) { return (cx + r * Math.cos(a)).toFixed(2) + ' ' + (cy + r * Math.sin(a)).toFixed(2); };
    return 'M' + p(r0, a0) + ' L' + p(r1, a0) + ' A' + r1 + ' ' + r1 + ' 0 ' + large + ' 1 ' + p(r1, a1) + ' L' + p(r0, a1) + ' A' + r0 + ' ' + r0 + ' 0 ' + large + ' 0 ' + p(r0, a0) + 'Z';
  }
  function cut(s, n) { s = s.replace(/\s*\(.*$/, ''); return s.length > n ? s.slice(0, n - 1) + '…' : s; }
  function setCenter(id) {
    var c = clear($('#sun-center'));
    if (!id) { c.appendChild(h('strong', { text: 'Segmentasi citra' })); c.appendChild(h('span', { text: METHODS.length + ' keluarga metode' })); return; }
    var n = byId[id]; c.appendChild(h('strong', { text: n.l })); c.appendChild(h('span', { text: n.per || 'kelompok' }));
  }
  function buildSun() {
    var svg = clear($('#sun')), cx = 380, cy = 380, total = METHODS.length, gap = 0.012, a = -Math.PI / 2;
    svg.setAttribute('viewBox', '20 20 720 720');
    sunEls = {};
    GROUPS.forEach(function (g) {
      var span = 2 * Math.PI * g.kids.length / total, a0 = a, a1 = a + span, gn = D.G[g.id].c;
      var pg = h('path', { 'class': 'arc g', d: arcPath(cx, cy, 106, 194, a0 + gap, a1 - gap), tabindex: '0', role: 'button', 'aria-label': 'Kelompok ' + g.l, cs: { '--ac': 'var(--c' + gn + ')' } }, [h('title', { text: g.l }, [], true)], true);
      pg.addEventListener('click', function () { select(g.id, pg); }); pg.addEventListener('mouseenter', function () { setCenter(g.id); }); pg.addEventListener('mouseleave', function () { setCenter(sel); });
      pg.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(g.id, pg); } });
      svg.appendChild(pg); sunEls[g.id] = { el: pg, g: g.id };
      label(svg, SHORT[g.id], cx, cy, 150, (a0 + a1) / 2, 'g');
      var step = (a1 - a0) / g.kids.length;
      g.kids.forEach(function (k, j) {
        var m0 = a0 + step * j, m1 = m0 + step, n = byId[k];
        var pm = h('path', { 'class': 'arc m', d: arcPath(cx, cy, 198, 352, m0 + gap, m1 - gap), tabindex: '0', role: 'button', 'aria-label': n.l, cs: { '--ac': 'var(--c' + gn + ')' } }, [h('title', { text: n.l + ' · ' + n.per }, [], true)], true);
        pm.addEventListener('click', function () { select(k, pm); }); pm.addEventListener('mouseenter', function () { setCenter(k); }); pm.addEventListener('mouseleave', function () { setCenter(sel); });
        pm.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(k, pm); } });
        svg.appendChild(pm); sunEls[k] = { el: pm, g: g.id };
        label(svg, n.l, cx, cy, 275, (m0 + m1) / 2, 'm');
      });
      a = a1;
    });
    applyDim(); setCenter(sel);
  }
  function splitLines(s, maxLen) {
    s = s.replace(/\s*\(.*$/, '').trim();
    if (s.length <= maxLen) return [s];
    var words = s.split(/\s+/);
    if (words.length === 1 && s.indexOf('-') > 0) {
      var hp = s.indexOf('-');
      return [s.slice(0, hp + 1), s.slice(hp + 1)];
    }
    if (words.length === 1) return [s.slice(0, maxLen - 1) + '…'];
    var l1 = '', l2 = '';
    for (var i = 0; i < words.length; i++) {
      var next = l1 ? l1 + ' ' + words[i] : words[i];
      if ((next.length <= maxLen && i < words.length - 1) || !l1) l1 = next;
      else { l2 = words.slice(i).join(' '); break; }
    }
    if (l1.length > maxLen) l1 = l1.slice(0, maxLen - 1) + '…';
    if (l2.length > maxLen) l2 = l2.slice(0, maxLen - 1) + '…';
    return l2 ? [l1, l2] : [l1];
  }
  function label(svg, text, cx, cy, r, ang, cls) {
    var deg = ang * 180 / Math.PI, flip = Math.cos(ang) < 0;
    var lines = cls === 'g' ? splitLines(text, 8) : splitLines(text, 16);
    var t = h('text', { 'class': cls, transform: 'translate(' + cx + ' ' + cy + ') rotate(' + (flip ? deg + 180 : deg) + ') translate(' + (flip ? -r : r) + ' 0)', 'text-anchor': 'middle', 'dominant-baseline': 'central' }, [], true);
    if (lines.length === 1) {
      t.textContent = lines[0];
    } else {
      t.appendChild(h('tspan', { x: '0', dy: '-0.48em', text: lines[0] }, [], true));
      t.appendChild(h('tspan', { x: '0', dy: '1.05em', text: lines[1] }, [], true));
    }
    svg.appendChild(t);
  }
  function select(id, from) { sel = id; Object.keys(sunEls).forEach(function (k) { sunEls[k].el.classList.toggle('sel', k === id); }); setCenter(id); openNode(id, from); }
  function applyDim() { var any = Object.keys(hidden).some(function (k) { return hidden[k]; }), on = {}; Object.keys(hidden).forEach(function (k) { if (hidden[k]) on[k] = 1; }); Object.keys(sunEls).forEach(function (k) { sunEls[k].el.classList.toggle('dim', any && !on[sunEls[k].g]); }); }
  function buildTaxTools() {
    var chips = clear($('#chips'));
    GROUPS.forEach(function (g) {
      var b = h('button', { type: 'button', 'aria-pressed': 'false', cs: { '--cc': 'var(--c' + D.G[g.id].c + ')' } }, [h('span', { 'class': 'chip-dot' }), SHORT[g.id]]);
      b.addEventListener('click', function () { hidden[g.id] = !hidden[g.id]; b.setAttribute('aria-pressed', hidden[g.id] ? 'true' : 'false'); applyDim(); }); chips.appendChild(b);
    });
    $('#q').addEventListener('input', function (e) {
      var r = clear($('#qres')), q = e.target.value.trim().toLowerCase(); if (q.length < 2) return;
      var hits = [];
      D.N.forEach(function (n) { if (n.id !== 'root' && n.l.toLowerCase().indexOf(q) >= 0) hits.push([n.id, n.l]); });
      Object.keys(algo).forEach(function (k) { if (algo[k].l.toLowerCase().indexOf(q) >= 0) hits.push([k, algo[k].l + ' (' + algo[k].y + ')']); });
      if (!hits.length) r.appendChild(h('span', { 'class': 'muted', text: 'Tidak ada hasil.' }));
      hits.slice(0, 10).forEach(function (x) { var b = h('button', { type: 'button', text: x[1] }); b.addEventListener('click', function () { var t = algo[x[0]] ? algo[x[0]].p : x[0]; sel = t; if (sunEls[t]) { Object.keys(sunEls).forEach(function (k) { sunEls[k].el.classList.toggle('sel', k === t); }); } setCenter(t); openNode(x[0], b); }); r.appendChild(b); });
    });
    var box = clear($('#tax-list')), tb = h('table', {}, [h('thead', {}, [h('tr', {}, [h('th', { text: 'Keluarga metode' }), h('th', { text: 'Kelompok' }), h('th', { text: 'Periode' }), h('th', { text: 'Ide' })])])]), body = h('tbody');
    METHODS.forEach(function (n) { var b = h('button', { type: 'button', text: n.l }); b.addEventListener('click', function () { openNode(n.id, b); }); body.appendChild(h('tr', {}, [h('td', {}, [b]), h('td', { text: SHORT[n.g] }), h('td', { text: n.per }), h('td', { text: n.idea })])); });
    tb.appendChild(body); box.appendChild(tb);
  }

  /* ---------- pembanding taksonomi dari literatur ---------- */
  function buildRef() {
    var box = clear($('#reftax')); if (!D.REFTAX) return;
    D.REFTAX.forEach(function (x, i) {
      var s = D.S[x.id] || {};
      var btn = h('button', { type: 'button', 'class': 'btn small', text: 'Lihat sumber' });
      btn.addEventListener('click', function () { openDrawer({ title: s.t ? s.t.split(',')[0] : x.id, sub: s.v || '', tag: 'Sumber', tabs: [['Sumber', function (b) { b.appendChild(h('ul', { 'class': 'src' }, [srcLine(x.id)])); }]] }, btn); });
      box.appendChild(h('article', { 'class': 'ref reveal', cs: { '--ec': 'var(--c' + (i + 1) + ')' } }, [
        h('div', { 'class': 'ref-top' }, [h('span', { 'class': 'pill', text: x.fig }), h('span', { 'class': 'ref-id', text: x.id })]),
        h('h3', { text: x.judul }), h('p', { 'class': 'sumbu', text: x.sumbu }),
        h('h4', { text: 'Isi' }), ul(x.isi),
        h('h4', { text: 'Keterbatasan' }), h('p', { text: x.batas }),
        h('h4', { text: 'Pelajaran untuk taksonomi kita' }), h('p', { 'class': 'lesson', text: x.pelajaran }), btn]));
    });
  }

  /* ---------- perbandingan, linimasa, implikasi (dari peta lama) ---------- */
  function buildCmp() {
    var box = clear($('#cmp')); if (!D.OLDF) return;
    var cols = ['Keluarga', 'Periode', 'Butuh label', 'Paradigma', 'Input', 'Asumsi', 'Kekuatan', 'Kelemahan', 'Komputasi', 'Baseline?', 'Contoh'];
    var tb = h('table', { 'class': 'cmpt' }, [h('thead', {}, [h('tr', {}, cols.map(function (c) { return h('th', { scope: 'col', text: c }); }))])]), body = h('tbody');
    Object.keys(D.OLDF).forEach(function (id) {
      var o = D.OLDF[id], b = h('button', { type: 'button', text: byId[id] ? byId[id].l : o.lama }); b.addEventListener('click', function () { openNode(id, b); });
      body.appendChild(h('tr', {}, [h('th', { scope: 'row' }, [b]), h('td', { text: o.periode || '' }), h('td', { text: (o.f1 || [])[0] || '' }), h('td', { text: o.paradigma || '' }), h('td', { text: o.input || '' }), h('td', { text: o.asumsi || '' }), h('td', { text: o.kelebihan || '' }), h('td', { text: o.kelemahan || '' }), h('td', { text: (o.f1 || [])[4] || '' }), h('td', { text: o.baseline || '' }), h('td', { text: o.contoh || '' })]));
    });
    tb.appendChild(body); box.appendChild(tb);
  }
  function buildTL() {
    var box = clear($('#tl')); if (!D.TL) return;
    var tb = h('table', { 'class': 'cmpt' }, [h('thead', {}, [h('tr', {}, ['Babak', 'Tahun', 'Metode', 'Pengusul / sumber', 'Gagasan'].map(function (c) { return h('th', { scope: 'col', text: c }); }))])]), body = h('tbody');
    D.TL.forEach(function (r) { body.appendChild(h('tr', {}, [h('td', { text: String(r[0]) }), h('td', { text: r[1] }), h('th', { scope: 'row', text: r[2] }), h('td', { text: r[3] }), h('td', { text: r[4] })])); });
    tb.appendChild(body); box.appendChild(tb);
  }
  function buildImp() {
    var box = clear($('#imp')); if (!D.IMP) return;
    box.appendChild(h('h3', { text: 'Dari peta lama: celah, tangga novelty, dan cara menempatkan metode [Dugaan]' }));
    box.appendChild(h('div', { 'class': 'imp-g' }, [
      h('div', {}, [h('h4', { text: 'Enam celah' })].concat(D.IMP.gaps.map(function (g) { return h('p', {}, [h('b', { text: g[0] + '. ' }), document.createTextNode(g[1] + ' '), h('i', { text: g[2] })]); }))),
      h('div', {}, [h('h4', { text: 'Tangga novelty (dari ringan ke kuat)' }), h('ol', {}, D.IMP.novelty.map(function (n) { return h('li', {}, [h('b', { text: n[0] + ': ' }), document.createTextNode(n[1])]); }))]),
      h('div', {}, [h('h4', { text: 'Menempatkan metode baru' }), h('ul', {}, D.IMP.pos.map(function (p) { return h('li', { text: p }); }))])]));
  }

  /* ---------- glosarium (dari peta lama) ---------- */
  function buildGlos() {
    var d = clear($('#glos')); (D.GLOS || []).forEach(function (g) { d.appendChild(h('div', {}, [h('dt', { text: g.t }), h('dd', { text: g.d }), g.c ? h('dd', { 'class': 'ex', text: 'Contoh: ' + g.c }) : null])); });
  }

  /* ---------- peluang ---------- */
  function buildOpp() {
    var t = clear($('#mx')), hr = h('tr', {}, [h('th', { 'class': 'r', text: 'Keluarga \\ Tantangan' })]);
    D.COLS.forEach(function (c) { hr.appendChild(h('th', { scope: 'col', text: c.n })); }); t.appendChild(h('thead', {}, [hr]));
    var body = h('tbody');
    D.ROWS.forEach(function (r) {
      var tr = h('tr', {}, [h('th', { 'class': 'r', scope: 'row', text: r.n })]);
      D.COLS.forEach(function (c) {
        var list = r.cells[c.id] || [], n = list.length, key = r.id + '|' + c.id, hy = D.CELLH[key];
        var b = h('button', { type: 'button', 'class': 'h' + Math.min(n, 3) + (hy ? ' star' : ''), 'aria-label': r.n + ', ' + c.n + ', ' + n + ' sumber' + (hy ? ', ada hipotesis ' + hy : ''), text: String(n) });
        b.addEventListener('click', function () {
          openDrawer({
            title: r.n + ' × ' + c.n, sub: n + ' sumber tertaut di repo', tag: 'Peluang', tabs: [['Isi sel', function (bd) {
              if (!n) bd.appendChild(h('p', { text: 'Belum dipetakan di repo ini. Ini bukan bukti bahwa topiknya belum diteliti.' }));
              else bd.appendChild(h('ul', { 'class': 'src' }, list.map(srcLine)));
              bd.appendChild(h('p', { 'class': 'muted', text: 'Penautan sumber ke sel adalah [Interpretasi] dari judul/abstrak, bukan bukti paper membahas tantangan itu.' }));
              var hh = D.H.filter(function (x) { return x.id === hy; })[0]; if (hh) { bd.appendChild(h('h4', { text: 'Hipotesis terkait [Dugaan]' })); bd.appendChild(h('p', {}, [h('strong', { text: hh.id + '. ' + hh.t }), ' — ' + hh.klaim])); }
            }]]
          }, b);
        });
        tr.appendChild(h('td', {}, [b]));
      });
      body.appendChild(tr);
    });
    t.appendChild(body);
    var hy = clear($('#hyps'));
    D.H.forEach(function (x) {
      var dl = h('dl', {}, [h('dt', { text: 'Dasar' }), h('dd', { text: x.dasar }), h('dt', { text: 'Mungkin disanggah oleh' }), h('dd', { text: x.sanggah }), h('dt', { text: 'Kedalaman baca' }), h('dd', { text: x.baca }), h('dt', { text: 'Uji berikutnya' }), h('dd', { text: x.uji })]);
      hy.appendChild(h('article', { 'class': 'hyp reveal' }, [h('span', { 'class': 'id', text: x.id }), h('h3', { text: x.t }), h('span', { 'class': 'tag', text: '[Dugaan]' }), h('p', { text: x.klaim }), h('details', {}, [h('summary', { text: 'Lima kolom pemeriksaan' }), dl]), h('div', { 'class': 'chips' }, x.nodes.map(function (id) { return chipBtn(id); }))]));
    });
    buildFrontier();
  }

  var FR_KEY = 'atlas_frontier_v1';
  function getLocalFrontier() {
    try { return JSON.parse(localStorage.getItem(FR_KEY) || '[]'); } catch (e) { return []; }
  }
  function setLocalFrontier(list) {
    try { localStorage.setItem(FR_KEY, JSON.stringify(list)); } catch (e) { }
  }
  function renderFrontierCards() {
    var box = clear($('#frontier')); if (!box) return;
    var colMap = {}; D.COLS.forEach(function (c) { colMap[c.id] = c.n; });
    var all = (D.FRONTIER || []).concat(getLocalFrontier());
    all.forEach(function (item) {
      var tags = (item.cols || []).map(function (cid) { return colMap[cid] || cid; }).concat(item.hyps || []);
      var card = h('article', { 'class': 'hyp' }, [
        h('span', { 'class': 'id', text: item.status + (item.local ? ' · Lokal' : '') }),
        h('h3', { text: item.judul }),
        h('p', { text: item.ringkas }),
        h('p', {}, [h('strong', { text: 'Peluang: ' }), item.peluang]),
        tags.length ? h('p', { 'class': 'muted', text: 'Sumbu & hipotesis: ' + tags.join(' · ') }) : null,
        item.nodes && item.nodes.length ? h('div', { 'class': 'chips' }, item.nodes.map(function (id) { return chipBtn(id); })) : null
      ]);
      if (item.local) {
        var del = h('button', { type: 'button', 'class': 'btn small', text: 'Hapus catatan lokal' });
        del.addEventListener('click', function () {
          setLocalFrontier(getLocalFrontier().filter(function (x) { return x.id !== item.id; }));
          renderFrontierCards();
        });
        card.appendChild(del);
      }
      box.appendChild(card);
    });
  }
  function buildFrontier() {
    renderFrontierCards();
    var form = $('#frontier-form'); if (!form || form.dataset.bound) return;
    form.dataset.bound = '1';
    var nSel = $('#fr-nodes'), cSel = $('#fr-cols');
    Object.keys(byId).forEach(function (id) {
      var n = byId[id]; if (n.p && n.p !== 'root') nSel.appendChild(h('option', { value: id, text: n.l + ' (' + id + ')' }));
    });
    D.COLS.forEach(function (c) { cSel.appendChild(h('option', { value: c.id, text: c.n })); });
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var judul = $('#fr-judul').value.trim(), ringkas = $('#fr-ringkas').value.trim(), peluang = $('#fr-peluang').value.trim();
      if (!judul || !ringkas || !peluang) return;
      var nodes = Array.prototype.slice.call(nSel.selectedOptions).map(function (o) { return o.value; });
      var cols = Array.prototype.slice.call(cSel.selectedOptions).map(function (o) { return o.value; });
      var list = getLocalFrontier();
      list.push({ id: 'fr-' + Date.now(), judul: judul, status: $('#fr-status').value, ringkas: ringkas, peluang: peluang, nodes: nodes, cols: cols, local: true });
      setLocalFrontier(list);
      form.reset();
      renderFrontierCards();
      $('#fr-msg').textContent = 'Tersimpan di browser. Gunakan Ekspor JSON untuk menyalin ke data.js.';
    });
    $('#fr-export').addEventListener('click', function () {
      var data = JSON.stringify(getLocalFrontier(), null, 2);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(data).then(function () { $('#fr-msg').textContent = 'JSON catatan lokal disalin ke clipboard.'; }, function () { $('#fr-msg').textContent = data; });
      } else { $('#fr-msg').textContent = data; }
    });
  }

  /* ---------- sumber ---------- */
  var sf = 'all', sq = '';
  function buildSrc() {
    if (!$('#srcs')) return;
    var f = clear($('#sf')), labels = [['all', 'Semua'], ['v', 'Metadata cocok'], ['r', 'Register repo'], ['u', 'Belum diverifikasi']];
    labels.forEach(function (x) { var b = h('button', { type: 'button', 'aria-pressed': x[0] === sf ? 'true' : 'false', text: x[1] }); b.addEventListener('click', function () { sf = x[0]; Array.prototype.forEach.call(f.children, function (c) { c.setAttribute('aria-pressed', c === b ? 'true' : 'false'); }); listSrc(); }); f.appendChild(b); });
    $('#sq').addEventListener('input', function (e) { sq = e.target.value.trim().toLowerCase(); listSrc(); });
    listSrc();
    var c = clear($('#corr')); D.CORR.forEach(function (t) { c.appendChild(h('li', { text: t })); });
  }
  function listSrc() {
    var l = clear($('#srcs'));
    Object.keys(D.S).filter(function (k) { var s = D.S[k]; return (sf === 'all' || s.s === sf) && (!sq || (k + ' ' + s.t + ' ' + s.v).toLowerCase().indexOf(sq) >= 0); }).forEach(function (k) { l.appendChild(srcLine(k)); });
    if (!l.firstChild) l.appendChild(h('li', { text: 'Tidak ada sumber yang cocok.' }));
  }

  /* ---------- reveal & nav ---------- */
  function observe() {
    var els = document.querySelectorAll('.reveal');
    var all = function () { els.forEach(function (e) { e.classList.add('in'); }); };
    setTimeout(all, 1800); /* jaring pengaman: konten tidak boleh tetap tersembunyi */
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) { all(); return; }
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: 0.08 });
    els.forEach(function (e) { io.observe(e); });
    var links = document.querySelectorAll('.nav nav a'), map = {}; links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var io2 = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting && map[e.target.id]) { links.forEach(function (a) { a.classList.remove('on'); }); map[e.target.id].classList.add('on'); } }); }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) io2.observe(s); });
  }
  function redrawAll() { drawLab(); buildHeroLayers(); heroDraw(); }
  /* tema tidak mengubah SVG pohon: warna lewat variabel CSS */

  function openSrc(k, from) { var s = D.S[k] || {}; openDrawer({ title: s.t ? s.t.split(',')[0] : k, sub: s.v || '', tag: 'Sumber', tabs: [['Sumber', function (b) { b.appendChild(h('ul', { 'class': 'src' }, [srcLine(k)])); }]] }, from); }
  buildLab(); heroStart(); buildEras(); buildTaxTools(); buildSun();
  if (window.AtlasPohon) AtlasPohon.init({ D: D, h: h, clear: clear, $: $, byId: byId, SHORT: SHORT, openNode: openNode, openSrc: openSrc, srcLine: srcLine });
  buildCmp(); buildTL(); buildImp(); buildGlos(); buildRef(); buildOpp(); buildSrc(); observe();
  window.addEventListener('load', function () { setTimeout(function () { document.documentElement.classList.add('ready'); }, 400); });
  var dl = /[#&]n=([\w:]+)/.exec(location.hash); /* tautan langsung: index.html#n=cnn */
  if (dl && (byId[dl[1]] || algo[dl[1]])) openNode(dl[1], null);
  var lm = /[#&]lab=(\w+)/.exec(location.hash); /* index.html#lab=klaster */
  if (lm) { var mb = Array.prototype.filter.call($('#modes').children, function (b, i) { return MODES[i][0] === lm[1]; })[0]; if (mb) mb.click(); }
})();
