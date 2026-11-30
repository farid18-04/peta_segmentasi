import React from 'react';
import { Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig, AbsoluteFill } from 'remotion';
import { C, FONT, Frame, Chip, Nara, ph, lin, clamp, Timing } from './common';
import { Lereng, Hist, Rumah, Strip, Buah, KELAS } from './scenes';
import timing from './data/g1.timing.json';
import ids from './data/g1.ids.json';

const TM = timing as unknown as Record<string, Timing>;
const PAD = 1.0;
const FPS = 30;
export const segFrames = (id: string) => Math.ceil((TM[id].dur + PAD) * FPS);
export const TOTAL_G1 = (ids as string[]).reduce((a, id) => a + segFrames(id), 0);
const GROUP = 'Kelompok 1 · Klasik: aturan piksel dan wilayah';
const IMG = { x: 50, y: 110 };
const SIDE = 840;

const Panel: React.FC<{ children: React.ReactNode }> = ({ children }) => <g transform={`translate(${IMG.x} ${IMG.y})`}>{children}</g>;
const Warn: React.FC<{ y?: number }> = ({ y = 614 }) => (
  <g transform={`translate(50 ${y})`}><text fontSize="16" fill={C.muted} fontFamily={FONT}>Menandai area pada gambar ≠ menilai bahaya atau risiko.</text></g>
);

/* ---------- Pembuka ---------- */
const PIX = ['#BFE3FA', '#BFE3FA', '#D9B98A', '#D9B98A', '#BFE3FA', '#D9B98A', '#2E7D32', '#2E7D32', '#D9B98A', '#2E7D32', '#2E7D32', '#2E7D32', '#D9B98A', '#D9B98A', '#2E7D32', '#6B6F76', '#6B6F76', '#6B6F76', '#6B6F76', '#6B6F76'];
const Pembuka: React.FC<{ t: number }> = ({ t }) => {
  const T = TM.pembuka;
  const seq = KELAS.map((k) => k.k);
  const idx = Math.floor(lin(t, 3.9, 8.4) * seq.length);
  const phase = t < 3.9 ? 0 : t < 8.68 ? 1 : t < 14.25 ? 2 : t < 19.3 ? 3 : 4;
  const hi = phase === 1 ? [seq[Math.min(idx, seq.length - 1)]] : [];
  const mode: 'warna' | 'kelas' | 'abu' | 'ambang' = phase === 0 ? 'warna' : phase === 1 ? 'kelas' : phase === 2 ? 'kelas' : phase === 3 ? (Math.floor((t - 14.25) / 1.7) % 2 === 0 ? 'ambang' : 'abu') : 'warna';
  return (
    <Frame title="Segmentasi citra" group={GROUP} cues={T.cues} t={t}>
      <Panel><Lereng mode={mode} hi={hi} mix={phase === 1 ? 1 : 1} T={0.6} /></Panel>
      {phase === 0 ? (
        <g>
          <rect x={IMG.x + 100} y={IMG.y + 296} width="60" height="44" fill="none" stroke={C.purple} strokeWidth="4" />
          <g transform={`translate(${SIDE} 150)`} opacity={ph(t, 0.4, 1.2)}>
            <text y="-14" fontSize="20" fontWeight="700" fill={C.ink} fontFamily={FONT}>Diperbesar: tiap kotak = 1 piksel</text>
            {PIX.map((c, i) => <rect key={i} x={(i % 5) * 62} y={Math.floor(i / 5) * 62} width="60" height="60" fill={c} stroke="#fff" strokeWidth="3" />)}
          </g>
          <Chip x={SIDE} y={430} text="Piksel = titik kecil gambar" a={ph(t, 1.2, 2)} />
        </g>
      ) : null}
      {phase >= 1 && phase <= 2 ? (
        <g>
          {KELAS.map((k, i) => {
            const on = phase === 2 || seq[Math.min(idx, seq.length - 1)] === k.k || i < idx;
            return (
              <g key={k.k} transform={`translate(${SIDE} ${130 + i * 62})`} opacity={on ? 1 : 0.25}>
                <rect width="48" height="48" rx="8" fill={k.fill} /><rect width="48" height="48" rx="8" fill={`url(#${k.pat})`} />
                <text x="64" y="33" fontSize="24" fontWeight="700" fill={C.ink} fontFamily={FONT}>{k.k}</text>
              </g>
            );
          })}
          {phase === 2 ? <Chip x={SIDE} y={460} text="Mask = lapisan penanda" a={ph(t, 8.9, 9.8)} /> : <Chip x={SIDE} y={460} text="Segmentasi = menandai bagian" a={ph(t, 4, 5)} />}
        </g>
      ) : null}
      {phase === 3 ? <g><Chip x={SIDE} y={170} text="Banyak cara menandai" /><Chip x={SIDE} y={240} text="Tiap cara punya aturan" /></g> : null}
      {phase === 4 ? <g><Nara t={t} x={1040} y={330} s={2} wave /><Chip x={SIDE + 20} y={560} text="Bersama Nara" /></g> : null}
      <Warn />
    </Frame>
  );
};

/* ---------- Ambang ---------- */
const Ayakan: React.FC<{ t: number }> = ({ t }) => {
  const a = ph(t, 21.4, 22.6);
  const fall = (t - 22) * 60;
  const grains = [0, 1, 2, 3, 4, 5, 6, 7];
  return (
    <g transform={`translate(${SIDE + 10} 140)`} opacity={a}>
      <text y="-16" fontSize="20" fontWeight="700" fill={C.ink} fontFamily={FONT}>Perumpamaan: ayakan beras</text>
      <rect x="0" y="130" width="360" height="12" rx="6" fill={C.ink} />
      {[30, 90, 150, 210, 270].map((x) => <rect key={x} x={x + 14} y="130" width="14" height="12" fill={C.bg} />)}
      {grains.map((g) => {
        const big = g % 2 === 0, x = 30 + g * 40, r = big ? 14 : 6;
        const y = big ? 112 : Math.min(112 + Math.max(0, fall - g * 6), 230);
        return <g key={g}><circle cx={x} cy={y} r={r} fill={big ? '#B07A4A' : '#E8C38A'} stroke={C.ink} strokeWidth="2" />{big ? <path d={`M${x - 9} ${y}H${x + 9}`} stroke="#fff" strokeWidth="3" /> : null}</g>;
      })}
      <text x="0" y="280" fontSize="19" fill={C.muted} fontFamily={FONT}>butir besar tertahan, yang kecil lolos</text>
    </g>
  );
};
const Thr: React.FC<{ t: number }> = ({ t }) => {
  const Tm = TM.thr;
  const g = ph(t, 2.4, 4.0);
  let T = 0.35;
  if (t >= 4.5 && t < 9) T = 0.35 + 0.25 * ph(t, 5, 8.5);
  else if (t >= 9) T = 0.6;
  if (t >= 15 && t < 21) T = t < 17 ? 0.6 - 0.2 * ph(t, 15, 17) : t < 19 ? 0.4 + 0.3 * ph(t, 17, 19) : 0.7 - 0.1 * ph(t, 19, 21);
  const showHist = t >= 4.4 && t < 21.2 || t >= 35.4;
  const maskOn = ph(t, 9.3, 11);
  const split = t >= 9.3 && t < 21.2;
  const final = t >= 26 && t < 35.4;
  const uneven = t >= 35.4;
  return (
    <Frame title="Ambang (threshold)" group={GROUP} cues={Tm.cues} t={t}>
      <Panel>
        {t < 9.3 ? (
          <g>
            <g opacity={1 - g}><Lereng mode="warna" /></g>
            <g opacity={g}><Lereng mode="abu" /></g>
          </g>
        ) : uneven ? (
          <g>
            <g clipPath="url(#half-l)"><Lereng mode="ambang" T={0.6} /></g>
            <clipPath id="half-l"><rect width="380" height="475" /></clipPath>
            <clipPath id="half-r"><rect x="380" width="380" height="475" /></clipPath>
            <g clipPath="url(#half-r)"><Lereng mode="ambang" T={0.82} /></g>
            <defs><linearGradient id="gd" x1="0" x2="1"><stop offset="0.45" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.45" /></linearGradient></defs>
            <rect width="760" height="475" rx="14" fill="url(#gd)" opacity={ph(t, 35.8, 37)} />
            <rect width="760" height="475" rx="14" fill="none" stroke={C.ink} strokeWidth="3" />
          </g>
        ) : <Lereng mode="ambang" T={T} showMask={t < 11 ? maskOn : 1} />}
      </Panel>
      {showHist ? <Hist x={SIDE + 10} y={170} w={360} h={170} T={T} split={split || uneven || t >= 4.4 && t < 9.3 ? t >= 9.3 : false} showLine /> : null}
      {t >= 4.4 && t < 9.3 ? <Chip x={SIDE} y={440} text="Pilih satu angka batas" a={ph(t, 4.6, 5.4)} /> : null}
      {t >= 9.3 && t < 15 ? <Chip x={SIDE} y={440} text="Terang  /  Gelap" a={ph(t, 9.5, 10.3)} /> : null}
      {t >= 11.6 && t < 15 ? <Chip x={SIDE} y={500} text="Langit pun ikut “terang”" a={ph(t, 11.8, 12.6)} color={C.blue} /> : null}
      {t >= 15 && t < 21.2 ? <Chip x={SIDE} y={440} text="Manual atau otomatis" a={ph(t, 15.2, 16)} /> : null}
      {t >= 21.2 && t < 26.4 ? <Ayakan t={t} /> : null}
      {t >= 26.4 && t < 32.3 ? (
        <g opacity={ph(t, 26.6, 27.6)}>
          <Chip x={SIDE} y={170} text="Ayakan: ukuran" color={C.amber} />
          <Chip x={SIDE} y={240} text="Ambang: kecerahan" color={C.blue} />
        </g>
      ) : null}
      {t >= 32.3 && t < 35.4 ? <g><Chip x={SIDE} y={170} text="Cepat ✓" a={ph(t, 32.4, 33.2)} /><Chip x={SIDE} y={240} text="Kasar" a={ph(t, 33.6, 34.4)} color={C.amber} /></g> : null}
      {uneven ? <Chip x={SIDE} y={440} text="Cahaya tidak rata → batas keliru" a={ph(t, 36, 37)} color={C.amber} /> : null}
      {t < 4.4 ? <Chip x={SIDE} y={170} text="Terang atau gelap?" a={ph(t, 0.5, 1.4)} /> : null}
      <Nara t={t} x={1180} y={530} s={0.8} />
      <Warn />
    </Frame>
  );
};

/* ---------- Deteksi tepi ---------- */
const Pantai: React.FC<{ a: number }> = ({ a }) => (
  <g transform={`translate(${SIDE} 150)`} opacity={a}>
    <text y="-16" fontSize="20" fontWeight="700" fill={C.ink} fontFamily={FONT}>Perumpamaan: garis pantai</text>
    <path d="M0 0H360V220H0Z" fill="#F2D9A6" />
    <path d="M0 0H360V110C300 90 260 150 200 120C140 90 90 140 0 110Z" fill="#4F8FBF" />
    <path d="M0 110C90 140 140 90 200 120C260 150 300 90 360 110" fill="none" stroke={C.ink} strokeWidth="5" />
    <text x="20" y="60" fontSize="20" fill="#fff" fontWeight="700" fontFamily={FONT}>laut</text>
    <text x="20" y="190" fontSize="20" fill={C.ink} fontWeight="700" fontFamily={FONT}>darat</text>
  </g>
);
const Edge: React.FC<{ t: number }> = ({ t }) => {
  const Tm = TM.edge;
  const blur = 3 * ph(t, 9.3, 11);
  const edges = ph(t, 11, 16.8);
  const only = ph(t, 22.7, 24.4);
  const mixv = 1;
  const scan = t < 4.9 ? 0 : (((t - 4.9) % 4) / 4);
  return (
    <Frame title="Deteksi tepi" group={GROUP} cues={Tm.cues} t={t}>
      <Panel><Rumah mix={mixv} blur={t < 22.7 ? blur : 0} edges={t < 11 ? 0 : t < 16.8 ? edges : 1} whiteBg={only} /></Panel>
      {t >= 4.9 && t < 17 ? <Strip x={SIDE} y={170} scan={scan} show={scan > 0.42 && scan < 0.7 ? 1 : 0.15} /> : null}
      {t < 4.9 ? <Chip x={SIDE} y={170} text="Di mana batasnya?" a={ph(t, 0.5, 1.4)} /> : null}
      {t >= 9.3 && t < 17 ? <Chip x={SIDE} y={340} text="Hitung perubahan kecerahan" a={ph(t, 9.5, 10.5)} /> : null}
      {t >= 17 && t < 22.7 ? <Pantai a={ph(t, 17.2, 18.2)} /> : null}
      {t >= 22.7 && t < 25.2 ? <Chip x={SIDE} y={170} text="Hasil: garis, bukan daerah" a={ph(t, 23, 23.8)} /> : null}
      {t >= 25.2 ? (
        <g>
          <circle cx={IMG.x + 698} cy={IMG.y + 180} r="64" fill="none" stroke={C.orange} strokeWidth="5" strokeDasharray="12 8" opacity={ph(t, 25.5, 26.5)} />
          <circle cx={IMG.x + 230} cy={IMG.y + 296} r="86" fill="none" stroke={C.orange} strokeWidth="5" strokeDasharray="12 8" opacity={ph(t, 26, 27)} />
          <Chip x={SIDE} y={170} text="Garis sering putus-putus" a={ph(t, 25.4, 26.2)} color={C.amber} />
          <Chip x={SIDE} y={240} text="Belum jadi daerah utuh" a={ph(t, 27.5, 28.5)} />
        </g>
      ) : null}
      <Nara t={t} x={1180} y={530} s={0.8} />
      <Warn />
    </Frame>
  );
};

/* ---------- Wilayah ---------- */
const Tinta: React.FC<{ t: number }> = ({ t }) => {
  const p = ph(t, 19.4, 25);
  return (
    <g transform={`translate(${SIDE} 150)`} opacity={ph(t, 19.2, 20)}>
      <text y="-16" fontSize="20" fontWeight="700" fill={C.ink} fontFamily={FONT}>Perumpamaan: tinta di kertas basah</text>
      <rect width="360" height="200" rx="12" fill="#fff" stroke={C.line} strokeWidth="2" />
      <circle cx="180" cy="100" r={10 + p * 80} fill="#6A4C93" opacity={0.55} />
      <circle cx="180" cy="100" r="8" fill={C.ink} />
      <text x="0" y="236" fontSize="19" fill={C.muted} fontFamily={FONT}>Komputer tidak merembes: ia memeriksa</text>
      <text x="0" y="262" fontSize="19" fill={C.muted} fontFamily={FONT}>tetangga satu per satu dengan aturan kemiripan.</text>
    </g>
  );
};
const Reg: React.FC<{ t: number }> = ({ t }) => {
  const Tm = TM.reg;
  let grow = 0;
  if (t >= 4.2 && t < 7.5) grow = 0.003;
  else if (t >= 7.5 && t < 13.05) grow = 0.003 + 0.35 * ph(t, 7.6, 13);
  else if (t >= 13.05 && t < 27.3) grow = 0.35 + 0.65 * ph(t, 13.1, 18.8);
  else if (t >= 33.58) grow = 1;
  const split = t >= 27.5 && t < 33.58 ? ph(t, 27.6, 31) : 0;
  const merge = t >= 31.2 && t < 33.58 ? ph(t, 31.2, 33.2) : 0;
  const base = t >= 27.3 && t < 33.58 ? 1 : 1;
  const g = t >= 27.3 && t < 33.58 ? 0 : grow;
  return (
    <Frame title="Wilayah (region)" group={GROUP} cues={Tm.cues} t={t}>
      <Panel><Buah grow={g} split={split} merge={merge} base={base} /></Panel>
      {t < 4 ? <Chip x={SIDE} y={170} text="Mencari daerah yang utuh" a={ph(t, 0.5, 1.4)} /> : null}
      {t >= 4 && t < 7.55 ? <Chip x={SIDE} y={170} text="Mulai dari satu benih" a={ph(t, 4.2, 5)} /> : null}
      {t >= 7.55 && t < 19 ? <Chip x={SIDE} y={170} text="Tetangga mirip → ikut gabung" a={ph(t, 7.8, 8.6)} /> : null}
      {t >= 19 && t < 27.3 ? <Tinta t={t} /> : null}
      {t >= 27.3 && t < 33.58 ? <Chip x={SIDE} y={170} text="Cara lain: pecah dan gabung" a={ph(t, 27.5, 28.4)} /> : null}
      {t >= 33.58 && t < 37.52 ? <Chip x={SIDE} y={170} text="Hasil: daerah utuh ✓" a={ph(t, 33.8, 34.6)} /> : null}
      {t >= 37.52 ? (
        <g>
          <Chip x={SIDE} y={170} text="Bergantung pada benih" a={ph(t, 37.8, 38.6)} color={C.amber} />
          <Chip x={SIDE} y={240} text="Benih lain → hasil lain" a={ph(t, 39.5, 40.3)} />
          <circle cx={IMG.x + 505} cy={IMG.y + 232} r="12" fill={C.orange} stroke={C.ink} strokeWidth="3" opacity={ph(t, 38.8, 39.6)} />
        </g>
      ) : null}
      <Nara t={t} x={1180} y={530} s={0.8} />
      <Warn />
    </Frame>
  );
};

/* ---------- Penutup ---------- */
const Mini: React.FC<{ x: number; label: string; a: number; children: React.ReactNode }> = ({ x, label, a, children }) => (
  <g transform={`translate(${x} 130)`} opacity={a}>
    <g transform="scale(0.5)">{children}</g>
    <text x="190" y="290" fontSize="24" fontWeight="800" fill={C.ink} textAnchor="middle" fontFamily={FONT}>{label}</text>
  </g>
);
const Penutup: React.FC<{ t: number }> = ({ t }) => {
  const Tm = TM.penutup;
  return (
    <Frame title="Tiga cara, tiga hasil" group={GROUP} cues={Tm.cues} t={t}>
      <Mini x={40} label="Daerah kasar" a={ph(t, 0.2, 1)}><Lereng mode="ambang" T={0.6} /></Mini>
      <Mini x={450} label="Garis putus-putus" a={ph(t, 0.8, 1.6)}><Rumah mix={0} edges={1} whiteBg={1} /></Mini>
      <Mini x={860} label="Daerah utuh" a={ph(t, 1.4, 2.2)}><Buah grow={1} split={0} merge={0} base={1} seed={false} /></Mini>
      <g opacity={ph(t, 3.6, 4.4)}><Chip x={40} y={450} text="Hanya kecerahan dan letak titik" /></g>
      <g opacity={ph(t, 7.3, 8.2)}><Chip x={600} y={450} text="Berikutnya: kemiripan ciri →" color={C.purple} /></g>
      <Nara t={t} x={1180} y={540} s={0.8} wave={t > 7} />
      <Warn />
    </Frame>
  );
};

export const SCENES: Record<string, React.FC<{ t: number }>> = { pembuka: Pembuka, thr: Thr, edge: Edge, reg: Reg, penutup: Penutup };

const Seg: React.FC<{ id: string }> = ({ id }) => {
  const f = useCurrentFrame();
  const S = SCENES[id];
  return (
    <AbsoluteFill>
      <S t={f / FPS} />
      <Audio src={staticFile(`audio/g1-${id}.mp3`)} />
    </AbsoluteFill>
  );
};

export const G1: React.FC = () => {
  let from = 0;
  return (
    <AbsoluteFill style={{ backgroundColor: C.bg }}>
      {(ids as string[]).map((id) => {
        const d = segFrames(id), s = from; from += d;
        return <Sequence key={id} from={s} durationInFrames={d}><Seg id={id} /></Sequence>;
      })}
    </AbsoluteFill>
  );
};
