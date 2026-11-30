import React from 'react';
import { C, FONT, Chip, Timing, ph, clamp } from './common';

/** langkah = indeks kalimat narasi yang sedang dibacakan; p = kemajuan di dalam kalimat itu */
export function stepOf(t: number, tm: Timing) {
  let i = 0;
  tm.cues.forEach((c, k) => { if (t >= c.s - 0.02) i = k; });
  const c = tm.cues[i];
  return { step: i, p: clamp((t - c.s) / Math.max(0.1, c.e - c.s)), at: (k: number) => (tm.cues[Math.min(k, tm.cues.length - 1)] || c).s };
}

/** pseudo-acak deterministik */
export function rng(seed: number) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

export const Box: React.FC<{ x: number; y: number; w: number; h: number; label: string; sub?: string; on?: boolean; fill?: string; a?: number }> = ({ x, y, w, h, label, sub, on, fill, a = 1 }) => (
  <g transform={`translate(${x} ${y})`} opacity={a}>
    <rect width={w} height={h} rx="14" fill={on ? (fill || C.purple) : '#fff'} stroke={on ? C.ink : C.line} strokeWidth={on ? 3 : 2} />
    <text x={w / 2} y={sub ? h / 2 - 4 : h / 2 + 8} textAnchor="middle" fontSize="21" fontWeight="800" fill={on ? '#fff' : C.ink} fontFamily={FONT}>{label}</text>
    {sub ? <text x={w / 2} y={h / 2 + 22} textAnchor="middle" fontSize="16" fill={on ? '#EBDDF7' : C.muted} fontFamily={FONT}>{sub}</text> : null}
  </g>
);
export const Arrow: React.FC<{ x1: number; y1: number; x2: number; y2: number; a?: number; color?: string; dash?: boolean }> = ({ x1, y1, x2, y2, a = 1, color = C.ink, dash }) => {
  const ang = Math.atan2(y2 - y1, x2 - x1), hx = 12;
  const p1 = [x2 - hx * Math.cos(ang - 0.45), y2 - hx * Math.sin(ang - 0.45)], p2 = [x2 - hx * Math.cos(ang + 0.45), y2 - hx * Math.sin(ang + 0.45)];
  return (
    <g opacity={a}>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth="4" strokeLinecap="round" strokeDasharray={dash ? '10 7' : undefined} />
      <path d={`M${p1[0]} ${p1[1]}L${x2} ${y2}L${p2[0]} ${p2[1]}`} fill="none" stroke={color} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
};
/** tabel kecil beranotasi: label di atas, isi di bawah */
export const Note: React.FC<{ x: number; y: number; text: string; a?: number; size?: number; color?: string; anchor?: 'start' | 'middle' | 'end' }> = ({ x, y, text, a = 1, size = 20, color = C.muted, anchor = 'start' }) => (
  <text x={x} y={y} fontSize={size} fill={color} opacity={a} textAnchor={anchor} fontWeight="700" fontFamily={FONT}>{text}</text>
);
export const Card: React.FC<{ x: number; y: number; w: number; h: number; title?: string; children?: React.ReactNode; a?: number }> = ({ x, y, w, h, title, children, a = 1 }) => (
  <g transform={`translate(${x} ${y})`} opacity={a}>
    <rect width={w} height={h} rx="16" fill="#fff" stroke={C.line} strokeWidth="2" />
    {title ? <text x="16" y="30" fontSize="19" fontWeight="800" fill={C.ink} fontFamily={FONT}>{title}</text> : null}
    {children}
  </g>
);
export { Chip, ph };

/** Lingkaran kecil bertanda (✓ / ?) untuk kartu citra */
export const Tile: React.FC<{ x: number; y: number; s?: number; fill: string; pat?: string; mark?: string; a?: number; stroke?: string }> = ({ x, y, s = 64, fill, pat, mark, a = 1, stroke = C.ink }) => (
  <g transform={`translate(${x} ${y})`} opacity={a}>
    <rect width={s} height={s} rx="8" fill={fill} stroke={stroke} strokeWidth="2.5" />
    {pat ? <rect width={s} height={s} rx="8" fill={`url(#${pat})`} /> : null}
    {mark ? <text x={s - 6} y={s - 6} textAnchor="end" fontSize={s * 0.34} fontWeight="900" fill="#fff" stroke={C.ink} strokeWidth="3" paintOrder="stroke" fontFamily={FONT}>{mark}</text> : null}
  </g>
);
