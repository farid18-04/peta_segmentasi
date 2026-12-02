/* Halaman khusus Daftar Sumber & Koreksi — Atlas Segmentasi. */
(function () {
  'use strict';
  var D = window.TAKSO;
  if (!D) { document.body.textContent = 'Data tidak termuat (taksonomi-segmentasi/data.js).'; return; }

  function $(s) { return document.querySelector(s); }
  function clear(e) { while (e.firstChild) e.removeChild(e.firstChild); return e; }
  function h(tag, attrs, kids) {
    var e = document.createElement(tag), k;
    for (k in attrs || {}) { if (k === 'text') e.textContent = attrs[k]; else e.setAttribute(k, attrs[k]); }
    (kids || []).forEach(function (c) { if (c != null) e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return e;
  }

  /* Tema */
  (function () {
    var b = $('#theme'), root = document.documentElement;
    try { var t = localStorage.getItem('atlas-theme'); if (t) root.setAttribute('data-theme', t); } catch (e) {}
    if (b) b.addEventListener('click', function () {
      var dark = root.getAttribute('data-theme') ? root.getAttribute('data-theme') === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
      var nt = dark ? 'light' : 'dark'; root.setAttribute('data-theme', nt);
      try { localStorage.setItem('atlas-theme', nt); } catch (e) {}
    });
  })();

  var STAT = { v: 'metadata cocok', r: 'register repo', u: 'belum diverifikasi' };
  function srcLine(k) {
    var s = D.S[k]; if (!s) return h('li', { text: k });
    return h('li', {}, [
      h('b', { text: k + ' · ' + (STAT[s.s] || s.s) }),
      ' — ', s.t, s.v ? ' (' + s.v + ')' : '',
      s.u ? ' ' : null,
      s.u ? h('a', { href: s.u, target: '_blank', rel: 'noopener noreferrer', text: 'tautan ↗' }) : null,
      s.n ? h('div', { 'class': 'muted', text: s.n }) : null
    ]);
  }

  var sf = 'all', sq = '';
  var keys = Object.keys(D.S);
  var cnt = { all: keys.length, v: 0, r: 0, u: 0 };
  keys.forEach(function (k) { var st = D.S[k].s; if (cnt[st] != null) cnt[st]++; });

  var f = clear($('#sf'));
  [['all', 'Semua (' + cnt.all + ')'], ['v', 'Metadata cocok (' + cnt.v + ')'], ['r', 'Register repo (' + cnt.r + ')'], ['u', 'Belum diverifikasi (' + cnt.u + ')']].forEach(function (x) {
    var b = h('button', { type: 'button', 'aria-pressed': x[0] === sf ? 'true' : 'false', text: x[1] });
    b.addEventListener('click', function () {
      sf = x[0];
      Array.prototype.forEach.call(f.children, function (c) { c.setAttribute('aria-pressed', c === b ? 'true' : 'false'); });
      listSrc();
    });
    f.appendChild(b);
  });

  function listSrc() {
    var l = clear($('#srcs'));
    keys.filter(function (k) {
      var s = D.S[k];
      return (sf === 'all' || s.s === sf) && (!sq || (k + ' ' + s.t + ' ' + s.v + ' ' + (s.n || '')).toLowerCase().indexOf(sq) >= 0);
    }).forEach(function (k) { l.appendChild(srcLine(k)); });
    if (!l.firstChild) l.appendChild(h('li', { text: 'Tidak ada sumber yang cocok.' }));
  }

  $('#sq').addEventListener('input', function (e) { sq = e.target.value.trim().toLowerCase(); listSrc(); });
  listSrc();

  var c = clear($('#corr'));
  (D.CORR || []).forEach(function (t) { c.appendChild(h('li', { text: t })); });
  if ($('#akses-tgl') && D.AKSES) $('#akses-tgl').textContent = D.AKSES;
})();
