import React from 'react';
import { C, FONT, Frame, Nara, clamp } from './common';
import { Lereng, KELAS, LERENG } from './scenes';
import { Box, Arrow, Note, Card, Chip, Tile, stepOf, rng, ph } from './kit';
import type { SceneProps } from './scenes2';

const G5 = 'Kelompok 5 · Foundation model dan promptable';
const G6 = 'Kelompok 6 · Strategi pelatihan (lintas)';
const G7 = 'Kelompok 7 · Komponen pipeline';
const DIAG = 'DIAGRAM KONSEPTUAL, bukan arsitektur persis';
const SIDE = 840;
const Warn: React.FC = () => <text x="50" y="614" fontSize="16" fill={C.muted} fontFamily={FONT}>Menandai area pada gambar ≠ menilai bahaya atau risiko.</text>;
const Img: React.FC<{ children: React.ReactNode; x?: number; y?: number; s?: number }> = ({ children, x = 50, y = 110, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}>{children}</g>;

/* ---------- g5 ---------- */
export const Sam: React.FC<SceneProps> = ({ t, tm }) => {
  const { step, at } = stepOf(t, tm);
  const click = step >= 2 && step < 4, box = step >= 4;
  return (
    <Frame title="SAM (Segment Anything)" group={G5} cues={tm.cues} t={t}>
      <Img><Lereng mode="kelas" hi={click ? ['rumah'] : box ? ['vegetasi'] : []} mix={step >= 2 ? ph(t, at(2) + 0.3, at(2) + 1.3) : 0} /></Img>
      {click ? <g><circle cx={50 + 170} cy={110 + 340} r="12" fill="#FFD84D" stroke={C.ink} strokeWidth="4" /><Note x={50 + 190} y={110 + 330} text="klik" size={22} color={C.ink} /></g> : null}
      {box ? <rect x={50} y={110 + 290} width="250" height="140" fill="none" stroke={C.ink} strokeWidth="5" strokeDasharray="12 8" /> : null}
      {step === 0 ? <Chip x={SIDE} y={170} text="Dilatih >1 miliar mask" /> : null}
      {step === 1 ? <Chip x={SIDE} y={170} text="Tanpa menyebut nama objek" /> : null}
      {step === 2 || step === 3 ? <Chip x={SIDE} y={170} text="Petunjuk: klik" /> : null}
      {step === 4 ? <Chip x={SIDE} y={170} text="Petunjuk: kotak" /> : null}
      {step >= 5 ? <Chip x={SIDE} y={170} text="Tidak tahu apa objeknya" color={C.amber} /> : null}
      <Nara t={t} x={1190} y={560} s={0.7} />
      <Warn />
    </Frame>
  );
};

export const Samv: React.FC<SceneProps> = ({ t, tm }) => {
  const { step } = stepOf(t, tm);
  const br = [{ k: 'Lebih rapi', s: 'mask halus', y: 160 }, { k: 'Lebih ringan', s: 'ponsel, perangkat kecil', y: 300 }, { k: 'Lebih khusus', s: 'citra medis', y: 440 }];
  return (
    <Frame title="Turunan SAM" group={G5} cues={tm.cues} t={t} badge={DIAG}>
      <Box x={120} y={290} w={240} h={110} label="SAM" sub="model asal" on fill={C.purple} />
      {br.map((b, i) => (
        <g key={b.k} opacity={step >= i + 1 ? 1 : 0.2}>
          <Arrow x1={360} y1={345} x2={560} y2={b.y + 40} />
          <Box x={570} y={b.y} w={330} h={90} label={b.k} sub={b.s} on={step === i + 1} fill={[C.blue, C.teal, C.amber][i]} />
        </g>
      ))}
      {step >= 4 ? <Chip x={940} y={300} text="Tiap nama beda cara kerja" color={C.amber} /> : null}
      <Nara t={t} x={1190} y={560} s={0.7} />
    </Frame>
  );
};

export const Sam2: React.FC<SceneProps> = ({ t, tm }) => {
  const { step, at } = stepOf(t, tm);
  const fr = [0, 1, 2];
  const prog = ph(t, at(2), at(4));
  return (
    <Frame title="SAM 2 (citra dan video)" group={G5} cues={tm.cues} t={t}>
      {fr.map((i) => {
        const cx = 120 + i * 130 + (i === 0 ? 0 : 0), shown = step >= 1 && (i === 0 || prog > i * 0.3);
        return (
          <g key={i} transform={`translate(${60 + i * 400} 200)`}>
            <rect width="360" height="220" rx="12" fill="#BFE3FA" stroke={C.ink} strokeWidth="3" />
            <rect y="140" width="360" height="80" fill="#6B6F76" />
            <rect x={60 + i * 90} y="105" width="120" height="52" rx="10" fill="#C62828" stroke={C.ink} strokeWidth="2.5" />
            <circle cx={90 + i * 90} cy="160" r="10" fill="#222" /><circle cx={150 + i * 90} cy="160" r="10" fill="#222" />
            {shown ? <rect x={52 + i * 90} y="97" width="136" height="68" rx="12" fill={C.blue} opacity="0.4" stroke={C.blue} strokeWidth="4" /> : null}
            {shown ? <rect x={52 + i * 90} y="97" width="136" height="68" rx="12" fill="url(#dots)" /> : null}
            {i === 0 && step >= 1 ? <g><circle cx={120} cy={125} r="9" fill="#FFD84D" stroke={C.ink} strokeWidth="3" /><text x={136} y={118} fontSize="19" fontWeight="800" fill={C.ink} fontFamily={FONT}>klik</text></g> : null}
            <text x="0" y="252" fontSize="19" fontWeight="700" fill={C.muted} fontFamily={FONT}>frame {i + 1}</text>
          </g>
        );
      })}
      {step >= 2 ? <Arrow x1={440} y1={470} x2={880} y2={470} color={C.purple} /> : null}
      {step >= 2 ? <Note x={660} y={510} text="memori antarframe" size={21} color={C.purple} anchor="middle" /> : null}
      {step === 0 ? <Chip x={60} y={540} text="Prompt diperluas ke video" /> : null}
      {step === 1 ? <Chip x={60} y={540} text="Tandai di satu frame" /> : null}
      {step === 3 || step === 4 ? <Chip x={60} y={540} text="Mask mengikuti objek" /> : null}
      {step >= 5 ? <Chip x={60} y={540} text="Objek tertutup → periksa lagi" color={C.amber} /> : null}
      <Nara t={t} x={1190} y={560} s={0.7} />
    </Frame>
  );
};

const Rumahs: React.FC<{ hi: number; tree: number }> = ({ hi, tree }) => (
  <g>
    <rect width="760" height="475" rx="14" fill="#BFE3FA" stroke={C.ink} strokeWidth="3" />
    <rect y="300" width="760" height="175" fill="#C8D8A8" />
    {[90, 330, 560].map((x, i) => (
      <g key={i}>
        <rect x={x} y="250" width="130" height="90" fill="#F2E6D0" stroke={C.ink} strokeWidth="2.5" /><path d={`M${x - 14} 250L${x + 65} 190L${x + 144} 250Z`} fill="#B23A3A" stroke={C.ink} strokeWidth="2.5" />
        {hi > 0 ? <g opacity={hi}><rect x={x} y="250" width="130" height="90" fill={C.blue} opacity="0.55" /><rect x={x} y="250" width="130" height="90" fill="url(#dots)" /><path d={`M${x - 14} 250L${x + 65} 190L${x + 144} 250Z`} fill={C.blue} opacity="0.55" /><path d={`M${x - 14} 250L${x + 65} 190L${x + 144} 250Z`} fill="url(#dots)" /></g> : null}
      </g>
    ))}
    {[240, 480].map((x, i) => (
      <g key={i}><rect x={x} y="320" width="16" height="60" fill="#6D4C41" /><circle cx={x + 8} cy="300" r="38" fill="#3E8E41" stroke={C.ink} strokeWidth="2.5" />{tree > 0 ? <g opacity={tree}><circle cx={x + 8} cy="300" r="38" fill={C.amber} opacity="0.6" /><circle cx={x + 8} cy="300" r="38" fill="url(#hatch)" /></g> : null}</g>
    ))}
  </g>
);
export const Sam3: React.FC<SceneProps> = ({ t, tm }) => {
  const { step, at } = stepOf(t, tm);
  const typed = step >= 1 ? 'bus sekolah kuning'.slice(0, Math.min(18, Math.floor((t - at(1)) * 7))) : '';
  const word = step >= 3 ? (step >= 4 ? 'pohon' : 'rumah') : step >= 1 ? typed : '';
  return (
    <Frame title="SAM 3 (konsep teks)" group={G5} cues={tm.cues} t={t}>
      <Img><Rumahs hi={step >= 3 && step < 5 ? ph(t, at(3), at(3) + 1) : 0} tree={step >= 5 ? ph(t, at(5), at(5) + 1) : 0} /></Img>
      <Card x={SIDE} y={150} w={390} h={110} title="Ketik konsep">
        <rect x="16" y="46" width="358" height="46" rx="10" fill="#F6F1FB" stroke={C.line} strokeWidth="2" />
        <text x="28" y="78" fontSize="26" fontWeight="700" fill={C.ink} fontFamily={FONT}>{step >= 2 ? (step >= 5 ? 'pohon' : 'rumah') : typed}{Math.floor(t * 2) % 2 === 0 ? '|' : ''}</text>
      </Card>
      {step === 0 ? <Chip x={SIDE} y={300} text="Petunjuk berganti" /> : null}
      {step === 1 ? <Chip x={SIDE} y={300} text="Frasa kata benda" /> : null}
      {step === 3 || step === 4 ? <Chip x={SIDE} y={300} text="Semua yang cocok ditandai" /> : null}
      {step >= 6 ? <Chip x={SIDE} y={300} text="Konsep samar → bisa keliru" color={C.amber} /> : null}
      <Nara t={t} x={1190} y={560} s={0.7} />
      <Warn />
    </Frame>
  );
};

export const Gdsam: React.FC<SceneProps> = ({ t, tm }) => {
  const { step } = stepOf(t, tm);
  return (
    <Frame title="Teks → deteksi → mask" group={G5} cues={tm.cues} t={t} badge={DIAG}>
      <Box x={60} y={260} w={170} h={90} label="“sungai”" sub="teks" on={step >= 1} fill={C.purple} />
      <Arrow x1={230} y1={305} x2={290} y2={305} a={step >= 1 ? 1 : 0.2} />
      <Box x={290} y={250} w={230} h={110} label="Pendeteksi" sub="teks → kotak" on={step === 1 || step === 2} fill={C.blue} />
      <Arrow x1={520} y1={305} x2={580} y2={305} a={step >= 2 ? 1 : 0.2} />
      <Box x={580} y={250} w={230} h={110} label="SAM" sub="kotak → mask" on={step === 2 || step === 3} fill={C.teal} />
      <Arrow x1={810} y1={305} x2={870} y2={305} a={step >= 3 ? 1 : 0.2} />
      <g opacity={step >= 3 ? 1 : 0.15} transform="translate(880 215) scale(0.32)"><Lereng mode="kelas" hi={['sungai']} /></g>
      {step >= 4 ? <g><Note x={290} y={420} text="kotak salah → mask salah" size={23} color={C.amber} /><rect x={310} y={440} width="190" height="12" fill={C.amber} /></g> : null}
      {step === 0 ? <Chip x={60} y={500} text="Dua alat dirangkai" /> : null}
      {step === 5 ? <Chip x={60} y={500} text="Rangkaian praktis, bukan satu model" color={C.amber} /> : null}
      <Nara t={t} x={1190} y={560} s={0.7} />
    </Frame>
  );
};

/* ---------- g6 ---------- */
export const Semi: React.FC<SceneProps> = ({ t, tm }) => {
  const { step } = stepOf(t, tm);
  return (
    <Frame title="Semi-supervised" group={G6} cues={tm.cues} t={t} badge={DIAG}>
      <Card x={50} y={120} w={330} h={250} title="Bertanda (sedikit)">
        {[0, 1, 2].map((i) => <Tile key={i} x={26 + i * 100} y={70} s={80} fill={['#2E7D32', '#C9A06A', '#2B6CB0'][i]} pat={['hatch', 'dots', 'grid'][i]} mark="✓" />)}
      </Card>
      <Card x={410} y={120} w={410} h={250} title="Tanpa tanda (banyak)" a={step >= 1 ? 1 : 0.2}>
        {Array.from({ length: 12 }, (_, i) => <Tile key={i} x={22 + (i % 6) * 62} y={52 + Math.floor(i / 6) * 70} s={52} fill="#D6C9E6" mark="?" stroke={C.line} />)}
      </Card>
      {step >= 2 ? (
        <g>
          <Card x={50} y={400} w={770} h={150} title="Satu gambar, dua tampilan: jawabannya harus sama">
            <Tile x={60} y={56} s={70} fill="#2E7D32" pat="hatch" /><Tile x={200} y={56} s={70} fill="#5F8F62" pat="hatch" />
            <Note x={50} y={140} text="asli" size={16} /><Note x={186} y={140} text="buram/gelap" size={16} />
            <text x="330" y="100" fontSize="40" fontWeight="900" fill={C.teal} fontFamily={FONT}>=</text>
            <Note x={380} y={100} text="konsisten → pelajaran tambahan" size={22} color={C.teal} />
          </Card>
        </g>
      ) : null}
      {step === 0 ? <Chip x={SIDE} y={170} text="Menandai itu melelahkan" /> : null}
      {step >= 4 ? <Chip x={SIDE} y={170} text="Cara melatih, bukan model baru" color={C.amber} /> : null}
      <Nara t={t} x={1190} y={560} s={0.7} />
    </Frame>
  );
};

export const Weak: React.FC<SceneProps> = ({ t, tm }) => {
  const { step, at } = stepOf(t, tm);
  return (
    <Frame title="Weakly-supervised" group={G6} cues={tm.cues} t={t}>
      <Img><Lereng mode="warna" />
        {step >= 1 ? <g><circle cx={170} cy={340} r="10" fill="#FFD84D" stroke={C.ink} strokeWidth="3" /><path d="M520 300C560 280 600 300 640 320" fill="none" stroke="#FFD84D" strokeWidth="7" strokeLinecap="round" /><rect x={290} y={250} width="170" height="120" fill="none" stroke="#FFD84D" strokeWidth="5" strokeDasharray="10 6" /></g> : null}
        {step >= 3 ? <ellipse cx={170} cy={345} rx={30 + 14 * Math.sin(t * 3)} ry="22" fill="#E53935" opacity={0.55 * ph(t, at(3), at(3) + 1)} /> : null}
        {step >= 4 ? <g opacity={ph(t, at(4), at(4) + 1)}><path d="M110 300H230V380H110Z" fill={C.blue} opacity="0.5" /><path d="M96 300L170 250L244 300Z" fill={C.blue} opacity="0.5" /></g> : null}
      </Img>
      {step === 0 ? <Chip x={SIDE} y={170} text="Tanda hanya kasar" /> : null}
      {step === 1 || step === 2 ? <g><Chip x={SIDE} y={170} text="Titik · coretan · kotak" /><Chip x={SIDE} y={240} text="Daftar isi gambar" /></g> : null}
      {step === 3 ? <Chip x={SIDE} y={170} text="Peta aktivasi: bagian khas" /> : null}
      {step >= 4 ? <Chip x={SIDE} y={170} text="Benih mask, perlu disempurnakan" color={C.amber} /> : null}
      <Nara t={t} x={1190} y={560} s={0.7} />
      <Warn />
    </Frame>
  );
};

export const Unsup: React.FC<SceneProps> = ({ t, tm }) => {
  const { step, at } = stepOf(t, tm);
  const pts = React.useMemo(() => { const r = rng(21), out: { x: number; y: number; k: number }[] = []; [[220, 240], [560, 220], [390, 420]].forEach((c, k) => { for (let i = 0; i < 22; i++) out.push({ x: c[0] + (r() - 0.5) * 190, y: c[1] + (r() - 0.5) * 150, k }); }); return out; }, []);
  const col = [C.blue, C.amber, C.teal], pat = ['dots', 'hatch', 'grid'];
  const grouped = step >= 3;
  return (
    <Frame title="Unsupervised dan self-supervised" group={G6} cues={tm.cues} t={t} badge={DIAG}>
      <rect x="50" y="110" width="760" height="475" rx="14" fill="#fff" stroke={C.ink} strokeWidth="3" />
      {pts.map((q, i) => <g key={i}><circle cx={q.x + 60} cy={q.y} r="11" fill={grouped ? col[q.k] : '#9D8BB4'} stroke="#fff" strokeWidth="2" />{grouped ? <circle cx={q.x + 60} cy={q.y} r="11" fill={`url(#${pat[q.k]})`} /> : null}</g>)}
      {step >= 5 ? ['kelompok A', 'kelompok B', 'kelompok C'].map((n, i) => <g key={n} opacity={ph(t, at(5) + i * 0.4, at(5) + i * 0.4 + 0.8)}><Note x={[210, 560, 390][i]} y={[150, 130, 560][i]} text={n} size={22} color={C.ink} /></g>) : null}
      {step >= 5 ? <g opacity={ph(t, at(5) + 1.4, at(5) + 2.2)}><Chip x={SIDE} y={300} text="Nama menyusul dari manusia" /></g> : null}
      {step === 0 ? <Chip x={SIDE} y={170} text="Tanpa nama apa pun" /> : null}
      {step === 1 || step === 2 ? <Chip x={SIDE} y={170} text="Belajar dari struktur gambar" /> : null}
      {step === 3 ? <Chip x={SIDE} y={170} text="Ciri mirip → satu kelompok" /> : null}
      {step === 4 ? <Chip x={SIDE} y={170} text="Self-supervised: tugas buatan" /> : null}
      {step >= 6 ? <Chip x={SIDE} y={170} text="Dua hal, tidak sama persis" color={C.amber} /> : null}
      <Nara t={t} x={1190} y={560} s={0.7} />
    </Frame>
  );
};

export const Uda: React.FC<SceneProps> = ({ t, tm }) => {
  const { step } = stepOf(t, tm);
  return (
    <Frame title="Domain adaptation" group={G6} cues={tm.cues} t={t} badge={DIAG}>
      <Card x={60} y={150} w={400} h={300} title="Sumber: gambar sintetis, bertanda">
        <rect x="40" y="60" width="320" height="200" rx="10" fill="#9CCBE8" /><rect x="40" y="170" width="320" height="90" fill="#7A7F86" /><rect x="90" y="130" width="110" height="50" rx="8" fill="#C62828" /><rect x="40" y="60" width="320" height="200" rx="10" fill="url(#grid)" opacity="0.25" />
      </Card>
      <Card x={820} y={150} w={400} h={300} title="Target: foto nyata, tanpa tanda" a={step >= 1 ? 1 : 0.25}>
        <rect x="40" y="60" width="320" height="200" rx="10" fill="#B5CFE0" /><rect x="40" y="170" width="320" height="90" fill="#8C9096" /><rect x="220" y="125" width="110" height="52" rx="14" fill="#9A3A3A" />
        {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={50 + (i * 53) % 300} cy={70 + (i * 37) % 180} r="2.5" fill="#fff" opacity="0.5" />)}
      </Card>
      <g opacity={step >= 2 ? 1 : 0.15}>
        <Arrow x1={470} y1={300} x2={810} y2={300} color={C.purple} />
        <Box x={520} y={252} w={240} h={96} label="Penyelaras" sub="buat tampak mirip" on fill={C.purple} />
      </g>
      {step === 0 ? <Chip x={60} y={500} text="Latih di sintetis" /> : null}
      {step === 1 ? <Chip x={60} y={500} text="Pakai di foto nyata: hasil turun" color={C.amber} /> : null}
      {step === 2 || step === 3 ? <Chip x={60} y={500} text="Sumber bertanda → target tanpa tanda" /> : null}
      {step >= 4 ? <Chip x={60} y={500} text="Gambar target harus tersedia" color={C.amber} /> : null}
      <Nara t={t} x={1190} y={560} s={0.7} />
    </Frame>
  );
};

export const Dg: React.FC<SceneProps> = ({ t, tm }) => {
  const { step, at } = stepOf(t, tm);
  return (
    <Frame title="Domain generalization" group={G6} cues={tm.cues} t={t} badge="KONSEP, belum ada algoritma tercatat di peta">
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${60 + i * 220} 170)`} opacity={step >= 1 ? 1 : 0.3}>
          <rect width="190" height="120" rx="10" fill={['#9CCBE8', '#E5C48B', '#B8B3D9'][i]} stroke={C.ink} strokeWidth="3" /><rect width="190" height="120" rx="10" fill={`url(#${['dots', 'hatch', 'grid'][i]})`} opacity="0.35" />
          <text x="95" y="150" textAnchor="middle" fontSize="19" fontWeight="800" fill={C.ink} fontFamily={FONT}>domain latih {i + 1}</text>
        </g>
      ))}
      <Box x={330} y={360} w={220} h={90} label="Model" sub="variasi saat latih" on={step >= 3} fill={C.purple} />
      <Arrow x1={400} y1={310} x2={430} y2={355} a={step >= 3 ? 1 : 0.2} />
      <g transform="translate(800 170)">
        <rect width="190" height="120" rx="10" fill="#E3D8EE" stroke={C.ink} strokeWidth="3" strokeDasharray="10 6" />
        <text x="95" y="75" textAnchor="middle" fontSize="54" fontWeight="900" fill={C.muted} fontFamily={FONT}>?</text>
        <text x="95" y="150" textAnchor="middle" fontSize="19" fontWeight="800" fill={C.ink} fontFamily={FONT}>domain baru</text>
      </g>
      <Arrow x1={550} y1={400} x2={880} y2={300} a={step >= 4 ? 1 : 0.2} color={C.teal} />
      <rect x="800" y="170" width="190" height="120" fill="#1D1030" opacity={step >= 1 && step < 4 ? 0.55 : 0} />
      {step === 1 ? <Chip x={60} y={500} text="Tanpa gambar dari tempat baru" /> : null}
      {step === 2 ? <Chip x={60} y={500} text="Beda dari adaptasi: tak boleh melihat target" /> : null}
      {step === 3 ? <Chip x={60} y={500} text="Latih dengan banyak variasi" /> : null}
      {step === 4 ? <Chip x={60} y={500} text="Uji langsung di domain baru" /> : null}
      {step >= 5 ? <Chip x={60} y={500} text="Sulit, tanpa jaminan" color={C.amber} /> : null}
      <Nara t={t} x={1190} y={560} s={0.7} />
    </Frame>
  );
};

/* ---------- g7 ---------- */
const MW = 22, MH = 13, MC = 34;
const SHAPE = (() => {
  const g: number[][] = Array.from({ length: MH }, () => Array(MW).fill(0));
  for (let r = 3; r < 10; r++) for (let c = 6; c < 16; c++) g[r][c] = 1;
  g[5][9] = 0; g[6][12] = 0; g[7][8] = 0; // lubang
  g[1][2] = 1; g[11][19] = 1; g[1][18] = 1; g[11][3] = 1; // bintik
  return g;
})();
const op = (g: number[][], dil: boolean) => g.map((row, r) => row.map((_, c) => { let any = false, all = true; for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) { const v = (g[r + dr] || [])[c + dc] || 0; if (v) any = true; else all = false; } return dil ? (any ? 1 : 0) : (all ? 1 : 0); }));
const ERO = op(SHAPE, false), DIL = op(SHAPE, true);
const CLOSEOPEN = (() => { const o = op(op(SHAPE, false), true); return op(op(o, true), false); })();
const MaskGrid: React.FC<{ g: number[][]; x: number; y: number; s: number; title: string; hl?: boolean }> = ({ g, x, y, s, title, hl }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {g.map((row, r) => row.map((v, c) => <rect key={r + '-' + c} x={c * MC} y={r * MC} width={MC - 2} height={MC - 2} fill={v ? C.blue : '#EFE8F7'} />))}
    {g.map((row, r) => row.map((v, c) => v ? <rect key={'p' + r + '-' + c} x={c * MC} y={r * MC} width={MC - 2} height={MC - 2} fill="url(#dots)" /> : null))}
    <rect width={MW * MC - 2} height={MH * MC - 2} fill="none" stroke={hl ? C.orange : C.ink} strokeWidth={hl ? 8 : 4} />
    <text x="0" y={MH * MC + 34} fontSize="30" fontWeight="800" fill={C.ink} fontFamily={FONT}>{title}</text>
  </g>
);
export const Morf: React.FC<SceneProps> = ({ t, tm }) => {
  const { step } = stepOf(t, tm);
  const s = 0.5;
  return (
    <Frame title="Morfologi matematis" group={G7} cues={tm.cues} t={t}>
      <MaskGrid g={SHAPE} x={50} y={130} s={s} title="Mask berantakan" hl={step <= 1} />
      <g opacity={step >= 2 ? 1 : 0.12}><MaskGrid g={ERO} x={440} y={130} s={s} title="Erosi: bintik hilang" hl={step === 2 || step === 3} /></g>
      <g opacity={step >= 4 ? 1 : 0.12}><MaskGrid g={DIL} x={830} y={130} s={s} title="Dilasi: lubang menutup" hl={step === 4} /></g>
      <g opacity={step >= 5 ? 1 : 0.12}><MaskGrid g={CLOSEOPEN} x={440} y={380} s={s} title="Gabungan: lebih bersih" hl={step === 5} /></g>
      {step === 1 ? <g><rect x={50 + 6 * MC * s} y={130 + 4 * MC * s} width={3 * MC * s} height={3 * MC * s} fill="none" stroke={C.orange} strokeWidth="5" /><Note x={50} y={125} text="cetakan kecil digeser" size={18} color={C.amber} /></g> : null}
      {step >= 6 ? <Chip x={50} y={470} text="Jarang jadi hasil akhir" /> : null}
      {step >= 7 ? <Chip x={50} y={530} text="Cetakan terlalu besar → bagian penting hilang" color={C.amber} /> : null}
      <Nara t={t} x={1190} y={560} s={0.7} />
    </Frame>
  );
};

export const Sp: React.FC<SceneProps> = ({ t, tm }) => {
  const { step, at } = stepOf(t, tm);
  const cell = 760 / 16, cellH = 475 / 10;
  const colors = React.useMemo(() => {
    if (typeof document === 'undefined') return [] as string[];
    const cv = document.createElement('canvas').getContext('2d');
    if (!cv) return [] as string[];
    const arr: string[] = [];
    for (let r = 0; r < 10; r++) for (let c = 0; c < 16; c++) {
      const x = (c + 0.5) * cell, y = (r + 0.5) * cellH;
      let col = '#BFE3FA';
      LERENG.forEach((s) => { if (cv.isPointInPath(new Path2D(s.d), x, y)) col = s.color; });
      arr.push(col);
    }
    return arr;
  }, []);
  const mos = ph(t, at(2), at(2) + 1.6);
  return (
    <Frame title="Superpiksel" group={G7} cues={tm.cues} t={t}>
      <Img>
        <Lereng mode="warna" />
        {step >= 1 ? <g opacity={ph(t, at(1), at(1) + 1)}>{Array.from({ length: 160 }, (_, i) => { const c = i % 16, r = Math.floor(i / 16); return <rect key={i} x={c * cell} y={r * cellH} width={cell} height={cellH} fill="none" stroke="#fff" strokeWidth="2.5" />; })}</g> : null}
        {step >= 2 ? <g opacity={mos}>{colors.map((col, i) => { const c = i % 16, r = Math.floor(i / 16); return <rect key={i} x={c * cell} y={r * cellH} width={cell} height={cellH} fill={col} stroke="#fff" strokeWidth="2" />; })}</g> : null}
      </Img>
      {step === 0 ? <Chip x={SIDE} y={170} text="Sangat banyak titik" /> : null}
      {step === 1 ? <Chip x={SIDE} y={170} text="Potong jadi kepingan" /> : null}
      {step === 2 ? <Chip x={SIDE} y={170} text="Banyak titik → sedikit potongan" /> : null}
      {step === 3 ? <Chip x={SIDE} y={170} text="Langkah berikut lebih cepat" /> : null}
      {step >= 4 ? <Chip x={SIDE} y={170} text="Potongan salah: tak bisa dipulihkan" color={C.amber} /> : null}
      <Note x={SIDE} y={330} text="Potongan di sini kisi sederhana," size={17} /><Note x={SIDE} y={354} text="bukan algoritma superpiksel sungguhan." size={17} />
      <Nara t={t} x={1190} y={560} s={0.7} />
      <Warn />
    </Frame>
  );
};

/* ---------- Penutup serial ---------- */
export const PenutupSerial: React.FC<SceneProps> = ({ t, tm }) => {
  const GR = ['Aturan piksel dan wilayah', 'Optimasi dan energi', 'Pembelajaran mesin klasik', 'Deep learning', 'Model dasar dan promptable', 'Strategi pelatihan', 'Komponen pipeline'];
  const n = [3, 3, 2, 6, 5, 5, 2];
  return (
    <Frame title="Dua puluh enam cara menandai gambar" group="Penutup serial" cues={tm.cues} t={t} badge="Ringkasan">
      {GR.map((g, i) => (
        <g key={g} transform={`translate(${60 + (i % 2) * 520} ${120 + Math.floor(i / 2) * 90})`} opacity={ph(t, 0.3 + i * 0.5, 1 + i * 0.5)}>
          <rect width="490" height="70" rx="14" fill="#fff" stroke={C.line} strokeWidth="2" />
          <text x="20" y="44" fontSize="23" fontWeight="800" fill={C.ink} fontFamily={FONT}>{g}</text>
          <text x="470" y="44" textAnchor="end" fontSize="23" fontWeight="900" fill={C.purple} fontFamily={FONT}>{n[i]}</text>
        </g>
      ))}
      <g opacity={ph(t, 14, 15)}><Chip x={60} y={500} text="Tidak ada satu cara yang selalu terbaik" color={C.purple} /></g>
      <g opacity={ph(t, 17, 18)}><Chip x={60} y={555} text="Menandai area ≠ menilai bahaya atau risiko" color={C.amber} /></g>
      <Nara t={t} x={1170} y={450} s={1.4} wave />
    </Frame>
  );
};
