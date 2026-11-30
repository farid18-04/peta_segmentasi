/* Render beberapa frame uji ke out/stills/. Pemakaian: node tools/stills.cjs g1 id:detik id:detik ... */
const { execFileSync } = require('child_process');
const fs = require('fs'); const path = require('path');
const root = path.resolve(__dirname, '..');
const g = process.argv[2];
const ids = JSON.parse(fs.readFileSync(path.join(root, 'src/data', g + '.ids.json'), 'utf8'));
const tm = JSON.parse(fs.readFileSync(path.join(root, 'src/data', g + '.timing.json'), 'utf8'));
const off = {}; let a = 0; ids.forEach((id) => { off[id] = a; a += Math.ceil((tm[id].dur + 1) * 30); });
fs.mkdirSync(path.join(root, 'out/stills'), { recursive: true });
const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
process.argv.slice(3).forEach((q) => {
  const [id, sec] = q.split(':'); const frame = off[id] + Math.round(parseFloat(sec) * 30);
  const out = path.join(root, 'out/stills', `${g}-${id}-${sec}.png`);
  execFileSync(process.execPath, [path.join(root, 'node_modules/@remotion/cli/remotion-cli.js'), 'still', 'src/index.ts', g.toUpperCase(), out, `--frame=${frame}`, `--browser-executable=${EDGE}`], { cwd: root, stdio: 'pipe' });
  console.log(out);
});
