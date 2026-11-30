/* Lembar kontak bingkai uji: node tools/sheet.cjs out/sheet1.png a.png b.png ... (2 kolom, skala 1/2) */
const fs = require('fs'); const path = require('path');
const { PNG } = require(path.resolve(__dirname, '../node_modules/pngjs'));
const [out, ...files] = process.argv.slice(2);
const W = 640, H = 360, cols = 2, rows = Math.ceil(files.length / cols);
const sheet = new PNG({ width: W * cols, height: H * rows });
sheet.data.fill(255);
files.forEach((f, i) => {
  const src = PNG.sync.read(fs.readFileSync(f));
  const ox = (i % cols) * W, oy = Math.floor(i / cols) * H;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const si = ((y * 2) * src.width + (x * 2)) * 4, di = ((oy + y) * sheet.width + ox + x) * 4;
    sheet.data[di] = src.data[si]; sheet.data[di + 1] = src.data[si + 1]; sheet.data[di + 2] = src.data[si + 2]; sheet.data[di + 3] = 255;
  }
});
fs.writeFileSync(out, PNG.sync.write(sheet));
console.log(out, files.length);
