import React from 'react';
import { Composition } from 'remotion';
import { ORDER, ALL_FRAMES, All, groupFrames, makeGroup } from './Groups';

const comps = ORDER.map((g) => ({ id: g.toUpperCase(), C: makeGroup(g), d: groupFrames(g) }));
export const Root: React.FC = () => (
  <>
    {comps.map((c) => <Composition key={c.id} id={c.id} component={c.C} durationInFrames={c.d} fps={30} width={1280} height={720} />)}
    <Composition id="SEMUA" component={All} durationInFrames={ALL_FRAMES} fps={30} width={1280} height={720} />
  </>
);
