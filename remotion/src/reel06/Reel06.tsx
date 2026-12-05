import React from 'react';
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { useMiticFonts } from '../lib/Fonts';
import { clamp, easeOut } from '../lib/anim';
import { S1, S2to6, S7, S8to11, S26, S29, S31to33, S35to36, S37, S38to40 } from './world';
import { S12to16, S17to23, S24to25, S27to28, S30, S34 } from './phone';
import { Backdrop, FONT, G, W, glowG, on } from './kit';
import { ANCHORS, REEL06_DURATION, SRC_DURATION } from './timing';

export { REEL06_DURATION, SRC_DURATION };

const CTA: React.FC<{ s: number }> = ({ s }) => (
  <div style={{ position: 'absolute', inset: 0, opacity: on(s, 101.35, 0.3) }}>
    <Backdrop gx={360} gy={600} gr={340} ga={0.3} />
    <div style={{ position: 'absolute', top: 430, left: 0, right: 0, textAlign: 'center', direction: 'rtl', fontFamily: FONT }}>
      <div style={{ fontSize: 26, color: 'rgba(255,255,255,.75)', fontWeight: 700 }}>رستوران یا کافه داری؟</div>
      <div style={{ fontSize: 40, color: W, fontWeight: 900, marginTop: 24 }}>کامنت بذار</div>
      <div style={{ display: 'inline-block', marginTop: 22, fontSize: 92, fontWeight: 900, color: '#1d1506', background: W, borderRadius: 60, padding: '0 54px 12px', boxShadow: '0 0 30px rgba(255,240,210,.9), 0 0 80px rgba(242,179,61,.6)', transform: `scale(${0.5 + 0.5 * easeOut((s - 101.7) / 0.4)})` }}>منو</div>
      <div style={{ fontSize: 22, color: W, fontWeight: 700, marginTop: 34, lineHeight: 1.6, opacity: on(s, 102.2, 0.4) }}>تا بگم برای کسب‌وکار تو<br />چطور ساخته می‌شه</div>
    </div>
    <div style={{ position: 'absolute', bottom: 150, left: 0, right: 0, textAlign: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 28, color: G, filter: glowG(6, 0.8), opacity: on(s, 102.6, 0.4) }}>میتیک</div>
  </div>
);

/** Renders the whole film at SOURCE time s (seconds) on a 720x1280 stage scaled to 1080x1920. */
export const Stage: React.FC<{ s: number }> = ({ s }) => {
  const shots: [number, number, React.FC<{ s: number }>][] = [
    [0, 3.6, S1], [3.55, 11.3, S2to6], [11.2, 12.65, S7], [12.6, 18.75, S8to11], [18.45, 32.4, S12to16], [32.35, 54.25, S17to23],
    [54.2, 58.65, S24to25], [58.6, 61.05, S26], [61.0, 67.2, S27to28], [67.1, 69.9, S29], [69.85, 77.5, S30], [77.4, 83.15, S31to33],
    [83.05, 88.15, S34], [88.1, 91.9, S35to36], [91.85, 95.3, S37], [95.25, 101.6, S38to40], [101.3, 200, CTA],
  ];
  return (
    <AbsoluteFill style={{ background: '#030302' }}>
      <div style={{ position: 'absolute', left: 0, top: 0, width: 720, height: 1280, transform: 'scale(1.5)', transformOrigin: '0 0', overflow: 'hidden' }}>
        {shots.filter(([a, b]) => s >= a && s < b).map(([a, , C]) => <C key={a} s={s} />)}
        {s > 18.2 && s < 19.1 && (
          <div style={{ position: 'absolute', inset: 0, background: '#fffaf2', opacity: s < 18.45 ? (s - 18.2) / 0.25 : s < 18.78 ? 1 : Math.max(0, 1 - (s - 18.78) / 0.3), filter: 'blur(20px)' }} />
        )}
      </div>
    </AbsoluteFill>
  );
};

/** Source-timeline version (for frame-by-frame comparison with the original). */
export const R06Src: React.FC = () => {
  useMiticFonts();
  const f = useCurrentFrame();
  return <Stage s={f / 30} />;
};

/** Final: our Persian voice timeline, warped onto the source shot timeline. */
export const warp = (T: number) => {
  const A = ANCHORS;
  if (T <= A[0][0]) return A[0][1];
  for (let i = 0; i < A.length - 1; i++) {
    const [t0, s0] = A[i], [t1, s1] = A[i + 1];
    if (T < t1) return s0 + ((T - t0) / (t1 - t0)) * (s1 - s0);
  }
  const [tl, sl] = A[A.length - 1];
  return sl + (T - tl);
};

export const Reel06: React.FC = () => {
  useMiticFonts();
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const T = f / fps;
  return (
    <AbsoluteFill>
      <Stage s={warp(T)} />
      <AbsoluteFill style={{ background: '#000', opacity: clamp((T - (REEL06_DURATION - 0.4)) / 0.4) }} />
      <Audio src={staticFile('reel06/mix.wav')} />
    </AbsoluteFill>
  );
};
