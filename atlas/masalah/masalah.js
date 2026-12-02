/* Peta Masalah Segmentasi 2D — Pengendali Visualisasi, Drawer Detail 19 Aspek, Anatomi, Lab & Research Explorer */
(function () {
  'use strict';

  var M = window.MASALAH;
  var T = window.TAKSO || { N: [], S: {} };
  if (!M) { document.body.textContent = 'Data masalah tidak termuat (atlas/masalah/data-masalah.js).'; return; }

  var NS = 'http://www.w3.org/2000/svg';
  var catById = {}, probById = {}, taksoById = {};
  M.problem_categories.forEach(function (c) { catById[c.id] = c; });
  M.problems.forEach(function (p) { probById[p.id] = p; });
  (T.N || []).forEach(function (n) { taksoById[n.id] = n; });

  function $(s) { return document.querySelector(s); }
  function clear(e) { while (e && e.firstChild) e.removeChild(e.firstChild); return e; }
  function h(tag, attrs, kids, ns) {
    var e = ns ? document.createElementNS(NS, tag) : document.createElement(tag), k;
    for (k in attrs || {}) {
      if (k === 'text') e.textContent = attrs[k];
      else e.setAttribute(k, attrs[k]);
    }
    (kids || []).forEach(function (c) {
      if (c != null) e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    });
    return e;
  }

  /* Tema gelap/terang selaras atlas existing */
  (function initTheme() {
    var b = $('#theme'), root = document.documentElement;
    try { var t = localStorage.getItem('atlas-theme'); if (t) root.setAttribute('data-theme', t); } catch (e) {}
    if (b) b.addEventListener('click', function () {
      var dark = root.getAttribute('data-theme') ? root.getAttribute('data-theme') === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
      var nt = dark ? 'light' : 'dark'; root.setAttribute('data-theme', nt);
      try { localStorage.setItem('atlas-theme', nt); } catch (e) {}
      renderView();
      renderAnatomy(state.selectedProb || 'C1');
    });
  })();

  var state = {
    view: window.innerWidth <= 640 ? 'list' : 'radial',
    openCats: {},     /* progresif: saat awal semua tertutup (hanya 12 kelompok) */
    openProb: null,   /* level 3 submasalah yang dibuka */
    selectedProb: 'C1',
    query: '',
    statusFilter: 'all',
    relTypeFilter: 'all',
    relEvFilter: 'all',
    zoom: 1, panX: 0, panY: 0,
    depth: 'dasar'
  };

  /* Ringkasan statistik jujur di hero */
  function buildStats() {
    var ver = M.problems.filter(function (p) { return p.status_masalah === 'Terverifikasi'; }).length;
    var cand = M.problems.length - ver;
    var pCount = Object.keys(M.papers).length;
    var relEmp = M.problem_relationships.filter(function (r) { return r.status === 'Empirically supported'; }).length;
    var box = clear($('#pm-stats'));
    [
      ['Kelompok masalah', M.problem_categories.length + ' (A–L)'],
      ['Masalah terpetakan', M.problems.length + ' (' + ver + ' terverifikasi, ' + cand + ' kandidat)'],
      ['Relasi lintas kelompok', M.problem_relationships.length + ' (' + relEmp + ' empiris, ' + (M.problem_relationships.length - relEmp) + ' hipotesis)'],
      ['Artikel & survei ditautkan', pCount + ' (+ integrasi TAKSO)']
    ].forEach(function (it) {
      box.appendChild(h('span', { 'class': 'pm-stat' }, [it[0] + ': ', h('b', { text: it[1] })]));
    });
  }

  function filteredProblems() {
    var q = state.query.toLowerCase();
    return M.problems.filter(function (p) {
      if (state.statusFilter !== 'all' && p.status_masalah !== state.statusFilter) return false;
      if (!q) return true;
      var hay = [p.id, p.name_id, p.name_en, p.def, p.subproblems.join(' '), catById[p.cat].name_id].join(' ').toLowerCase();
      return hay.indexOf(q) >= 0;
    });
  }

  function updateBreadcrumb() {
    var cb = clear($('#pm-crumb'));
    var rootBtn = h('button', { type: 'button', text: '2D Image Segmentation Problems' });
    rootBtn.addEventListener('click', function () { state.openCats = {}; state.openProb = null; renderView(); });
    cb.appendChild(rootBtn);
    var openCatIds = Object.keys(state.openCats).filter(function (k) { return state.openCats[k]; });
    if (openCatIds.length === 1) {
      cb.appendChild(document.createTextNode(' › '));
      var c = catById[openCatIds[0]];
      cb.appendChild(h('span', { text: c.code + '. ' + c.name_id }));
    } else if (openCatIds.length > 1) {
      cb.appendChild(document.createTextNode(' › ' + openCatIds.length + ' kelompok terbuka'));
    }
    if (state.openProb && probById[state.openProb]) {
      var p = probById[state.openProb];
      cb.appendChild(document.createTextNode(' › '));
      var pb = h('button', { type: 'button', text: p.id + ' · ' + p.name_id });
      pb.addEventListener('click', function () { openDrawer(p.id); });
      cb.appendChild(pb);
    }
  }

  /* Helper pan & zoom SVG */
  function attachPanZoom(svg, gRoot, baseW, baseH) {
    function applyTf() {
      var cx = baseW / 2, cy = baseH / 2;
      gRoot.setAttribute('transform', 'translate(' + (cx + state.panX) + ',' + (cy + state.panY) + ') scale(' + state.zoom + ') translate(' + (-cx) + ',' + (-cy) + ')');
    }
    applyTf();
    var drag = false, sx = 0, sy = 0, ox = 0, oy = 0;
    svg.addEventListener('pointerdown', function (e) {
      if (e.target.closest && e.target.closest('.pm-node')) return;
      drag = true; sx = e.clientX; sy = e.clientY; ox = state.panX; oy = state.panY;
      svg.setPointerCapture(e.pointerId);
    });
    svg.addEventListener('pointermove', function (e) {
      if (!drag) return;
      state.panX = ox + (e.clientX - sx);
      state.panY = oy + (e.clientY - sy);
      applyTf();
    });
    svg.addEventListener('pointerup', function () { drag = false; });
    svg.addEventListener('wheel', function (e) {
      e.preventDefault();
      var f = e.deltaY < 0 ? 1.12 : 0.89;
      state.zoom = Math.max(0.45, Math.min(2.6, state.zoom * f));
      applyTf();
    }, { passive: false });
    svg._applyTf = applyTf;
  }

  /* 1. VISUALISASI UTAMA: RADIAL BOTANICAL CONSTELLATION */
  function renderRadial(stage, probs) {
    var W = 1040, H = 640, cx = W / 2, cy = H / 2;
    var svg = h('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'group', 'aria-label': 'Konstelasi radial masalah segmentasi 2D' }, [], NS);
    var g = h('g', {}, [], NS); svg.appendChild(g);

    var probsByCat = {};
    probs.forEach(function (p) { (probsByCat[p.cat] = probsByCat[p.cat] || []).push(p); });
    var cats = M.problem_categories.filter(function (c) { return (probsByCat[c.id] || []).length > 0 || !state.query; });
    var nCat = cats.length || 1;
    var r1 = 158, r2 = 255, r3 = 318;

    /* Cincin panduan halus */
    [r1, r2].forEach(function (r) {
      g.appendChild(h('circle', { cx: cx, cy: cy, r: r, fill: 'none', stroke: 'var(--line)', 'stroke-dasharray': '3 5', opacity: '0.65' }, [], NS));
    });

    /* Jika pencarian aktif, otomatis buka kelompok yang cocok */
    var autoOpen = !!state.query;

    cats.forEach(function (c, ci) {
      var ang = (ci / nCat) * Math.PI * 2 - Math.PI / 2;
      var x1 = cx + Math.cos(ang) * r1, y1 = cy + Math.sin(ang) * r1;
      var isOpen = autoOpen || !!state.openCats[c.id];
      var cProbs = probsByCat[c.id] || [];

      /* Kurva organik dari pusat ke kelompok */
      var mx = cx + Math.cos(ang) * (r1 * 0.55), my = cy + Math.sin(ang) * (r1 * 0.55);
      g.appendChild(h('path', {
        d: 'M' + cx + ' ' + cy + ' Q' + mx.toFixed(1) + ' ' + my.toFixed(1) + ' ' + x1.toFixed(1) + ' ' + y1.toFixed(1),
        fill: 'none', stroke: c.color, 'stroke-width': isOpen ? '3' : '1.8', opacity: isOpen ? '0.95' : '0.55'
      }, [], NS));

      /* Cabang level 2 jika kelompok dibuka */
      if (isOpen && cProbs.length) {
        var span = Math.min(0.46, (Math.PI * 2 / nCat) * 0.92);
        cProbs.forEach(function (p, pi) {
          var offset = cProbs.length === 1 ? 0 : ((pi / (cProbs.length - 1)) - 0.5) * span;
          var a2 = ang + offset;
          var x2 = cx + Math.cos(a2) * r2, y2 = cy + Math.sin(a2) * r2;
          var cpx = cx + Math.cos(ang) * (r1 + 42), cpy = cy + Math.sin(ang) * (r1 + 42);
          g.appendChild(h('path', {
            d: 'M' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' Q' + cpx.toFixed(1) + ' ' + cpy.toFixed(1) + ' ' + x2.toFixed(1) + ' ' + y2.toFixed(1),
            fill: 'none', stroke: c.color, 'stroke-width': state.openProb === p.id ? '2.4' : '1.3', opacity: '0.85'
          }, [], NS));

          /* Level 3 submasalah jika masalah ini sedang fokus */
          if (state.openProb === p.id && p.subproblems && p.subproblems.length) {
            p.subproblems.forEach(function (sp, si) {
              var sOff = ((si / Math.max(1, p.subproblems.length - 1)) - 0.5) * 0.24;
              var a3 = a2 + sOff;
              var x3 = cx + Math.cos(a3) * r3, y3 = cy + Math.sin(a3) * r3;
              g.appendChild(h('line', { x1: x2.toFixed(1), y1: y2.toFixed(1), x2: x3.toFixed(1), y2: y3.toFixed(1), stroke: c.color, 'stroke-dasharray': '3 3', opacity: '0.7' }, [], NS));
              g.appendChild(h('circle', { cx: x3.toFixed(1), cy: y3.toFixed(1), r: '3.5', fill: c.color }, [], NS));
              var right3 = Math.cos(a3) >= 0;
              g.appendChild(h('text', {
                x: (x3 + (right3 ? 7 : -7)).toFixed(1), y: y3.toFixed(1),
                'text-anchor': right3 ? 'start' : 'end', 'dominant-baseline': 'central',
                fill: 'var(--ink2)', 'font-size': '10'
              }, [sp.length > 34 ? sp.slice(0, 32) + '…' : sp], NS));
            });
          }

          var pNode = h('g', { 'class': 'pm-node', tabindex: '0', role: 'button', 'aria-label': p.id + ' ' + p.name_id }, [], NS);
          pNode.appendChild(h('circle', {
            cx: x2.toFixed(1), cy: y2.toFixed(1), r: '7',
            fill: p.status_masalah === 'Kandidat' ? 'var(--surface)' : c.color,
            stroke: c.color, 'stroke-width': state.openProb === p.id ? '3' : '2'
          }, [], NS));
          var right2 = Math.cos(a2) >= 0;
          var shortP = p.id + ' ' + (p.name_id.length > 26 ? p.name_id.slice(0, 24) + '…' : p.name_id);
          if (state.openProb !== p.id) {
            pNode.appendChild(h('text', {
              x: (x2 + (right2 ? 11 : -11)).toFixed(1), y: y2.toFixed(1),
              'text-anchor': right2 ? 'start' : 'end', 'dominant-baseline': 'central',
              fill: 'var(--ink)', 'font-size': '11', 'font-weight': '600'
            }, [shortP], NS));
          }
          pNode.addEventListener('click', function () {
            state.openProb = p.id;
            state.selectedProb = p.id;
            renderView();
            renderAnatomy(p.id);
            openDrawer(p.id);
          });
          pNode.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); pNode.dispatchEvent(new Event('click')); } });
          g.appendChild(pNode);
        });
      }

      /* Simpul kelompok level 1 */
      var cNode = h('g', { 'class': 'pm-node', tabindex: '0', role: 'button', 'aria-label': 'Kelompok ' + c.code + ': ' + c.name_id }, [], NS);
      cNode.appendChild(h('circle', { cx: x1.toFixed(1), cy: y1.toFixed(1), r: '13', fill: isOpen ? c.color : 'var(--surface)', stroke: c.color, 'stroke-width': '2.5' }, [], NS));
      cNode.appendChild(h('text', { x: x1.toFixed(1), y: y1.toFixed(1), 'text-anchor': 'middle', 'dominant-baseline': 'central', fill: isOpen ? '#fff' : c.color, 'font-size': '11', 'font-weight': '700' }, [c.code], NS));
      if (!isOpen) {
        var right1 = Math.cos(ang) >= 0;
        cNode.appendChild(h('text', {
          x: (x1 + (right1 ? 18 : -18)).toFixed(1), y: y1.toFixed(1),
          'text-anchor': right1 ? 'start' : 'end', 'dominant-baseline': 'central',
          fill: 'var(--ink)', 'font-size': '12', 'font-weight': '600'
        }, [c.name_id], NS));
      }
      cNode.addEventListener('click', function () {
        state.openCats[c.id] = !state.openCats[c.id];
        if (!state.openCats[c.id] && state.openProb && probById[state.openProb].cat === c.id) state.openProb = null;
        renderView();
      });
      cNode.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); cNode.dispatchEvent(new Event('click')); } });
      g.appendChild(cNode);
    });

    /* Simpul Pusat */
    var center = h('g', { 'class': 'pm-node' }, [], NS);
    center.appendChild(h('circle', { cx: cx, cy: cy, r: '56', fill: 'var(--surface)', stroke: 'var(--brand)', 'stroke-width': '2.5' }, [], NS));
    center.appendChild(h('text', { x: cx, y: cy - 10, 'text-anchor': 'middle', fill: 'var(--ink)', 'font-size': '11.5', 'font-weight': '700' }, ['2D Image'], NS));
    center.appendChild(h('text', { x: cx, y: cy + 5, 'text-anchor': 'middle', fill: 'var(--ink)', 'font-size': '11.5', 'font-weight': '700' }, ['Segmentation'], NS));
    center.appendChild(h('text', { x: cx, y: cy + 20, 'text-anchor': 'middle', fill: 'var(--brand)', 'font-size': '11', 'font-weight': '700' }, ['Problems'], NS));
    g.appendChild(center);

    stage.appendChild(svg);
    attachPanZoom(svg, g, W, H);
    return svg;
  }

  /* 2. ALTERNATIF: ORTHOGONAL COLLAPSIBLE TREE (Label 100% horizontal, Burch dkk. 2011) */
  function renderOrtho(stage, probs) {
    var probsByCat = {};
    probs.forEach(function (p) { (probsByCat[p.cat] = probsByCat[p.cat] || []).push(p); });
    var cats = M.problem_categories.filter(function (c) { return (probsByCat[c.id] || []).length > 0 || !state.query; });
    var autoOpen = !!state.query;
    var rows = [];
    cats.forEach(function (c) {
      var open = autoOpen || !!state.openCats[c.id];
      var cp = probsByCat[c.id] || [];
      rows.push({ kind: 'cat', c: c, open: open, count: cp.length });
      if (open) cp.forEach(function (p) { rows.push({ kind: 'prob', c: c, p: p }); });
    });

    var rowH = 30, W = 980, H = Math.max(540, rows.length * rowH + 60);
    var svg = h('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'group', 'aria-label': 'Pohon ortogonal masalah segmentasi 2D' }, [], NS);
    var g = h('g', {}, [], NS); svg.appendChild(g);

    var rx = 110, ry = H / 2;
    g.appendChild(h('rect', { x: 14, y: ry - 22, width: 175, height: 44, rx: 10, fill: 'var(--surface)', stroke: 'var(--brand)', 'stroke-width': '2' }, [], NS));
    g.appendChild(h('text', { x: 101, y: ry - 3, 'text-anchor': 'middle', fill: 'var(--ink)', 'font-size': '11', 'font-weight': '700' }, ['2D Segmentation'], NS));
    g.appendChild(h('text', { x: 101, y: ry + 12, 'text-anchor': 'middle', fill: 'var(--brand)', 'font-size': '11', 'font-weight': '700' }, ['Problems (A–L)'], NS));

    var catY = {};
    rows.forEach(function (r, idx) {
      var y = 32 + idx * rowH;
      if (r.kind === 'cat') {
        catY[r.c.id] = y;
        g.appendChild(h('path', { d: 'M189 ' + ry + ' C225 ' + ry + ', 225 ' + y + ', 262 ' + y, fill: 'none', stroke: r.c.color, 'stroke-width': '1.6', opacity: '0.7' }, [], NS));
        var cn = h('g', { 'class': 'pm-node', tabindex: '0', role: 'button' }, [], NS);
        cn.appendChild(h('circle', { cx: 268, cy: y, r: '8', fill: r.open ? r.c.color : 'var(--surface)', stroke: r.c.color, 'stroke-width': '2' }, [], NS));
        cn.appendChild(h('text', { x: 282, y: y, 'dominant-baseline': 'central', fill: 'var(--ink)', 'font-size': '12', 'font-weight': '700' }, [r.c.code + '. ' + r.c.name_id + ' (' + r.count + ')'], NS));
        cn.addEventListener('click', function () { state.openCats[r.c.id] = !state.openCats[r.c.id]; renderView(); });
        g.appendChild(cn);
      } else {
        var py = catY[r.c.id] || y;
        g.appendChild(h('path', { d: 'M535 ' + py + ' C565 ' + py + ', 565 ' + y + ', 595 ' + y, fill: 'none', stroke: r.c.color, 'stroke-width': '1.2', opacity: '0.65' }, [], NS));
        var pn = h('g', { 'class': 'pm-node', tabindex: '0', role: 'button' }, [], NS);
        pn.appendChild(h('circle', { cx: 601, cy: y, r: '5.5', fill: r.p.status_masalah === 'Kandidat' ? 'var(--surface)' : r.c.color, stroke: r.c.color, 'stroke-width': '1.8' }, [], NS));
        pn.appendChild(h('text', { x: 613, y: y, 'dominant-baseline': 'central', fill: 'var(--ink)', 'font-size': '11.5' }, [r.p.id + ' · ' + r.p.name_id], NS));
        pn.addEventListener('click', function () { state.selectedProb = r.p.id; state.openProb = r.p.id; renderAnatomy(r.p.id); openDrawer(r.p.id); });
        g.appendChild(pn);
      }
    });

    stage.appendChild(svg);
    attachPanZoom(svg, g, W, H);
    return svg;
  }

  /* 3. VISUALISASI KETIGA: PROBLEM RELATIONSHIP MAP (LINTAS KELOMPOK TERFILTER) */
  function renderRelMap(stage) {
    var W = 1040, H = 620, cx = W / 2, cy = H / 2, rad = 235;
    var svg = h('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'group', 'aria-label': 'Peta relasi lintas kelompok masalah' }, [], NS);
    var defs = h('defs', {}, [
      h('marker', { id: 'pm-arr', viewBox: '0 0 10 10', refX: '8', refY: '5', markerWidth: '6', markerHeight: '6', orient: 'auto-start-reverse' }, [
        h('path', { d: 'M0 1 L10 5 L0 9 z', fill: 'var(--ink2)' }, [], NS)
      ], NS)
    ], NS);
    svg.appendChild(defs);
    var g = h('g', {}, [], NS); svg.appendChild(g);

    var rels = M.problem_relationships.filter(function (r) {
      if (state.relTypeFilter !== 'all' && r.type !== state.relTypeFilter) return false;
      if (state.relEvFilter !== 'all' && r.status !== state.relEvFilter) return false;
      return true;
    });

    var activeIds = {};
    rels.forEach(function (r) { activeIds[r.from] = 1; activeIds[r.to] = 1; });
    var nodes = M.problems.filter(function (p) { return activeIds[p.id]; });
    var pos = {};
    nodes.forEach(function (p, i) {
      var a = (i / Math.max(1, nodes.length)) * Math.PI * 2 - Math.PI / 2;
      pos[p.id] = { x: cx + Math.cos(a) * rad, y: cy + Math.sin(a) * rad, a: a, p: p };
    });

    rels.forEach(function (r) {
      var a = pos[r.from], b = pos[r.to];
      if (!a || !b) return;
      var hi = (state.selectedProb === r.from || state.selectedProb === r.to);
      var col = catById[a.p.cat].color;
      var line = h('path', {
        d: 'M' + a.x.toFixed(1) + ' ' + a.y.toFixed(1) + ' Q' + cx + ' ' + cy + ' ' + b.x.toFixed(1) + ' ' + b.y.toFixed(1),
        fill: 'none', stroke: hi ? col : 'var(--ink2)',
        'stroke-width': hi ? '2.4' : '1.2',
        'stroke-dasharray': r.status === 'Hypothesis' ? '5 4' : 'none',
        opacity: hi ? '0.95' : '0.32',
        'marker-end': 'url(#pm-arr)'
      }, [], NS);
      line.appendChild(h('title', {}, [r.from + ' --[' + r.type + ' · ' + r.status + ']--> ' + r.to + ': ' + r.note], NS));
      g.appendChild(line);
    });

    nodes.forEach(function (p) {
      var pt = pos[p.id], col = catById[p.cat].color, right = Math.cos(pt.a) >= 0;
      var ng = h('g', { 'class': 'pm-node', tabindex: '0', role: 'button' }, [], NS);
      ng.appendChild(h('circle', { cx: pt.x.toFixed(1), cy: pt.y.toFixed(1), r: state.selectedProb === p.id ? '9' : '6.5', fill: col, stroke: 'var(--surface)', 'stroke-width': '2' }, [], NS));
      ng.appendChild(h('text', {
        x: (pt.x + (right ? 12 : -12)).toFixed(1), y: pt.y.toFixed(1),
        'text-anchor': right ? 'start' : 'end', 'dominant-baseline': 'central',
        fill: 'var(--ink)', 'font-size': '11', 'font-weight': state.selectedProb === p.id ? '700' : '500'
      }, [p.id + ' · ' + (p.name_id.length > 24 ? p.name_id.slice(0, 22) + '…' : p.name_id)], NS));
      ng.addEventListener('click', function () {
        state.selectedProb = p.id;
        renderView();
        renderAnatomy(p.id);
        openDrawer(p.id);
      });
      g.appendChild(ng);
    });

    stage.appendChild(svg);
    attachPanZoom(svg, g, W, H);
    return svg;
  }

  /* 4. ALTERNATIF DAFTAR (RESPONSIF MOBILE) */
  function renderList(stage, probs) {
    var wrap = h('div', { 'class': 'pm-list-view' });
    M.problem_categories.forEach(function (c) {
      var list = probs.filter(function (p) { return p.cat === c.id; });
      if (!list.length) return;
      var ul = h('ul');
      list.forEach(function (p) {
        var b = h('button', { type: 'button' }, [
          h('span', { text: p.id + ' · ' + p.name_id }),
          h('span', { 'class': 'pm-badge ' + (p.status_masalah === 'Kandidat' ? 'cand' : 'ver'), text: p.status_masalah })
        ]);
        b.addEventListener('click', function () { state.selectedProb = p.id; renderAnatomy(p.id); openDrawer(p.id); });
        ul.appendChild(h('li', {}, [b]));
      });
      wrap.appendChild(h('div', { 'class': 'pm-cat-box' }, [
        h('h3', {}, [h('span', { 'class': 'pm-dot', style: 'background:' + c.color }), c.code + '. ' + c.name_id]),
        ul
      ]));
    });
    if (!wrap.firstChild) wrap.appendChild(h('p', { 'class': 'muted', text: 'Tidak ada masalah yang cocok dengan kata kunci atau filter.' }));
    stage.appendChild(wrap);
  }

  var currentSvg = null;
  function renderView() {
    var stage = clear($('#pm-stage'));
    var probs = filteredProblems();
    var isRel = state.view === 'rel';
    $('#pm-frel').hidden = !isRel;
    $('#pm-fev').hidden = !isRel;
    $('#pm-zoom-ctrl').style.visibility = state.view === 'list' ? 'hidden' : 'visible';

    if (state.view === 'radial') currentSvg = renderRadial(stage, probs);
    else if (state.view === 'ortho') currentSvg = renderOrtho(stage, probs);
    else if (state.view === 'rel') currentSvg = renderRelMap(stage);
    else { currentSvg = null; renderList(stage, probs); }
    updateBreadcrumb();
  }

  /* VISUALISASI 2 & 4: PROBLEM ANATOMY (CAUSAL / FISHBONE) & CHRONOLOGICAL EVOLUTION */
  function renderAnatomy(pid) {
    var p = probById[pid] || M.problems[0];
    var c = catById[p.cat];
    $('#anat-title').textContent = p.id + ' · ' + p.name_id + ' (' + p.name_en + ')';
    $('#anat-sel').value = p.id;

    var svg = clear($('#anat-svg'));
    var cols = [
      { x: 14, w: 132, title: 'Kondisi Pemicu', items: p.triggers.slice(0, 3), col: '#475569' },
      { x: 170, w: 152, title: 'Penyebab / Mekanisme', items: p.causes.map(function (ca) { var m = M.mechanisms[ca.mech]; return { t: m ? m.name : ca.mech, st: ca.status }; }), col: c.color },
      { x: 346, w: 130, title: 'Masalah Inti', items: [p.id + ': ' + p.name_id], col: c.color, core: true },
      { x: 500, w: 118, title: 'Manifestasi', items: p.manifestations.slice(0, 3).map(function (m) { return M.failure_manifestations[m] ? M.failure_manifestations[m].name_id : m; }), col: '#b45309' },
      { x: 640, w: 108, title: 'Dampak', items: [p.consequences.slice(0, 68) + (p.consequences.length > 68 ? '…' : '')], col: '#b91c1c' }
    ];

    /* Panah penghubung antar tahap */
    for (var i = 0; i < cols.length - 1; i++) {
      var x1 = cols[i].x + cols[i].w, x2 = cols[i + 1].x;
      var isHyp = (i === 1 && p.causes.every(function (ca) { return ca.status === 'Hypothesis'; }));
      svg.appendChild(h('line', {
        x1: x1, y1: 145, x2: x2 - 4, y2: 145,
        stroke: cols[i + 1].col, 'stroke-width': '2.2',
        'stroke-dasharray': isHyp ? '5 4' : 'none'
      }, [], NS));
    }

    cols.forEach(function (col) {
      svg.appendChild(h('text', { x: col.x + col.w / 2, y: 22, 'text-anchor': 'middle', fill: 'var(--muted)', 'font-size': '10.5', 'font-weight': '700' }, [col.title], NS));
      var n = col.items.length, bh = col.core ? 92 : Math.min(72, Math.floor(210 / Math.max(1, n)));
      var totalH = n * bh + (n - 1) * 10;
      var sy = 148 - totalH / 2;
      col.items.forEach(function (it, idx) {
        var txt = typeof it === 'string' ? it : it.t;
        var hyp = typeof it === 'object' && it.st === 'Hypothesis';
        var y = sy + idx * (bh + 10);
        svg.appendChild(h('rect', {
          x: col.x, y: y, width: col.w, height: bh, rx: 10,
          fill: col.core ? col.col : 'var(--surface)',
          stroke: col.col, 'stroke-width': col.core ? '2' : '1.5',
          'stroke-dasharray': hyp ? '5 3' : 'none'
        }, [], NS));
        var words = txt.split(' '), lines = [], cur = '';
        words.forEach(function (w) {
          if ((cur + ' ' + w).trim().length > 18 && cur) { lines.push(cur); cur = w; }
          else cur = (cur + ' ' + w).trim();
        });
        if (cur) lines.push(cur);
        lines = lines.slice(0, 4);
        var ty = y + bh / 2 - ((lines.length - 1) * 12) / 2;
        lines.forEach(function (ln, li) {
          svg.appendChild(h('text', {
            x: col.x + col.w / 2, y: ty + li * 12.5,
            'text-anchor': 'middle', 'dominant-baseline': 'central',
            fill: col.core ? '#fff' : 'var(--ink)', 'font-size': '10', 'font-weight': col.core ? '700' : '500'
          }, [ln], NS));
        });
      });
    });

    /* Evolusi kronologis */
    var evo = clear($('#evo-list'));
    (p.evolution || []).forEach(function (ev) {
      evo.appendChild(h('li', {}, [h('strong', { text: ev.era }), ev.desc]));
    });
    evo.appendChild(h('li', {}, [h('strong', { text: 'Keterbatasan terdahulu' }), p.limitations]));
    evo.appendChild(h('li', {}, [h('strong', { text: 'Pertanyaan terbuka' }), (p.open_q || []).join(' ')]));
  }

  /* PANEL DETAIL DRAWER (19 ASPEK + 3 TINGKAT KEDALAMAN + BUKTI) */
  var currentDrawerProb = null;
  function openDrawer(pid) {
    var p = probById[pid]; if (!p) return;
    currentDrawerProb = p;
    var c = catById[p.cat];
    $('#dr-tag').textContent = c.code + ' · ' + c.name_id + ' · ' + p.status_masalah;
    $('#dr-title').textContent = p.id + ' · ' + p.name_id;
    $('#dr-sub').textContent = p.name_en + ' — Status klaim: ' + p.claim_status;
    renderDrawerBody();
    $('#scrim').hidden = false; $('#drawer').hidden = false;
    requestAnimationFrame(function () { $('#scrim').classList.add('on'); $('#drawer').classList.add('on'); $('#drawer').focus(); });
  }
  function closeDrawer() {
    $('#scrim').classList.remove('on'); $('#drawer').classList.remove('on');
    setTimeout(function () { $('#scrim').hidden = true; $('#drawer').hidden = true; }, 220);
  }

  function renderDrawerBody() {
    var p = currentDrawerProb; if (!p) return;
    var bd = clear($('#dr-body'));
    var d = state.depth;

    function sec(title, nodes) {
      bd.appendChild(h('div', { 'class': 'pm-dr-sec' }, [h('h4', { text: title })].concat(nodes)));
    }

    if (d === 'dasar') {
      sec('Definisi Ilmiah', [h('p', { text: p.def })]);
      sec('Penjelasan Intuitif', [h('p', { text: p.intuitive })]);
      sec('Submasalah & Manifestasi Kegagalan', [
        h('ul', {}, p.subproblems.map(function (s) { return h('li', { text: s }); })),
        h('p', {}, [h('strong', { text: 'Bentuk kegagalan: ' }), p.manifestations.map(function (m) { return M.failure_manifestations[m] ? M.failure_manifestations[m].name_id : m; }).join(', ')])
      ]);
      sec('Kondisi Kemunculan (Trigger)', [h('ul', {}, p.triggers.map(function (t) { return h('li', { text: t }); }))]);
      sec('Dampak terhadap Hasil Segmentasi', [h('p', { text: p.consequences })]);
      if (p.lab_demo) {
        var lb = h('button', { type: 'button', 'class': 'btn small', text: '▶ Buka demonstrasi interaktif di Lab Kegagalan' });
        lb.addEventListener('click', function () { closeDrawer(); selectLabMode(p.lab_demo); $('#lab-kegagalan').scrollIntoView({ behavior: 'smooth' }); });
        sec('Ilustrasi Visual Kegagalan', [lb]);
      }
    } else if (d === 'teknis') {
      sec('Formulasi Matematis / Komputasional', [h('div', { 'class': 'pm-math', text: p.math })]);
      sec('Dugaan & Bukti Penyebab (Mekanisme)', [
        h('ul', {}, p.causes.map(function (ca) {
          var mech = M.mechanisms[ca.mech];
          return h('li', {}, [h('strong', { text: (mech ? mech.name : ca.mech) + ' [' + ca.status + ']: ' }), ca.note]);
        }))
      ]);
      sec('Algoritma di Atlas yang Dapat Mengalami Masalah Ini', [
        h('div', {}, p.affected_algos.map(function (aid) {
          var n = taksoById[aid];
          return h('a', { 'class': 'pm-chip-link', href: '../index.html#n=' + aid, text: (n ? n.l : aid) + ' ↗' });
        }))
      ]);
      sec('Keluarga Metode Penyelesaian', [
        h('ul', {}, p.solutions.map(function (sid) {
          var sf = M.solution_families[sid]; if (!sf) return null;
          return h('li', {}, [
            h('strong', { text: sf.name + ': ' }),
            h('span', {}, sf.takso_ids.map(function (tid) {
              var tn = taksoById[tid];
              return h('a', { 'class': 'pm-chip-link', href: '../index.html#n=' + tid, text: (tn ? tn.l : tid) + ' ↗' });
            }))
          ]);
        }))
      ]);
      sec('Metrik Evaluasi & Benchmark Relevan', [
        h('ul', {}, p.metrics.map(function (mid) { var mt = M.metrics[mid]; return mt ? h('li', {}, [h('strong', { text: mt.name + ': ' }), mt.note]) : null; })),
        h('p', {}, [h('strong', { text: 'Benchmark: ' }), p.benchmarks.map(function (bid) { return M.benchmarks[bid] ? M.benchmarks[bid].name : bid; }).join(', ')])
      ]);
    } else if (d === 'riset') {
      sec('Perkembangan Penelitian', [h('ul', {}, p.evolution.map(function (e) { return h('li', {}, [h('strong', { text: e.era + ': ' }), e.desc]); }))]);
      sec('Bukti Empiris dari Penelitian Terdahulu', [h('p', { text: p.empirical })]);
      sec('Keterbatasan Pendekatan Terdahulu', [h('p', { text: p.limitations })]);
      sec('Pertanyaan Ilmiah yang Masih Terbuka', [h('ul', {}, p.open_q.map(function (q) { return h('li', { text: q }); }))]);
      var rels = M.problem_relationships.filter(function (r) { return r.from === p.id || r.to === p.id; });
      sec('Hubungan dengan Masalah Lainnya', rels.length ? [
        h('ul', {}, rels.map(function (r) {
          var otherId = r.from === p.id ? r.to : r.from;
          var other = probById[otherId];
          var btn = h('button', { type: 'button', 'class': 'pm-chip-link', text: otherId + ' · ' + (other ? other.name_id : otherId) });
          btn.addEventListener('click', function () { state.selectedProb = otherId; renderAnatomy(otherId); openDrawer(otherId); });
          return h('li', {}, [h('strong', { text: r.from + ' [' + r.type + ' · ' + r.status + '] ' + r.to + ': ' }), r.note + ' ', btn]);
        }))
      ] : [h('p', { 'class': 'muted', text: 'Belum ada relasi lintas kelompok yang dipetakan.' })]);
    } else {
      sec('Status Verifikasi Masalah', [
        h('p', {}, [h('span', { 'class': 'pm-badge ' + (p.status_masalah === 'Kandidat' ? 'cand' : 'ver'), text: p.status_masalah }), ' · Status klaim utama: ', h('strong', { text: p.claim_status })])
      ]);
      sec('Referensi Jurnal, DOI & Metadata 3-Dimensi', [
        h('ul', { 'class': 'src' }, p.papers.map(function (pid) {
          var pr = M.papers[pid]; if (!pr) return h('li', { text: pid });
          return h('li', {}, [
            h('b', { text: pr.id + ' · ' + pr.source_type + ' · ' + pr.inspection_depth + ' · ' + pr.claim_status }),
            ' — ' + pr.authors + ' (' + pr.year + '), ' + pr.title + ' (' + pr.venue + ') ',
            pr.url ? h('a', { href: pr.url, target: '_blank', rel: 'noopener noreferrer', text: (pr.doi ? 'DOI ' + pr.doi : 'tautan') + ' ↗' }) : null,
            pr.notes ? h('div', { 'class': 'muted', text: pr.notes }) : null
          ]);
        }))
      ]);
    }
  }

  /* LABORATORIUM ILUSTRASI KEGAGALAN */
  var curLab = 'noise';
  function initLab() {
    var tabs = clear($('#lab-tabs'));
    Object.keys(window.LabMasalah.MODES).forEach(function (k) {
      var m = window.LabMasalah.MODES[k];
      var b = h('button', { type: 'button', role: 'tab', 'data-lab': k, 'aria-selected': k === curLab ? 'true' : 'false', text: m.title.split('·')[0].trim() + ' · ' + m.title.split('·')[1].trim().split(' ')[0] });
      b.addEventListener('click', function () { selectLabMode(k); });
      tabs.appendChild(b);
    });
    $('#lab-slider').addEventListener('input', runLab);
    $('#lab-link-prob').addEventListener('click', function () {
      var il = M.illustrations.filter(function (x) { return x.id === curLab; })[0];
      if (il) openDrawer(il.problem_id);
    });
    selectLabMode('noise');
  }
  function selectLabMode(k) {
    curLab = k;
    var cfg = window.LabMasalah.MODES[k];
    Array.prototype.forEach.call($('#lab-tabs').children, function (b) { b.setAttribute('aria-selected', b.getAttribute('data-lab') === k ? 'true' : 'false'); });
    var sl = $('#lab-slider');
    sl.min = cfg.min; sl.max = cfg.max; sl.step = cfg.step; sl.value = cfg.def;
    $('#lab-sl-lbl').textContent = cfg.label;
    $('#lab-note').textContent = cfg.note;
    $('#lab-warn').hidden = !cfg.conceptual;
    runLab();
  }
  function runLab() {
    var cfg = window.LabMasalah.MODES[curLab];
    var v = Number($('#lab-slider').value);
    $('#lab-sl-val').textContent = v + ' ' + cfg.unit;
    var res = window.LabMasalah.run(curLab, v, { inp: $('#cv-inp'), gt: $('#cv-gt'), pred: $('#cv-pred'), err: $('#cv-err') });
    $('#lbl-inp').textContent = res.labels[0];
    $('#lbl-gt').textContent = res.labels[1];
    $('#lbl-pred').textContent = res.labels[2];
    $('#lbl-err').textContent = res.labels[3];
    var mt = res.metrics, bar = clear($('#lab-metrics'));
    [
      ['Pixel Accuracy', (mt.pacc * 100).toFixed(1) + '%'],
      ['Mask IoU', (mt.iou * 100).toFixed(1) + '%'],
      ['Dice / F1', (mt.dice * 100).toFixed(1) + '%'],
      ['Boundary F1 (±1px)', (mt.bf1 * 100).toFixed(1) + '%']
    ].forEach(function (x) {
      bar.appendChild(h('span', { 'class': 'pm-mchip' }, [x[0] + ': ', h('b', { text: x[1] })]));
    });
  }

  /* RESEARCH EXPLORER (MULTI-PROBLEM COMPARISON) */
  function initExplorer() {
    var sels = [$('#exp-s1'), $('#exp-s2'), $('#exp-s3')];
    var defs = ['C1', 'I1', 'L3'];
    sels.forEach(function (sel, i) {
      if (i > 0) sel.appendChild(h('option', { value: '', text: '— Tidak dipilih —' }));
      M.problems.forEach(function (p) { sel.appendChild(h('option', { value: p.id, text: p.id + ' · ' + p.name_id })); });
      sel.value = defs[i];
      sel.addEventListener('change', renderExplorer);
    });
    renderExplorer();
  }
  function renderExplorer() {
    var ids = [$('#exp-s1').value, $('#exp-s2').value, $('#exp-s3').value].filter(Boolean);
    var grid = clear($('#exp-grid'));
    ids.forEach(function (id) {
      var p = probById[id]; if (!p) return;
      var dl = h('dl', {}, [
        h('dt', { text: 'Status bukti & sumber' }),
        h('dd', { text: p.status_masalah + ' (' + p.claim_status + ') — ' + p.papers.length + ' sumber: ' + p.papers.join(', ') }),
        h('dt', { text: 'Mekanisme kegagalan' }),
        h('dd', { text: p.causes.map(function (c) { return (M.mechanisms[c.mech] ? M.mechanisms[c.mech].name : c.mech) + ' [' + c.status + ']'; }).join('; ') }),
        h('dt', { text: 'Algoritma Atlas terkait' }),
        h('dd', {}, p.affected_algos.map(function (a) { return h('a', { 'class': 'pm-chip-link', href: '../index.html#n=' + a, text: (taksoById[a] ? taksoById[a].l : a) + ' ↗' }); })),
        h('dt', { text: 'Keterbatasan terdahulu' }),
        h('dd', { text: p.limitations }),
        h('dt', { text: 'Pertanyaan terbuka' }),
        h('dd', { text: p.open_q.join(' ') })
      ]);
      grid.appendChild(h('article', { 'class': 'pm-exp-col' }, [
        h('h4', { text: p.id + ' · ' + p.name_id }),
        dl
      ]));
    });

    /* Kandidat pertanyaan penelitian, rancangan eksperimen & risiko novelty semu */
    var oqBox = clear($('#exp-oq'));
    var matched = M.open_questions.filter(function (q) { return q.problems.some(function (pid) { return ids.indexOf(pid) >= 0; }); });
    if (!matched.length) matched = M.open_questions.slice(0, 2);
    oqBox.appendChild(h('h3', { style: 'font-size:1rem;margin:0 0 8px', text: 'Kandidat Pertanyaan Penelitian, Rancangan Eksperimen & Risiko Novelty Semu' }));
    var oGrid = h('div', { 'class': 'pm-exp-grid' });
    matched.forEach(function (q) {
      oGrid.appendChild(h('article', { 'class': 'pm-exp-col' }, [
        h('h4', { text: q.id + ' (' + q.problems.join(', ') + ')' }),
        h('p', { style: 'margin:0 0 6px;font-weight:600', text: q.question }),
        h('dl', {}, [
          h('dt', { text: 'Rancangan eksperimen kandidat' }), h('dd', { text: q.exp_design }),
          h('dt', { text: 'Sumbu karakter citra' }), h('dd', { text: q.image_axes.join(' · ') }),
          h('dt', { text: 'Kandidat bidang uji (proporsional)' }), h('dd', { text: q.domain_candidates.join(' · ') }),
          h('dt', { text: 'Risiko novelty semu' }), h('dd', { text: q.false_novelty_risk })
        ])
      ]));
    });
    oqBox.appendChild(oGrid);
  }

  /* EVALUASI DESAIN VISUALISASI (TAHAP 3) */
  function buildVizEval() {
    var box = clear($('#viz-eval-grid'));
    M.viz_design_evaluation.forEach(function (v) {
      box.appendChild(h('article', { 'class': 'pm-exp-col' }, [
        h('h4', { text: v.name }),
        h('dl', {}, [
          h('dt', { text: 'Kelebihan' }), h('dd', { text: v.pros }),
          h('dt', { text: 'Keterbatasan (literatur)' }), h('dd', { text: v.cons }),
          h('dt', { text: 'Keputusan desain' }), h('dd', { text: v.decision })
        ])
      ]));
    });
  }

  /* BINDINGS */
  function bindEvents() {
    Array.prototype.forEach.call($('#pm-view-tabs').children, function (btn) {
      btn.setAttribute('aria-selected', btn.getAttribute('data-view') === state.view ? 'true' : 'false');
      btn.addEventListener('click', function () {
        state.view = btn.getAttribute('data-view');
        Array.prototype.forEach.call($('#pm-view-tabs').children, function (x) { x.setAttribute('aria-selected', x === btn ? 'true' : 'false'); });
        state.zoom = 1; state.panX = 0; state.panY = 0;
        renderView();
      });
    });

    $('#btn-zi').addEventListener('click', function () { state.zoom = Math.min(2.6, state.zoom * 1.18); if (currentSvg && currentSvg._applyTf) currentSvg._applyTf(); });
    $('#btn-zo').addEventListener('click', function () { state.zoom = Math.max(0.45, state.zoom * 0.85); if (currentSvg && currentSvg._applyTf) currentSvg._applyTf(); });
    $('#btn-zr').addEventListener('click', function () { state.zoom = 1; state.panX = 0; state.panY = 0; if (currentSvg && currentSvg._applyTf) currentSvg._applyTf(); });
    $('#btn-exp').addEventListener('click', function () { M.problem_categories.forEach(function (c) { state.openCats[c.id] = true; }); renderView(); });
    $('#btn-col').addEventListener('click', function () { state.openCats = {}; state.openProb = null; renderView(); });
    $('#btn-fs').addEventListener('click', function () {
      var st = $('#pm-stage');
      st.classList.toggle('fs');
      $('#btn-fs').textContent = st.classList.contains('fs') ? 'Keluar layar penuh' : 'Layar penuh';
    });

    $('#pm-q').addEventListener('input', function (e) { state.query = e.target.value.trim(); renderView(); });
    $('#pm-fstat').addEventListener('change', function (e) { state.statusFilter = e.target.value; renderView(); });
    $('#pm-frel').addEventListener('change', function (e) { state.relTypeFilter = e.target.value; renderView(); });
    $('#pm-fev').addEventListener('change', function (e) { state.relEvFilter = e.target.value; renderView(); });

    var asel = $('#anat-sel');
    M.problems.forEach(function (p) { asel.appendChild(h('option', { value: p.id, text: p.id + ' · ' + p.name_id })); });
    asel.addEventListener('change', function () { state.selectedProb = asel.value; renderAnatomy(asel.value); });
    $('#anat-open-dr').addEventListener('click', function () { openDrawer(state.selectedProb); });

    $('#dr-close').addEventListener('click', closeDrawer);
    $('#scrim').addEventListener('click', closeDrawer);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (!$('#drawer').hidden) closeDrawer();
        else if ($('#pm-stage').classList.contains('fs')) { $('#pm-stage').classList.remove('fs'); $('#btn-fs').textContent = 'Layar penuh'; }
      }
    });
    Array.prototype.forEach.call($('#dr-depth').children, function (b) {
      b.addEventListener('click', function () {
        state.depth = b.getAttribute('data-depth');
        Array.prototype.forEach.call($('#dr-depth').children, function (x) { x.setAttribute('aria-selected', x === b ? 'true' : 'false'); });
        renderDrawerBody();
      });
    });
  }

  /* INIT */
  buildStats();
  bindEvents();
  renderView();
  renderAnatomy(state.selectedProb);
  initLab();
  initExplorer();
  buildVizEval();
})();
