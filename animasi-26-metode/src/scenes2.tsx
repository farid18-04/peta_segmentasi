import React from 'react';
import { C, FONT, Frame, Nara, Timing, clamp } from './common';
import { Lereng, KELAS } from './scenes';
import { Box, Arrow, Note, Card, Chip, Tile, stepOf, rng, ph } from './kit';

export type SceneProps = { t: number; tm: Timing };
const G2 = 'Kelompok 2 · Klasik: optimasi dan energi';
const G3 = 'Kelompok 3 · Pembelajaran mesin klasik';
const G4 = 'Kelompok 4 · Deep learning';
const DIAG = 'DIAGRAM KONSEPTUAL, bukan arsitektur persis';
const SIDE = 840;
const Warn: React.FC = () => <text x="50" y="614" fontSize="16" fill={C.muted} fontFamily={FONT}>Menandai area pada gambar ≠ menilai bahaya atau risiko.</text>;
const Img: React.FC<{ children: React.ReactNode; x?: number; y?: number; s?: number }> = ({ children, x = 50, y = 110, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}>{children}</g>;

/* ---------- g2: Clustering ---------- */
const PTS = (() => {
  const r = rng(7), out: { x: number; y: number }[] = [];
  const cs = [[0.22, 0.72], [0.78, 0.25], [0.5, 0.55]];
  cs.forEach((c) => { for (let i = 0; i < 20; i++) out.push({ x: clamp(c[0] + (r() - 0.5) * 0.26, 0.04, 0.96), y: clamp(c[1] + (r() - 0.5) * 0.26, 0.04, 0.96) }); });
  return out;
})();
const KM = (() => {
  let cen = [{ x: 0.35, y: 0.3 }, { x: 0.6, y: 0.8 }, { x: 0.85, y: 0.55 }];
  const its: { cen: typeof cen; asg: number[] }[] = [];
  for (let it = 0; it < 5; it++) {
    const asg = PTS.map((p) => { let b = 0, bd = 9; cen.forEach((c, k) => { const d = (p.x - c.x) ** 2 + (p.y - c.y) ** 2; if (d < bd) { bd = d; b = k; } }); return b; });
    its.push({ cen, asg });
    cen = cen.map((c, k) => { const m = PTS.filter((_, i) => asg[i] === k); return m.length ? { x: m.reduce((a, p) => a + p.x, 0) / m.length, y: m.reduce((a, p) => a + p.y, 0) / m.length } : c; });
  }
  return its;
})();
const GCOL = [C.blue, C.amber, C.teal];
const GPAT = ['dots', 'hatch', 'grid'];
export const Clu: React.FC<SceneProps> = ({ t, tm }) => {
  const { step, p, at } = stepOf(t, tm);
  const it = step < 3 ? 0 : step === 3 ? Math.min(4, Math.floor(p * 5)) : 4;
  const k = KM[it];
  const spk = rng(3);
  const speck = Array.from({ length: 46 }, () => ({ x: spk() * 740 + 10, y: spk() * 455 + 10, c: Math.floor(spk() * 3) }));
  return (
    <Frame title="Clustering" group={G2} cues={tm.cues} t={t}>
      <Img><Lereng mode={step >= 6 ? 'kelas' : 'warna'} hi={step >= 6 ? ['tanah terbuka', 'vegetasi', 'sungai'] : []} />
        {step >= 6 ? <g>{speck.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r="6" fill={GCOL[s.c]} stroke="#fff" strokeWidth="2" opacity="0.9" />)}</g> : null}
      </Img>
      {step >= 1 ? (
        <Card x={SIDE} y={130} w={390} h={340} title="Bidang ciri" a={ph(t, at(1), at(1) + 0.8)}>
          <Note x={20} y={328} text="kecerahan →" size={15} />
          <text x="-6" y="190" fontSize="15" fontWeight="700" fill={C.muted} fontFamily={FONT} transform="rotate(-90 14 190)">kehijauan →</text>
          {PTS.map((q, i) => <circle key={i} cx={30 + q.x * 340} cy={290 - q.y * 240} r="7" fill={step >= 3 ? GCOL[k.asg[i]] : '#9D8BB4'} stroke="#fff" strokeWidth="2" />)}
          {step >= 2 ? k.cen.map((c, j) => <g key={j}><circle cx={30 + c.x * 340} cy={290 - c.y * 240} r="14" fill="none" stroke={C.ink} strokeWidth="4" /><text x={30 + c.x * 340} y={296 - c.y * 240} textAnchor="middle" fontSize="16" fontWeight="900" fill={C.ink} fontFamily={FONT}>+</text></g>) : null}
        </Card>
      ) : null}
      {step === 2 ? <Chip x={SIDE} y={500} text="Jumlah kelompok K = 3" /> : null}
      {step === 3 ? <Chip x={SIDE} y={500} text={`Ulangi: putaran ${it + 1}`} /> : null}
      {step === 4 ? <Chip x={SIDE} y={500} text="Seperti kancing menurut warna" /> : null}
      {step === 5 ? (
        <g><Card x={SIDE} y={496} w={390} h={96} title="Versi lunak: keanggotaan sebagian"><rect x="20" y="46" width="170" height="22" fill={C.blue} /><rect x="190" y="46" width="90" height="22" fill={C.amber} /><rect x="280" y="46" width="90" height="22" fill={C.teal} /></Card></g>
      ) : null}
      {step >= 6 ? <Chip x={SIDE} y={500} text="Hasil kasar dan berbintik" color={C.amber} /> : null}
      <Nara t={t} x={1190} y={560} s={0.7} />
      <Warn />
    </Frame>
  );
};

/* ---------- g2: Graph ---------- */
const NC = 7, NR = 5;
export const Gra: React.FC<SceneProps> = ({ t, tm }) => {
  const { step, at } = stepOf(t, tm);
  const gx = (c: number) => 110 + c * 105, gy = (r: number) => 170 + r * 90;
  const reg = (c: number) => (c < 4 ? 0 : 1);
  const edges: [number, number, number, number][] = [];
  for (let r = 0; r < NR; r++) for (let c = 0; c < NC; c++) { if (c + 1 < NC) edges.push([c, r, c + 1, r]); if (r + 1 < NR) edges.push([c, r, c, r + 1]); }
  const cutOn = ph(t, at(3), at(3) + 1.6);
  return (
    <Frame title="Graph" group={G2} cues={tm.cues} t={t} badge="DIAGRAM KONSEPTUAL, bukan keluaran model">
      <rect x="50" y="110" width="760" height="475" rx="14" fill="#fff" stroke={C.ink} strokeWidth="3" />
      {step >= 1 ? edges.map((e, i) => {
        const cross = reg(e[0]) !== reg(e[2]);
        const w = step >= 2 ? (cross ? 1.6 : 6) : 3;
        const cutting = cross && step >= 3;
        return <line key={i} x1={gx(e[0])} y1={gy(e[1])} x2={gx(e[2])} y2={gy(e[3])} stroke={cutting ? '#C62828' : '#7E6C95'} strokeWidth={w} strokeDasharray={cutting ? '8 8' : undefined} opacity={cutting ? 1 - 0.8 * cutOn : 1} />;
      }) : null}
      {Array.from({ length: NC * NR }, (_, i) => {
        const c = i % NC, r = Math.floor(i / NC), res = step >= 5;
        const fill = res ? (reg(c) === 0 ? C.blue : C.amber) : '#9D8BB4';
        return (
          <g key={i}>
            <circle cx={gx(c)} cy={gy(r)} r="17" fill={fill} stroke={C.ink} strokeWidth="2.5" />
            {res ? <circle cx={gx(c)} cy={gy(r)} r="17" fill={reg(c) === 0 ? 'url(#dots)' : 'url(#hatch)'} /> : null}
          </g>
        );
      })}
      {step >= 4 ? (
        <g>
          <text x={gx(1) - 40} y={gy(2) - 28} fontSize="20" fontWeight="800" fill={C.blue} fontFamily={FONT}>objek ✓</text>
          <text x={gx(5) - 30} y={gy(2) - 28} fontSize="20" fontWeight="800" fill={C.amber} fontFamily={FONT}>latar ✓</text>
        </g>
      ) : null}
      {step === 0 ? <Chip x={SIDE} y={170} text="Gambar sebagai jaring" /> : null}
      {step === 1 ? <Chip x={SIDE} y={170} text="Titik = simpul" /> : null}
      {step === 2 ? <Chip x={SIDE} y={170} text="Makin mirip, makin tebal" /> : null}
      {step === 3 ? <Chip x={SIDE} y={170} text="Potong benang paling tipis" /> : null}
      {step === 4 ? <Chip x={SIDE} y={170} text="Tandai sedikit titik" /> : null}
      {step === 5 ? <Chip x={SIDE} y={170} text="Batas mengikuti gambar" /> : null}
      {step >= 6 ? <Chip x={SIDE} y={170} text="Gambar besar → graf besar" color={C.amber} /> : null}
      <Nara t={t} x={1190} y={560} s={0.7} />
      <Warn />
    </Frame>
  );
};

/* ---------- g2: Active contour ---------- */
const blobR = (a: number) => 105 + 24 * Math.sin(3 * a) + 15 * Math.sin(5 * a + 1);
const ring = (cx: number, cy: number, f: (a: number) => number) => Array.from({ length: 91 }, (_, i) => { const a = (i / 90) * Math.PI * 2; return `${i ? 'L' : 'M'}${(cx + f(a) * Math.cos(a)).toFixed(1)} ${(cy + f(a) * Math.sin(a)).toFixed(1)}`; }).join('') + 'Z';
export const Act: React.FC<SceneProps> = ({ t, tm }) => {
  const { step, at } = stepOf(t, tm);
  const q = ph(t, at(1) + 0.3, at(4));
  const cx = 430, cy = 350;
  const wobble = (1 - q) * 3 * Math.sin(t * 5);
  return (
    <Frame title="Active contour dan variasional" group={G2} cues={tm.cues} t={t}>
      <rect x="50" y="110" width="760" height="475" rx="14" fill="#C8D8A8" stroke={C.ink} strokeWidth="3" />
      <path d={ring(50 + 380, 110 + 240, blobR)} fill="#4F8FBF" stroke="#2B6CB0" strokeWidth="3" />
      {step >= 1 ? <path d={ring(50 + 380, 110 + 240, (a) => blobR(a) + (1 - q) * 100 + wobble)} fill="none" stroke={C.blue} strokeWidth="6" strokeDasharray="14 7" /> : null}
      {step >= 4 ? <path d={ring(50 + 380, 110 + 240, blobR)} fill="none" stroke={C.purple} strokeWidth="7" /> : null}
      {step >= 2 && step <= 3 ? (
        <g>
          <Arrow x1={480} y1={150} x2={540} y2={195} color={C.teal} />
          <Note x={440} y={140} text="menjaga halus" size={20} color={C.teal} />
          <Arrow x1={150} y1={560} x2={210} y2={510} color={C.amber} />
          <Note x={100} y={580} text="ditarik ke tepi" size={20} color={C.amber} />
        </g>
      ) : null}
      {step === 0 ? <Chip x={SIDE} y={170} text="Menggerakkan kurva" /> : null}
      {step === 1 ? <Chip x={SIDE} y={170} text="Kurva melingkari objek" /> : null}
      {step === 2 || step === 3 ? <Chip x={SIDE} y={170} text="Dua tarikan" /> : null}
      {step === 4 ? <Chip x={SIDE} y={170} text="Seimbang → berhenti" /> : null}
      {step === 5 ? <Chip x={SIDE} y={170} text="Seperti karet gelang" /> : null}
      {step === 6 ? <Chip x={SIDE} y={170} text="Batas halus dan tertutup" /> : null}
      {step >= 7 ? <Chip x={SIDE} y={170} text="Posisi awal ikut menentukan" color={C.amber} /> : null}
      <Nara t={t} x={1190} y={560} s={0.7} />
      <Warn />
    </Frame>
  );
};

/* ---------- g3: fitur rancangan + klasifier ---------- */
const TILES = [
  { k: 'vegetasi', fill: '#2E7D32', pat: 'hatch', warna: 0.25, tekstur: 0.85 },
  { k: 'tanah', fill: '#C9A06A', pat: 'dots', warna: 0.75, tekstur: 0.35 },
  { k: 'air', fill: '#2B6CB0', pat: 'grid', warna: 0.5, tekstur: 0.15 }
];
export const Mlf: React.FC<SceneProps> = ({ t, tm }) => {
  const { step, at } = stepOf(t, tm);
  const guess = ph(t, at(3), at(3) + 1.5);
  return (
    <Frame title="Fitur rancangan + klasifier" group={G3} cues={tm.cues} t={t}>
      <Card x={50} y={120} w={640} h={400} title="Contoh yang sudah diberi nama">
        {TILES.map((q, i) => (
          <g key={q.k} transform={`translate(${30 + i * 200} 60)`} opacity={step >= 1 ? 1 : ph(t, 0.3 + i * 0.3, 1.2 + i * 0.3)}>
            <Tile x={0} y={0} s={120} fill={q.fill} pat={q.pat} mark="✓" />
            <text x="60" y="150" textAnchor="middle" fontSize="20" fontWeight="800" fill={C.ink} fontFamily={FONT}>{q.k}</text>
            {step >= 0 ? (
              <g transform="translate(0 168)" opacity={ph(t, 2.5 + i * 0.2, 3.5 + i * 0.2)}>
                <rect y="0" width={q.warna * 120} height="16" fill={C.purple} /><text x={q.warna * 120 + 6} y="14" fontSize="14" fill={C.muted} fontFamily={FONT}>warna</text>
                <rect y="26" width={q.tekstur * 120} height="16" fill={C.orange} /><text x={q.tekstur * 120 + 6} y="40" fontSize="14" fill={C.muted} fontFamily={FONT}>tekstur</text>
              </g>
            ) : null}
          </g>
        ))}
      </Card>
      <Card x={730} y={120} w={490} h={400} title="Potongan baru" a={ph(t, at(2), at(2) + 1)}>
        <Tile x={170} y={70} s={130} fill="#2E7D32" pat="hatch" mark={guess > 0.6 ? '' : '?'} />
        <g transform="translate(110 230)" opacity={step >= 2 ? 1 : 0}>
          <rect y="0" width={0.25 * 130} height="16" fill={C.purple} /><text x={0.25 * 130 + 6} y="14" fontSize="14" fill={C.muted} fontFamily={FONT}>warna</text>
          <rect y="26" width={0.85 * 130} height="16" fill={C.orange} /><text x={0.85 * 130 + 6} y="40" fontSize="14" fill={C.muted} fontFamily={FONT}>tekstur</text>
        </g>
        <g opacity={guess}><rect x="120" y="320" width="250" height="54" rx="27" fill={C.teal} /><text x="245" y="356" textAnchor="middle" fontSize="24" fontWeight="800" fill="#fff" fontFamily={FONT}>tebakan: vegetasi</text></g>
      </Card>
      {step === 0 ? <Chip x={50} y={540} text="Ciri dipilih manusia" /> : null}
      {step === 1 ? <Chip x={50} y={540} text="Belajar dari contoh bernama" /> : null}
      {step === 3 ? <Chip x={50} y={540} text="Tebak nama potongan baru" /> : null}
      {step === 4 ? <Chip x={50} y={540} text="Kunci: contoh + ciri" /> : null}
      {step >= 5 ? <Chip x={50} y={540} text="Ciri kurang tepat → hasil kurang tepat" color={C.amber} /> : null}
      <Nara t={t} x={1190} y={560} s={0.7} />
      <Warn />
    </Frame>
  );
};

/* ---------- g3: MRF / CRF ---------- */
const GC = 20, GR = 12, CS = 36;
const baseLabel = (c: number) => (c < 10 ? 0 : 1);
const NOISE = (() => { const r = rng(11), s = new Set<string>(); while (s.size < 22) { const c = Math.floor(r() * GC), rr = Math.floor(r() * GR); if (!(c === 4 && rr === 5)) s.add(c + ',' + rr); } return s; })();
const SMALL = '4,5';
export const Crf: React.FC<SceneProps> = ({ t, tm }) => {
  const { step, at } = stepOf(t, tm);
  const q = step === 2 ? ph(t, at(2), at(3)) : step > 2 ? 1 : 0;
  const lastShow = step >= 5;
  const keys = Array.from(NOISE);
  return (
    <Frame title="MRF dan CRF" group={G3} cues={tm.cues} t={t}>
      <g transform="translate(50 120)">
        {Array.from({ length: GC * GR }, (_, i) => {
          const c = i % GC, r = Math.floor(i / GC), key = c + ',' + r;
          let lab = baseLabel(c);
          const noisy = NOISE.has(key);
          const idx = keys.indexOf(key);
          const fixed = noisy && q * keys.length > idx;
          if (noisy && !fixed) lab = 1 - lab;
          const small = key === SMALL;
          const gone = small && step >= 5 && q >= 1 && lastShow;
          const fill = small && !gone ? '#B23A3A' : lab === 0 ? '#C9A06A' : '#2E7D32';
          return (
            <g key={i}>
              <rect x={c * CS} y={r * CS} width={CS - 2} height={CS - 2} fill={step >= 0 ? fill : '#999'} />
              <rect x={c * CS} y={r * CS} width={CS - 2} height={CS - 2} fill={small && !gone ? 'url(#hatch)' : lab === 0 ? 'url(#dots)' : 'url(#hatch)'} opacity="0.55" />
            </g>
          );
        })}
        <rect width={GC * CS - 2} height={GR * CS - 2} fill="none" stroke={C.ink} strokeWidth="3" />
      </g>
      {step === 0 ? <Chip x={SIDE - 40} y={140} text="Tebakan awal ada yang keliru" /> : null}
      {step === 1 ? <Chip x={SIDE - 40} y={140} text="Aturan: tetangga cenderung sama" /> : null}
      {step === 2 ? <Chip x={SIDE - 40} y={140} text="Cari susunan paling rapi" /> : null}
      {step === 3 ? <Chip x={SIDE - 40} y={140} text="Bintik dirapikan ✓" /> : null}
      {step >= 4 ? <Chip x={SIDE - 40} y={140} text="Objek kecil ikut terhapus?" color={C.amber} /> : null}
      {step >= 4 ? <g><circle cx={50 + 4 * CS + CS / 2} cy={120 + 5 * CS + CS / 2} r="30" fill="none" stroke={C.orange} strokeWidth="5" strokeDasharray="10 6" /><Note x={50} y={600} text="kotak merah kecil = objek sungguhan" size={17} /></g> : null}
      <Nara t={t} x={1190} y={560} s={0.7} />
    </Frame>
  );
};

/* ---------- g4 ---------- */
const Thumb: React.FC<{ x: number; y: number; s: number; mode: 'warna' | 'kelas' }> = ({ x, y, s, mode }) => <g transform={`translate(${x} ${y}) scale(${s})`}><Lereng mode={mode} /></g>;
export const Cnn: React.FC<SceneProps> = ({ t, tm }) => {
  const { step } = stepOf(t, tm);
  const names = ['Konvolusi 1', 'Konvolusi 2', 'Konvolusi 3'], subs = ['garis', 'bentuk', 'benda'];
  const act = step <= 1 ? -1 : step === 2 ? 0 : step === 3 ? 2 : 3;
  return (
    <Frame title="CNN untuk segmentasi semantik" group={G4} cues={tm.cues} t={t} badge={DIAG}>
      <Thumb x={40} y={230} s={0.3} mode="warna" />
      <Note x={40} y={215} text="Gambar" size={19} color={C.ink} />
      {names.map((n, i) => <React.Fragment key={n}><Arrow x1={i === 0 ? 270 : 270 + i * 230 - 24} y1={300} x2={290 + i * 230} y2={300} a={step >= 1 ? 1 : 0.2} /><Box x={290 + i * 230} y={250} w={190} h={100} label={n} sub={subs[i]} on={act === i || (act === 3)} a={step >= 1 ? 1 : 0.3} /></React.Fragment>)}
      <Arrow x1={980} y1={300} x2={1020} y2={300} a={step >= 4 ? 1 : 0.2} />
      <Note x={1020} y={215} text="Peta nama" size={19} color={C.ink} />
      <g opacity={step >= 4 ? 1 : 0.15}><Thumb x={1020} y={230} s={0.3} mode="kelas" /></g>
      {step === 0 ? <Chip x={60} y={470} text="Belajar ciri sendiri" /> : null}
      {step === 2 ? <Chip x={60} y={470} text="Lapisan awal: garis sederhana" /> : null}
      {step === 3 ? <Chip x={60} y={470} text="Lapisan dalam: bentuk rumit" /> : null}
      {step === 4 ? <Chip x={60} y={470} text="Keluaran: nama tiap titik" /> : null}
      {step >= 5 ? <Chip x={60} y={470} text="Butuh banyak gambar bertanda" color={C.amber} /> : null}
      <Nara t={t} x={1190} y={560} s={0.7} />
    </Frame>
  );
};

export const Unet: React.FC<SceneProps> = ({ t, tm }) => {
  const { step } = stepOf(t, tm);
  const lv = [0, 1, 2, 3];
  const encX = (i: number) => 150 + i * 120, encY = (i: number) => 170 + i * 70, w = (i: number) => 150 - i * 22;
  return (
    <Frame title="U-Net dan encoder–decoder" group={G4} cues={tm.cues} t={t} badge={DIAG}>
      {lv.map((i) => <Box key={'e' + i} x={encX(i)} y={encY(i)} w={w(i)} h={52} label={`turun ${i + 1}`} on={step === 1 || step === 4} fill={C.blue} />)}
      <Box x={150 + 4 * 120 - 20} y={170 + 4 * 70} w={96} h={52} label="ringkas" on={step === 1 || step === 4} fill={C.purple} />
      {lv.map((i) => <Box key={'d' + i} x={1130 - encX(i) - w(i) + 150} y={encY(i)} w={w(i)} h={52} label={`naik ${i + 1}`} on={step === 2 || step === 4} fill={C.teal} />)}
      {step >= 3 ? lv.map((i) => <Arrow key={'s' + i} x1={encX(i) + w(i)} y1={encY(i) + 26} x2={1130 - encX(i) - w(i) + 150 - 6} y2={encY(i) + 26} color={C.orange} dash a={0.95} />) : null}
      {step >= 3 ? <Note x={500} y={130} text="jalan pintas: bawa detail halus" size={22} color={C.amber} anchor="middle" /> : null}
      {step === 0 ? <Chip x={60} y={500} text="Ringkas lalu kembalikan ukuran" /> : null}
      {step === 1 ? <Chip x={60} y={500} text="Turun: apa isinya" /> : null}
      {step === 2 ? <Chip x={60} y={500} text="Naik: di mana letaknya" /> : null}
      {step === 4 ? <Chip x={60} y={500} text="Bentuk seperti huruf U" /> : null}
      {step >= 5 ? <Chip x={60} y={500} text="Dikenal di citra medis" /> : null}
      <Nara t={t} x={1190} y={560} s={0.7} />
    </Frame>
  );
};

export const Trf: React.FC<SceneProps> = ({ t, tm }) => {
  const { step, p } = stepOf(t, tm);
  const cs = 150, cols = 4, rows = 3;
  const focus = { c: 1, r: 1 };
  return (
    <Frame title="Transformer" group={G4} cues={tm.cues} t={t} badge={DIAG}>
      <g transform="translate(80 130)">
        <Thumb x={0} y={0} s={0.8} mode="warna" />
        {step >= 0 ? Array.from({ length: cols * rows }, (_, i) => { const c = i % cols, r = Math.floor(i / cols); return <rect key={i} x={c * (608 / cols)} y={r * (380 / rows)} width={608 / cols} height={380 / rows} fill="none" stroke="#fff" strokeWidth="3" opacity={step >= 0 ? 0.9 : 0} />; }) : null}
        {step >= 1 ? Array.from({ length: cols * rows }, (_, i) => {
          const c = i % cols, r = Math.floor(i / cols);
          if (c === focus.c && r === focus.r) return null;
          const k = Math.min(1, Math.max(0, p * 1.6 - (i * 0.03)));
          const x1 = (focus.c + 0.5) * (608 / cols), y1 = (focus.r + 0.5) * (380 / rows), x2 = (c + 0.5) * (608 / cols), y2 = (r + 0.5) * (380 / rows);
          return <line key={i} x1={x1} y1={y1} x2={x1 + (x2 - x1) * (step >= 2 ? 1 : k)} y2={y1 + (y2 - y1) * (step >= 2 ? 1 : k)} stroke={C.purple} strokeWidth="4" opacity="0.8" />;
        }) : null}
        {step >= 1 ? <rect x={focus.c * (608 / cols)} y={focus.r * (380 / rows)} width={608 / cols} height={380 / rows} fill="none" stroke={C.orange} strokeWidth="6" /> : null}
      </g>
      {step === 0 ? <Chip x={750} y={170} text="Potong jadi token" /> : null}
      {step >= 1 && step <= 2 ? <Chip x={750} y={170} text="Setiap token melihat semua" /> : null}
      {step === 3 ? <Chip x={750} y={170} text="Seperti rapat bebas bicara" /> : null}
      {step === 4 ? <Chip x={750} y={170} text="Kuat: konteks luas" /> : null}
      {step === 5 ? <Chip x={750} y={170} text="Butuh data banyak" color={C.amber} /> : null}
      {step >= 6 ? <g><Chip x={750} y={170} text="ViT = pengenal gambar" color={C.amber} /><Chip x={750} y={240} text="bukan metode segmentasi" color={C.amber} /></g> : null}
      <Nara t={t} x={1190} y={560} s={0.7} />
    </Frame>
  );
};

export const Hyb: React.FC<SceneProps> = ({ t, tm }) => {
  const { step } = stepOf(t, tm);
  return (
    <Frame title="Hibrida CNN–Transformer" group={G4} cues={tm.cues} t={t} badge={DIAG}>
      <Thumb x={50} y={230} s={0.28} mode="warna" />
      <Arrow x1={260} y1={300} x2={310} y2={300} />
      <Box x={310} y={250} w={190} h={100} label="Konvolusi" sub="detail dekat" on={step === 0 || step === 1 || step === 4} fill={C.blue} />
      <Arrow x1={500} y1={300} x2={540} y2={300} />
      <Box x={540} y={250} w={190} h={100} label="Transformer" sub="gambaran besar" on={step === 0 || step === 2 || step === 4} fill={C.purple} />
      <Arrow x1={730} y1={300} x2={770} y2={300} />
      <Box x={770} y={250} w={200} h={100} label="Dekoder U" sub="kembalikan ukuran" on={step === 3 || step === 4} fill={C.teal} />
      <Arrow x1={970} y1={300} x2={1010} y2={300} />
      <Thumb x={1010} y={230} s={0.28} mode="kelas" />
      {step === 0 ? <Chip x={60} y={470} text="Dua kekuatan digabung" /> : null}
      {step === 1 ? <Chip x={60} y={470} text="Konvolusi: detail dekat" /> : null}
      {step === 2 ? <Chip x={60} y={470} text="Transformer: konteks luas" /> : null}
      {step === 3 ? <Chip x={60} y={470} text="Dekoder berbentuk U" /> : null}
      {step >= 4 ? <Chip x={60} y={470} text="Rancangan berat dan beragam" color={C.amber} /> : null}
      <Nara t={t} x={1190} y={560} s={0.7} />
    </Frame>
  );
};

export const Mam: React.FC<SceneProps> = ({ t, tm }) => {
  const { step, p } = stepOf(t, tm);
  const n = 12, pos = step <= 1 ? 0 : step === 2 ? p * (n - 1) : n - 1;
  return (
    <Frame title="State-space (Mamba)" group={G4} cues={tm.cues} t={t} badge={DIAG}>
      <Note x={80} y={175} text="Kepingan gambar berjajar menjadi urutan" size={21} color={C.ink} />
      {Array.from({ length: n }, (_, i) => <rect key={i} x={80 + i * 90} y="200" width="80" height="80" rx="10" fill={i <= pos ? C.blue : '#E3D8EE'} stroke={C.ink} strokeWidth="2.5" />)}
      <Arrow x1={80 + pos * 90 + 40} y1={175} x2={80 + pos * 90 + 40} y2={195} color={C.orange} />
      <Box x={430} y={360} w={420} h={90} label="Catatan ringkas" sub="diperbarui tiap langkah" on={step >= 2} fill={C.purple} />
      {step >= 2 ? <Arrow x1={80 + pos * 90 + 40} y1={285} x2={560} y2={355} color={C.purple} /> : null}
      {step === 0 ? <Chip x={60} y={500} text="Model urutan" /> : null}
      {step === 1 ? <Chip x={60} y={500} text="Hubungan jarak jauh" /> : null}
      {step === 2 ? <Chip x={60} y={500} text="Tanpa bandingkan semua pasang" /> : null}
      {step === 3 ? <Chip x={60} y={500} text="Contoh: U-Mamba (biomedis)" /> : null}
      {step >= 4 ? <Chip x={60} y={500} text="Masih baru, satu rujukan" color={C.amber} /> : null}
      <Nara t={t} x={1190} y={560} s={0.7} />
    </Frame>
  );
};

const Jalan: React.FC<{ mode: 'sem' | 'ins' | 'pan' | 'warna' }> = ({ mode }) => (
  <g>
    <rect width="380" height="238" rx="10" fill={mode === 'warna' ? '#BFE3FA' : '#fff'} stroke={C.ink} strokeWidth="3" />
    {mode === 'pan' ? <rect y="0" width="380" height="110" rx="10" fill={C.teal} opacity="0.35" /> : mode === 'warna' ? null : null}
    {mode === 'pan' ? <rect y="110" width="380" height="128" fill="#9AA0A8" opacity="0.5" /> : null}
    {mode === 'warna' ? <rect y="110" width="380" height="128" fill="#6B6F76" /> : null}
    {([[40, 130], [210, 140]] as const).map(([x, y], i) => {
      const fill = mode === 'warna' ? (i ? '#C62828' : '#1F5FBF') : mode === 'sem' ? C.amber : i ? C.amber : C.blue;
      return <g key={i}><rect x={x} y={y} width="130" height="56" rx="12" fill={fill} stroke={C.ink} strokeWidth="2.5" /><rect x={x} y={y} width="130" height="56" rx="12" fill={mode !== 'warna' && (i === 0 && mode !== 'sem' ? true : false) ? 'url(#dots)' : mode !== 'warna' ? 'url(#hatch)' : 'none'} /><circle cx={x + 28} cy={y + 58} r="11" fill="#222" /><circle cx={x + 102} cy={y + 58} r="11" fill="#222" /></g>;
    })}
  </g>
);
export const Inst: React.FC<SceneProps> = ({ t, tm }) => {
  const { step } = stepOf(t, tm);
  const cols = [{ k: 'sem', n: 'Semantik: satu jenis' }, { k: 'ins', n: 'Instance: tiap benda' }, { k: 'pan', n: 'Panoptik: benda + latar' }] as const;
  return (
    <Frame title="Instance dan panoptik" group={G4} cues={tm.cues} t={t} badge={DIAG}>
      <g transform="translate(40 130) scale(0.46)"><Jalan mode="warna" /></g>
      <Note x={40} y={125} text="Gambar" size={19} color={C.ink} />
      {cols.map((c, i) => {
        const on = (c.k === 'sem' && step >= 1) || (c.k === 'ins' && step >= 2) || (c.k === 'pan' && step >= 3);
        return <g key={c.k} opacity={on ? 1 : 0.12} transform={`translate(${50 + i * 400} 330) scale(0.95)`}><Jalan mode={c.k} /><text x="0" y="276" fontSize="21" fontWeight="800" fill={C.ink} fontFamily={FONT}>{c.n}</text></g>;
      })}
      {step === 0 ? <Chip x={330} y={150} text="Dua mobil, bagaimana dibedakan?" /> : null}
      {step === 4 ? <Chip x={330} y={150} text="Ini nama tugas, bukan satu model" color={C.amber} /> : null}
      {step >= 5 ? <Chip x={330} y={150} text="Banyak model bisa mengerjakannya" color={C.amber} /> : null}
      <Nara t={t} x={1190} y={190} s={0.6} />
    </Frame>
  );
};

/* ---------- Transisi antar-kelompok ---------- */
export const Transisi: React.FC<SceneProps & { dari: string; ke: string; sub: string; title: string; group: string }> = ({ t, tm, dari, ke, sub, title, group }) => (
  <Frame title={title} group={group} cues={tm.cues} t={t} badge="Transisi">
    <g opacity={ph(t, 0.2, 1)}><Chip x={80} y={240} text={dari} /></g>
    <Arrow x1={500} y1={263} x2={640} y2={263} a={ph(t, 1, 1.8)} />
    <g opacity={ph(t, 1.8, 2.6)}><Chip x={660} y={240} text={ke} color={C.purple} /></g>
    <g opacity={ph(t, 3, 4)}><text x="660" y="340" fontSize="24" fill={C.muted} fontFamily={FONT}>{sub}</text></g>
    <Nara t={t} x={1100} y={330} s={1.6} wave />
    <Warn />
  </Frame>
);
