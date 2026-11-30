/* Subtitle gabungan seluruh serial: node tools/srt-semua.cjs → out/semua.srt (offset sama dengan komposisi SEMUA) */
const fs = require('fs'); const path = require('path');
const root = path.resolve(__dirname, '..');
const f = (x) => { const h = Math.floor(x / 3600), m = Math.floor(x % 3600 / 60), s = Math.floor(x % 60), ms = Math.round((x % 1) * 1000); const p = (n, l = 2) => String(n).padStart(l, '0'); return `${p(h)}:${p(m)}:${p(s)},${p(ms, 3)}`; };
let off = 0, n = 1, out = '';
['g1', 'g2', 'g3', 'g4', 'g5', 'g6', 'g7'].forEach((g) => {
  const ids = JSON.parse(fs.readFileSync(path.join(root, 'src/data', g + '.ids.json'), 'utf8'));
  const tm = JSON.parse(fs.readFileSync(path.join(root, 'src/data', g + '.timing.json'), 'utf8'));
  ids.forEach((id) => { tm[id].cues.forEach((c) => { out += `${n++}\n${f(off + c.s)} --> ${f(off + c.e)}\n${c.t}\n\n`; }); off += Math.ceil((tm[id].dur + 1) * 30) / 30; });
});
fs.writeFileSync(path.join(root, 'out', 'semua.srt'), out);
console.log('out/semua.srt', n - 1, 'cue,', (off / 60).toFixed(1), 'menit');
