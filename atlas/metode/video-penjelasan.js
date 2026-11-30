/* Pemutar Animasi Interaktif Video 2 Menit — Atlas Segmentasi.
 * Semua teks dipasang lewat textContent. */
(function () {
  'use strict';

  var D = window.TAKSO;
  var SEGS = [
    {
      id: 1,
      t0: 0,
      t1: 12,
      title: '1. Pertanyaan Dasar',
      badge: '[Interpretasi]',
      vo: 'Segmentasi citra berarti memutuskan: tiap piksel ini milik bagian mana? Prosesnya mencakup dua hal: membagi citra menjadi wilayah, dan memberi identitas kelas pada wilayah tersebut.'
    },
    {
      id: 2,
      t0: 12,
      t1: 32,
      title: '2. Tiga Tugas Utama',
      badge: '[Fakta bersumber: Kirillov dkk., 2018]',
      vo: 'Ada tiga tugas utama. Semantic segmentation memberi label kelas yang sama untuk semua mobil. Instance segmentation membedakan mobil-satu dan mobil-dua. Sedangkan panoptic segmentation menyatukan objek individual tersebut dengan wilayah latar seperti jalan dan langit.'
    },
    {
      id: 3,
      t0: 32,
      t1: 64,
      title: '3. Tujuh Babak Sejarah (#hist)',
      badge: '[Interpretasi: Narasi Orientasi]',
      vo: 'Sebagai narasi orientasi di tampilan Sejarah, ada tujuh babak yang lahir dari kelemahan babak sebelumnya: (1) Piksel dan gradien 1960–1985, (2) Teori dan energi 1985–1995, (3) Clustering dan graph 1995–2005, (4) ML klasik dan superpixel 2005–2013, (5) Revolusi CNN 2013–2019, (6) Transformer dan hibrida 2019–2023, serta (7) Foundation model 2023–2026.'
    },
    {
      id: 4,
      t0: 64,
      t1: 86,
      title: '4. Peta Taksonomi 7 Kelompok (#tree)',
      badge: '[Usulan]',
      vo: 'Di peta ini, 26 keluarga metode disusun ke dalam tujuh kelompok: dua kelompok klasik berbasis aturan dan energi, pembelajaran mesin klasik, deep learning, foundation model, strategi pelatihan lintas metode, serta komponen pipeline. Satu metode dapat berada di beberapa sumbu sekaligus.'
    },
    {
      id: 5,
      t0: 86,
      t1: 102,
      title: '5. Peluang = Pertanyaan (#opp)',
      badge: '[Dugaan — Perlu SLR]',
      vo: 'Bagian peluang riset berisi pertanyaan, bukan klaim temuan. Tiga hipotesis berlabel dugaan di antaranya adalah: adaptasi foundation model seperti SAM ke domain khusus (H1), pemanfaatannya sebagai pembuat pseudo-label (H2), serta ketahanannya terhadap pergeseran domain (H4). Semuanya perlu dibuktikan lewat SLR.'
    },
    {
      id: 6,
      t0: 102,
      t1: 115,
      title: '6. Batas Peta & 156 Sumber (#src)',
      badge: '[Fakta bersumber: Crossref/arXiv]',
      vo: 'Penting dicatat: peta ini belum merupakan hasil SLR. Dari 156 sumber yang tercatat, 101 telah dicocokkan metadatanya ke Crossref dan arXiv, 44 dari register repo, dan 11 belum diverifikasi. Dari empat artikel pembanding, hanya satu yang dibaca penuh; tiga lainnya dibaca sebagian.'
    }
  ];

  var TOTAL = 115;
  var curTime = 0, playing = false, useTts = true, lastSegIdx = -1, lastTick = 0, rafId = 0;

  function h(tag, attrs, kids) {
    var e = document.createElement(tag), k;
    for (k in attrs || {}) {
      if (k === 'text') e.textContent = attrs[k];
      else e.setAttribute(k, attrs[k]);
    }
    (kids || []).forEach(function (c) {
      if (c != null) e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    });
    return e;
  }

  function fmt(sec) {
    var s = Math.max(0, Math.floor(sec));
    var m = Math.floor(s / 60), r = s % 60;
    return m + ':' + (r < 10 ? '0' + r : r);
  }

  function segAt(t) {
    for (var i = 0; i < SEGS.length; i++) {
      if (t >= SEGS[i].t0 && t < SEGS[i].t1) return i;
    }
    return SEGS.length - 1;
  }

  function speakSeg(idx) {
    if (!useTts || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(SEGS[idx].vo);
      u.lang = 'id-ID';
      u.rate = 1.04;
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }

  function drawRoadPanel(ctx, x, y, w, h, mode, prog) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();

    ctx.fillStyle = mode === 'sem' ? '#2a78d6' : mode === 'pan' ? '#245ea8' : '#5aa7e8';
    ctx.fillRect(x, y, w, h * 0.65);

    ctx.fillStyle = mode === 'sem' ? '#1baf7a' : mode === 'pan' ? '#178f63' : '#58a854';
    ctx.beginPath();
    ctx.ellipse(x + w * 0.35, y + h * 0.68, w * 0.55, h * 0.22, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = mode === 'sem' ? '#6250d6' : mode === 'pan' ? '#5141b5' : '#555860';
    ctx.fillRect(x, y + h * 0.66, w, h * 0.34);

    var c1 = mode === 'sem' ? '#eb6834' : mode === 'inst' ? '#ff5252' : mode === 'pan' ? '#ff5252' : '#d9423a';
    var c2 = mode === 'sem' ? '#eb6834' : mode === 'inst' ? '#ffd54a' : mode === 'pan' ? '#ffd54a' : '#2f6fd6';

    ctx.fillStyle = c1;
    ctx.beginPath();
    ctx.roundRect(x + w * 0.14, y + h * 0.58, w * 0.28, h * 0.2, 6);
    ctx.fill();

    ctx.fillStyle = c2;
    ctx.beginPath();
    ctx.roundRect(x + w * 0.56, y + h * 0.62, w * 0.28, h * 0.2, 6);
    ctx.fill();

    if (prog > 0.2) {
      ctx.fillStyle = '#ffffff';
      ctx.font = '700 13px Inter, sans-serif';
      ctx.textAlign = 'center';
      if (mode === 'sem') {
        ctx.fillText('mobil', x + w * 0.28, y + h * 0.71);
        ctx.fillText('mobil', x + w * 0.70, y + h * 0.75);
        ctx.fillText('langit', x + w * 0.5, y + h * 0.25);
        ctx.fillText('jalan', x + w * 0.5, y + h * 0.9);
      } else if (mode === 'inst') {
        ctx.fillText('mobil-1', x + w * 0.28, y + h * 0.71);
        ctx.fillStyle = '#1d0b26';
        ctx.fillText('mobil-2', x + w * 0.70, y + h * 0.75);
      } else if (mode === 'pan') {
        ctx.fillText('mobil-1', x + w * 0.28, y + h * 0.71);
        ctx.fillStyle = '#1d0b26';
        ctx.fillText('mobil-2', x + w * 0.70, y + h * 0.75);
        ctx.fillStyle = '#ffffff';
        ctx.fillText('langit (latar)', x + w * 0.5, y + h * 0.25);
        ctx.fillText('jalan (latar)', x + w * 0.5, y + h * 0.9);
      }
      ctx.textAlign = 'left';
    }
    ctx.strokeStyle = 'rgba(255,255,255,0.4)';
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, w, h);
    ctx.restore();
  }

  function renderCanvas(t) {
    var cv = document.getElementById('vid-cv');
    var ctx = cv.getContext('2d');
    var W = cv.width, H = cv.height;
    var idx = segAt(t), seg = SEGS[idx];
    var p = Math.min(1, Math.max(0, (t - seg.t0) / (seg.t1 - seg.t0)));

    ctx.fillStyle = '#160c20';
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = '#261436';
    ctx.fillRect(0, 0, W, 68);
    ctx.fillStyle = '#ffcc00';
    ctx.font = '700 13px Inter, sans-serif';
    ctx.fillText('MEMAHAMI SEGMENTASI CITRA DALAM DUA MENIT · SEGMEN ' + seg.id + '/6', 28, 28);
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 22px Inter, sans-serif';
    ctx.fillText(seg.title, 28, 54);

    ctx.fillStyle = '#3a2352';
    ctx.beginPath();
    ctx.roundRect(W - 290, 20, 262, 32, 16);
    ctx.fill();
    ctx.fillStyle = '#ffd54a';
    ctx.font = '700 12px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(seg.badge, W - 159, 40);
    ctx.textAlign = 'left';

    if (idx === 0) {
      drawRoadPanel(ctx, 48, 100, 400, 280, 'raw', p);
      drawRoadPanel(ctx, 512, 100, 400, 280, 'pan', p);
      ctx.fillStyle = '#ffffff';
      ctx.font = '700 18px Inter, sans-serif';
      ctx.fillText('Citra Asli (Piksel RGB)', 48, 412);
      ctx.fillText('(1) Bagi Wilayah + (2) Identitas Kelas', 512, 412);
      ctx.fillStyle = '#cdbad6';
      ctx.font = '15px Inter, sans-serif';
      ctx.fillText('Pertanyaan inti: "Tiap piksel ini milik bagian mana?"', 48, 452);
    } else if (idx === 1) {
      var panels = [
        ['Semantic Segmentation', 'sem', 'Semua mobil = kelas "mobil"'],
        ['Instance Segmentation', 'inst', 'Mobil-1 vs Mobil-2 (benda)'],
        ['Panoptic Segmentation', 'pan', 'Instance benda + kelas latar']
      ];
      panels.forEach(function (pn, i) {
        var px = 36 + i * 304;
        ctx.fillStyle = '#ffcc00';
        ctx.font = '700 16px Inter, sans-serif';
        ctx.fillText(pn[0], px, 106);
        drawRoadPanel(ctx, px, 120, 280, 240, pn[1], 1);
        ctx.fillStyle = '#f6eef9';
        ctx.font = '14px Inter, sans-serif';
        ctx.fillText(pn[2], px, 390);
      });
    } else if (idx === 2) {
      var eras = D ? D.ERAS : [];
      var cols = ['#2a78d6', '#eb6834', '#1baf7a', '#eda100', '#e87ba4', '#008300', '#6250d6'];
      var activeEra = Math.min(eras.length - 1, Math.floor(p * eras.length));
      eras.forEach(function (e, i) {
        var y = 88 + i * 56;
        var on = i <= activeEra;
        ctx.fillStyle = on ? cols[i % cols.length] : '#291738';
        ctx.beginPath();
        ctx.roundRect(36, y, 250, 44, 10);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = '700 14px Inter, sans-serif';
        ctx.fillText(e.n + ' (' + e.a + '–' + Math.min(2026, e.b) + ')', 48, y + 27);

        ctx.fillStyle = i === activeEra ? 'rgba(255,204,0,0.16)' : 'rgba(255,255,255,0.05)';
        ctx.beginPath();
        ctx.roundRect(300, y, 624, 44, 10);
        ctx.fill();
        ctx.fillStyle = '#f6eef9';
        ctx.font = '600 13px Inter, sans-serif';
        ctx.fillText('Jawab: ' + e.r + '  |  Batas: ' + e.g, 314, y + 27);
      });
    } else if (idx === 3) {
      var gKeys = ['g1', 'g2', 'g3', 'g4', 'g5', 'g6', 'g7'];
      var gCols = ['#2a78d6', '#eb6834', '#1baf7a', '#eda100', '#e87ba4', '#008300', '#6250d6'];
      gKeys.forEach(function (gk, i) {
        var gObj = D && D.G[gk] ? D.G[gk] : { n: gk, note: '' };
        var col = i % 2, row = Math.floor(i / 2);
        var bx = 36 + col * 452, by = 92 + row * 92;
        ctx.fillStyle = '#251535';
        ctx.strokeStyle = gCols[i];
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.roundRect(bx, by, 432, 76, 12);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = gCols[i];
        ctx.font = '800 15px Inter, sans-serif';
        ctx.fillText(gk.toUpperCase() + ' · ' + gObj.n, bx + 16, by + 28);
        ctx.fillStyle = '#cdbad6';
        ctx.font = '13px Inter, sans-serif';
        ctx.fillText(gObj.note, bx + 16, by + 52);
      });
      ctx.fillStyle = '#ffcc00';
      ctx.font = '700 15px Inter, sans-serif';
      ctx.fillText('Multi-Sumbu: Tugas × Arsitektur × Supervisi × Ruang Label × Domain', 480, 418);
    } else if (idx === 4) {
      var hyps = [
        ['H1 · Adaptasi Foundation Model (SAM) ke Domain Khusus [Dugaan]', 'Apakah adapter/LoRA + prompt otomatis menutup celah akurasi pada domain medis/penginderaan jauh?'],
        ['H2 · Foundation Model sebagai Pembuat Pseudo-Label [Dugaan]', 'Dapatkah mask dari model promptable menghemat anotasi semi/weakly-supervised tanpa memperkuat bising?'],
        ['H4 · Ketahanan terhadap Pergeseran Domain (Domain Shift) [Dugaan]', 'Apakah foundation model benar-benar lebih tahan perubahan sensor/cuaca/lokasi dibanding model spesifik?']
      ];
      hyps.forEach(function (hy, i) {
        var y = 104 + i * 116;
        ctx.fillStyle = '#261536';
        ctx.strokeStyle = '#f3b45a';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(42, y, 876, 96, 14);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ffcc00';
        ctx.font = '700 17px Inter, sans-serif';
        ctx.fillText(hy[0], 62, y + 36);
        ctx.fillStyle = '#f6eef9';
        ctx.font = '15px Inter, sans-serif';
        ctx.fillText(hy[1], 62, y + 68);
      });
      ctx.fillStyle = '#5bd18b';
      ctx.font = '700 14px Inter, sans-serif';
      ctx.fillText('Catatan: Peluang riset di peta ini adalah pertanyaan untuk diuji lewat SLR, bukan klaim temuan.', 42, 470);
    } else {
      var boxes = [
        ['156 Sumber Tercatat', '101 metadata cocok (Crossref/arXiv) · 44 register repo · 11 belum diverifikasi'],
        ['4 Artikel Pembanding Dibaca Penuh (2026-11-16)', 'Goswami dkk. 2021 (MFHIST, 14 hlm) · Yu dkk. 2023 (24 hlm) · Ranjbarzadeh dkk. 2023 (20 hlm) · Gupta 2022'],
        ['Sumber Kunci: Metadata Cocok (Layar Akhir)', 'Otsu 1979 · Canny 1986 · Kass 1988 · Shi-Malik 2000 · FCN 2014 · U-Net 2015 · Mask2Former 2021 · SAM 2023']
      ];
      boxes.forEach(function (b, i) {
        var y = 102 + i * 114;
        ctx.fillStyle = '#231433';
        ctx.strokeStyle = '#5bd18b';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(42, y, 876, 94, 14);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#5bd18b';
        ctx.font = '700 17px Inter, sans-serif';
        ctx.fillText(b[0], 62, y + 36);
        ctx.fillStyle = '#f6eef9';
        ctx.font = '14px Inter, sans-serif';
        ctx.fillText(b[1], 62, y + 66);
      });
    }

    ctx.fillStyle = '#2d1a40';
    ctx.fillRect(0, H - 12, W, 12);
    ctx.fillStyle = '#ffcc00';
    ctx.fillRect(0, H - 12, W * (t / TOTAL), 12);
  }

  function updateUI() {
    var idx = segAt(curTime);
    var seg = SEGS[idx];
    document.getElementById('sub-text').textContent = seg.vo;
    document.getElementById('time-scrub').value = String(curTime.toFixed(1));
    document.getElementById('time-label').textContent = fmt(curTime) + ' / ' + fmt(TOTAL);

    var buttons = document.querySelectorAll('.seg-btn');
    buttons.forEach(function (b, i) {
      b.setAttribute('aria-current', i === idx ? 'true' : 'false');
    });

    if (playing && idx !== lastSegIdx) {
      lastSegIdx = idx;
      speakSeg(idx);
    }
    renderCanvas(curTime);
  }

  function tick(now) {
    if (!playing) return;
    if (!lastTick) lastTick = now;
    var dt = (now - lastTick) / 1000;
    lastTick = now;
    curTime += dt;
    if (curTime >= TOTAL) {
      curTime = TOTAL;
      playing = false;
      document.getElementById('btn-play').textContent = '▶ Putar Ulang';
      updateUI();
      return;
    }
    updateUI();
    rafId = requestAnimationFrame(tick);
  }

  function togglePlay() {
    if (curTime >= TOTAL) curTime = 0;
    playing = !playing;
    var btn = document.getElementById('btn-play');
    if (playing) {
      btn.textContent = '⏸ Jeda';
      lastTick = performance.now();
      lastSegIdx = -1;
      rafId = requestAnimationFrame(tick);
    } else {
      btn.textContent = '▶ Lanjutkan';
      cancelAnimationFrame(rafId);
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    }
  }

  function init() {
    var btnTheme = document.getElementById('theme'), root = document.documentElement;
    try {
      var saved = localStorage.getItem('atlas-theme');
      if (saved) root.setAttribute('data-theme', saved);
    } catch (e) {}
    btnTheme.addEventListener('click', function () {
      var isDark = root.getAttribute('data-theme') ? root.getAttribute('data-theme') === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
      var next = isDark ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('atlas-theme', next); } catch (e) {}
    });

    var list = document.getElementById('seg-list');
    SEGS.forEach(function (s) {
      var b = h('button', { type: 'button', 'class': 'seg-btn', 'aria-current': 'false' }, [
        h('span', { text: s.title }),
        h('span', { 'class': 'seg-time', text: fmt(s.t0) + '–' + fmt(s.t1) })
      ]);
      b.addEventListener('click', function () {
        curTime = s.t0 + 0.05;
        lastSegIdx = -1;
        updateUI();
      });
      list.appendChild(h('li', {}, [b]));
    });

    document.getElementById('btn-play').addEventListener('click', togglePlay);
    var ttsBtn = document.getElementById('btn-tts');
    ttsBtn.addEventListener('click', function () {
      useTts = !useTts;
      ttsBtn.setAttribute('aria-pressed', useTts ? 'true' : 'false');
      ttsBtn.textContent = useTts ? '🔊 Suara TTS: Aktif' : '🔇 Suara TTS: Nonaktif';
      if (!useTts && 'speechSynthesis' in window) window.speechSynthesis.cancel();
    });

    var scrub = document.getElementById('time-scrub');
    scrub.addEventListener('input', function () {
      curTime = Number(scrub.value);
      lastSegIdx = -1;
      updateUI();
    });

    updateUI();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
