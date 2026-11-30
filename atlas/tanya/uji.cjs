/* Uji Node untuk mesin Tanya Atlas (tanpa DOM, tanpa jaringan).
   Jalankan dari folder mana pun:  node "atlas/tanya/uji.cjs"   (tambah --rinci untuk melihat jawaban) */
'use strict';
var path = require('path');
global.window = {};
require(path.join(__dirname, '..', '..', 'taksonomi-segmentasi', 'data.js'));
require(path.join(__dirname, '..', 'slr', 'slr.js'));
var TA = require(path.join(__dirname, 'tanya.js'));
var T = window.TAKSO, SLR = window.SLR;
if (!T || !SLR) { console.error('Data tidak termuat: TAKSO=' + !!T + ' SLR=' + !!SLR); process.exit(2); }
var eng = TA.createEngine(T, SLR);
var RINCI = process.argv.indexOf('--rinci') >= 0;

function refs(r) { return r.basis.map(function (b) { return b.ref; }); }
function srcs(r) { return r.sources.map(function (s) { return s.key; }); }
/* harapan: ok (harus terjawab), refs (awalan ref yang harus muncul, salah satu cukup bila any:true), src (kunci S yang harus muncul), none (harus ditolak) */
var CASES = [
  /* ---- 20+ harus terjawab ---- */
  { g: 'jawab', q: 'Apa itu U-Net?', refs: ['N:unet.idea'] },
  { g: 'jawab', q: 'Bagaimana cara kerja thresholding?', refs: ['N:thr.how'] },
  { g: 'jawab', q: 'Apa kelemahan K-Means?', refs: ['N:clu.cons'] },
  { g: 'jawab', q: 'Siapa pengusul Otsu dan kapan?', refs: ['N:thr.algos[0]'], src: ['OTSU'] },
  { g: 'jawab', q: 'Jelaskan segmentasi semantik', refs: ['TUGAS:sem', 'GLOS:Semantic segmentation'] },
  { g: 'jawab', q: 'Apa gap penelitian menurut SLR longsor?', refs: ['SLR:a2.gp[0]', 'SLR:a3.gp[0]'] },
  { g: 'jawab', q: 'Sumber apa yang membahas domain generalization?', src: ['RAFI24', 'SCHW25'], refs: ['SLR:a21.t'] },
  { g: 'jawab', q: 'Apa kelebihan Transformer?', refs: ['N:trf.pros'] },
  { g: 'jawab', q: 'Apa itu SAM 3?', refs: ['N:sam3.idea'], src: ['SAM3'] },
  { g: 'jawab', q: 'Hipotesis apa tentang domain shift?', refs: ['H:H4.klaim'], label: 'Dugaan' },
  { g: 'jawab', q: 'Berapa mIoU menurut survei Schwonberg?', refs: ['SLR:a21.tm', 'SLR:a21.cl'], src: ['SCHW25'] },
  { g: 'jawab', q: 'Sebutkan semua hipotesis', refs: ['H:H1.klaim', 'H:H9.klaim'] },
  { g: 'jawab', q: 'Apa itu superpixel?', refs: ['N:sp.idea'] },
  { g: 'jawab', q: 'Apa temuan SLR Akosah?', refs: ['SLR:a1.tm'], src: ['AKOS24'] },
  { g: 'jawab', q: 'Kapan Canny diusulkan?', refs: ['N:edge.algos[4]'], src: ['CANNY'] },
  { g: 'jawab', q: 'Apa itu panoptic segmentation?', refs: ['TUGAS:pan'] },
  { g: 'jawab', q: 'Apa relevansi modern deteksi tepi?', refs: ['N:edge.modern'] },
  { g: 'jawab', q: 'Contoh penerapan active contour?', refs: ['N:act.ex'] },
  { g: 'jawab', q: 'Apa itu Mamba dalam segmentasi?', refs: ['N:mam.idea'] },
  { g: 'jawab', q: 'Apa celah evaluasi dalam riset segmentasi?', refs: ['IMP:gaps[5]'], any: true, alt: ['SLR:a2.gp[0]', 'SLR:a14.gp[1]', 'SLR:a15.gp[0]'] },
  { g: 'jawab', q: 'Apa itu domain shift?', refs: ['GLOS:Domain shift'] },
  { g: 'jawab', q: 'Apa itu weakly-supervised?', refs: ['N:weak.idea'] },
  { g: 'jawab', q: 'Sebutkan semua keluarga deep learning', refs: ['G:g4', 'N:unet.idea'] },
  { g: 'jawab', q: 'Apa keterbatasan SLR Sohail?', refs: ['SLR:a4.cl'], src: ['SOHA22'] },
  /* ditambahkan setelah putaran pertama (dulu gagal saat dicoba manual): istilah metrik dan salah ketik */
  { g: 'jawab', q: 'Apa itu IoU?', refs: ['GLOS:Metrik IoU / Dice'] },
  { g: 'jawab', q: 'Apa kelemahn K-Means?', refs: ['N:clu.cons'] },
  { g: 'jawab', q: 'Berapa Dice SegNet pada polip?', refs: ['SLR:a9.tm', 'SLR:a9.cl'], src: ['GUPM24'] },
  /* ditemukan oleh uji buta sesi utama (gagal pada versi pertama) */
  { g: 'jawab', q: 'Apakah foundation model lebih tahan domain shift?', refs: ['H:H4.klaim', 'SLR:a21.tm', 'SLR:a20.t', 'CORR:11'], intent: 'klaim', first: 'CORR:11', label: 'Dugaan' },
  { g: 'jawab', q: 'Apa itu reinforcement learning dalam segmentasi?', refs: ['CORR:10'], first: 'CORR:10', noSrc: ['ADAPT', 'ATTU'], noteOn: 'SLR:a16' },
  { g: 'jawab', q: 'Berapa jumlah sumber yang sudah terverifikasi?', intent: 'statistik', textHas: ['metadata cocok', String(Object.keys(T.S).filter(function (k) { return T.S[k].s === 'v'; }).length)] },
  { g: 'jawab', q: 'Berapa keluarga metode?', intent: 'statistik', textHas: ['26 keluarga'] },
  { g: 'jawab', q: 'Berapa artikel di tabel SLR?', intent: 'statistik', textHas: [SLR.rows.length + ' artikel'] },
  /* variasi umum (bukan kata kunci khusus) untuk memeriksa perutean klaim */
  { g: 'jawab', q: 'Benarkah reinforcement learning jarang diteliti untuk segmentasi?', intent: 'klaim', first: 'CORR:10' },
  { g: 'jawab', q: 'Apakah U-Net masih dominan untuk deteksi longsor?', intent: 'klaim', refs: ['SLR:a2.tm'] },
  /* ---- 6+ di luar cakupan: harus ditolak ---- */
  { g: 'tolak', q: 'Siapa presiden Indonesia sekarang?', none: true },
  { g: 'tolak', q: 'Bagaimana cuaca di Jakarta besok?', none: true },
  { g: 'tolak', q: 'Berapa mIoU U-Net di Cityscapes?', none: true },
  { g: 'tolak', q: 'Metode mana yang terbaik untuk segmentasi?', none: true },
  { g: 'tolak', q: 'Resep rendang padang yang enak', none: true },
  { g: 'tolak', q: 'Siapa pemenang Piala Dunia 2022?', none: true },
  { g: 'tolak', q: 'Berapa harga saham BBCA hari ini?', none: true },
  { g: 'tolak', q: 'Berapa akurasi SAM pada citra satelit?', none: true },
  /* ---- 4+ perbandingan ---- */
  { g: 'banding', q: 'Apa beda U-Net dan Transformer?', cmp: ['unet', 'trf'], refs: ['N:unet.idea', 'N:trf.idea'] },
  { g: 'banding', q: 'Otsu vs K-Means', cmp: ['thr', 'clu'], refs: ['N:thr.cons', 'N:clu.cons'] },
  { g: 'banding', q: 'Perbedaan semantic dan instance segmentation', cmp: ['sem', 'ins'], refs: ['TUGAS:sem', 'TUGAS:ins'] },
  { g: 'banding', q: 'Bandingkan SAM dan SAM 2', cmp: ['sam', 'sam2'], refs: ['N:sam.idea', 'N:sam2.idea'] },
  { g: 'banding', q: 'Beda domain adaptation dan domain generalization', cmp: ['uda', 'dg'], refs: ['N:uda.idea', 'N:dg.idea'] },
  { g: 'banding', q: 'U-Net vs nnU-Net', cmp: ['unet', 'unet'], refs: ['N:unet.idea', 'N:unet.algos[3]'], src: ['NNU'] }
];

/* Pemeriksaan kejujuran yang berlaku untuk SEMUA jawaban */
function honesty(r) {
  var err = [];
  r.sources.forEach(function (s) { if (!T.S[s.key]) err.push('sumber di luar S: ' + s.key); if (/terverifikasi/i.test(s.status) && !/belum/i.test(s.status)) err.push('kata terverifikasi pada ' + s.key); });
  if (r.status === 'ok' && !r.basis.length) err.push('jawaban tanpa dasar');
  (r.blocks || []).forEach(function (b) { b.items.forEach(function (it) {
    if (!it.label) err.push('kutipan tanpa label: ' + it.ref);
    if (it.kind === 'hipotesis' && it.label !== 'Dugaan') err.push('hipotesis tanpa [Dugaan]: ' + it.ref);
    if ((it.kind === 'baris-SLR' || it.kind === 'gap-SLR') && !/^Tingkat baca/.test(it.label)) err.push('SLR tanpa tingkat baca: ' + it.ref);
    if (/^N:/.test(it.ref) && ['idea', 'ana', 'how', 'pros', 'cons', 'lahir', 'ex'].indexOf(it.ref.split('.')[1]) >= 0 && !/Interpretasi|Fakta|Dugaan|Usulan/.test(it.label)) err.push('narasi keluarga tanpa label: ' + it.ref);
  }); });
  if (r.status === 'none' && r.title !== 'Tidak ada di data Atlas') err.push('judul penolakan salah');
  return err;
}

var pass = 0, fail = 0, byG = {}, fails = [];
CASES.forEach(function (c, i) {
  var r = eng.answer(c.q), why = [], rf = refs(r), sk = srcs(r);
  if (c.none) { if (r.status !== 'none') why.push('seharusnya ditolak, tetapi dijawab (maksud ' + r.intent + ', dasar ' + rf.slice(0, 3).join(', ') + ')'); }
  else {
    if (r.status !== 'ok') why.push('ditolak: ' + r.lead);
    var miss = (c.refs || []).filter(function (x) { return rf.indexOf(x) < 0; });
    if (c.any) { var all = (c.refs || []).concat(c.alt || []); if (!all.some(function (x) { return rf.indexOf(x) >= 0; })) why.push('tidak ada satu pun ref yang diharapkan: ' + all.join(', ')); }
    else if (miss.length) why.push('ref hilang: ' + miss.join(', '));
    var ms = (c.src || []).filter(function (x) { return sk.indexOf(x) < 0; }); if (ms.length) why.push('sumber hilang: ' + ms.join(', '));
    if (c.cmp) { if (r.intent !== 'perbandingan') why.push('bukan perbandingan (maksud ' + r.intent + ')'); else { var ids = (r.compare || []).map(function (t) { return t.id; }); if (c.cmp.some(function (x) { return ids.indexOf(x) < 0; })) why.push('entitas banding ' + ids.join('/') + ' ≠ ' + c.cmp.join('/')); } }
    if (c.intent && r.intent !== c.intent) why.push('maksud ' + r.intent + ' ≠ ' + c.intent);
    if (c.first && rf[0] !== c.first) why.push('potongan pertama ' + rf[0] + ' ≠ ' + c.first);
    if (c.noSrc) { var bad = c.noSrc.filter(function (x) { return sk.indexOf(x) >= 0; }); if (bad.length) why.push('sumber tak relevan muncul: ' + bad.join(', ')); }
    if (c.noteOn) { var its = []; r.blocks.forEach(function (b) { b.items.forEach(function (x) { if (x.ref.indexOf(c.noteOn) === 0) its.push(x); }); }); if (its.length && !its.every(function (x) { return x.note; })) why.push('kutipan ' + c.noteOn + ' tanpa catatan koreksi'); }
    if (c.textHas) { var all2 = JSON.stringify(r.blocks); c.textHas.forEach(function (s) { if (all2.indexOf(s) < 0) why.push('teks "' + s + '" tidak ada'); }); }
    if (c.label && !r.blocks.some(function (b) { return b.items.some(function (it) { return it.label === c.label; }); })) why.push('label ' + c.label + ' tidak muncul');
  }
  why = why.concat(honesty(r));
  byG[c.g] = byG[c.g] || { lolos: 0, total: 0 }; byG[c.g].total++;
  if (!why.length) { pass++; byG[c.g].lolos++; } else { fail++; fails.push({ i: i + 1, q: c.q, why: why }); }
  if (RINCI) {
    console.log('\n#' + (i + 1) + ' [' + c.g + '] ' + c.q + '  → ' + r.status + ' / ' + r.intent);
    console.log('  ' + r.lead);
    console.log('  dasar: ' + rf.slice(0, 8).join(', ') + (rf.length > 8 ? ' …(' + rf.length + ')' : ''));
    console.log('  sumber: ' + sk.slice(0, 8).join(', '));
    if (r.suggestions) console.log('  saran: ' + r.suggestions.join(' | '));
  }
});
console.log('\nStatistik basis: ' + JSON.stringify(eng.stats));
Object.keys(byG).forEach(function (g) { console.log('Kelompok ' + g + ': ' + byG[g].lolos + '/' + byG[g].total + ' lolos'); });
console.log('TOTAL: ' + pass + '/' + CASES.length + ' lolos, ' + fail + ' gagal');
fails.forEach(function (f) { console.log('  GAGAL #' + f.i + ' "' + f.q + '": ' + f.why.join(' | ')); });
process.exitCode = fail ? 1 : 0;
