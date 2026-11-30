/* Atlas Segmentasi: pohon, mind map, dan pohon semantik. Semua teks lewat textContent.
   Dipanggil dari atlas.js: AtlasPohon.init({D, h, clear, $, openNode, srcLine, SHORT, byId}) */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  var ROW = 27, PADY = 22;

  /* Pohon semantik: cara survei membagi segmentasi semantik (deep learning), ditautkan ke keluarga di peta kita.
     maps = id keluarga di peta; gap = kategori survei yang belum punya padanan [Interpretasi]. */
  var SEM = {
    k: 's-root', l: 'Segmentasi semantik (deep learning)', c: 'var(--ink)', def: true, kids: [
      { k: 's-a', l: 'Menurut arsitektur · Minaee 2021', src: 'R1', def: true, kids: [
        { k: 's-a1', l: 'Fully convolutional pixel-labeling', def: true, maps: ['cnn'] },
        { k: 's-a2', l: 'Encoder-decoder', def: true, maps: ['unet'] },
        { k: 's-a3', l: 'Multi-scale & berbasis piramid', def: true, maps: ['cnn'] },
        { k: 's-a4', l: 'Visual attention', def: true, maps: ['trf', 'hyb'] },
        { k: 's-a5', l: 'Recurrent networks', def: true, gap: true },
        { k: 's-a6', l: 'Generative adversarial', def: true, gap: true }] },
      { k: 's-b', l: 'Menurut era · Ulku & Akagündüz 2022', src: 'ULKU', def: true, kids: [
        { k: 's-b1', l: 'Pra & awal deep learning', def: true, gap: true },
        { k: 's-b2', l: 'Era fully convolutional', def: true, maps: ['cnn'] },
        { k: 's-b3', l: 'Era pasca-FCN', def: true, maps: ['unet', 'trf', 'hyb', 'mam'] }] },
      { k: 's-c', l: 'Menurut desain · Cărunta 2025 [Dugaan]', src: 'CARU', def: true, kids: [
        { k: 's-c1', l: 'Encoder-decoder', def: true, maps: ['unet'] },
        { k: 's-c2', l: 'Cabang multi-resolusi', def: true, maps: ['cnn'] },
        { k: 's-c3', l: 'Encoder dua jalur', def: true, gap: true },
        { k: 's-c4', l: 'Berbasis atensi', def: true, maps: ['trf'] },
        { k: 's-c5', l: 'Berbasis piramid', def: true, maps: ['cnn'] }] },
      { k: 's-d', l: 'Melampaui semantik · peta kita', def: true, kids: [
        { k: 's-d1', l: 'Instance & panoptic', def: true, maps: ['inst'] },
        { k: 's-d2', l: 'Promptable / foundation', def: true, maps: ['sam', 'sam2', 'gdsam'] }] }
    ]
  };

  function init(X) {
    var D = X.D, h = X.h, clear = X.clear, $ = X.$, byId = X.byId, SHORT = X.SHORT;
    var GROUPS = D.N.filter(function (n) { return /^g\d$/.test(n.id); });
    var svgEl = function (tag, attrs, kids) { return h(tag, attrs, kids, true); };
    function colOf(id) { var n = byId[id]; var g = n && (n.g || n.id); return g && D.G[g] ? 'var(--c' + D.G[g].c + ')' : 'var(--ink)'; }
    function cut(s, n) { s = s.replace(/\s*\(.*$/, ''); return s.length > n ? s.slice(0, n - 1) + '…' : s; }

    /* ---- pohon umum dari D.N ---- */
    function buildMain() {
      var root = { k: 'root', l: 'Segmentasi citra', c: 'var(--ink)', def: true, kids: [] };
      GROUPS.forEach(function (g) {
        var gn = { k: g.id, l: SHORT[g.id] + ' · ' + g.l, c: colOf(g.id), def: true, openId: g.id, kids: [] };
        g.kids.forEach(function (mid) {
          var m = byId[mid], mn = { k: mid, l: m.l, c: colOf(mid), def: false, openId: mid, kids: [] };
          (m.algos || []).forEach(function (a, i) { mn.kids.push({ k: mid + ':' + i, l: a[0] + ' (' + a[1] + ')', c: colOf(mid), openId: mid + ':' + i }); });
          gn.kids.push(mn);
        });
        root.kids.push(gn);
      });
      return root;
    }

    /* ---- pohon semantik: kaitkan padanan ke keluarga di peta ---- */
    function buildSem() {
      function conv(n, col) {
        var c = n.c || col;
        var o = { k: n.k, l: n.l, c: c, def: n.def, src: n.src, kids: [] };
        (n.kids || []).forEach(function (k) { o.kids.push(conv(k, c)); });
        (n.maps || []).forEach(function (id) { o.kids.push({ k: n.k + '>' + id, l: byId[id].l + ' · peta kita', c: colOf(id), openId: id, leaf: true }); });
        if (n.gap) o.kids.push({ k: n.k + '>gap', l: 'belum ada padanan di peta kita', c: 'var(--muted)', gap: true, leaf: true });
        return o;
      }
      var r = conv(SEM, 'var(--ink)');
      var palette = ['var(--c4)', 'var(--c1)', 'var(--c7)', 'var(--c5)'];
      r.kids.forEach(function (v, i) { paint(v, palette[i % 4]); });
      function paint(n, c) { if (!n.gap && !n.openId) n.c = c; (n.kids || []).forEach(function (k) { paint(k, c); }); }
      return r;
    }

    var fitScreen = true;
    var mobBox = h('div', { 'class': 'pv-mob', hidden: true });
    var svgWrap = $('#pv-svg').parentElement;
    if (svgWrap) svgWrap.appendChild(mobBox);

    /* ---- penyaji pohon kartu akordeon untuk layar sempit (mobile) ---- */
    function renderMobileTree(root, state) {
      clear(mobBox);
      function mkCard(n) {
        var exp = n.kids && n.kids.length > 0;
        var isOpen = exp && !!state[n.k];
        var titleBtn = h('button', {
          type: 'button',
          'class': 'pm-title' + (n.gap ? ' gap' : ''),
          text: n.l
        });
        titleBtn.addEventListener('click', function () {
          if (n.openId) X.openNode(n.openId, titleBtn);
          else if (n.src) X.openSrc(n.src, titleBtn);
          else if (exp) { state[n.k] = !state[n.k]; draw(); }
        });
        var headKids = [titleBtn];
        if (exp) {
          var tog = h('button', {
            type: 'button',
            'class': 'pm-tog',
            'aria-expanded': isOpen ? 'true' : 'false',
            'aria-label': (isOpen ? 'Tutup cabang ' : 'Buka cabang ') + n.l,
            text: isOpen ? '–' : '+'
          });
          tog.addEventListener('click', function () {
            state[n.k] = !state[n.k];
            draw();
          });
          headKids.push(tog);
        }
        var boxKids = [h('div', { 'class': 'pm-head' }, headKids)];
        if (exp && isOpen) {
          boxKids.push(h('div', { 'class': 'pm-kids' }, n.kids.map(mkCard)));
        }
        return h('div', { 'class': 'pm-node', cs: { '--nc': n.c || 'var(--brand)' } }, boxKids);
      }
      (root.kids || [root]).forEach(function (k) { mobBox.appendChild(mkCard(k)); });
    }

    /* ---- penyaji pohon horizontal adaptif ---- */
    function renderTree(svg, root, state) {
      clear(svg);
      var wrap = svg.parentElement;
      var availW = (wrap && wrap.clientWidth) ? wrap.clientWidth : (window.innerWidth - 48);
      var compact = availW < 640;
      var maxChars = compact ? 30 : 38;
      var charW = compact ? 6.1 : 6.7;
      var colGap = compact ? 34 : 52;
      var widths = [], rows = 0, vis = [], ed = [];
      (function meas(n, d) {
        var w = Math.min(n.l.length, maxChars) * charW + 32;
        widths[d] = Math.max(widths[d] || 0, w);
        var open = n.kids && n.kids.length && state[n.k];
        if (open) {
          n.kids.forEach(function (k) { meas(k, d + 1); });
        }
      })(root, 0);
      var xs = [16];
      for (var i = 1; i < widths.length; i++) xs[i] = xs[i - 1] + widths[i - 1] + colGap;
      var contentW = xs[xs.length - 1] + widths[widths.length - 1] + 20;
      var W = Math.max(contentW, Math.min(availW, 520));
      (function walk(n, d) {
        n.d = d;
        var open = n.kids && n.kids.length && state[n.k];
        if (open) { n.kids.forEach(function (k) { walk(k, d + 1); }); n.y = (n.kids[0].y + n.kids[n.kids.length - 1].y) / 2; ed.push(n); }
        else { n.y = rows++; }
        vis.push(n);
      })(root, 0);
      var H = PADY * 2 + Math.max(rows - 1, 0) * ROW + 8;
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      svg.style.width = '100%';
      svg.style.minWidth = fitScreen ? Math.min(contentW, Math.max(320, Math.round(contentW * 0.55))) + 'px' : Math.round(contentW) + 'px';
      svg.style.height = 'auto';
      var py = function (n) { return PADY + n.y * ROW; };
      var eg = svgEl('g', { 'class': 'tr-edges' }), ng = svgEl('g', { 'class': 'tr-nodes' });
      ed.forEach(function (p) {
        p.kids.forEach(function (k) {
          var x1 = xs[p.d] + 18 + Math.min(p.l.length, maxChars) * (p.d === 0 ? 7.3 : charW), y1 = py(p), x2 = xs[k.d] - 8, y2 = py(k), mx = (x1 + x2) / 2;
          eg.appendChild(svgEl('path', { d: 'M' + x1 + ' ' + y1 + ' C' + mx + ' ' + y1 + ' ' + mx + ' ' + y2 + ' ' + x2 + ' ' + y2, 'class': 'tr-edge' + (k.gap ? ' gap' : ''), pathLength: 1, cs: { '--ec': k.c || p.c } }));
        });
      });
      vis.forEach(function (n) {
        var x = xs[n.d], y = py(n), exp = n.kids && n.kids.length, isOpen = exp && state[n.k];
        var g = svgEl('g', { 'class': 'tr-n' + (n.gap ? ' gap' : '') + (n.leaf ? ' leaf' : '') + (n.openId ? ' lnk' : ''), tabindex: '0', role: 'button', 'aria-label': n.l + (exp ? (isOpen ? ', terbuka' : ', tertutup') : ''), cs: { '--nc': n.c || 'var(--ink)', '--d': n.d } });
        var dot = svgEl('circle', { cx: x, cy: y, r: exp ? 8 : 5.5, 'class': 'tr-dot' });
        g.appendChild(dot);
        if (exp) g.appendChild(svgEl('text', { x: x, y: y, 'class': 'tr-pm', 'text-anchor': 'middle', 'dominant-baseline': 'central', text: isOpen ? '–' : '+' }));
        var full = n.l, t = full.length > maxChars ? full.slice(0, maxChars - 1) + '…' : full;
        var tx = svgEl('text', { x: x + (exp ? 13 : 11), y: y, 'class': 'tr-t' + (n.d === 0 ? ' root' : ''), 'dominant-baseline': 'central', text: t });
        if (t !== full) tx.appendChild(svgEl('title', { text: full }));
        g.appendChild(tx);
        var toggle = function () { if (exp) { state[n.k] = !state[n.k]; draw(); var again = svg.querySelector('[data-k="' + n.k.replace(/"/g, '') + '"]'); if (again) again.focus(); } };
        var open = function () { if (n.openId) X.openNode(n.openId, g); else if (n.src) X.openSrc(n.src, g); else toggle(); };
        g.setAttribute('data-k', n.k.replace(/"/g, ''));
        dot.addEventListener('click', function (e) { if (exp) { e.stopPropagation(); toggle(); } else open(); });
        tx.addEventListener('click', open);
        g.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); open(); } else if (e.key === ' ') { e.preventDefault(); if (exp) toggle(); else open(); } });
        ng.appendChild(g);
      });
      svg.appendChild(eg); svg.appendChild(ng);
    }

    /* ---- mind map radial adaptif ---- */
    function renderMind(svg) {
      clear(svg);
      var W = 1100, H = 780, cx = W / 2, cy = H / 2, total = D.N.filter(function (n) { return n.p && /^g\d$/.test(n.p); }).length;
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      svg.style.width = '100%';
      svg.style.minWidth = fitScreen ? '0px' : '760px';
      svg.style.height = 'auto';
      var eg = svgEl('g'), ng = svgEl('g'), a = -Math.PI / 2, RG = 150, RM = 345;
      var pol = function (r, ang) { return [cx + r * Math.cos(ang), cy + r * Math.sin(ang)]; };
      GROUPS.forEach(function (g) {
        var span = 2 * Math.PI * g.kids.length / total, a0 = a, am = a0 + span / 2, gp = pol(RG, am), col = colOf(g.id), step = span / g.kids.length;
        var c1 = pol(RG * 0.55, am - 0.16);
        eg.appendChild(svgEl('path', { d: 'M' + cx + ' ' + cy + ' Q' + c1[0].toFixed(1) + ' ' + c1[1].toFixed(1) + ' ' + gp[0].toFixed(1) + ' ' + gp[1].toFixed(1), 'class': 'mm-b0', pathLength: 1, cs: { '--ec': col } }));
        g.kids.forEach(function (mid, j) {
          var m = byId[mid], ma = a0 + step * (j + 0.5), mp = pol(RM, ma), cp = pol((RG + RM) / 2, ma + (ma - am) * 0.35);
          eg.appendChild(svgEl('path', { d: 'M' + gp[0].toFixed(1) + ' ' + gp[1].toFixed(1) + ' Q' + cp[0].toFixed(1) + ' ' + cp[1].toFixed(1) + ' ' + mp[0].toFixed(1) + ' ' + mp[1].toFixed(1), 'class': 'mm-b1', pathLength: 1, cs: { '--ec': col } }));
          var right = Math.cos(ma) >= 0, nd = svgEl('g', { 'class': 'mm-m', tabindex: '0', role: 'button', 'aria-label': m.l + ', ' + (m.per || ''), cs: { '--nc': col } }, [
            svgEl('circle', { cx: mp[0].toFixed(1), cy: mp[1].toFixed(1), r: 7, 'class': 'mm-dot' }),
            svgEl('text', { x: (mp[0] + (right ? 13 : -13)).toFixed(1), y: mp[1].toFixed(1), 'text-anchor': right ? 'start' : 'end', 'dominant-baseline': 'central', 'class': 'mm-t', text: cut(m.l, 26) }, [svgEl('title', { text: m.l + (m.algos ? ' · ' + m.algos.map(function (x) { return x[0]; }).join(', ') : '') })])]);
          nd.addEventListener('click', function () { X.openNode(mid, nd); });
          nd.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); X.openNode(mid, nd); } });
          ng.appendChild(nd);
        });
        var gnode = svgEl('g', { 'class': 'mm-g', tabindex: '0', role: 'button', 'aria-label': 'Kelompok ' + g.l, cs: { '--nc': col } }, [
          svgEl('circle', { cx: gp[0].toFixed(1), cy: gp[1].toFixed(1), r: 43, 'class': 'mm-gc' }),
          svgEl('text', { x: gp[0].toFixed(1), y: gp[1].toFixed(1), 'text-anchor': 'middle', 'dominant-baseline': 'central', 'class': 'mm-gt', text: SHORT[g.id] }, [svgEl('title', { text: g.l })])]);
        gnode.addEventListener('click', function () { X.openNode(g.id, gnode); });
        gnode.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); X.openNode(g.id, gnode); } });
        ng.appendChild(gnode);
        a += span;
      });
      var core = svgEl('g', { 'class': 'mm-core' }, [svgEl('circle', { cx: cx, cy: cy, r: 66 }), svgEl('text', { x: cx, y: cy - 8, 'text-anchor': 'middle', 'class': 'mm-ct', text: 'Segmentasi' }), svgEl('text', { x: cx, y: cy + 12, 'text-anchor': 'middle', 'class': 'mm-ct', text: 'citra' })]);
      svg.appendChild(eg); svg.appendChild(ng); svg.appendChild(core);
    }

    /* ---- pohon menurut tugas (jenis keluaran) ---- */
    function buildTugas() {
      var pal = ['var(--c7)', 'var(--c3)', 'var(--c4)', 'var(--c2)', 'var(--c5)', 'var(--c1)'];
      function famNode(prefix, f) {
        var m = byId[f];
        var kids = (m.algos || []).map(function (a, idx) {
          return { k: prefix + '>' + f + ':' + idx, l: a[0] + ' (' + a[1] + ')', c: colOf(f), openId: f + ':' + idx, leaf: true };
        });
        return { k: prefix + '>' + f, l: m.l, c: colOf(f), openId: f, def: false, kids: kids };
      }
      return { k: 't-root', l: 'Segmentasi citra (menurut tugas)', c: 'var(--ink)', def: true, kids: (D.TUGAS || []).map(function (t, i) {
        var tc = pal[i % 6];
        if (t.id === 'sem') {
          return { k: 't-sem', l: t.l, c: tc, def: true, kids: [
            { k: 't-sem-ml', l: 'ML klasik (fitur rancangan)', c: 'var(--c3)', def: true, kids: ['mlf', 'crf'].map(function (f) { return famNode('t-sem-ml', f); }) },
            { k: 't-sem-dl', l: 'Arsitektur deep learning', c: 'var(--c4)', def: true, kids: ['cnn', 'unet', 'trf', 'hyb', 'mam'].map(function (f) { return famNode('t-sem-dl', f); }) },
            { k: 't-sem-st', l: 'Strategi pelatihan (hemat label & lintas domain)', c: 'var(--c6)', def: true, kids: ['semi', 'weak', 'unsup', 'uda', 'dg'].map(function (f) { return famNode('t-sem-st', f); }) }
          ] };
        }
        return { k: 't-' + t.id, l: t.l, c: tc, def: true, kids: t.fam.map(function (f) { return famNode('t-' + t.id, f); }) };
      }) };
    }
    /* ---- silsilah algoritma (peta lama): DAG ditampilkan sebagai pohon, simpul berinduk ganda muncul dua kali ---- */
    function buildLin() {
      var L = D.LIN, kids = {}, par = {}, col = { klasik: 'var(--c1)', energi: 'var(--c2)', ml: 'var(--c3)', dl: 'var(--c4)', strategi: 'var(--c6)' };
      L.edges.forEach(function (e) { (kids[e[0]] = kids[e[0]] || []).push(e[1]); par[e[1]] = 1; });
      function mk(id, path) { var n = L.nodes[id]; return { k: path + '/' + id, l: n[0], c: col[n[1]] || 'var(--ink)', kids: (kids[id] || []).map(function (c) { return mk(c, path + '/' + id); }) }; }
      return { k: 'l-root', l: 'Silsilah algoritma', c: 'var(--ink)', kids: Object.keys(L.nodes).filter(function (k) { return !par[k]; }).map(function (k) { return mk(k, 'l'); }) };
    }
    /* ---- kuadran: kebutuhan label x pemahaman makna kelas (peta lama) ---- */
    function renderQuad(svg) {
      clear(svg);
      var W = 760, H = 540, pl = 70, pr = 24, pt = 24, pb = 60, iw = W - pl - pr, ih = H - pt - pb;
      var X = function (v) { return pl + v * iw; }, Y = function (v) { return pt + (1 - v) * ih; };
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      svg.style.width = '100%';
      svg.style.minWidth = fitScreen ? '0px' : '560px';
      svg.style.height = 'auto';
      [[0, 0.5, 'Paham makna, sedikit label', 'start'], [0.5, 0.5, 'Paham makna, banyak label', 'end'], [0, 0, 'Hanya kemiripan, sedikit label', 'start'], [0.5, 0, 'Hanya kemiripan, banyak label', 'end']].forEach(function (q) {
        svg.appendChild(svgEl('rect', { x: X(q[0]), y: Y(q[1] + 0.5), width: iw / 2, height: ih / 2, 'class': 'qd-bg' }));
        svg.appendChild(svgEl('text', { x: q[3] === 'start' ? X(q[0]) + 10 : X(q[0] + 0.5) - 10, y: q[1] === 0.5 ? Y(1) + 20 : Y(0) - 10, 'text-anchor': q[3], 'class': 'qd-lab', text: q[2] }));
      });
      svg.appendChild(svgEl('line', { x1: X(0.5), x2: X(0.5), y1: Y(0), y2: Y(1), 'class': 'qd-mid' })); svg.appendChild(svgEl('line', { x1: X(0), x2: X(1), y1: Y(0.5), y2: Y(0.5), 'class': 'qd-mid' }));
      svg.appendChild(svgEl('text', { x: X(0.5), y: H - 18, 'text-anchor': 'middle', 'class': 'qd-ax', text: 'Sedikit label  →  Banyak label' }));
      svg.appendChild(svgEl('text', { transform: 'translate(22 ' + Y(0.5) + ') rotate(-90)', 'text-anchor': 'middle', 'class': 'qd-ax', text: 'Hanya kemiripan  →  Paham makna kelas' }));
      var pts = (D.QUAD || []).slice().sort(function (a, b) { return a.y - b.y; }), lastY = {};
      pts.forEach(function (p) {
        var cx = X(p.x), cy = Y(p.y), right = p.x <= 0.85, side = right ? 'r' : 'l', ly = cy;
        if (lastY[side] !== undefined && Math.abs(ly - lastY[side]) < 14) ly = lastY[side] - 14; lastY[side] = ly;
        var g = svgEl('g', { 'class': 'qd-pt', tabindex: '0', role: 'button', 'aria-label': p.n + ', ' + (byId[p.f] ? byId[p.f].l : ''), cs: { '--nc': colOf(p.f) } }, [
          svgEl('circle', { cx: cx, cy: cy, r: 7, 'class': 'qd-dot' }),
          svgEl('text', { x: cx + (right ? 12 : -12), y: ly, 'text-anchor': right ? 'start' : 'end', 'dominant-baseline': 'central', 'class': 'qd-t', text: p.n })]);
        g.addEventListener('click', function () { X_.openNode(p.f, g); }); g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); X_.openNode(p.f, g); } });
        svg.appendChild(g);
      });
    }
    var X_ = X;

    /* ---- tampilan & kontrol ---- */
    var VIEWS = [
      ['tree', 'Pohon', 'Terbaca kiri ke kanan: kelompok → keluarga metode → algoritma kunci. Klik lingkaran (+/–) untuk membuka atau menutup cabang; klik teks untuk rincian. Keyboard: Enter = rincian, Spasi = buka/tutup.'],
      ['tugas', 'Menurut tugas', 'Segmentasi semantik adalah TUGAS (nama kelas per piksel), bukan satu keluarga metode: dicapai oleh ML klasik, 5 keluarga arsitektur deep learning, dan 5 strategi pelatihan. Pohon ini mengelompokkan seluruh metode menurut jenis keluaran: wilayah tanpa makna, biner, semantik, instance, panoptic, dan interaktif/promptable [Interpretasi].'],
      ['mind', 'Mind map', 'Pusat = segmentasi citra; tujuh cabang tebal = kelompok; ranting = 26 keluarga metode. Klik untuk rincian. Warna sama dengan sunburst.'],
      ['sem', 'Pohon semantik', 'Cara tiga survei membagi segmentasi semantik berbasis deep learning, ditautkan ke keluarga di peta kita. Garis putus-putus = kategori survei yang belum punya padanan di peta kita [Interpretasi]. Pembagian diambil dari abstrak (Minaee, Ulku & Akagündüz) dan ringkasan web yang belum dibaca isinya (Cărunta) [Dugaan].'],
      ['lin', 'Silsilah algoritma', 'Siapa melahirkan siapa pada tingkat algoritma (dari peta lama), mis. Otsu → ambang adaptif, Sobel → Canny → HED. Warna = kelompok lama. Simpul dengan dua induk muncul dua kali. Belum diverifikasi ulang [Interpretasi].'],
      ['quad', 'Kuadran', 'Posisi keluarga menurut kebutuhan label (sumbu x) dan pemahaman makna kelas (sumbu y). Dibawa dari peta lama; letak titik adalah penilaian kualitatif penyusun lama [Interpretasi], bukan hasil pengukuran.']
    ];
    /* penjelasan pola gambar per tab: bentuk, cara membaca, kapan dipakai, batas [Interpretasi penyusun] */
    var READ = {
      tree: { bentuk: 'Pohon mendatar. Akar di kiri, cabang melebar ke kanan, daun di ujung kanan.', baca: ['Kolom = tingkat: kiri kelompok, tengah keluarga metode, kanan algoritma kunci.', 'Garis siku menghubungkan induk ke anak; satu induk bisa punya banyak anak, tidak ada anak berinduk dua.', 'Lingkaran + / – di simpul = buka atau tutup cabang. Warna mengikuti kelompok.'], pakai: 'Melihat struktur menyeluruh dan menemukan keluarga mana berada di kelompok apa.', batas: 'Hanya satu induk per keluarga, padahal sebagian metode berlapis (mis. hibrida). Untuk itu lihat tab Menurut tugas dan Kuadran.' },
      tugas: { bentuk: 'Pohon mendatar seperti tab Pohon, tetapi akar kelompok diganti jenis keluaran.', baca: ['Cabang tingkat pertama = apa yang dihasilkan: wilayah tanpa makna, biner, semantik, instance, panoptic, interaktif/promptable.', 'Satu keluarga metode dapat muncul di lebih dari satu cabang bila relevan untuk beberapa tugas.', 'Segmentasi semantik di sini adalah tugas, bukan satu keluarga.'], pakai: 'Menjawab pertanyaan "metode apa yang bisa menghasilkan keluaran ini?"', batas: 'Pengelompokan ini penilaian penyusun [Interpretasi], bukan standar baku.' },
      mind: { bentuk: 'Radial: pusat di tengah, cabang memancar ke segala arah seperti jari-jari.', baca: ['Pusat = segmentasi citra. Lingkaran besar di cincin dalam = tujuh kelompok.', 'Titik di cincin luar = 26 keluarga metode. Lebar sektor tiap kelompok sebanding dengan jumlah keluarganya; jarak dari pusat hanya menandai tingkat, bukan kualitas.', 'Warna cabang mengikuti warna kelompok; klik kelompok atau titik untuk rincian.'], pakai: 'Gambaran sekali pandang dan cocok untuk membuka presentasi.', batas: 'Posisi sudut tidak bermakna dan sulit memuat banyak teks; untuk rincian pakai tab Pohon.' },
      sem: { bentuk: 'Pohon mendatar dari pembagian survei, ditautkan ke keluarga peta kita.', baca: ['Tiap cabang = cara satu survei membagi segmentasi semantik berbasis deep learning.', 'Garis putus-putus = kategori survei yang belum punya padanan di peta kita.', 'Tiap kategori survei ditautkan ke keluarga di peta kita; klik untuk rincian.'], pakai: 'Membandingkan taksonomi kita dengan survei lain dan mencari kategori yang terlewat.', batas: 'Padanan adalah penafsiran; sebagian pembagian diambil dari abstrak atau ringkasan web [Dugaan].' },
      lin: { bentuk: 'Pohon mendatar yang menggambarkan silsilah: induk di kiri melahirkan penerus di kanan.', baca: ['Induk di kiri, penerus di kanan: Otsu → ambang adaptif, Sobel → Canny → HED.', 'Warna = kelompok pada peta lama.', 'Simpul dengan dua induk muncul dua kali (graf aslinya bukan pohon murni).'], pakai: 'Menelusuri asal gagasan sebuah algoritma.', batas: 'Dibawa dari peta lama dan belum diverifikasi ulang [Interpretasi]; menggambarkan algoritma, bukan keluarga.' },
      quad: { bentuk: 'Bidang empat kuadran dengan titik keluarga.', baca: ['Sumbu x = kebutuhan label (kiri sedikit, kanan banyak).', 'Sumbu y = pemahaman makna kelas (bawah hanya kemiripan, atas paham makna).', 'Empat sudut dilabeli langsung di gambar, mis. kanan-atas = paham makna, banyak label; kiri-bawah = hanya kemiripan, sedikit label.'], pakai: 'Memilih keluarga menurut ketersediaan data berlabel dan tingkat pemahaman yang dibutuhkan.', batas: 'Letak titik adalah penilaian kualitatif penyusun lama, bukan pengukuran.' }
    };
    var cur = 'tree', trees = { tree: buildMain(), sem: buildSem(), tugas: buildTugas(), lin: D.LIN ? buildLin() : buildSem() }, state = { tree: {}, sem: {}, tugas: {}, lin: {} };
    (function seed(n, st) { st[n.k] = n.def !== false && !!n.def; (n.kids || []).forEach(function (k) { seed(k, st); }); })(trees.tree, state.tree);
    (function seed(n, st) { st[n.k] = true; (n.kids || []).forEach(function (k) { seed(k, st); }); })(trees.sem, state.sem);
    (function seed(n, st) { st[n.k] = n.def !== false && !!n.def; (n.kids || []).forEach(function (k) { seed(k, st); }); })(trees.tugas, state.tugas);
    (function seed(n, st) { st[n.k] = true; (n.kids || []).forEach(function (k) { seed(k, st); }); })(trees.lin, state.lin);
    var svg = $('#pv-svg');

    function draw() {
      svg.setAttribute('role', 'group'); svg.setAttribute('aria-label', VIEWS.filter(function (v) { return v[0] === cur; })[0][1]);
      var isTree = cur !== 'mind' && cur !== 'quad';
      var isNarrow = window.innerWidth <= 680;
      var useMobCards = isTree && isNarrow && fitScreen;
      if (useMobCards) {
        svg.style.display = 'none';
        mobBox.hidden = false;
        renderMobileTree(trees[cur], state[cur]);
      } else {
        svg.style.display = 'block';
        mobBox.hidden = true;
        if (cur === 'mind') renderMind(svg); else if (cur === 'quad') renderQuad(svg); else renderTree(svg, trees[cur], state[cur]);
      }
      $('#pv-open').hidden = !isTree;
      $('#pv-close').hidden = !isTree;
      var fitBtn = $('#pv-fit');
      if (fitBtn) {
        fitBtn.textContent = isNarrow && isTree
          ? (fitScreen ? 'Tampilan: Kartu HP' : 'Tampilan: Diagram SVG')
          : (fitScreen ? 'Pas layar: Aktif' : 'Ukuran penuh (geser)');
      }
      var refs = clear($('#pv-ref'));
      if (cur === 'sem') {
        refs.hidden = false;
        refs.appendChild(h('h3', { text: 'Rujukan pohon ini' }));
        refs.appendChild(h('ul', { 'class': 'src' }, ['R1', 'ULKU', 'CARU', 'GARC'].map(function (k) { return X.srcLine(k); })));
        refs.appendChild(h('p', { 'class': 'muted', text: 'Garcia-Garcia dkk. (2017) disertakan sebagai bacaan lanjutan; pembagiannya belum saya baca, jadi tidak digambar di pohon.' }));
      } else refs.hidden = true;
    }
    function setView(v) {
      cur = v;
      Array.prototype.forEach.call($('#pv-tabs').children, function (b) { b.setAttribute('aria-selected', b.getAttribute('data-v') === v ? 'true' : 'false'); });
      $('#pv-note').textContent = VIEWS.filter(function (x) { return x[0] === v; })[0][2];
      var rd = READ[v], rb = clear($('#pv-read'));
      if (rd) {
        rb.appendChild(h('h3', { text: 'Pola gambar tab ini' }));
        rb.appendChild(h('p', {}, [h('b', { text: 'Bentuk: ' }), document.createTextNode(rd.bentuk)]));
        rb.appendChild(h('p', { 'class': 'rd-h', text: 'Cara membaca' }));
        rb.appendChild(h('ul', {}, rd.baca.map(function (t) { return h('li', { text: t }); })));
        rb.appendChild(h('p', {}, [h('b', { text: 'Cocok untuk: ' }), document.createTextNode(rd.pakai)]));
        rb.appendChild(h('p', {}, [h('b', { text: 'Batas: ' }), document.createTextNode(rd.batas)]));
      }
      draw();
      svg.classList.add('anim'); clearTimeout(setView.t); setView.t = setTimeout(function () { svg.classList.remove('anim'); }, 1600); /* animasi hanya saat ganti tampilan */
    }
    var tabs = clear($('#pv-tabs'));
    VIEWS.forEach(function (v) {
      var b = h('button', { type: 'button', role: 'tab', 'data-v': v[0], 'aria-selected': v[0] === cur ? 'true' : 'false', text: v[1] });
      b.addEventListener('click', function () { setView(v[0]); }); tabs.appendChild(b);
    });
    function setAll(on) {
      (function s(n) { if (n.kids && n.kids.length) { state[cur][n.k] = on || n.d === 0; } (n.kids || []).forEach(s); })(trees[cur]);
      state[cur][trees[cur].k] = true; draw();
    }
    $('#pv-open').addEventListener('click', function () { setAll(true); });
    $('#pv-close').addEventListener('click', function () {
      var st = state[cur]; Object.keys(st).forEach(function (k) { st[k] = false; });
      st[trees[cur].k] = true; (trees[cur].kids || []).forEach(function (k) { st[k.k] = true; }); draw();
    });
    var tools = $('#pv-tools');
    if (tools && !$('#pv-fit')) {
      var fitBtn = h('button', { type: 'button', 'class': 'btn small', id: 'pv-fit', 'aria-pressed': 'true', text: 'Pas layar: Aktif' });
      fitBtn.addEventListener('click', function () {
        fitScreen = !fitScreen;
        fitBtn.setAttribute('aria-pressed', fitScreen ? 'true' : 'false');
        fitBtn.textContent = fitScreen ? 'Pas layar: Aktif' : 'Ukuran penuh (geser)';
        draw();
      });
      tools.appendChild(fitBtn);
    }
    var rTimer = 0;
    window.addEventListener('resize', function () {
      clearTimeout(rTimer);
      rTimer = setTimeout(draw, 120);
    });
    setView('tree');
    var m = /[#&]pohon=(tree|mind|sem|tugas|quad|lin)/.exec(location.hash); if (m) setView(m[1]); /* index.html#pohon=tugas */
    window.AtlasPohon.redraw = draw;
  }

  window.AtlasPohon = { init: init };
})();
