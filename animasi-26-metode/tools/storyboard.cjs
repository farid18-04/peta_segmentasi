/* Storyboard ringkas dari naskah + data waktu: node tools/storyboard.cjs → ../catatan-kerja/2026-11-16-animasi-26-metode-storyboard.md */
const fs = require('fs'); const path = require('path');
const root = path.resolve(__dirname, '..'); const cn = path.resolve(root, '..', 'catatan-kerja');
const mm = (x) => { const m = Math.floor(x / 60), s = Math.floor(x % 60); return `${m}:${String(s).padStart(2, '0')}`; };
let off = 0, md = '# Storyboard ringkas: animasi 26 metode\n\nDibuat otomatis dari naskah dan data waktu suara (`tools/storyboard.cjs`). Waktu = waktu global dalam komposisi SEMUA. Kolom "visual" dan "teks layar" diambil dari naskah tiap segmen; rincian gerak per kalimat ada di kode adegan (`src/G1.tsx`, `src/scenes2.tsx`, `src/scenes3.tsx`), bukan di tabel ini. Semua visual: simulasi atau diagram konseptual buatan sendiri (SVG di kode); teknik: Remotion (React/SVG), suara edge-tts.\n';
['g1', 'g2', 'g3', 'g4', 'g5', 'g6', 'g7'].forEach((g) => {
  const ids = JSON.parse(fs.readFileSync(path.join(root, 'src/data', g + '.ids.json'), 'utf8'));
  const tm = JSON.parse(fs.readFileSync(path.join(root, 'src/data', g + '.timing.json'), 'utf8'));
  const parts = fs.readFileSync(path.join(cn, `2026-11-16-animasi-26-metode-naskah-${g}.md`), 'utf8').split(/\n---\n/).slice(1);
  md += `\n## Kelompok ${g.slice(1)}\n`;
  ids.forEach((id, i) => {
    const p = parts[i] || '';
    const title = (/^##\s*(.+)$/m.exec(p) || [])[1] || id;
    const vis = (/\*\*Visual:\*\*\s*([^\n]+)/.exec(p) || [])[1] || '(adegan transisi)';
    const lay = (/\*\*Teks layar:\*\*\s*([^\n]+)/.exec(p) || [])[1] || '(lihat kode)';
    const cat = (/\*\*Catatan:\*\*\s*([^\n]+)/.exec(p) || [])[1] || '';
    const dur = Math.ceil((tm[id].dur + 1) * 30) / 30;
    md += `\n### ${title} — ${mm(off)} s.d. ${mm(off + dur)} (${dur.toFixed(0)} dtk)\n- **Visual:** ${vis}\n- **Teks layar:** ${lay}\n- **Aset:** komponen SVG buatan sendiri; Nara (tokoh orisinal); tanpa musik\n- **Catatan akurasi:** ${cat}\n\n| Waktu | Narasi (kalimat) |\n|---|---|\n`;
    tm[id].cues.forEach((c) => { md += `| ${mm(off + c.s)}–${mm(off + c.e)} | ${c.t} |\n`; });
    off += dur;
  });
});
fs.writeFileSync(path.join(cn, '2026-11-16-animasi-26-metode-storyboard.md'), md);
console.log('ok', (off / 60).toFixed(1), 'menit');
