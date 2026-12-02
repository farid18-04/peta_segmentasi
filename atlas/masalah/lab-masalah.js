/* Laboratorium Ilustrasi Kegagalan Segmentasi 2D
 * 6 mode komputasional ringan nyata pada citra sintetis 160x100 (Canvas) + 1 ilustrasi konseptual kalibrasi/ketidakpastian.
 * Tidak menggunakan gambar AI generatif; label eksplisit ditampilkan untuk ilustrasi konseptual. */
window.LabMasalah = (function () {
  'use strict';

  var W = 160, H = 100;

  function makeScene(mode, param) {
    var gt = new Uint8Array(W * H);
    var img = new Float32Array(W * H);
    var x, y, i;
    if (mode === 'scale') {
      var rSmall = Math.max(2, Math.round(param));
      for (y = 0; y < H; y++) for (x = 0; x < W; x++) {
        i = y * W + x;
        var big = (x - 44) * (x - 44) + (y - 52) * (y - 52) <= 24 * 24;
        var med = (x - 102) * (x - 102) + (y - 44) * (y - 44) <= 10 * 10;
        var sm = (x - 134) * (x - 134) + (y - 66) * (y - 66) <= rSmall * rSmall;
        gt[i] = (big || med || sm) ? 1 : 0;
        img[i] = gt[i] ? 210 : 48;
      }
    } else if (mode === 'imbalance') {
      var pct = Math.max(1, Math.min(40, param));
      var r = Math.sqrt((pct / 100) * W * H / Math.PI);
      for (y = 0; y < H; y++) for (x = 0; x < W; x++) {
        i = y * W + x;
        gt[i] = ((x - 80) * (x - 80) + (y - 50) * (y - 50) <= r * r) ? 1 : 0;
        img[i] = gt[i] ? 205 : 52;
      }
    } else if (mode === 'spatial') {
      for (y = 0; y < H; y++) for (x = 0; x < W; x++) {
        i = y * W + x;
        var box = x >= 20 && x <= 62 && y >= 24 && y <= 76 && !(x >= 34 && x <= 48 && y >= 38 && y <= 62);
        var thin1 = Math.abs(y - (50 + Math.sin(x * 0.08) * 18)) <= 1.2 && x >= 74 && x <= 146;
        var thin2 = Math.abs(x - 110) <= 1.2 && y >= 18 && y <= 82;
        gt[i] = (box || thin1 || thin2) ? 1 : 0;
        img[i] = gt[i] ? 215 : 40;
      }
    } else {
      for (y = 0; y < H; y++) for (x = 0; x < W; x++) {
        i = y * W + x;
        var c1 = (x - 54) * (x - 54) + (y - 52) * (y - 52) <= 25 * 25;
        var c2 = (x >= 96 && x <= 136 && y >= 28 && y <= 74);
        gt[i] = (c1 || c2) ? 1 : 0;
        img[i] = gt[i] ? 205 : 55;
      }
    }
    return { gt: gt, img: img };
  }

  function applyBlur(src, radius) {
    var r = Math.round(radius);
    if (r <= 0) return new Float32Array(src);
    var tmp = new Float32Array(W * H), out = new Float32Array(W * H), x, y, k, sum, cnt;
    for (y = 0; y < H; y++) for (x = 0; x < W; x++) {
      sum = 0; cnt = 0;
      for (k = -r; k <= r; k++) { var xx = Math.max(0, Math.min(W - 1, x + k)); sum += src[y * W + xx]; cnt++; }
      tmp[y * W + x] = sum / cnt;
    }
    for (y = 0; y < H; y++) for (x = 0; x < W; x++) {
      sum = 0; cnt = 0;
      for (k = -r; k <= r; k++) { var yy = Math.max(0, Math.min(H - 1, y + k)); sum += tmp[yy * W + x]; cnt++; }
      out[y * W + x] = sum / cnt;
    }
    return out;
  }

  function otsuThreshold(img) {
    var hist = new Uint32Array(256), i, n = img.length;
    for (i = 0; i < n; i++) hist[Math.max(0, Math.min(255, Math.round(img[i])))]++;
    var sum = 0; for (i = 0; i < 256; i++) sum += i * hist[i];
    var sumB = 0, wB = 0, maxVar = -1, thr = 128;
    for (i = 0; i < 256; i++) {
      wB += hist[i]; if (!wB) continue;
      var wF = n - wB; if (!wF) break;
      sumB += i * hist[i];
      var mB = sumB / wB, mF = (sum - sumB) / wF;
      var v = wB * wF * (mB - mF) * (mB - mF);
      if (v > maxVar) { maxVar = v; thr = i; }
    }
    return thr;
  }

  function downsampleUpsample(src, stride) {
    var s = Math.max(1, Math.round(stride));
    if (s <= 1) return new Float32Array(src);
    var out = new Float32Array(W * H), bx, by, x, y, sum, cnt;
    for (by = 0; by < H; by += s) for (bx = 0; bx < W; bx += s) {
      sum = 0; cnt = 0;
      for (y = by; y < Math.min(H, by + s); y++) for (x = bx; x < Math.min(W, bx + s); x++) { sum += src[y * W + x]; cnt++; }
      var avg = sum / cnt;
      for (y = by; y < Math.min(H, by + s); y++) for (x = bx; x < Math.min(W, bx + s); x++) out[y * W + x] = avg;
    }
    return out;
  }

  function boundaryMask(bin) {
    var b = new Uint8Array(W * H), x, y, i;
    for (y = 1; y < H - 1; y++) for (x = 1; x < W - 1; x++) {
      i = y * W + x;
      if (bin[i] && (!bin[i - 1] || !bin[i + 1] || !bin[i - W] || !bin[i + W])) b[i] = 1;
    }
    return b;
  }

  function computeMetrics(gt, pred) {
    var tp = 0, fp = 0, fn = 0, tn = 0, i;
    for (i = 0; i < gt.length; i++) {
      if (gt[i] && pred[i]) tp++;
      else if (!gt[i] && pred[i]) fp++;
      else if (gt[i] && !pred[i]) fn++;
      else tn++;
    }
    var pacc = (tp + tn) / gt.length;
    var iou = (tp + fp + fn) ? tp / (tp + fp + fn) : 1;
    var dice = (2 * tp + fp + fn) ? (2 * tp) / (2 * tp + fp + fn) : 1;
    var bg = boundaryMask(gt), bp = boundaryMask(pred), bHit = 0, bG = 0, bP = 0, x, y;
    for (y = 1; y < H - 1; y++) for (x = 1; x < W - 1; x++) {
      i = y * W + x;
      if (bg[i]) {
        bG++;
        if (bp[i] || bp[i - 1] || bp[i + 1] || bp[i - W] || bp[i + W]) bHit++;
      }
      if (bp[i]) bP++;
    }
    var bRec = bG ? bHit / bG : 1, bPrec = bP ? Math.min(1, bHit / bP) : 0;
    var bf1 = (bRec + bPrec) ? (2 * bRec * bPrec) / (bRec + bPrec) : 0;
    return { pacc: pacc, iou: iou, dice: dice, bf1: bf1, tp: tp, fp: fp, fn: fn };
  }

  function drawGray(cv, img) {
    var ctx = cv.getContext('2d'), id = ctx.createImageData(W, H), d = id.data, i, v;
    for (i = 0; i < W * H; i++) { v = Math.max(0, Math.min(255, Math.round(img[i]))); d[i * 4] = v; d[i * 4 + 1] = v; d[i * 4 + 2] = v; d[i * 4 + 3] = 255; }
    ctx.putImageData(id, 0, 0);
  }

  function drawMask(cv, bin, col) {
    var ctx = cv.getContext('2d'), id = ctx.createImageData(W, H), d = id.data, i;
    for (i = 0; i < W * H; i++) {
      if (bin[i]) { d[i * 4] = col[0]; d[i * 4 + 1] = col[1]; d[i * 4 + 2] = col[2]; d[i * 4 + 3] = 255; }
      else { d[i * 4] = 24; d[i * 4 + 1] = 20; d[i * 4 + 2] = 32; d[i * 4 + 3] = 255; }
    }
    ctx.putImageData(id, 0, 0);
  }

  function drawErrorMap(cv, gt, pred) {
    var ctx = cv.getContext('2d'), id = ctx.createImageData(W, H), d = id.data, i;
    var bg = boundaryMask(gt);
    for (i = 0; i < W * H; i++) {
      var r = 24, g = 20, b = 32;
      if (gt[i] && pred[i]) { r = 46; g = 160; b = 112; }        /* TP hijau */
      else if (!gt[i] && pred[i]) { r = 230; g = 72; b = 72; }   /* FP merah */
      else if (gt[i] && !pred[i]) { r = 64; g = 132; b = 240; }  /* FN biru */
      if (bg[i] && pred[i] !== gt[i]) { r = 255; g = 204; b = 0; } /* Boundary error kuning */
      d[i * 4] = r; d[i * 4 + 1] = g; d[i * 4 + 2] = b; d[i * 4 + 3] = 255;
    }
    ctx.putImageData(id, 0, 0);
  }

  function drawHeat(cv, arr, invert) {
    var ctx = cv.getContext('2d'), id = ctx.createImageData(W, H), d = id.data, i, v;
    for (i = 0; i < W * H; i++) {
      v = Math.max(0, Math.min(1, arr[i]));
      if (invert) v = 1 - v;
      d[i * 4] = Math.round(255 * Math.min(1, v * 1.6));
      d[i * 4 + 1] = Math.round(220 * Math.pow(v, 1.3));
      d[i * 4 + 2] = Math.round(255 * (1 - v * 0.8));
      d[i * 4 + 3] = 255;
    }
    ctx.putImageData(id, 0, 0);
  }

  /* Deterministic pseudo-random agar slider reproducible */
  function prng(seed) {
    var s = seed >>> 0;
    return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  }

  var MODES = {
    noise: { title: 'A1 · Derau Citra (Gaussian)', label: 'Intensitas derau (σ)', min: 0, max: 95, step: 5, def: 45, unit: 'σ', conceptual: false,
      note: 'Ambang Otsu dijalankan sungguhan pada citra sintetis berderau. Perhatikan bintik FP (merah) & FN (biru) serta penurunan Boundary F1.' },
    contrast: { title: 'A2 · Kontras Rendah & Iluminasi', label: 'Kontras objek–latar', min: 8, max: 140, step: 6, def: 32, unit: 'ΔI', conceptual: false,
      note: 'Ditambahkan gradien pencahayaan kiri-ke-kanan. Saat kontras mengecil, Otsu global mengalami kebocoran batas (boundary leakage).' },
    blur: { title: 'A3 · Kekaburan (Box Blur)', label: 'Radius blur', min: 0, max: 10, step: 1, def: 4, unit: 'px', conceptual: false,
      note: 'Filter blur diterapkan nyata sebelum Otsu. Batas tumpul menyebabkan pergeseran kontur (kuning).' },
    scale: { title: 'C2 · Objek Kecil & Variasi Skala', label: 'Radius objek kecil', min: 2, max: 10, step: 1, def: 3, unit: 'px', conceptual: false,
      note: 'Downsampling 6× + Otsu dijalankan nyata. Saat radius objek kecil di bawah stride, objek kecil lenyap seluruhnya.' },
    imbalance: { title: 'B2 · Ketidakseimbangan Kelas & Jebakan Pixel Accuracy', label: 'Proporsi luas objek (%)', min: 1, max: 35, step: 1, def: 3, unit: '%', conceptual: false,
      note: 'Bandingkan prediksi gagal (menebak latar semua) pada luas objek 3%: Pixel Accuracy tampak 97%, padahal IoU dan Dice = 0%.' },
    spatial: { title: 'E1 · Hilangnya Informasi Spasial (Downsampling)', label: 'Faktor downsampling (stride)', min: 1, max: 16, step: 1, def: 8, unit: '×', conceptual: false,
      note: 'Simulasi pooling/strided conv nyata diikuti upsampling. Struktur tipis terputus konektivitasnya dan lubang interior hilang.' },
    calib: { title: 'I1 · Kalibrasi, Kepercayaan & Ketidakpastian', label: 'Tingkat overconfidence (T)', min: 1, max: 10, step: 1, def: 7, unit: 'skala', conceptual: true,
      note: 'Ilustrasi konseptual, bukan hasil inferensi model. Menunjukkan bagaimana kesalahan batas/objek tetap diberi skor kepercayaan tinggi (kuning terang) saat model miskalibrasi.' }
  };

  function run(mode, val, canvases) {
    var cfg = MODES[mode] || MODES.noise;
    var sc = makeScene(mode, val), gt = sc.gt, img = new Float32Array(sc.img), pred = new Uint8Array(W * H);
    var rnd = prng(42), x, y, i;

    if (mode === 'noise') {
      for (i = 0; i < img.length; i++) {
        var u1 = Math.max(1e-6, rnd()), u2 = rnd();
        var g = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
        img[i] = Math.max(0, Math.min(255, img[i] + g * val));
      }
      var t = otsuThreshold(img);
      for (i = 0; i < img.length; i++) pred[i] = img[i] > t ? 1 : 0;
    } else if (mode === 'contrast') {
      for (y = 0; y < H; y++) for (x = 0; x < W; x++) {
        i = y * W + x;
        var illum = (x / W) * 65 - 32;
        img[i] = Math.max(0, Math.min(255, (gt[i] ? 128 + val / 2 : 128 - val / 2) + illum));
      }
      var tc = otsuThreshold(img);
      for (i = 0; i < img.length; i++) pred[i] = img[i] > tc ? 1 : 0;
    } else if (mode === 'blur') {
      img = applyBlur(img, val);
      var tb = otsuThreshold(img);
      for (i = 0; i < img.length; i++) pred[i] = img[i] > tb ? 1 : 0;
    } else if (mode === 'scale') {
      var ds = downsampleUpsample(img, 6);
      img = ds;
      var ts = otsuThreshold(img);
      for (i = 0; i < img.length; i++) pred[i] = img[i] > ts ? 1 : 0;
    } else if (mode === 'imbalance') {
      /* Model naif gagal mendeteksi kelas minoritas saat proporsi sangat kecil (<8%), sebagian terdeteksi jika lebih besar */
      for (i = 0; i < img.length; i++) pred[i] = (val >= 12 && gt[i] && ((i % W) > 76)) ? 1 : 0;
    } else if (mode === 'spatial') {
      img = downsampleUpsample(img, val);
      for (i = 0; i < img.length; i++) pred[i] = img[i] > 125 ? 1 : 0;
    } else if (mode === 'calib') {
      /* Ilustrasi konseptual: prediksi bergeser + sebagian wilayah salah namun berkeyakinan tinggi */
      var conf = new Float32Array(W * H), unc = new Float32Array(W * H);
      for (y = 0; y < H; y++) for (x = 0; x < W; x++) {
        i = y * W + x;
        var pShift = ((x - 62) * (x - 62) + (y - 52) * (y - 52) <= 25 * 25) || (x >= 96 && x <= 142 && y >= 24 && y <= 76);
        pred[i] = pShift ? 1 : 0;
        var distEdge = Math.min(Math.abs(Math.hypot(x - 62, y - 52) - 25), Math.abs(x - 96), Math.abs(x - 142));
        var rawConf = 1 / (1 + Math.exp(-0.22 * (distEdge + val * 1.4)));
        conf[i] = Math.min(0.99, Math.max(0.51, rawConf));
        unc[i] = 1 - conf[i];
      }
      drawGray(canvases.inp, img);
      drawHeat(canvases.gt, conf, false);
      drawHeat(canvases.pred, unc, false);
      drawErrorMap(canvases.err, gt, pred);
      return { cfg: cfg, metrics: computeMetrics(gt, pred), labels: ['Input sintetis', 'Confidence Map (konseptual)', 'Uncertainty Map (konseptual)', 'Error Map (FP/FN/Batas)'] };
    }

    drawGray(canvases.inp, img);
    drawMask(canvases.gt, gt, [102, 0, 102]);
    drawMask(canvases.pred, pred, [255, 118, 0]);
    drawErrorMap(canvases.err, gt, pred);
    return { cfg: cfg, metrics: computeMetrics(gt, pred), labels: ['Input citra', 'Ground Truth', 'Prediksi', 'Error Map (TP/FP/FN/Batas)'] };
  }

  return { W: W, H: H, MODES: MODES, run: run };
})();
