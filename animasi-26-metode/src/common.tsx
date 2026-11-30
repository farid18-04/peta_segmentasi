import React from 'react';
import { interpolate, Easing } from 'remotion';

export const C = {
  bg: '#FBF7FF', ink: '#2B1B3D', purple: '#5B2A86', orange: '#F28C28', blue: '#1F5FBF', amber: '#E8790C',
  teal: '#0F9D8A', yellow: '#FFC933', muted: '#6B5B7B', line: '#E3D8EE', card: '#FFFFFF'
};
export const FONT = '"Segoe UI", "Trebuchet MS", Arial, sans-serif';
export type Cue = { s: number; e: number; t: string };
export type Timing = { dur: number; cues: Cue[]; text: string };

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
/** kemajuan 0..1 antara detik a dan b (dengan easing halus) */
export const ph = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic) });
export const lin = (t: number, a: number, b: number) => clamp((t - a) / (b - a));

/** pola pembeda selain warna: titik (kelompok A) dan garis miring (kelompok B) */
export const Patterns: React.FC = () => (
  <defs>
    <pattern id="dots" width="12" height="12" patternUnits="userSpaceOnUse">
      <circle cx="3" cy="3" r="2.2" fill="#ffffff" fillOpacity="0.6" />
      <circle cx="9" cy="9" r="2.2" fill="#ffffff" fillOpacity="0.6" />
    </pattern>
    <pattern id="hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="10" height="10" fill="none" />
      <line x1="0" y1="0" x2="0" y2="10" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="3" />
    </pattern>
    <pattern id="grid" width="12" height="12" patternUnits="userSpaceOnUse">
      <path d="M12 0H0V12" fill="none" stroke="#ffffff" strokeOpacity="0.9" strokeWidth="2" />
    </pattern>
  </defs>
);

/** Nara: penjelajah gambar (tokoh orisinal, bentuk sederhana). */
export const Nara: React.FC<{ t: number; x: number; y: number; s?: number; wave?: boolean }> = ({ t, x, y, s = 1, wave }) => {
  const bob = Math.sin(t * 2.4) * 3;
  const arm = wave ? Math.sin(t * 7) * 18 : 0;
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${s})`}>
      <ellipse cx="0" cy="92" rx="34" ry="7" fill="#000" opacity="0.08" />
      <rect x="-24" y="38" width="48" height="52" rx="16" fill={C.teal} />
      <g transform={`rotate(${-35 + arm} 22 52)`}><rect x="20" y="46" width="14" height="38" rx="7" fill="#F2C29B" /></g>
      <rect x="-34" y="46" width="14" height="38" rx="7" fill="#F2C29B" />
      <circle cx="0" cy="12" r="30" fill="#F6CDA6" />
      <path d="M-34 6 Q0 -34 34 6 L30 12 Q0 -6 -30 12Z" fill={C.purple} />
      <rect x="-36" y="4" width="72" height="9" rx="4.5" fill={C.orange} />
      <circle cx="-10" cy="18" r="4.2" fill={C.ink} /><circle cx="10" cy="18" r="4.2" fill={C.ink} />
      <circle cx="-8.8" cy="16.6" r="1.4" fill="#fff" /><circle cx="11.2" cy="16.6" r="1.4" fill="#fff" />
      <path d="M-8 28 Q0 35 8 28" stroke={C.ink} strokeWidth="2.6" fill="none" strokeLinecap="round" />
      <g transform="translate(-44 70)"><circle r="12" fill="none" stroke={C.yellow} strokeWidth="4" /><line x1="8" y1="8" x2="18" y2="18" stroke={C.yellow} strokeWidth="4" strokeLinecap="round" /></g>
    </g>
  );
};

export const Badge: React.FC<{ x: number; y: number; text: string; color?: string }> = ({ x, y, text, color = C.purple }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect width={text.length * 9.2 + 28} height="34" rx="17" fill={color} />
    <text x={14} y="23" fontSize="16" fontWeight="700" fill="#fff" fontFamily={FONT}>{text}</text>
  </g>
);

/** Bingkai tetap: judul metode, kelompok, label simulasi, subtitle. */
export const Frame: React.FC<{ title: string; group: string; cues: Cue[]; t: number; children: React.ReactNode; badge?: string }> = ({ title, group, cues, t, children, badge = 'SIMULASI KONSEPTUAL, bukan keluaran model' }) => {
  const cue = cues.find((c) => t >= c.s && t < c.e + 0.2);
  return (
    <svg width="1280" height="720" viewBox="0 0 1280 720" style={{ position: 'absolute', left: 0, top: 0 }}>
      <rect width="1280" height="720" fill={C.bg} />
      <rect width="1280" height="78" fill={C.purple} />
      <rect y="78" width="1280" height="5" fill={C.orange} />
      <text x="40" y="38" fontSize="30" fontWeight="800" fill="#fff" fontFamily={FONT}>{title}</text>
      <text x="40" y="64" fontSize="17" fill="#E9D8F7" fontFamily={FONT}>{group}</text>
      <Badge x={860} y={22} text={badge} color={C.orange} />
      <Patterns />
      {children}
      <rect x="0" y="628" width="1280" height="92" fill="#1D1030" opacity="0.94" />
      {cue ? (
        <foreignObject x="60" y="636" width="1160" height="80">
          <div style={{ color: '#fff', fontFamily: FONT, fontSize: cue.t.length > 150 ? 22 : cue.t.length > 115 ? 25 : 28, lineHeight: cue.t.length > 150 ? '28px' : '34px', textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', height: 80 }}>{cue.t}</div>
        </foreignObject>
      ) : null}
    </svg>
  );
};

/** Chip teks layar (maks. beberapa kata). */
export const Chip: React.FC<{ x: number; y: number; text: string; a?: number; color?: string }> = ({ x, y, text, a = 1, color = C.ink }) => (
  <g transform={`translate(${x} ${y})`} opacity={a}>
    <rect width={text.length * 11.6 + 34} height="46" rx="23" fill="#fff" stroke={C.line} strokeWidth="2" />
    <text x="17" y="31" fontSize="22" fontWeight="700" fill={color} fontFamily={FONT}>{text}</text>
  </g>
);
