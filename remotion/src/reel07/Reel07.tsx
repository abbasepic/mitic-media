import React from 'react';
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { useMiticFonts } from '../lib/Fonts';
import { clamp } from '../lib/anim';
import { A, BG, FONT, INK, MUTE, pop } from './kit7';
import { C1, C2, C3, C4, C5, C6, C7, C8to10, C11, C12, C13, C14 } from './scenes';
import { ANCHORS, REEL07_DURATION, SRC7 } from './timing';
import { WORDS } from './words';

export { REEL07_DURATION, SRC7 };

const SHOTS: [number, number, React.FC<{ s: number }>][] = [
  [0, 3.4, C1], [3.4, 7.5, C2], [7.5, 12.9, C3], [12.9, 16.4, C4], [16.4, 21.7, C5], [21.7, 27.7, C6], [27.7, 30.5, C7],
  [30.5, 49.1, C8to10], [49.1, 54.5, C11], [54.5, 61.6, C12], [61.6, 66.9, C13], [66.9, 99, C14],
];

const Frame: React.FC<{ s: number; children?: React.ReactNode; progress: number }> = ({ s, children, progress }) => (
  <AbsoluteFill style={{ background: BG }}>
    <div style={{ position: 'absolute', left: 0, top: 0, width: 720, height: 1280, transform: 'scale(1.5)', transformOrigin: '0 0', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 40, right: 40, top: 45, height: 3, background: '#E2D9C6', borderRadius: 2, direction: 'rtl' }}>
        <div style={{ width: `${progress * 100}%`, height: '100%', background: A, borderRadius: 2 }} />
      </div>
      {SHOTS.filter(([a, b]) => s >= a && s < b).map(([a, , C]) => <C key={a} s={s} />)}
      {children}
      <div style={{ position: 'absolute', bottom: 54, left: 0, right: 0, textAlign: 'center', fontFamily: FONT, fontSize: 13, fontWeight: 700, color: MUTE, opacity: 0.6, direction: 'rtl' }}>میتیک · اتوماسیون نوبت‌دهی کلینیک</div>
    </div>
  </AbsoluteFill>
);

/** word-by-word captions (3-word chunks, current word in an accent pill) */
const Captions: React.FC<{ T: number }> = ({ T }) => {
  // build chunks once
  const chunks: number[][] = [];
  let cur: number[] = [];
  WORDS.forEach((w, i) => { cur.push(i); if (cur.length === 3 || w[3]) { chunks.push(cur); cur = []; } });
  if (cur.length) chunks.push(cur);
  const ci = chunks.findIndex((c, k) => T >= WORDS[c[0]][1] - 0.05 && (k === chunks.length - 1 || T < WORDS[chunks[k + 1][0]][1] - 0.05));
  if (ci < 0) return null;
  const c = chunks[ci];
  const last = WORDS[c[c.length - 1]];
  if (T > last[2] + 0.6) return null;
  return (
    <div style={{ position: 'absolute', top: 1006, left: 20, right: 20, display: 'flex', justifyContent: 'center', gap: 14, direction: 'rtl', fontFamily: FONT }}>
      {c.map((i) => {
        const [w, a, b] = WORDS[i];
        const active = T >= a - 0.03 && (T < b || i === c[c.length - 1]);
        const k = pop(T, a - 0.03, 0.18);
        return (
          <span key={i} style={{ fontSize: 44, fontWeight: 900, lineHeight: 1.3, padding: '0 12px 4px', borderRadius: 10, background: active ? A : 'transparent', color: INK, opacity: T >= a - 0.08 ? 1 : 0.0, transform: `scale(${active ? 0.9 + 0.1 * k : 1})`, display: 'inline-block' }}>{w}</span>
        );
      })}
    </div>
  );
};

export const R07Src: React.FC = () => {
  useMiticFonts();
  const f = useCurrentFrame();
  const s = f / 30;
  return <Frame s={s} progress={clamp(s / SRC7)} />;
};

export const warp7 = (T: number) => {
  const A2 = ANCHORS;
  for (let i = 0; i < A2.length - 1; i++) {
    const [t0, s0] = A2[i], [t1, s1] = A2[i + 1];
    if (T < t1) return s0 + ((T - t0) / (t1 - t0)) * (s1 - s0);
  }
  const [tl, sl] = A2[A2.length - 1];
  return sl + (T - tl);
};

export const Reel07: React.FC = () => {
  useMiticFonts();
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const T = f / fps;
  return (
    <AbsoluteFill>
      <Frame s={warp7(T)} progress={clamp(T / REEL07_DURATION)}>
        <Captions T={T} />
      </Frame>
      <Audio src={staticFile('reel07/mix.wav')} />
    </AbsoluteFill>
  );
};
