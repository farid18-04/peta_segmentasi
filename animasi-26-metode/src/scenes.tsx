import React from 'react';
import { C, FONT, clamp } from './common';

/* Semua gambar di sini adalah citra sintetis buatan sendiri (bentuk vektor sederhana), bukan foto dan bukan keluaran model. */

type Shape = { id: string; d: string; color: string; lum: number; label: string };
export const LERENG: Shape[] = [
  { id: 'langit', d: 'M0 0H760V300H0Z', color: '#BFE3FA', lum: 0.9, label: 'langit' },
  { id: 'matahari', d: 'M606 70a34 34 0 1 0 68 0a34 34 0 1 0 -68 0Z', color: '#FFD84D', lum: 0.97, label: 'matahari' },
  { id: 'tanah', d: 'M0 260C150 190 300 200 430 250C540 290 650 260 760 230L760 475L0 475Z', color: '#D9B98A', lum: 0.75, label: 'tanah terbuka' },
  { id: 'veg1', d: 'M0 330C90 290 190 300 240 340C200 400 80 420 0 400Z', color: '#2E7D32', lum: 0.22, label: 'vegetasi' },
  { id: 'veg2', d: 'M520 300C600 280 700 300 760 320L760 400C660 390 580 360 520 300Z', color: '#2E7D32', lum: 0.22, label: 'vegetasi' },
  { id: 'sungai', d: 'M300 475C320 400 380 380 430 340C470 310 520 300 560 290L585 300C540 320 500 345 470 380C430 420 410 450 400 475Z', color: '#4F8FBF', lum: 0.45, label: 'sungai' },
  { id: 'dinding', d: 'M110 300H230V380H110Z', color: '#F2E6D0', lum: 0.82, label: 'rumah' },
  { id: 'atap', d: 'M96 300L170 250L244 300Z', color: '#B23A3A', lum: 0.33, label: 'rumah' },
  { id: 'jalan', d: 'M0 440L760 400L760 440L0 475Z', color: '#6B6F76', lum: 0.5, label: 'jalan' }
];
const gray = (l: number) => { const v = Math.round(255 * l); return `rgb(${v},${v},${v})`; };
export const KELAS = [
  { k: 'tanah terbuka', ids: ['tanah'], fill: '#C9A06A', pat: 'dots' },
  { k: 'vegetasi', ids: ['veg1', 'veg2'], fill: '#2E7D32', pat: 'hatch' },
  { k: 'sungai', ids: ['sungai'], fill: '#2B6CB0', pat: 'grid' },
  { k: 'jalan', ids: ['jalan'], fill: '#4A4E55', pat: 'dots' },
  { k: 'rumah', ids: ['dinding', 'atap'], fill: '#B23A3A', pat: 'hatch' }
];

/** Citra lereng. mode: warna | abu | ambang (terang/gelap) | kelas (per objek) */
export const Lereng: React.FC<{ mode: 'warna' | 'abu' | 'ambang' | 'kelas'; T?: number; mix?: number; hi?: string[]; showMask?: number }> = ({ mode, T = 0.6, mix = 1, hi = [], showMask = 1 }) => {
  return (
    <g>
      <clipPath id="cl-l"><rect width="760" height="475" rx="14" /></clipPath>
      <g clipPath="url(#cl-l)">
        {LERENG.map((s) => {
          const colorFill = s.color;
          if (mode === 'warna') return <path key={s.id} d={s.d} fill={colorFill} />;
          if (mode === 'abu') return <path key={s.id} d={s.d} fill={gray(s.lum)} />;
          if (mode === 'ambang') {
            const bright = s.lum > T;
            return (
              <g key={s.id}>
                <path d={s.d} fill={gray(s.lum)} />
                <path d={s.d} fill={bright ? C.blue : C.amber} opacity={0.6 * showMask} />
                <path d={s.d} fill={bright ? 'url(#dots)' : 'url(#hatch)'} opacity={showMask} />
                <path d={s.d} fill="none" stroke={C.ink} strokeOpacity={0.55 * showMask} strokeWidth="2" />
              </g>
            );
          }
          const kl = KELAS.find((k) => k.ids.includes(s.id));
          const on = hi.length === 0 || (kl && hi.includes(kl.k));
          return (
            <g key={s.id}>
              <path d={s.d} fill={colorFill} />
              {kl && on ? <path d={s.d} fill={kl.fill} opacity={0.55 * mix} /> : null}
              {kl && on ? <path d={s.d} fill={`url(#${kl.pat})`} opacity={mix} /> : null}
              {kl && on ? <path d={s.d} fill="none" stroke={C.ink} strokeOpacity={0.5 * mix} strokeWidth="2" /> : null}
            </g>
          );
        })}
        <path d="M0 457L760 420" stroke="#fff" strokeWidth="4" strokeDasharray="26 22" opacity="0.8" />
        <rect x="140" y="332" width="26" height="48" fill="#6D4C41" />
      </g>
      <rect width="760" height="475" rx="14" fill="none" stroke={C.ink} strokeWidth="3" />
    </g>
  );
};

/** Histogram kecerahan dengan garis ambang. */
const BINS = [1, 1, 2, 3, 14, 3, 6, 2, 2, 8, 9, 2, 2, 1, 2, 16, 6, 7, 20, 3];
export const Hist: React.FC<{ x: number; y: number; w: number; h: number; T: number; showLine?: boolean; split?: boolean }> = ({ x, y, w, h, T, showLine = true, split = false }) => {
  const bw = w / BINS.length, mx = Math.max(...BINS);
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="-12" y="-34" width={w + 24} height={h + 96} rx="16" fill="#fff" stroke={C.line} strokeWidth="2" />
      <text x="0" y="-10" fontSize="18" fontWeight="700" fill={C.ink} fontFamily={FONT}>Sebaran kecerahan (histogram)</text>
      {BINS.map((b, i) => {
        const bh = (b / mx) * h, bright = (i + 0.5) / BINS.length > T;
        const fill = split ? (bright ? C.blue : C.amber) : '#9D8BB4';
        return (
          <g key={i}>
            <rect x={i * bw + 2} y={h - bh} width={bw - 4} height={bh} fill={fill} />
            {split ? <rect x={i * bw + 2} y={h - bh} width={bw - 4} height={bh} fill={bright ? 'url(#dots)' : 'url(#hatch)'} /> : null}
          </g>
        );
      })}
      <line x1="0" y1={h} x2={w} y2={h} stroke={C.ink} strokeWidth="2.5" />
      <text x="0" y={h + 24} fontSize="15" fill={C.muted} fontFamily={FONT}>gelap</text>
      <text x={w} y={h + 24} fontSize="15" fill={C.muted} fontFamily={FONT} textAnchor="end">terang</text>
      {showLine ? (
        <g>
          <line x1={T * w} y1="-2" x2={T * w} y2={h + 6} stroke={C.purple} strokeWidth="4" strokeDasharray="10 5" />
          <rect x={T * w - 52} y={h + 28} width="104" height="30" rx="15" fill={C.purple} />
          <text x={T * w} y={h + 49} fontSize="16" fontWeight="700" fill="#fff" textAnchor="middle" fontFamily={FONT}>batas</text>
        </g>
      ) : null}
    </g>
  );
};

/** Jalan dan rumah untuk deteksi tepi. */
type Edge = { d: string; gap?: boolean };
const EDGES: Edge[] = [
  { d: 'M120 330H300V430H120Z' }, { d: 'M105 330L210 262L315 330' }, { d: 'M150 375H190V430H150Z' }, { d: 'M235 355H280V395H235Z' },
  { d: 'M470 300H620V430H470Z' }, { d: 'M455 300L545 236L635 300' }, { d: 'M515 360H555V430H515Z' },
  { d: 'M0 452L760 436' }, { d: 'M0 475L760 475' },
  { d: 'M670 250C640 250 630 205 660 190C650 150 705 140 722 175C752 180 752 240 715 250', gap: true },
  { d: 'M0 300C140 290 300 292 460 300', gap: true }
];
export const Rumah: React.FC<{ mix: number; blur?: number; edges: number; whiteBg?: number }> = ({ mix, blur = 0, edges, whiteBg = 0 }) => {
  return (
    <g>
      <clipPath id="cl-r"><rect width="760" height="475" rx="14" /></clipPath>
      <g clipPath="url(#cl-r)">
        <rect width="760" height="475" fill="#fff" />
        <g opacity={mix * (1 - whiteBg)} style={{ filter: blur ? `blur(${blur}px)` : undefined }}>
          <rect width="760" height="300" fill="#BFE3FA" />
          <rect y="300" width="760" height="175" fill="#C8D8A8" />
          <path d="M0 440L760 420V475H0Z" fill="#6B6F76" />
          <rect x="120" y="330" width="180" height="100" fill="#F2E6D0" /><path d="M105 330L210 262L315 330Z" fill="#B23A3A" />
          <rect x="150" y="375" width="40" height="55" fill="#6D4C41" /><rect x="235" y="355" width="45" height="40" fill="#9CCBE8" />
          <rect x="470" y="300" width="150" height="130" fill="#E9D6B5" /><path d="M455 300L545 236L635 300Z" fill="#7A4B2A" />
          <rect x="515" y="360" width="40" height="70" fill="#6D4C41" />
          <rect x="690" y="195" width="16" height="60" fill="#6D4C41" /><circle cx="698" cy="180" r="42" fill="#3E8E41" />
        </g>
        {EDGES.map((e, i) => {
          const a = clamp(edges * (EDGES.length + 2) - i, 0, 1);
          return <path key={i} d={e.d} fill="none" stroke={C.ink} strokeWidth="5" strokeLinecap="round" strokeDasharray={e.gap ? '22 16' : undefined} opacity={a} />;
        })}
      </g>
      <rect width="760" height="475" rx="14" fill="none" stroke={C.ink} strokeWidth="3" />
    </g>
  );
};

/** Strip piksel: perubahan kecerahan tiba-tiba menandai tepi. */
const STRIP = [0.86, 0.85, 0.86, 0.84, 0.85, 0.86, 0.34, 0.33, 0.35, 0.34, 0.33, 0.34];
export const Strip: React.FC<{ x: number; y: number; scan: number; show: number }> = ({ x, y, scan, show }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x="-12" y="-34" width="388" height="150" rx="16" fill="#fff" stroke={C.line} strokeWidth="2" />
    <text x="0" y="-10" fontSize="18" fontWeight="700" fill={C.ink} fontFamily={FONT}>Deretan titik (piksel)</text>
    {STRIP.map((l, i) => (
      <rect key={i} x={i * 30} y="10" width="30" height="46" fill={gray(l)} stroke="#fff" strokeWidth="1.5" />
    ))}
    <rect x={scan * 11 * 30} y="6" width="60" height="54" fill="none" stroke={C.purple} strokeWidth="4" rx="4" />
    <g opacity={show}>
      <path d="M180 66L180 86" stroke={C.orange} strokeWidth="5" />
      <path d="M170 82L180 94L190 82" fill="none" stroke={C.orange} strokeWidth="5" strokeLinecap="round" />
      <text x="204" y="94" fontSize="17" fontWeight="700" fill={C.amber} fontFamily={FONT}>= tepi</text>
    </g>
  </g>
);

/** Buah di atas meja: pertumbuhan wilayah dan pecah-gabung. */
const CELL = 20, COLS = 38, ROWS = 24, CX = 380, CY = 235, R = 125;
const inFruit = (x: number, y: number) => (x - CX) ** 2 + (y - CY) ** 2 < R * R;
const SEED = { c: Math.floor(CX / CELL), r: Math.floor(CY / CELL) };
const ORDER: [number, number][] = (() => {
  const seen = new Set<string>([SEED.c + ',' + SEED.r]);
  let layer: [number, number][] = [[SEED.c, SEED.r]];
  const out: [number, number][] = [];
  while (layer.length) {
    out.push(...layer);
    const nx: [number, number][] = [];
    layer.forEach(([c, r]) => [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dc, dr]) => {
      const cc = c + dc, rr = r + dr, k = cc + ',' + rr;
      if (cc < 0 || rr < 0 || cc >= COLS || rr >= ROWS || seen.has(k)) return;
      if (!inFruit(cc * CELL + CELL / 2, rr * CELL + CELL / 2)) return;
      seen.add(k); nx.push([cc, rr]);
    }));
    layer = nx;
  }
  return out;
})();
type Blk = { x: number; y: number; w: number; h: number; d: number; kind: 'in' | 'out' | 'mix' };
const BLOCKS: Blk[] = (() => {
  const res: Blk[] = [];
  const rec = (x: number, y: number, w: number, h: number, d: number) => {
    const cs = [[x, y], [x + w, y], [x, y + h], [x + w, y + h]].map(([a, b]) => inFruit(a, b));
    const nx = Math.max(x, Math.min(CX, x + w)), ny = Math.max(y, Math.min(CY, y + h));
    const touches = (nx - CX) ** 2 + (ny - CY) ** 2 < R * R;
    const kind: Blk['kind'] = cs.every(Boolean) ? 'in' : !touches ? 'out' : 'mix';
    if (kind !== 'mix' || d >= 5) { res.push({ x, y, w, h, d, kind }); return; }
    res.push({ x, y, w, h, d, kind: 'mix' });
    const hw = w / 2, hh = h / 2;
    rec(x, y, hw, hh, d + 1); rec(x + hw, y, hw, hh, d + 1); rec(x, y + hh, hw, hh, d + 1); rec(x + hw, y + hh, hw, hh, d + 1);
  };
  rec(0, 0, 760, 475, 0);
  return res;
})();

export const Buah: React.FC<{ grow: number; split: number; merge: number; base: number; seed?: boolean }> = ({ grow, split, merge, base, seed = true }) => {
  const n = Math.floor(grow * ORDER.length);
  return (
    <g>
      <clipPath id="cl-b"><rect width="760" height="475" rx="14" /></clipPath>
      <g clipPath="url(#cl-b)">
        <rect width="760" height="475" fill="#EDE7F6" />
        <rect y="345" width="760" height="130" fill="#B07A4A" />
        <g opacity={base}>
          <circle cx={CX} cy={CY} r={R} fill="#C62828" />
          <ellipse cx="335" cy="185" rx="34" ry="20" fill="#E57373" opacity="0.6" />
          <rect x="374" y="95" width="12" height="38" rx="5" fill="#5D4037" />
          <path d="M386 112C420 82 452 96 458 108C428 126 400 124 386 112Z" fill="#43A047" />
        </g>
        {grow > 0 && split === 0 ? ORDER.slice(0, n).map(([c, r], i) => (
          <g key={i}><rect x={c * CELL} y={r * CELL} width={CELL} height={CELL} fill={C.blue} opacity="0.78" /><rect x={c * CELL} y={r * CELL} width={CELL} height={CELL} fill="url(#dots)" opacity="0.9" /></g>
        )) : null}
        {split > 0 ? BLOCKS.filter((b) => b.d <= Math.ceil(split * 5)).map((b, i) => (
          <g key={i}>
            <rect x={b.x} y={b.y} width={b.w} height={b.h} fill="none" stroke={C.purple} strokeWidth={b.d <= 1 ? 3 : 1.6} opacity="0.9" />
            {b.kind === 'in' && merge > 0 ? <g opacity={merge}><rect x={b.x} y={b.y} width={b.w} height={b.h} fill={C.blue} opacity="0.78" /><rect x={b.x} y={b.y} width={b.w} height={b.h} fill="url(#dots)" /></g> : null}
          </g>
        )) : null}
        {grow === 0 && split === 0 ? null : null}
        <g opacity={seed ? clamp(base * (grow > 0 ? 1 : 0)) : 0}>
          <circle cx={CX} cy={CY} r="11" fill="#FFD84D" stroke={C.ink} strokeWidth="3" />
          <text x={CX + 18} y={CY - 14} fontSize="22" fontWeight="800" fill={C.ink} fontFamily={FONT} style={{ paintOrder: 'stroke' }} stroke="#fff" strokeWidth="5">benih</text>
        </g>
      </g>
      <rect width="760" height="475" rx="14" fill="none" stroke={C.ink} strokeWidth="3" />
    </g>
  );
};
