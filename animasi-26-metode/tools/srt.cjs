/* Menggabungkan subtitle per segmen menjadi satu berkas .srt. Pemakaian: node tools/srt.cjs g1 */
const fs = require('fs'); const path = require('path');
const root = path.resolve(__dirname, '..'); const g = process.argv[2];
const ids = JSON.parse(fs.readFileSync(path.join(root, 'src/data', g + '.ids.json'), 'utf8'));
const tm = JSON.parse(fs.readFileSync(path.join(root, 'src/data', g + '.timing.json'), 'utf8'));
const f = (x) => { const h = Math.floor(x / 3600), m = Math.floor(x % 3600 / 60), s = Math.floor(x % 60), ms = Math.round((x % 1) * 1000); const p = (n, l = 2) => String(n).padStart(l, '0'); return `${p(h)}:${p(m)}:${p(s)},${p(ms, 3)}`; };
let off = 0, n = 1, out = '';
ids.forEach((id) => { tm[id].cues.forEach((c) => { out += `${n++}\n${f(off + c.s)} --> ${f(off + c.e)}\n${c.t}\n\n`; }); off += Math.ceil((tm[id].dur + 1) * 30) / 30; });
fs.mkdirSync(path.join(root, 'out'), { recursive: true });
fs.writeFileSync(path.join(root, 'out', g + '.srt'), out); console.log('out/' + g + '.srt', n - 1, 'cue');
