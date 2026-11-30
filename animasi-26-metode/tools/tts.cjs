/* Membuat suara (edge-tts, id-ID-ArdiNeural; butuh internet, tanpa kunci API) dan data waktu subtitle
   dari naskah markdown. Sumber tunggal: catatan-kerja/2026-11-16-animasi-26-metode-naskah-<g>.md
   Pemakaian: node tools/tts.cjs g1 */
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const g = process.argv[2] || 'g1';
const root = path.resolve(__dirname, '..');
const md = fs.readFileSync(path.resolve(root, '..', 'catatan-kerja', `2026-11-16-animasi-26-metode-naskah-${g}.md`), 'utf8');
const EDGE = process.env.EDGE_TTS || 'edge-tts';
const parts = md.split(/\n---\n/).slice(1);
const ids = JSON.parse(fs.readFileSync(path.join(root, 'src', 'data', `${g}.ids.json`), 'utf8'));
const out = {};
function ts(s) { const m = /(\d+):(\d+):(\d+),(\d+)/.exec(s); return (+m[1]) * 3600 + (+m[2]) * 60 + (+m[3]) + (+m[4]) / 1000; }
ids.forEach((id, i) => {
  const txt = (parts[i] || '').split('\n').filter((l) => l.startsWith('> ')).map((l) => l.slice(2)).join(' ').trim();
  if (!txt) throw new Error('narasi kosong: ' + id);
  const mp3 = path.join(root, 'public', 'audio', `${g}-${id}.mp3`);
  const vtt = path.join(root, 'public', 'audio', `${g}-${id}.srt`);
  execFileSync(EDGE, ['--voice', 'id-ID-ArdiNeural', '--rate=-5%', '--text', txt, '--write-media', mp3, '--write-subtitles', vtt], { stdio: 'pipe' });
  const cues = fs.readFileSync(vtt, 'utf8').trim().split(/\r?\n\r?\n/).map((b) => {
    const L = b.split(/\r?\n/); const t = /(\S+) --> (\S+)/.exec(L[1]);
    return { s: +ts(t[1]).toFixed(2), e: +ts(t[2]).toFixed(2), t: L.slice(2).join(' ') };
  });
  out[id] = { dur: cues[cues.length - 1].e, cues, text: txt };
  console.log(id, out[id].dur.toFixed(1) + ' dtk', txt.split(/\s+/).length + ' kata');
});
fs.writeFileSync(path.join(root, 'src', 'data', `${g}.timing.json`), JSON.stringify(out, null, 1));
