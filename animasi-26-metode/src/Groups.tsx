import React from 'react';
import { Audio, Sequence, staticFile, useCurrentFrame, AbsoluteFill } from 'remotion';
import { C, Timing } from './common';
import { SCENES as S1 } from './G1';
import { Clu, Gra, Act, Mlf, Crf, Cnn, Unet, Trf, Hyb, Mam, Inst, Transisi, SceneProps } from './scenes2';
import { Sam, Samv, Sam2, Sam3, Gdsam, Semi, Weak, Unsup, Uda, Dg, Morf, Sp, PenutupSerial } from './scenes3';
import t1 from './data/g1.timing.json'; import i1 from './data/g1.ids.json';
import t2 from './data/g2.timing.json'; import i2 from './data/g2.ids.json';
import t3 from './data/g3.timing.json'; import i3 from './data/g3.ids.json';
import t4 from './data/g4.timing.json'; import i4 from './data/g4.ids.json';
import t5 from './data/g5.timing.json'; import i5 from './data/g5.ids.json';
import t6 from './data/g6.timing.json'; import i6 from './data/g6.ids.json';
import t7 from './data/g7.timing.json'; import i7 from './data/g7.ids.json';

export const FPS = 30;
const PAD = 1.0;
type Comp = React.FC<SceneProps>;
const TR = (title: string, group: string, dari: string, ke: string, sub: string): Comp => (p) => <Transisi {...p} title={title} group={group} dari={dari} ke={ke} sub={sub} />;

export const GROUPS: Record<string, { tm: Record<string, Timing>; ids: string[]; scenes: Record<string, Comp> }> = {
  g1: { tm: t1 as unknown as Record<string, Timing>, ids: i1 as string[], scenes: Object.fromEntries(Object.entries(S1).map(([k, V]) => [k, (p: SceneProps) => <V t={p.t} />])) as Record<string, Comp> },
  g2: { tm: t2 as unknown as Record<string, Timing>, ids: i2 as string[], scenes: { clu: Clu, gra: Gra, act: Act, penutup: TR('Berikutnya: belajar dari contoh', 'Kelompok 2 · Klasik: optimasi dan energi', 'Mengelompok, memotong, kurva', 'Kelompok 3: belajar dari contoh', 'Ciri masih dirancang manusia.') } },
  g3: { tm: t3 as unknown as Record<string, Timing>, ids: i3 as string[], scenes: { mlf: Mlf, crf: Crf, penutup: TR('Berikutnya: ciri dipelajari sendiri', 'Kelompok 3 · Pembelajaran mesin klasik', 'Belajar dari contoh', 'Kelompok 4: deep learning', 'Komputer belajar cirinya sendiri.') } },
  g4: { tm: t4 as unknown as Record<string, Timing>, ids: i4 as string[], scenes: { cnn: Cnn, unet: Unet, trf: Trf, hyb: Hyb, mam: Mam, inst: Inst, penutup: TR('Berikutnya: model besar', 'Kelompok 4 · Deep learning', 'Ciri dipelajari dari banyak contoh', 'Kelompok 5: model besar yang diberi petunjuk', 'Foundation model dan promptable.') } },
  g5: { tm: t5 as unknown as Record<string, Timing>, ids: i5 as string[], scenes: { sam: Sam, samv: Samv, sam2: Sam2, sam3: Sam3, gdsam: Gdsam, penutup: TR('Berikutnya: strategi melatih', 'Kelompok 5 · Foundation model dan promptable', 'Dipakai tanpa dilatih ulang', 'Kelompok 6: strategi pelatihan', 'Bagaimana bila tanda sedikit atau domain berubah?') } },
  g6: { tm: t6 as unknown as Record<string, Timing>, ids: i6 as string[], scenes: { semi: Semi, weak: Weak, unsup: Unsup, uda: Uda, dg: Dg, penutup: TR('Berikutnya: alat bantu', 'Kelompok 6 · Strategi pelatihan (lintas)', 'Cara melatih, bukan memisahkan gambar', 'Kelompok 7: alat bantu di balik layar', 'Merapikan dan mempercepat.') } },
  g7: { tm: t7 as unknown as Record<string, Timing>, ids: i7 as string[], scenes: { morf: Morf, sp: Sp, penutup: PenutupSerial } }
};
export const ORDER = ['g1', 'g2', 'g3', 'g4', 'g5', 'g6', 'g7'];
export const segFrames = (g: string, id: string) => Math.ceil((GROUPS[g].tm[id].dur + PAD) * FPS);
export const groupFrames = (g: string) => GROUPS[g].ids.reduce((a, id) => a + segFrames(g, id), 0);
export const ALL_FRAMES = ORDER.reduce((a, g) => a + groupFrames(g), 0);

const Seg: React.FC<{ g: string; id: string }> = ({ g, id }) => {
  const f = useCurrentFrame();
  const S = GROUPS[g].scenes[id];
  return (
    <AbsoluteFill>
      <S t={f / FPS} tm={GROUPS[g].tm[id]} />
      <Audio src={staticFile(`audio/${g}-${id}.mp3`)} />
    </AbsoluteFill>
  );
};
const Seq: React.FC<{ gs: string[] }> = ({ gs }) => {
  let from = 0;
  const items: React.ReactNode[] = [];
  gs.forEach((g) => GROUPS[g].ids.forEach((id) => { const d = segFrames(g, id); items.push(<Sequence key={g + id} from={from} durationInFrames={d}><Seg g={g} id={id} /></Sequence>); from += d; }));
  return <AbsoluteFill style={{ backgroundColor: C.bg }}>{items}</AbsoluteFill>;
};
export const makeGroup = (g: string): React.FC => () => <Seq gs={[g]} />;
export const All: React.FC = () => <Seq gs={ORDER} />;
