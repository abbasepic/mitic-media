// Reel 09 — shot-for-shot remake of torna.club DgEGU1jAteF ("If I opened a coffee shop…"), Mitic colours.
// Built in SOURCE time on a 720x1280 stage scaled 1.5x. Source brand orange → Mitic gold.
import React from 'react';
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { useMiticFonts } from '../lib/Fonts';
import { clamp, easeInOut, easeOut, lerp } from '../lib/anim';
import { ANCHORS, REEL09_DURATION, SRC9 } from './timing';
import { WORDS } from './words';

export { REEL09_DURATION, SRC9 };
type P = { s: number };

const GOLD = '#F2B33D';
const GOLDL = '#FFD98A';
const DEEP = '#7F520C';
const INK = '#1A1205';
const GREEN = '#1F7A55';
const GREEN2 = '#2E9466';
const FONT = 'Vazirmatn';
const NUM = 'Estedad';
const SKINS = ['#F1C7A1', '#D9A27A', '#B57A55', '#8A5A3E'];
const HAIRS = ['#2E1E14', '#4A2E1C', '#6B4026', '#1C1C22', '#B07A3A'];
const SHIRTS = ['#2F9E6B', '#D9473C', '#3B6FD8', '#8F6BE0', '#E0B02E', '#E07A3C', '#2BA0A6', '#E85C9A', '#5B8DEF'];

const K = (s: number, keys: [number, number][], ease = easeInOut) => {
  if (s <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) {
    const [t0, v0] = keys[i], [t1, v1] = keys[i + 1];
    if (s < t1) return lerp(v0, v1, ease((s - t0) / (t1 - t0)));
  }
  return keys[keys.length - 1][1];
};
const pop = (s: number, a: number, d = 0.35) => {
  const x = clamp((s - a) / d);
  const c = 1.7;
  return x <= 0 ? 0 : 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2);
};
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const abs = (o: React.CSSProperties): React.CSSProperties => ({ position: 'absolute', ...o });

/** Flat standing person. x = centre, y = feet. */
const Person: React.FC<{ x: number; y: number; h: number; i: number; suit?: boolean; wave?: number; phone?: boolean; shirt?: string; walk?: number; beard?: boolean; mood?: 'sad' | 'happy' }> = ({ x, y, h, i, suit, wave = -1, phone, shirt, walk = 0, beard, mood = 'happy' }) => {
  const skin = SKINS[Math.floor(rnd(i + 3) * 4)];
  const hair = HAIRS[Math.floor(rnd(i + 9) * HAIRS.length)];
  const sh = shirt ?? (suit ? '#1E2E5C' : SHIRTS[Math.floor(rnd(i + 5) * SHIRTS.length)]);
  const leg = Math.sin(walk * 9) * 8;
  const waveA = wave >= 0 ? -150 + Math.sin(wave * 10) * 18 : 0;
  return (
    <svg style={abs({ left: x - h * 0.25, top: y - h, overflow: 'visible' })} width={h * 0.5} height={h} viewBox="0 0 50 100">
      {/* legs */}
      <rect x={17} y={64} width={7} height={34} rx={3} fill={suit ? '#1E2E5C' : '#2B3550'} transform={`rotate(${leg} 20 64)`} />
      <rect x={26} y={64} width={7} height={34} rx={3} fill={suit ? '#1E2E5C' : '#2B3550'} transform={`rotate(${-leg} 29 64)`} />
      <rect x={14} y={95} width={11} height={5} rx={2} fill="#1B1B22" /><rect x={25} y={95} width={11} height={5} rx={2} fill="#1B1B22" />
      {/* body */}
      <path d="M12 34 Q12 28 18 27 L32 27 Q38 28 38 34 L38 68 L12 68 Z" fill={sh} />
      {suit && <><path d="M21 27 L25 40 L29 27 Z" fill="#fff" /><path d="M24.2 30 L25.8 30 L26.5 46 L25 49 L23.5 46 Z" fill="#C0392B" /></>}
      {/* arms */}
      <rect x={6} y={29} width={6} height={30} rx={3} fill={sh} />
      {wave >= 0
        ? <g transform={`rotate(${waveA} 41 31)`}><rect x={38} y={29} width={6} height={28} rx={3} fill={sh} /><circle cx={41} cy={58} r={3.6} fill={skin} /></g>
        : <rect x={38} y={29} width={6} height={30} rx={3} fill={sh} />}
      <circle cx={9} cy={60} r={3.4} fill={skin} />
      {wave < 0 && <circle cx={41} cy={60} r={3.4} fill={skin} />}
      {phone && <rect x={38} y={52} width={7} height={11} rx={1.5} fill="#15161C" stroke="#888" strokeWidth={0.6} />}
      {/* head */}
      <rect x={22} y={21} width={6} height={7} fill={skin} />
      <ellipse cx={25} cy={13} rx={9} ry={10.5} fill={skin} />
      <path d="M15.6 12 Q15 2 25 2 Q35 2 34.4 12 Q32 6 25 6.5 Q18 6 15.6 12Z" fill={hair} />
      {beard && <path d="M16.5 14 Q17 23.5 25 24 Q33 23.5 33.5 14 Q31 19 25 18.5 Q19 19 16.5 14Z" fill={hair} />}
      <circle cx={21.5} cy={13} r={1.2} fill="#222" /><circle cx={28.5} cy={13} r={1.2} fill="#222" />
      <path d={mood === 'sad' ? 'M22 20 Q25 18 28 20' : 'M22 18.5 Q25 21 28 18.5'} stroke="#7A2E22" strokeWidth={1.1} fill="none" strokeLinecap="round" />
    </svg>
  );
};

/** The street world (wide framing). Camera zoom applied by the caller. */
const Street: React.FC<{ s: number; crowd: number; dim?: number; owner?: boolean; signs?: boolean; tree?: boolean }> = ({ s, crowd, dim = 0, owner = true, signs = false, tree = true }) => {
  const winRows = [40, 200];
  return (
    <div style={abs({ inset: 0 })}>
      {/* sky + facade */}
      <div style={abs({ left: 0, top: 0, width: 720, height: 820, background: '#F3D8A6' })} />
      {/* neighbour buildings */}
      <div style={abs({ left: -40, top: 0, width: 220, height: 820, background: '#EFE6D6' })} />
      <div style={abs({ left: 640, top: 0, width: 200, height: 820, background: '#E9DCC4' })} />
      {winRows.map((y, r) => Array.from({ length: 6 }).map((_, c) => (
        <div key={`${r}-${c}`} style={abs({ left: -20 + c * 130, top: y, width: 82, height: 120, background: 'linear-gradient(160deg,#6FB6E6 0%,#3F86C6 55%,#2F6FB0 100%)', border: '7px solid #FFF8EC', boxSizing: 'border-box' })}>
          <div style={abs({ left: 30, top: 0, width: 6, height: '100%', background: '#FFF8EC' })} />
          <div style={abs({ left: -10, top: 10, width: 120, height: 22, background: 'rgba(255,255,255,.35)', transform: 'rotate(-38deg)' })} />
        </div>
      )))}
      {/* neighbour sign "the cup" */}
      <div style={abs({ left: -20, top: 505, width: 200, height: 46, background: GREEN, border: '4px solid #FFF8EC', borderRadius: 6, color: '#fff', fontFamily: FONT, fontWeight: 900, fontSize: 24, textAlign: 'center', lineHeight: '40px', direction: 'rtl' })}>فنجون</div>
      {/* shop sign */}
      <div style={abs({ left: 240, top: 500, width: 470, height: 56, background: GREEN, border: '5px solid #FFF8EC', borderRadius: 8, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, color: '#fff', fontFamily: FONT, fontWeight: 900, fontSize: 30, direction: 'rtl' })}>
        <span style={{ color: GOLDL, fontSize: 26 }}>☕</span> کافه دونه
      </div>
      {/* awning */}
      <div style={abs({ left: 200, top: 556, width: 540, height: 30, background: `repeating-linear-gradient(90deg, ${GREEN2} 0 30px, #FFF8EC 30px 60px)`, borderRadius: '0 0 14px 14px' })} />
      {/* warm interior */}
      <div style={abs({ left: 210, top: 586, width: 520, height: 180, background: 'linear-gradient(180deg,#F6C46E,#E89A3C)' })}>
        {[30, 150, 270, 390].map((x) => <div key={x} style={abs({ left: x, top: 20, width: 6, height: 160, background: '#FFF8EC', opacity: 0.7 })} />)}
        <div style={abs({ left: 0, top: 120, width: 520, height: 60, background: '#B96A2C' })} />
        {[60, 200, 340].map((x) => <div key={x} style={abs({ left: x, top: 40, width: 40, height: 30, borderRadius: 6, background: '#fff', opacity: 0.85 })} />)}
      </div>
      {/* sidewalk + road */}
      <div style={abs({ left: 0, top: 766, width: 720, height: 80, background: '#E6E2DA' })} />
      <div style={abs({ left: 0, top: 846, width: 720, height: 434, background: '#7C7F86' })} />
      {Array.from({ length: 8 }).map((_, i) => <div key={i} style={abs({ left: -30 + i * 110, top: 1010, width: 60, height: 10, background: '#F4F4F0' })} />)}
      {/* line of customers */}
      {Array.from({ length: crowd }).map((_, i) => (
        <Person key={i} x={(crowd < 12 ? 230 + i * 52 : 215 + i * 41) + (i % 2) * 4} y={806 + (i % 2) * 10} h={188 + rnd(i + 40) * 22} i={i} phone={rnd(i + 70) > 0.6} beard={rnd(i + 11) > 0.6} />
      ))}
      {owner && <Person x={660} y={812} h={200} i={99} suit wave={s} beard />}
      {tree && (
        <svg style={abs({ left: 20, top: 520 })} width={220} height={320} viewBox="0 0 220 320">
          <rect x={100} y={150} width={20} height={170} fill="#7A4A2A" />
          <circle cx={110} cy={110} r={80} fill="#3C9A3E" />
          <circle cx={60} cy={140} r={50} fill="#2F8A34" /><circle cx={160} cy={140} r={50} fill="#2F8A34" />
          <circle cx={110} cy={60} r={50} fill="#47A84A" />
        </svg>
      )}
      {signs && <PromoSigns s={s} />}
      {dim > 0 && <div style={abs({ inset: 0, background: '#000', opacity: dim })} />}
    </div>
  );
};

const RedX: React.FC<{ k: number }> = ({ k }) => (
  <svg style={abs({ left: 0, top: 0, overflow: 'visible' })} width={140} height={110}>
    <path d="M10 10 L130 100" stroke="#E5383B" strokeWidth={10} strokeLinecap="round" strokeDasharray={160} strokeDashoffset={160 * (1 - clamp(k * 2))} />
    <path d="M130 10 L10 100" stroke="#E5383B" strokeWidth={10} strokeLinecap="round" strokeDasharray={160} strokeDashoffset={160 * (1 - clamp(k * 2 - 1))} />
  </svg>
);

/** -20% sign and paper punch card on the facade (world coords), struck out. */
const PromoSigns: React.FC<P> = ({ s }) => (
  <>
    <div style={abs({ left: 325, top: 392, width: 120, height: 72, transform: `scale(${pop(s, 2.0)}) rotate(-4deg)`, background: '#FFF8EC', borderRadius: 8, boxShadow: '0 4px 10px rgba(0,0,0,.2)', fontFamily: NUM, fontWeight: 900, fontSize: 40, color: '#3A3A3A', textAlign: 'center', lineHeight: '72px', direction: 'ltr' })}>
      -۲۰٪
      <div style={abs({ left: -10, top: -14 })}><RedX k={easeOut((s - 2.5) / 0.4)} /></div>
    </div>
    <div style={abs({ left: 545, top: 390, width: 120, height: 76, transform: `scale(${pop(s, 3.0)}) rotate(3deg)`, background: '#FFF8EC', borderRadius: 8, boxShadow: '0 4px 10px rgba(0,0,0,.2)', fontFamily: FONT, direction: 'rtl', textAlign: 'center' })}>
      <div style={{ fontSize: 14, fontWeight: 900, color: '#5A4A3A', marginTop: 6 }}>کارت قهوه</div>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 4, marginTop: 6 }}>{Array.from({ length: 5 }).map((_, i) => <div key={i} style={{ width: 14, height: 14, borderRadius: 7, border: '2px solid #8A7A6A', background: i < 3 ? '#8A7A6A' : 'transparent' }} />)}</div>
      <div style={abs({ left: -10, top: -12 })}><RedX k={easeOut((s - 3.5) / 0.4)} /></div>
    </div>
  </>
);

/** Gold number badge (source orange) */
const Badge: React.FC<{ n: string; x: number; y: number; k: number; r?: number }> = ({ n, x, y, k, r = 40 }) => (
  <div style={abs({ left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: r, background: GOLD, border: '5px solid #fff', boxSizing: 'border-box', boxShadow: '0 6px 14px rgba(0,0,0,.25)', transform: `scale(${k})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: NUM, fontWeight: 900, fontSize: r * 1.1, color: INK })}>{n}</div>
);

/** Camera wrapper: zoom z around a world point (cx, cy) placed at screen (sx, sy). */
const Cam: React.FC<{ z: number; cx: number; cy: number; sx?: number; sy?: number; children: React.ReactNode }> = ({ z, cx, cy, sx = 360, sy = 640, children }) => (
  <div style={abs({ left: 0, top: 0, width: 720, height: 1280, transformOrigin: '0 0', transform: `translate(${sx - cx * z}px, ${sy - cy * z}px) scale(${z})` })}>{children}</div>
);

// 0 – 0.9 : closed shop "for rent", sad man with briefcase, then light flash
const S1: React.FC<P> = ({ s }) => {
  const flash = K(s, [[0.3, 0], [0.62, 1], [0.95, 1]]);
  return (
    <>
      <div style={abs({ inset: 0, background: '#55585E' })} />
      <div style={abs({ left: 0, top: 0, width: 720, height: 800, background: '#3E4046' })} />
      <div style={abs({ left: 0, top: 250, width: 520, height: 520, background: 'repeating-linear-gradient(180deg,#8D9097 0 18px,#6E7178 18px 22px)' })} />
      <div style={abs({ left: 0, top: 150, width: 720, height: 70, background: '#2A2C31' })} />
      <div style={abs({ left: 20, top: 380, width: 170, height: 110, background: '#FFF8EC', transform: 'rotate(-6deg)', fontFamily: FONT, fontWeight: 900, fontSize: 30, color: '#C0392B', textAlign: 'center', lineHeight: 1.25, paddingTop: 14, boxSizing: 'border-box', direction: 'rtl' })}>اجاره<br />داده می‌شود</div>
      <div style={abs({ left: 0, top: 770, width: 720, height: 510, background: '#D9D5CC' })} />
      {Array.from({ length: 14 }).map((_, i) => <div key={i} style={abs({ left: 120 + rnd(i) * 560, top: 100 + rnd(i + 30) * 600 + s * 80, width: 12, height: 12, borderRadius: 6, background: '#999', opacity: 0.35 })} />)}
      <Person x={545} y={950} h={600} i={7} suit beard mood="sad" />
      <div style={abs({ left: 440, top: 850, width: 90, height: 70, background: '#8A6A44', borderRadius: 6 })} />
      <div style={abs({ inset: 0, background: 'radial-gradient(circle at 45% 50%, #FFF6DE 0%, rgba(255,246,222,.85) 40%, rgba(255,246,222,0) 80%)', opacity: flash })} />
    </>
  );
};

// 0.9 – 5.5 : the busy café, owner waving; -20% and paper card struck out; then fast zoom-out to the street
const S2: React.FC<P> = ({ s }) => {
  const z = K(s, [[0.9, 2.3], [1.5, 1.68], [5.3, 1.62], [5.9, 1.0]]);
  const cx = K(s, [[0.9, 600], [1.5, 480], [5.3, 470], [5.9, 360]]);
  const cy = K(s, [[0.9, 528], [1.5, 528], [5.3, 528], [5.9, 640]]);
  const sy = K(s, [[0.9, 380], [1.5, 545], [5.3, 545], [5.9, 640]]);
  const flash = K(s, [[0.9, 0.85], [1.25, 0]]);
  return (
    <>
      <div style={abs({ inset: 0, background: '#7C7F86' })} />
      <Cam z={z} cx={cx} cy={cy} sy={sy}><Street s={s} crowd={9} signs tree={s > 5.0} /></Cam>
      <div style={abs({ inset: 0, background: '#FFF6DE', opacity: flash })} />
    </>
  );
};

// 5.9 – 9.0 : wide street, line out the door; 1 2 3 pop at 8.0
const S3: React.FC<P> = ({ s }) => {
  const z = K(s, [[5.9, 1.0], [9.0, 1.04]]);
  return (
    <>
      <div style={abs({ inset: 0, background: '#7C7F86' })} />
      <Cam z={z} cx={360} cy={640}><Street s={s} crowd={14} /></Cam>
      <Badge n="۱" x={202} y={455} k={pop(s, 7.95)} r={62} />
      <Badge n="۲" x={360} y={455} k={pop(s, 8.15)} r={62} />
      <Badge n="۳" x={518} y={455} k={pop(s, 8.35)} r={62} />
    </>
  );
};

const QRBlock: React.FC<{ size: number; seed?: number }> = ({ size, seed = 1 }) => {
  const n = 21, c = size / n;
  const finder = (i: number, j: number) => { const inF = (a: number, b: number) => a >= 0 && a < 7 && b >= 0 && b < 7; const t = (a: number, b: number) => a === 0 || a === 6 || b === 0 || b === 6 || (a >= 2 && a <= 4 && b >= 2 && b <= 4); if (inF(i, j)) return t(i, j); if (inF(i, j - 14)) return t(i, j - 14); if (inF(i - 14, j)) return t(i - 14, j); return null; };
  return (
    <svg width={size} height={size}>
      <rect width={size} height={size} fill="#fff" />
      {Array.from({ length: n * n }).map((_, k) => { const i = Math.floor(k / n), j = k % n; const f = finder(i, j); const on = f === null ? rnd(i * 31 + j * 7 + seed * 1000) > 0.52 : f; return on ? <rect key={k} x={j * c} y={i * c} width={c + 0.3} height={c + 0.3} fill="#111" /> : null; })}
    </svg>
  );
};

/** The wallet stamp card (source orange → Mitic gold). */
const StampCard: React.FC<{ w: number; filled: number; total?: number }> = ({ w, filled, total = 10 }) => (
  <div style={{ width: w, borderRadius: w * 0.06, background: `linear-gradient(160deg, ${GOLD}, #D9902A)`, padding: w * 0.06, boxSizing: 'border-box', direction: 'rtl', fontFamily: FONT, color: INK }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontWeight: 900, fontSize: w * 0.075 }}>
      <span>☕ کافه دونه</span><span style={{ fontFamily: NUM, direction: 'ltr' }}>{`${filled.toLocaleString('fa-IR')}/${total.toLocaleString('fa-IR')}`}</span>
    </div>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: w * 0.03, margin: `${w * 0.06}px 0` }}>
      {Array.from({ length: total }).map((_, i) => (
        <div key={i} style={{ aspectRatio: '1', borderRadius: '50%', background: i < filled ? '#FFF4DE' : 'rgba(255,255,255,.25)', border: '2px solid rgba(26,18,5,.35)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: w * 0.07 }}>{i < filled ? '☕' : ''}</div>
      ))}
    </div>
    <div style={{ fontSize: w * 0.055, fontWeight: 700 }}>جایزه: یه قهوه‌ی رایگان</div>
    <div style={{ display: 'flex', justifyContent: 'center', marginTop: w * 0.05 }}><div style={{ background: '#fff', padding: 4, borderRadius: 6 }}><QRBlock size={w * 0.32} seed={4} /></div></div>
  </div>
);

const Phone: React.FC<{ x: number; y: number; w: number; h: number; rot?: number; screen?: string; children?: React.ReactNode }> = ({ x, y, w, h, rot = 0, screen = '#111318', children }) => (
  <div style={abs({ left: x, top: y, width: w, height: h, transform: `rotate(${rot}deg)`, borderRadius: w * 0.14, background: '#0A0B0F', padding: 8, boxSizing: 'border-box', boxShadow: '0 22px 50px rgba(0,0,0,.4)' })}>
    <div style={{ position: 'relative', width: '100%', height: '100%', borderRadius: w * 0.11, background: screen, overflow: 'hidden' }}>
      <div style={abs({ left: '50%', top: 10, width: w * 0.28, height: 18, borderRadius: 9, background: '#000', transform: 'translateX(-50%)', zIndex: 5 })} />
      {children}
    </div>
  </div>
);

const Bunting: React.FC<{ y: number }> = ({ y }) => (
  <>
    {[0, 1].map((r) => (
      <div key={r} style={abs({ left: 0, top: y + r * 46, width: 720, height: 40 })}>
        <svg width={720} height={40}><path d={`M0 6 Q360 ${22} 720 6`} stroke="#B98A5A" strokeWidth={2} fill="none" /></svg>
        {Array.from({ length: 13 }).map((_, i) => <div key={i} style={abs({ left: 8 + i * 56 + r * 26, top: 8 + Math.sin((i / 12) * Math.PI) * 10, width: 22, height: 20, borderRadius: '3px 3px 9px 9px', background: [GOLD, '#E85C9A', '#3B6FD8', GREEN2, '#8F6BE0'][(i + r * 2) % 5] })} />)}
      </div>
    ))}
  </>
);

const Pill: React.FC<{ text: string; x: number; y: number; k: number }> = ({ text, x, y, k }) => (
  <div style={abs({ left: x, top: y, transform: `scale(${k})`, transformOrigin: '0 50%', background: '#2FB36B', color: '#fff', fontFamily: FONT, fontWeight: 900, fontSize: 22, padding: '4px 14px', borderRadius: 20, direction: 'rtl', whiteSpace: 'nowrap', boxShadow: '0 4px 10px rgba(0,0,0,.2)' })}>✓ {text}</div>
);

// 9.0 – 16.0 : ONE — QR on the counter, phone with the stamp card; "no app", "never lost"
const S4: React.FC<P> = ({ s }) => {
  const inK = easeOut((s - 9.9) / 0.45);
  const px = K(s, [[9.9, 420], [10.6, 418], [11.9, 418], [12.3, 170], [13.3, 170], [13.6, 418]]);
  const py = K(s, [[9.9, 1300], [10.4, 504], [11.9, 504], [12.3, 400], [13.3, 400], [13.6, 504]]);
  const rot = K(s, [[9.9, -10], [10.4, 4], [11.9, 4], [12.3, -16], [13.3, -16], [13.6, 3]]);
  const filled = s < 12.6 ? 3 : s < 13.1 ? 4 : 4;
  return (
    <>
      <div style={abs({ inset: 0, background: 'linear-gradient(180deg,#F7E3C4 0%,#F3D6AE 60%)' })} />
      <Bunting y={330} />
      <div style={abs({ left: 0, top: 800, width: 720, height: 26, background: '#2E8F7A' })} />
      <div style={abs({ left: 0, top: 826, width: 720, height: 454, background: 'linear-gradient(180deg,#8A4E26,#6E3B1C)' })} />
      {/* QR standee */}
      <div style={abs({ left: 180, top: 500, width: 200, height: 290, background: '#fff', borderRadius: 10, boxShadow: '0 8px 18px rgba(0,0,0,.25)', textAlign: 'center', fontFamily: FONT, direction: 'rtl', transform: `scale(${pop(s, 9.0, 0.4)})`, transformOrigin: '50% 100%' })}>
        <div style={{ background: GOLD, color: INK, fontWeight: 900, fontSize: 22, padding: '6px 0', borderRadius: '10px 10px 0 0' }}>کافه دونه</div>
        <div style={{ marginTop: 10 }}><QRBlock size={150} seed={2} /></div>
        <div style={{ fontSize: 15, fontWeight: 800, color: '#333' }}>اسکن کن و ذخیره کن</div>
      </div>
      {/* coffee cup */}
      <div style={abs({ left: 300 + (s > 10.4 ? 60 : 0), top: 820, width: 60, height: 46, background: '#fff', borderRadius: '0 0 22px 22px', opacity: s < 13.5 ? 1 : 0 })} />
      {/* phone */}
      <div style={abs({ left: 0, top: (1 - inK) * 300 })}>
        <Phone x={px} y={py} w={272} h={560} rot={rot}>
          <div style={{ padding: '44px 14px', direction: 'rtl', fontFamily: FONT, color: '#fff' }}>
            <div style={{ fontWeight: 900, fontSize: 22, marginBottom: 12 }}>کیف پول</div>
            <StampCard w={252} filled={filled} />
          </div>
        </Phone>
      </div>
      <Pill text="بدون اپ" x={470} y={392} k={pop(s, 13.9)} />
      <Pill text="هیچ‌وقت گم نمی‌شه" x={430} y={470} k={pop(s, 14.7)} />
      <Badge n="۱" x={100} y={403} k={pop(s, 9.0)} r={60} />
    </>
  );
};

// 16.0 – 20.4 : TWO — storefront, she walks by, geofence ring, phone notification 8:05
const S5: React.FC<P> = ({ s }) => {
  const wx = K(s, [[16.0, 780], [17.0, 550], [20.4, 500]], easeOut);
  const ring = easeOut((s - 16.9) / 0.5);
  const ph = easeOut((s - 17.4) / 0.45);
  return (
    <>
      <div style={abs({ inset: 0, background: '#F3D8A6' })} />
      <div style={abs({ left: 0, top: 110, width: 720, height: 1280 })}>
      {Array.from({ length: 6 }).map((_, c) => <div key={c} style={abs({ left: -20 + c * 130, top: -80, width: 82, height: 130, background: 'linear-gradient(160deg,#6FB6E6,#2F6FB0)', border: '7px solid #FFF8EC', boxSizing: 'border-box' })} />)}
      <div style={abs({ left: 0, top: 230, width: 720, height: 70, background: GREEN, borderTop: '5px solid #FFF8EC', borderBottom: '5px solid #FFF8EC', color: '#fff', fontFamily: FONT, fontWeight: 900, fontSize: 40, textAlign: 'center', lineHeight: '60px', direction: 'rtl' })}><span style={{ color: GOLDL }}>☕</span> کافه دونه</div>
      <div style={abs({ left: 0, top: 300, width: 720, height: 40, background: `repeating-linear-gradient(90deg, ${GREEN2} 0 40px, #FFF8EC 40px 80px)`, borderRadius: '0 0 16px 16px' })} />
      <div style={abs({ left: 30, top: 360, width: 660, height: 420, background: 'linear-gradient(180deg,#F6C46E,#E89A3C)', border: '10px solid #FFF8EC', boxSizing: 'border-box' })}>
        <div style={abs({ left: 300, top: 0, width: 10, height: 420, background: '#FFF8EC' })} />
        <div style={abs({ left: 0, top: 250, width: 300, height: 160, background: '#B96A2C' })} />
      </div>
      <Person x={150} y={660} h={260} i={21} shirt={GREEN2} />
      <div style={abs({ left: 420, top: 420, width: 110, height: 140, background: '#fff', borderRadius: 8, padding: 10, boxSizing: 'border-box' })}><QRBlock size={90} seed={8} /></div>
      <div style={abs({ left: 0, top: 780, width: 720, height: 160, background: '#E6E2DA' })} />
      <div style={abs({ left: 0, top: 940, width: 720, height: 340, background: '#7C7F86' })} />
      {Array.from({ length: 8 }).map((_, i) => <div key={i} style={abs({ left: -30 + i * 110, top: 1150, width: 60, height: 10, background: '#F4F4F0' })} />)}
      <svg style={abs({ left: 0, top: 0 })} width={720} height={1280}>
        <ellipse cx={wx} cy={875} rx={190 * ring} ry={46 * ring} fill="none" stroke={GOLD} strokeWidth={5} opacity={ring > 0 ? 1 : 0} />
      </svg>
      <Person x={wx} y={875} h={330} i={33} shirt="#E85C9A" phone walk={s < 17.0 ? s : 0} />
      </div>
      <div style={abs({ left: 0, top: (1 - ph) * 900 })}>
        <Phone x={190} y={390} w={350} h={720} rot={3} screen="linear-gradient(180deg,#2D5BB8,#1D3D86)">
          <div style={{ direction: 'rtl', fontFamily: FONT, color: '#fff', textAlign: 'center' }}>
            <div style={{ marginTop: 56, fontSize: 18, fontWeight: 700, opacity: 0.9 }}>چهارشنبه، ۱۹ آذر</div>
            <div style={{ fontFamily: NUM, fontSize: 84, fontWeight: 800, lineHeight: 1 }}>۸:۰۵</div>
            <div style={{ margin: '24px 14px 0', opacity: clamp((s - 18.1) / 0.3), transform: `translateY(${(1 - easeOut((s - 18.1) / 0.35)) * -30}px)`, background: 'rgba(255,255,255,.95)', borderRadius: 16, padding: '10px 14px', color: '#1A1A1A', textAlign: 'right' }}>
              <div style={{ fontSize: 13, opacity: 0.65, display: 'flex', gap: 6 }}><span style={{ background: GOLD, borderRadius: 4, padding: '0 4px' }}>☕</span>کافه دونه<span style={{ flex: 1 }} />الان</div>
              <div style={{ fontWeight: 900, fontSize: 24, margin: '4px 0 2px' }}>یه قهوه بزنیم؟ ☕</div>
              <div style={{ fontSize: 14, opacity: 0.6 }}>درست کنار کافه‌ای!</div>
            </div>
          </div>
        </Phone>
      </div>
      <Badge n="۲" x={100} y={403} k={pop(s, 16.0)} r={60} />
    </>
  );
};

// 20.4 – 26.2 : THREE — birthday cup with candle, phone 9:00 "today your coffee's on us", confetti
const S6: React.FC<P> = ({ s }) => {
  const cupX = K(s, [[20.9, 360], [21.4, 330], [22.3, 330], [22.8, 210]]);
  const cupY = K(s, [[20.4, 1300], [20.9, 1000], [22.3, 990], [22.8, 1000]]);
  const cupK = K(s, [[20.9, 1.6], [22.3, 1.5], [22.8, 1.3]]);
  const ph = easeOut((s - 22.45) / 0.45);
  const fl = 1 + Math.sin(s * 30) * 0.08;
  return (
    <>
      <div style={abs({ inset: 0, background: 'radial-gradient(circle at 50% 70%, #FFE6C2 0%, #F8C99A 55%, #F0B585 100%)' })} />
      <div style={abs({ left: cupX - 300, top: cupY - 600, width: 600, height: 600, borderRadius: 300, background: 'radial-gradient(circle, rgba(255,240,200,.85), rgba(255,240,200,0) 65%)' })} />
      <div style={abs({ left: cupX - 80, top: cupY - 120, width: 160, height: 140, transform: `scale(${cupK})`, transformOrigin: '50% 100%' })}>
        <div style={abs({ left: 0, top: 30, width: 130, height: 110, background: GREEN, borderRadius: '6px 6px 40px 40px', color: '#fff', fontFamily: FONT, fontWeight: 900, fontSize: 18, textAlign: 'center', paddingTop: 40, boxSizing: 'border-box' })}>دونه</div>
        <div style={abs({ left: 118, top: 54, width: 40, height: 50, border: `10px solid ${GREEN}`, borderRadius: 24, boxSizing: 'border-box' })} />
        <div style={abs({ left: 6, top: 18, width: 118, height: 24, background: '#FFF8EC', borderRadius: '50%' })} />
        <div style={abs({ left: 58, top: -50, width: 12, height: 70, background: 'repeating-linear-gradient(180deg,#E85C9A 0 10px,#fff 10px 20px)', borderRadius: 4 })} />
        <div style={abs({ left: 55, top: -80, width: 18, height: 30, borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%', background: 'radial-gradient(circle at 50% 70%, #FFF6C8, #FFB733)', transform: `scale(${fl})` })} />
      </div>
      <div style={abs({ left: 0, top: (1 - ph) * 1000 })}>
        <Phone x={300} y={400} w={330} h={660} rot={2} screen="linear-gradient(180deg,#8E2C6E,#5A1C4A)">
          <div style={{ direction: 'rtl', fontFamily: FONT, color: '#fff', textAlign: 'center' }}>
            <div style={{ marginTop: 52, fontSize: 17, fontWeight: 700, opacity: 0.9 }}>چهارشنبه، ۱۹ آذر</div>
            <div style={{ fontFamily: NUM, fontSize: 80, fontWeight: 800, lineHeight: 1 }}>۹:۰۰</div>
            <div style={{ margin: '22px 12px 0', opacity: clamp((s - 23.5) / 0.3), transform: `translateY(${(1 - easeOut((s - 23.5) / 0.35)) * -30}px)`, background: 'rgba(255,255,255,.95)', borderRadius: 16, padding: '10px 12px', color: '#1A1A1A', textAlign: 'right' }}>
              <div style={{ fontSize: 13, opacity: 0.65, display: 'flex', gap: 6 }}><span style={{ background: GOLD, borderRadius: 4, padding: '0 4px' }}>☕</span>کافه دونه<span style={{ flex: 1 }} />الان</div>
              <div style={{ fontWeight: 900, fontSize: 22, margin: '4px 0 2px' }}>امروز قهوه‌ت مهمون ما 🎂</div>
              <div style={{ fontSize: 14, opacity: 0.6 }}>تولدت مبارک، سارا!</div>
            </div>
          </div>
        </Phone>
      </div>
      {Array.from({ length: 34 }).map((_, i) => {
        const t = s - 23.9 - rnd(i) * 0.5; if (t < 0) return null;
        const x = 40 + rnd(i + 1) * 640, y = 150 + t * (200 + rnd(i + 2) * 220), r = t * 300 * (rnd(i + 3) - 0.5);
        return <div key={i} style={abs({ left: x, top: y, width: 8, height: 13, background: [GOLD, '#E85C9A', '#8F6BE0', '#3BC9A8', '#fff'][i % 5], transform: `rotate(${r}deg)`, opacity: clamp(2.4 - t) })} />;
      })}
      <div style={abs({ left: 0, right: 0, top: 1140, display: 'flex', justifyContent: 'center', opacity: clamp((s - 23.9) / 0.3) })}>
        <div style={{ background: '#3A2418', color: '#FFE6C2', fontFamily: FONT, fontWeight: 800, fontSize: 20, padding: '6px 18px', borderRadius: 20, direction: 'rtl' }}>هدیه‌ی تولد: خودکار، بدون زحمت</div>
      </div>
      <Badge n="۳" x={100} y={403} k={pop(s, 20.5)} r={60} />
    </>
  );
};

// 26.2 – 31.0 : wide street again, slow push
const S7: React.FC<P> = ({ s }) => {
  const z = K(s, [[26.2, 1.12], [31.0, 1.0]]);
  return (
    <>
      <div style={abs({ inset: 0, background: '#7C7F86' })} />
      <Cam z={z} cx={K(s, [[26.2, 330], [31, 360]])} cy={640}><Street s={s} crowd={14} /></Cam>
    </>
  );
};

// 31.0 – 35.2 : dimmed; stamp card pops; comment "کارت"; reply DM
const S8: React.FC<P> = ({ s }) => {
  const typed = 'کارت'.slice(0, Math.max(0, Math.min(4, Math.floor((s - 32.2) / 0.12))));
  const dm = easeOut((s - 33.4) / 0.4);
  return (
    <>
      <div style={abs({ inset: 0, background: '#7C7F86' })} />
      <Cam z={1.0} cx={360} cy={640}><Street s={s} crowd={14} dim={K(s, [[31.0, 0], [31.4, 0.42]])} /></Cam>
      <div style={abs({ left: 225, top: 330, transform: `scale(${pop(s, 31.2)}) rotate(-2deg)`, transformOrigin: '50% 50%', boxShadow: '0 16px 40px rgba(0,0,0,.45)', borderRadius: 16 })}><StampCard w={270} filled={7} /></div>
      <div style={abs({ left: 50, right: 50, top: 690, height: 56, opacity: clamp((s - 31.9) / 0.25), background: '#fff', borderRadius: 28, display: 'flex', alignItems: 'center', padding: '0 20px', fontFamily: FONT, fontSize: 24, fontWeight: 800, direction: 'rtl', color: '#222', boxShadow: '0 6px 16px rgba(0,0,0,.3)' })}>
        <span>{typed || <span style={{ opacity: 0.4 }}>یه کامنت بذار…</span>}</span><span style={{ flex: 1 }} />
        <div style={{ width: 34, height: 34, borderRadius: 17, background: GOLD, color: INK, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>➤</div>
      </div>
      <div style={abs({ left: 50, right: 50, top: 760, opacity: dm, transform: `translateY(${(1 - dm) * 30}px)`, background: '#fff', borderRadius: 18, padding: '14px 18px', fontFamily: FONT, direction: 'rtl', color: '#222', boxShadow: '0 8px 22px rgba(0,0,0,.35)' })}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 900, fontSize: 18 }}><div style={{ width: 30, height: 30, borderRadius: 15, background: GOLD, color: INK, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: NUM }}>م</div>میتیک<span style={{ fontWeight: 600, fontSize: 13, opacity: 0.5 }}>دایرکت</span></div>
        <div style={{ fontSize: 18, fontWeight: 600, margin: '8px 0 10px', lineHeight: 1.5 }}>سلام! کارت مهر کافه‌ی خودت رو نشونت می‌دیم. چه کسب‌وکاری داری؟</div>
        <div style={{ display: 'flex', gap: 10 }}>
          <div style={{ flex: 1, background: GOLD, color: INK, borderRadius: 14, textAlign: 'center', fontWeight: 900, fontSize: 16, padding: '6px 0' }}>کافه دارم</div>
          <div style={{ flex: 1, border: `2px solid ${GOLD}`, color: DEEP, borderRadius: 14, textAlign: 'center', fontWeight: 900, fontSize: 16, padding: '4px 0' }}>یه کسب‌وکار دیگه</div>
        </div>
      </div>
    </>
  );
};

const SHOTS: [number, number, React.FC<P>][] = [
  [0, 0.9, S1], [0.9, 5.9, S2], [5.9, 9.0, S3], [9.0, 16.0, S4], [16.0, 20.4, S5], [20.4, 26.2, S6], [26.2, 31.0, S7], [31.0, 99, S8],
];

export const Frame: React.FC<{ s: number; children?: React.ReactNode }> = ({ s, children }) => (
  <AbsoluteFill style={{ background: '#000', overflow: 'hidden' }}>
    <div style={{ position: 'absolute', left: 0, top: 0, width: 720, height: 1280, transform: 'scale(1.5)', transformOrigin: '0 0', overflow: 'hidden' }}>
      {SHOTS.filter(([a, b]) => s >= a && s < b).map(([a, , C]) => <C key={a} s={s} />)}
      {children}
    </div>
  </AbsoluteFill>
);

/** Top captions (source style: soft dark blur pill, white words, current word highlighted in gold). */
const Captions: React.FC<{ T: number }> = ({ T }) => {
  const chunks: number[][] = [];
  let cur: number[] = [];
  WORDS.forEach((w, i) => { if (w[3] && cur.length) { chunks.push(cur); cur = []; } cur.push(i); if (cur.length === 4) { chunks.push(cur); cur = []; } });
  if (cur.length) chunks.push(cur);
  // frame 0: show the whole hook line at once (skip-rate fix)
  const ci = T < 0.02 ? 0 : chunks.findIndex((c, k) => T >= WORDS[c[0]][1] - 0.05 && (k === chunks.length - 1 || T < WORDS[chunks[k + 1][0]][1] - 0.05));
  if (ci < 0) return null;
  const c = chunks[ci];
  return (
    <div style={{ position: 'absolute', top: 200, left: 30, right: 30, display: 'flex', justifyContent: 'center' }}>
      <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 6, direction: 'rtl', fontFamily: FONT, padding: '6px 16px', borderRadius: 30, background: 'rgba(20,16,10,.38)', boxShadow: '0 0 30px 14px rgba(20,16,10,.30)' }}>
        {c.map((i) => {
          const [w, a, b] = WORDS[i];
          const active = T >= a - 0.03 && T < Math.max(b, a + 0.25) + 0.05;
          const said = ci === 0 && T < 1.6 ? true : T >= a - 0.03;
          return <span key={i} style={{ fontSize: 36, fontWeight: 900, lineHeight: 1.35, color: active ? GOLDL : said ? '#FFFFFF' : 'rgba(255,255,255,.45)', textShadow: '0 2px 8px rgba(0,0,0,.6)' }}>{w}</span>;
        })}
      </div>
    </div>
  );
};

export const R09Src: React.FC = () => {
  useMiticFonts();
  const f = useCurrentFrame();
  return <Frame s={f / 30} />;
};

export const warp9 = (T: number) => {
  for (let i = 0; i < ANCHORS.length - 1; i++) {
    const [t0, s0] = ANCHORS[i], [t1, s1] = ANCHORS[i + 1];
    if (T < t1) return s0 + ((T - t0) / (t1 - t0)) * (s1 - s0);
  }
  const [tl, sl] = ANCHORS[ANCHORS.length - 1];
  return sl + (T - tl);
};

export const Reel09: React.FC<{ audio?: boolean }> = ({ audio = true }) => {
  useMiticFonts();
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const T = f / fps;
  return (
    <AbsoluteFill>
      <Frame s={warp9(T)}>
        <Captions T={T} />
      </Frame>
      {audio && <Audio src={staticFile('reel09/mix.wav')} />}
    </AbsoluteFill>
  );
};
