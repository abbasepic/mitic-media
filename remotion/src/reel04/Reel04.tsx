import React from 'react';
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { clamp, easeOut, fa, fadeIn, kf, pop } from '../lib/anim';
import { useMiticFonts } from '../lib/Fonts';

// Mitic palette
const C = { night: '#0D0B08', raised: '#1C1811', ivory: '#F5EFE2', soft: '#ADA390', gold: '#F2B33D', glow: '#FFE1A0', deep: '#7F520C', ink: '#1A1205', grey: '#B9B2A4' };
export const REEL04_DURATION = 33.2;

// Voice words (ElevenLabs timings, seconds)
const W: [string, number, number][] = [
  ['چرا', 0, .24], ['قیمت‌ها', .32, .88], ['همیشه', 1, 1.36], ['نود', 1.44, 1.76], ['و', 1.8, 1.84], ['نه', 1.92, 2.08], ['هزاره،', 2.16, 2.96], ['نه', 3.08, 3.2], ['صد؟', 3.28, 4.08],
  ['چون', 4.62, 4.8], ['مغزت', 4.88, 5.44], ['فقط', 5.52, 5.84], ['رقم', 5.92, 6.16], ['اولو', 6.4, 6.8], ['می‌خونه.', 6.88, 7.36],
  ['ترفند', 8.35, 8.64], ['دوم:', 8.8, 9.68], ['منوی', 9.76, 10.24], ['بدون', 10.32, 10.64], ['«تومان».', 10.72, 11.52], ['مردم', 11.6, 12], ['بیشتر', 12.08, 12.48], ['خرج', 12.56, 12.88], ['می‌کنن.', 12.92, 13.72],
  ['ترفند', 14.27, 14.56], ['سوم:', 14.72, 15.6], ['پاپ‌کورن', 15.64, 16.08], ['کوچیک', 16.16, 16.64], ['سی،', 16.72, 17.2], ['بزرگ', 17.28, 17.68], ['پنجاه،', 17.76, 18.56], ['متوسط', 18.6, 19.28], ['چهل', 19.36, 19.6], ['و', 19.68, 19.76], ['پنج!', 19.84, 20.48],
  ['کسی', 20.93, 21.12], ['متوسط', 21.2, 21.92], ['نمی‌خره؛', 22, 22.88], ['گذاشتنش', 22.96, 23.52], ['که', 23.56, 23.68], ['بزرگه', 23.76, 24.32], ['ارزون', 24.4, 24.8], ['به', 24.84, 24.88], ['نظر', 24.96, 25.28], ['بیاد.', 25.36, 26.32],
  ['بفرستش', 26.45, 26.88], ['برای', 26.96, 27.12], ['رفیقت', 27.2, 27.68], ['که', 27.73, 27.84], ['مغازه', 27.92, 28.32], ['داره،', 28.4, 28.88], ['و', 29.04, 29.2], ['فالو', 29.32, 29.52], ['کن.', 29.6, 30.08],
];
// Caption lines (word index ranges) – shown at the top like the source, words appear as spoken.
const LINES: [number, number][] = [[0, 9], [9, 15], [15, 17], [17, 20], [20, 24], [24, 26], [26, 31], [31, 35], [35, 38], [38, 45], [45, 51], [51, 54]];
const HL = ['اولو', '«تومان».', 'بیشتر', 'متوسط', 'ارزون', 'رفیقت'];

const SCENES = { hook: [0, 4.5], digit: [4.5, 8.2], menu: [8.2, 14.05], pop: [14.05, 20.85], decoy: [20.85, 26.4], share: [26.4, 30.4], end: [30.4, REEL04_DURATION] } as const;
const inS = (t: number, k: keyof typeof SCENES) => t >= SCENES[k][0] && t < SCENES[k][1];

const Caption: React.FC<{ t: number; dark: boolean }> = ({ t, dark }) => {
  let li = -1;
  LINES.forEach(([a], i) => { if (t >= W[a][1] - 0.05) li = i; });
  if (li < 0 || t > 30.3) return null;
  const [a, b] = LINES[li];
  return (
    <div style={{ position: 'absolute', top: 150, right: 80, left: 80, direction: 'rtl', textAlign: 'right', fontFamily: 'Vazirmatn', fontWeight: 800, fontSize: 64, lineHeight: 1.35 }}>
      {W.slice(a, b).map(([w, s], i) => {
        const on = t >= s - 0.04;
        const hl = HL.includes(w);
        return (
          <span key={i} style={{ marginLeft: 16, display: 'inline-block', color: on ? (hl ? C.ink : dark ? C.ivory : C.ink) : dark ? 'rgba(245,239,226,.25)' : 'rgba(26,18,5,.18)', background: on && hl ? C.gold : 'transparent', padding: hl ? '0 10px' : 0, borderRadius: 10 }}>{w}</span>
        );
      })}
    </div>
  );
};

const Dots: React.FC<{ t: number; dark: boolean }> = ({ t, dark }) => {
  const pts = [[160, 700, 26], [880, 620, 34], [760, 1500, 22], [220, 1380, 30], [940, 1180, 16], [120, 1000, 14], [600, 1700, 20]];
  return <>{pts.map(([x, y, r], i) => (
    <div key={i} style={{ position: 'absolute', left: x, top: y + Math.sin(t * 1.3 + i) * 14, width: r * 2, height: r * 2, borderRadius: '50%', background: dark ? 'rgba(242,179,61,.18)' : 'rgba(242,179,61,.28)', border: i % 3 === 0 ? `3px solid ${dark ? 'rgba(242,179,61,.35)' : 'rgba(127,82,12,.25)'}` : 'none' }} />
  ))}</>;
};

const Tag: React.FC<{ price: string; grey?: boolean; style?: React.CSSProperties }> = ({ price, grey, style }) => (
  <div style={{ position: 'absolute', width: 440, ...style }}>
    <div style={{ position: 'absolute', left: 218, top: -170, width: 4, height: 170, background: C.soft }} />
    <div style={{ background: grey ? '#D8D2C6' : C.ivory, borderRadius: 18, border: `6px solid ${C.ink}`, boxShadow: `10px 12px 0 ${C.ink}`, overflow: 'hidden' }}>
      <div style={{ background: grey ? '#8E877A' : C.gold, color: C.ink, fontFamily: 'Estedad', fontWeight: 900, fontSize: 34, textAlign: 'center', padding: '6px 0', direction: 'rtl' }}>قیمت</div>
      <div style={{ fontFamily: 'Estedad', fontWeight: 900, fontSize: 118, color: grey ? '#8E877A' : C.ink, textAlign: 'center', padding: '6px 0 0' }}>{price}</div>
      <div style={{ fontFamily: 'Vazirmatn', fontWeight: 700, fontSize: 30, color: grey ? '#8E877A' : C.deep, textAlign: 'center', paddingBottom: 12 }}>تومان</div>
    </div>
  </div>
);

const Hook: React.FC<{ t: number }> = ({ t }) => {
  const sw = Math.sin(t * 3.2) * kf(t, [[0, 9], [2.5, 2]]);
  const k2 = pop(t, 3.05, .4);
  const shift = kf(t, [[3.0, 0], [3.5, -255]]);
  return (
    <AbsoluteFill>
      <div style={{ position: 'absolute', top: 640, left: 70, right: 70, height: 10, borderRadius: 5, background: C.soft }} />
      <Tag price={fa(99000)} style={{ left: 320 + shift, top: 820, scale: `${kf(t, [[0, 1.25], [3.0, 1.25], [3.4, 1]])}`, rotate: `${sw}deg`, transformOrigin: '50% -170px' }} />
      {t > 3.0 && <Tag grey price={fa(100000)} style={{ left: 575, top: 820, opacity: clamp(k2), scale: `${0.6 + 0.4 * k2}`, rotate: `${Math.sin(t * 4) * 3}deg`, transformOrigin: '50% -170px' }} />}
      {t > 3.6 && (
        <div style={{ position: 'absolute', top: 1380, left: 0, right: 0, textAlign: 'center', fontFamily: 'Estedad', fontWeight: 900, fontSize: 64, color: C.gold, direction: 'rtl', opacity: fadeIn(t, 3.6, .2), scale: `${0.8 + 0.2 * pop(t, 3.6)}` }}>
          فقط {fa(1000)} تومن فرق!
        </div>
      )}
      {/* owner request: say up front it's 3 tricks that quietly raise sales */}
      <div style={{ position: 'absolute', top: 1520, left: 70, right: 70, direction: 'rtl', textAlign: 'center', background: C.gold, border: `6px solid ${C.ink}`, boxShadow: `10px 10px 0 ${C.deep}`, borderRadius: 26, padding: '22px 20px', rotate: '-2deg', scale: `${kf(t, [[0, 0.92], [0.3, 1]])}` }}>
        <div style={{ fontFamily: 'Estedad', fontWeight: 900, fontSize: 76, color: C.ink, lineHeight: 1.25 }}>{fa(3)} ترفند قیمت</div>
        <div style={{ fontFamily: 'Estedad', fontWeight: 800, fontSize: 50, color: C.ink, lineHeight: 1.3 }}>که بی‌سروصدا فروش رو می‌بره بالا</div>
      </div>
    </AbsoluteFill>
  );
};

const Digit: React.FC<{ t: number }> = ({ t }) => {
  const lt = t - 4.5;
  const dim = clamp((t - 6.4) / .4);
  const eyeX = kf(t, [[4.6, 700], [5.6, 640], [6.3, 330]]);
  const ring = pop(t, 6.4, .4);
  return (
    <AbsoluteFill>
      <Header t={t} at={4.55} a="ترفند" b="اول" />
      <div style={{ position: 'absolute', top: 760, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'baseline', direction: 'ltr', fontFamily: 'Estedad', fontWeight: 900, color: C.ink, scale: `${0.85 + 0.15 * easeOut(lt / .4)}` }}>
        <span style={{ fontSize: 330, position: 'relative' }}>
          {fa(99)}
          <div style={{ position: 'absolute', inset: '-10px -40px', border: `10px solid ${C.gold}`, borderRadius: '50%', opacity: clamp(ring), scale: `${0.7 + 0.3 * ring}` }} />
        </span>
        <span style={{ fontSize: 330, color: `rgba(26,18,5,${1 - 0.75 * dim})`, filter: `blur(${dim * 6}px)` }}>٬{fa(0)}{fa(0)}{fa(0)}</span>
      </div>
      <div style={{ position: 'absolute', top: 1180, left: 0, right: 0, textAlign: 'center', fontFamily: 'Vazirmatn', fontWeight: 700, fontSize: 50, color: C.deep, direction: 'rtl', opacity: 1 - dim }}>تومان</div>
      {/* eye */}
      <div style={{ position: 'absolute', top: 560, left: eyeX, width: 140, height: 140, borderRadius: '50%', background: t > 6.4 ? C.gold : C.ivory, border: `6px solid ${C.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: fadeIn(t, 4.6) }}>
        <div style={{ width: 90, height: 54, borderRadius: '50%', border: `6px solid ${C.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ width: 28, height: 28, borderRadius: '50%', background: C.ink }} />
        </div>
      </div>
      {t > 6.9 && (
        <div style={{ position: 'absolute', top: 1260, left: 0, right: 0, textAlign: 'center', direction: 'rtl', opacity: fadeIn(t, 6.9, .2) }}>
          <span style={{ fontFamily: 'Estedad', fontWeight: 900, fontSize: 96, color: C.ink }}>«نود و چند</span>
          <span style={{ fontFamily: 'Estedad', fontWeight: 900, fontSize: 96, color: C.gold, WebkitTextStroke: `3px ${C.ink}` }}> هزار»</span>
        </div>
      )}
    </AbsoluteFill>
  );
};

const List: React.FC<{ t: number; active: number; at: number; y?: number; small?: boolean }> = ({ t, active, at, y = 1360, small }) => {
  const items = ['رقم اول', 'بدون «تومان»', 'اثر طعمه'];
  return (
    <div style={{ position: 'absolute', top: y, left: small ? 600 : 170, width: small ? 380 : 740, direction: 'rtl', scale: small ? '1' : '1', opacity: fadeIn(t, at, .25) }}>
      {items.map((s, i) => {
        const on = i + 1 === active;
        return (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 20, background: on ? C.ivory : 'rgba(245,239,226,.75)', border: `${on ? 5 : 3}px solid ${on ? C.ink : 'rgba(26,18,5,.2)'}`, borderRadius: 18, padding: small ? '8px 14px' : '16px 24px', marginBottom: small ? 10 : 18, boxShadow: on ? `8px 8px 0 ${C.ink}` : 'none', scale: on ? `${1 + 0.05 * pop(t, at + .2)}` : '1' }}>
            <div style={{ width: small ? 40 : 58, height: small ? 40 : 58, borderRadius: 12, background: on ? C.gold : C.grey, color: C.ink, fontFamily: 'Estedad', fontWeight: 900, fontSize: small ? 26 : 38, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{fa(i + 1)}</div>
            <div style={{ fontFamily: 'Vazirmatn', fontWeight: 800, fontSize: small ? 26 : 42, color: on ? C.ink : '#8E877A' }}>{s}</div>
          </div>
        );
      })}
    </div>
  );
};

const Header: React.FC<{ t: number; at: number; a: string; b: string; dark?: boolean }> = ({ t, at, a, b, dark }) => (
  <div style={{ position: 'absolute', top: 400, right: 80, direction: 'rtl', fontFamily: 'Estedad', fontWeight: 900, fontSize: 104, opacity: fadeIn(t, at, .15), translate: `${(1 - easeOut((t - at) / .35)) * -60}px 0` }}>
    <span style={{ color: dark ? C.ivory : C.ink }}>{a} </span><span style={{ color: C.gold, WebkitTextStroke: dark ? '0' : `3px ${C.ink}` }}>{b}</span>
  </div>
);

const Stack: React.FC<{ n: number; gold: boolean; label: string; x: number; t: number; at: number }> = ({ n, gold, label, x, t, at }) => {
  const shown = Math.round(kf(t, [[at, 1], [at + 1.0, n]]));
  return (
    <div style={{ position: 'absolute', left: x, top: 960, width: 260, height: 700 }}>
      {Array.from({ length: shown }).map((_, i) => (
        <div key={i} style={{ position: 'absolute', left: 30, bottom: 160 + i * 34, width: 200, height: 56, borderRadius: '50%', background: gold ? C.gold : '#DCD6CB', border: `5px solid ${C.ink}` }} />
      ))}
      <div style={{ position: 'absolute', bottom: 60, left: 0, right: 0, margin: 'auto', width: 260, background: C.ink, color: gold ? C.gold : C.ivory, borderRadius: 16, textAlign: 'center', fontFamily: 'Estedad', fontWeight: 900, fontSize: 50, padding: '10px 0', direction: 'rtl' }}>{label}</div>
    </div>
  );
};

const Menu: React.FC<{ t: number }> = ({ t }) => {
  const strip = clamp((t - 10.75) / .5);
  const toStacks = clamp((t - 11.55) / .3);
  const rows: [string, number][] = [['قهوه', 85], ['لاته', 95], ['کیک', 70]];
  return (
    <AbsoluteFill>
      <Header t={t} at={8.35} a="ترفند" b="دوم" />
      {t < 9.75 && <List t={t} active={2} at={8.5} y={700} />}
      {t >= 9.75 && (
        <div style={{ position: 'absolute', top: 640, left: 110, width: 860, opacity: 1 - toStacks, scale: `${(0.85 + 0.15 * pop(t, 9.75, .4)) * (1 - toStacks * .3)}`, rotate: `${-2 + Math.sin(t * 2) * .8}deg` }}>
          <div style={{ position: 'absolute', left: 430, top: -90, width: 4, height: 95, background: C.soft, rotate: '-30deg', transformOrigin: 'top' }} />
          <div style={{ background: C.raised, borderRadius: 26, border: `8px solid ${C.gold}`, padding: '34px 46px', direction: 'rtl', boxShadow: `14px 16px 0 ${C.deep}` }}>
            <div style={{ fontFamily: 'Estedad', fontWeight: 900, fontSize: 64, color: C.gold, marginBottom: 20 }}>منو ☕</div>
            {rows.map(([n, p], i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', borderBottom: '2px solid rgba(245,239,226,.15)', padding: '16px 0' }}>
                <span style={{ fontFamily: 'Vazirmatn', fontWeight: 800, fontSize: 56, color: C.ivory }}>{n}</span>
                <span style={{ fontFamily: 'Estedad', fontWeight: 900, fontSize: 70, color: C.glow }}>
                  {fa(p)}<span style={{ opacity: 1 - strip, fontSize: 70 * (1 - strip * .7) }}>٬{fa(0)}{fa(0)}{fa(0)}</span>
                  <span style={{ opacity: 1 - strip, fontSize: 40 * (1 - strip), fontFamily: 'Vazirmatn', color: C.soft }}> تومان</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
      {t >= 11.55 && (
        <div style={{ opacity: toStacks }}>
          <Stack n={4} gold={false} label={`${fa(85000)} ت`} x={600} t={t} at={11.6} />
          <Stack n={10} gold label={fa(85)} x={220} t={t} at={11.6} />
          <div style={{ position: 'absolute', left: 300, top: 500, fontSize: 110, color: C.gold, fontFamily: 'Estedad', fontWeight: 900, opacity: fadeIn(t, 12.2), translate: `0 ${-20 * easeOut((t - 12.2) / .5)}px` }}>↗</div>
        </div>
      )}
    </AbsoluteFill>
  );
};

const Bucket: React.FC<{ w: number; x: number; y: number; label: string; t: number; at: number; dim?: number; hl?: number }> = ({ w, x, y, label, t, at, dim = 0, hl = 0 }) => {
  const k = pop(t, at, .4);
  const h = w * 1.15;
  const stripes = 5;
  return (
    <div style={{ position: 'absolute', left: x - w / 2, top: y - h, width: w, height: h + 120, opacity: clamp(k * 1.5) * (1 - dim * .55), scale: `${0.5 + 0.5 * k}`, transformOrigin: '50% 100%', filter: dim ? `grayscale(${dim})` : undefined }}>
      {/* popcorn top */}
      {[0.2, 0.45, 0.7, 0.33, 0.58].map((p, i) => (
        <div key={i} style={{ position: 'absolute', left: w * p - w * .14, top: (i > 2 ? -w * .2 : -w * .08), width: w * .28, height: w * .28, borderRadius: '50%', background: '#FFF6DA', border: `${Math.max(3, w / 60)}px solid ${C.ink}` }} />
      ))}
      <div style={{ position: 'absolute', top: w * .05, left: 0, width: w, height: h, clipPath: 'polygon(0 0,100% 0,86% 100%,14% 100%)', background: `repeating-linear-gradient(90deg, ${hl ? C.gold : '#E4B04A'} 0 ${w / stripes / 2}px, ${C.ivory} ${w / stripes / 2}px ${w / stripes}px)`, outline: 'none' }} />
      <div style={{ position: 'absolute', top: w * .05, left: 0, width: w, height: h, clipPath: 'polygon(0 0,100% 0,86% 100%,14% 100%)', boxShadow: `inset 0 0 0 ${Math.max(5, w / 40)}px ${C.ink}` }} />
      <div style={{ position: 'absolute', top: h + w * .1, left: '50%', translate: '-50% 0', background: hl ? C.gold : C.ivory, border: `5px solid ${C.ink}`, borderRadius: 14, padding: '4px 18px', fontFamily: 'Estedad', fontWeight: 900, fontSize: 44, color: C.ink, whiteSpace: 'nowrap', direction: 'rtl' }}>{label}</div>
    </div>
  );
};

const Popcorn: React.FC<{ t: number; decoy?: boolean }> = ({ t, decoy }) => {
  const x = decoy ? clamp((t - 21.3) / .35) : 0;
  const spot = decoy ? clamp((t - 23.6) / .4) : 0;
  return (
    <AbsoluteFill>
      {!decoy && t < 15.65 && (<><Header t={t} at={14.27} a="ترفند" b="سوم" /><List t={t} active={3} at={14.35} y={700} /></>)}
      {decoy && <Header t={t} at={20.9} a="اثر" b="طعمه" />}
      {spot > 0 && <div style={{ position: 'absolute', left: 660, top: 0, width: 360, height: 1500, background: 'linear-gradient(180deg, rgba(255,225,160,0) 0%, rgba(255,225,160,.55) 100%)', clipPath: 'polygon(35% 0,65% 0,100% 100%,0 100%)', opacity: spot }} />}
      {(decoy || t >= 15.65) && (<>
        <Bucket w={190} x={230} y={1300} label={`کوچیک ${fa(30)}`} t={t} at={decoy ? -5 : 16.15} />
        <Bucket w={250} x={540} y={1300} label={`متوسط ${fa(45)}`} t={t} at={decoy ? -5 : 18.6} dim={x} />
        <Bucket w={310} x={850} y={1300} label={`بزرگ ${fa(50)}`} t={t} at={decoy ? -5 : 17.28} hl={spot} />
      </>)}
      {x > 0 && (
        <div style={{ position: 'absolute', left: 540 - 150, top: 870, width: 300, height: 300, opacity: x, scale: `${1.4 - .4 * x}` }}>
          <div style={{ position: 'absolute', left: 130, top: -20, width: 40, height: 340, background: '#6E675C', borderRadius: 20, rotate: '45deg' }} />
          <div style={{ position: 'absolute', left: 130, top: -20, width: 40, height: 340, background: '#6E675C', borderRadius: 20, rotate: '-45deg' }} />
        </div>
      )}
      {spot > 0 && (
        <div style={{ position: 'absolute', left: 430, top: 640, whiteSpace: 'nowrap', rotate: '-6deg', background: C.gold, border: `6px solid ${C.ink}`, boxShadow: `8px 8px 0 ${C.ink}`, borderRadius: 16, padding: '10px 26px', fontFamily: 'Estedad', fontWeight: 900, fontSize: 58, color: C.ink, direction: 'rtl', opacity: spot, scale: `${0.6 + 0.4 * pop(t, 23.7)}` }}>
          فقط {fa(5)} تومن بیشتر؟!
        </div>
      )}
    </AbsoluteFill>
  );
};

const Share: React.FC<{ t: number }> = ({ t }) => {
  const k = pop(t, 26.5, .45);
  const tap = t > 29.4;
  const cursor = kf(t, [[28.6, 0], [29.35, 1]]);
  return (
    <AbsoluteFill>
      <div style={{ position: 'absolute', top: 640, left: 130, width: 820, background: C.ivory, borderRadius: 30, border: `6px solid ${C.ink}`, boxShadow: `14px 14px 0 ${C.ink}`, padding: 40, direction: 'rtl', scale: `${0.7 + 0.3 * k}`, opacity: clamp(k * 1.4) }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 26 }}>
          <div style={{ width: 120, height: 120, borderRadius: '50%', background: C.night, border: `5px solid ${C.gold}`, color: C.gold, fontFamily: 'Estedad', fontWeight: 900, fontSize: 58, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>م</div>
          <div>
            <div style={{ fontFamily: 'Estedad', fontWeight: 900, fontSize: 56, color: C.ink }}>میتیک</div>
            <div style={{ fontFamily: 'Vazirmatn', fontWeight: 600, fontSize: 34, color: '#7A7263', direction: 'ltr', textAlign: 'right' }}>@mitic.ai</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 20, marginTop: 36 }}>
          <div style={{ flex: 2, background: tap ? C.ivory : C.gold, border: `5px solid ${C.ink}`, borderRadius: 18, textAlign: 'center', fontFamily: 'Estedad', fontWeight: 900, fontSize: 48, padding: '14px 0', color: C.ink }}>{tap ? 'دنبال می‌کنید ✓' : 'فالو'}</div>
          <div style={{ flex: 1, background: t > 26.9 && t < 28.9 ? C.gold : C.ivory, border: `5px solid ${C.ink}`, borderRadius: 18, textAlign: 'center', fontFamily: 'Estedad', fontWeight: 900, fontSize: 48, padding: '14px 0', color: C.ink }}>➤</div>
        </div>
      </div>
      {t > 26.9 && t < 29 && (
        <div style={{ position: 'absolute', top: 1150, left: 0, right: 0, textAlign: 'center', direction: 'rtl', fontFamily: 'Estedad', fontWeight: 900, fontSize: 62, color: C.ink, opacity: fadeIn(t, 26.9, .2) }}>
          بفرست برای رفیقِ <span style={{ background: C.gold, padding: '0 14px', borderRadius: 12 }}>مغازه‌دارت</span>
        </div>
      )}
      <div style={{ position: 'absolute', left: kf(t, [[28.6, 980], [29.35, 470]]), top: kf(t, [[28.6, 1500], [29.35, 1020]]), fontSize: 110, opacity: clamp(cursor * 3), scale: tap && t < 29.6 ? '0.85' : '1' }}>👆</div>
    </AbsoluteFill>
  );
};

const End: React.FC<{ t: number }> = ({ t }) => (
  <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', direction: 'rtl', padding: 90 }}>
    <div style={{ fontFamily: 'Estedad', fontWeight: 900, fontSize: 74, lineHeight: 1.5, color: C.ivory, textAlign: 'center', opacity: fadeIn(t, 30.45, .3), translate: `0 ${(1 - easeOut((t - 30.45) / .5)) * 40}px` }}>
      یه سیستم ساده‌ی قیمت‌گذاری<br />می‌تونه این ترفندها رو<br />روی <span style={{ color: C.gold }}>فروش واقعیِ خودت</span> تست کنه.
    </div>
    <div style={{ marginTop: 60, fontFamily: 'Vazirmatn', fontWeight: 700, fontSize: 44, color: C.soft, opacity: fadeIn(t, 31.3, .3) }}>فالو کن برای ترفندهای بیشتر</div>
  </AbsoluteFill>
);

export const Reel04: React.FC = () => {
  useMiticFonts();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const dark = inS(t, 'hook') || inS(t, 'end');
  const bg = dark ? `radial-gradient(circle at 50% 40%, ${C.raised} 0%, ${C.night} 75%)` : `radial-gradient(circle at 50% 40%, #FFF9EC 0%, ${C.ivory} 70%, #E9E0CC 100%)`;
  // quick zoom-punch at every scene cut
  const cuts = [4.5, 8.2, 14.05, 20.85, 26.4, 30.4];
  const punch = cuts.reduce((acc, c) => acc + (t >= c && t < c + .25 ? (1 - (t - c) / .25) * .06 : 0), 0);
  return (
    <AbsoluteFill style={{ background: bg, overflow: 'hidden' }}>
      <Audio src={staticFile('reel04/mix.wav')} />
      <AbsoluteFill style={{ scale: `${1 + punch}` }}>
        <Dots t={t} dark={dark} />
        {inS(t, 'hook') && <Hook t={t} />}
        {inS(t, 'digit') && <Digit t={t} />}
        {inS(t, 'menu') && <Menu t={t} />}
        {inS(t, 'pop') && <Popcorn t={t} />}
        {inS(t, 'decoy') && <Popcorn t={t} decoy />}
        {inS(t, 'share') && <Share t={t} />}
        {inS(t, 'end') && <End t={t} />}
      </AbsoluteFill>
      <Caption t={t} dark={dark} />
    </AbsoluteFill>
  );
};
