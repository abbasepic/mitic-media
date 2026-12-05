// Shared drawing kit for the shot-for-shot telotree remake.
// All coordinates are SOURCE pixels (720x1280); the stage is scaled 1.5x to 1080x1920.
import React from 'react';
import { clamp, easeInOut, easeOut, lerp } from '../lib/anim';

export const W = '#FFFFFF';
export const G = '#F2B33D'; // accent (source purple)
export const GL = '#FFD98A'; // light accent (source lilac)
export const BG = '#030302';
export const INK = '#5A4A2A'; // label text (source muted indigo)
export const PANEL = '#0E0C09';
export const MUTED = 'rgba(255,255,255,.55)';
export const FONT = 'Vazirmatn';
export const NUM = 'Estedad';
export const glowW = (r = 8, a = 0.9) => `drop-shadow(0 0 ${r}px rgba(255,236,200,${a}))`;
export const glowG = (r = 10, a = 0.8) => `drop-shadow(0 0 ${r}px rgba(242,179,61,${a}))`;

/** piecewise eased keyframes in absolute source time */
export const K = (s: number, keys: [number, number][], ease = easeInOut) => {
  if (s <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) {
    const [t0, v0] = keys[i], [t1, v1] = keys[i + 1];
    if (s < t1) return lerp(v0, v1, ease((s - t0) / (t1 - t0)));
  }
  return keys[keys.length - 1][1];
};
export const on = (s: number, a: number, d = 0.25) => clamp((s - a) / d);
export const off = (s: number, b: number, d = 0.25) => clamp((b - s) / d);
export const typed = (txt: string, s: number, a: number, cps = 22) => {
  const n = Math.max(0, Math.floor((s - a) * cps));
  return Array.from(txt).slice(0, n).join('');
};

export const Abs: React.FC<{ x: number; y: number; w?: number; h?: number; style?: React.CSSProperties; children?: React.ReactNode }> = ({ x, y, w, h, style, children }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, ...style }}>{children}</div>
);

/** Background: black + faint dot grid + soft gold glow */
export const Backdrop: React.FC<{ gx?: number; gy?: number; gr?: number; ga?: number }> = ({ gx = 360, gy = 330, gr = 260, ga = 0.22 }) => (
  <>
    <div style={{ position: 'absolute', inset: 0, background: BG }} />
    <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(255,255,255,.10) 1px, transparent 1.4px)', backgroundSize: '30px 30px', backgroundPosition: '15px 12px' }} />
    <div style={{ position: 'absolute', left: gx - gr, top: gy - gr, width: gr * 2, height: gr * 2, borderRadius: '50%', background: `radial-gradient(circle, rgba(242,179,61,${ga}) 0%, rgba(242,179,61,${ga * 0.35}) 45%, rgba(0,0,0,0) 72%)` }} />
  </>
);

/** Top pill label (source: white pill, muted indigo caps, white glow). Pops in, greys out. */
export const Label: React.FC<{ text: string; s: number; a: number; b: number; x?: number; y: number; size?: number }> = ({ text, s, a, b, x = 360, y, size = 19 }) => {
  if (s < a - 0.01 || s > b + 0.01) return null;
  const k = easeOut((s - a) / 0.3);
  const out = clamp((b - s) / 0.25);
  return (
    <div style={{ position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${0.35 + 0.65 * k})`, opacity: Math.min(1, k * 2) }}>
      <div style={{ background: out < 1 ? `rgba(255,255,255,${0.45 + 0.55 * out})` : W, color: INK, fontFamily: FONT, fontWeight: 800, fontSize: size, lineHeight: 1, padding: '10px 24px 11px', borderRadius: 40, whiteSpace: 'nowrap', direction: 'rtl', boxShadow: `0 0 ${18 * out}px rgba(255,240,210,.85), 0 0 46px rgba(242,179,61,${0.35 * out})` }}>{text}</div>
    </div>
  );
};

/** Person silhouette. x = centre, y = feet. h ~ total height. */
export type Arms = [number, number]; // degrees from hanging-down; left arm, right arm (positive = raise outward)
export const Person: React.FC<{ x: number; y: number; h?: number; arms?: Arms; bun?: boolean; cap?: boolean; tag?: string; col?: string; o?: number; q?: boolean; glow?: boolean; flip?: boolean }> = ({ x, y, h = 210, arms = [0, 0], bun, cap, tag, col = W, o = 1, q, glow = true, flip }) => {
  const s = h / 210;
  const arm = (side: -1 | 1, deg: number) => {
    const sx = 60 + side * 44, sy = 112;
    return <rect x={sx - 10} y={sy - 6} width={20} height={70} rx={10} fill={col} transform={`rotate(${-side * deg} ${sx} ${sy})`} />;
  };
  return (
    <div style={{ position: 'absolute', left: x - 60 * s, top: y - 210 * s, width: 120 * s, height: 210 * s, opacity: o, filter: glow && col === W ? glowW(10 * s, 0.75) : 'none', transform: flip ? 'scaleX(-1)' : undefined }}>
      <svg width={120 * s} height={210 * s} viewBox="0 0 120 210" style={{ overflow: 'visible' }}>
        {arm(-1, arms[0])}{arm(1, arms[1])}
        <path d="M14 210 L18 132 Q20 96 60 94 Q100 96 102 132 L106 210 Z" fill={col} />
        <circle cx={60} cy={52} r={38} fill={col} />
        {bun && <circle cx={34} cy={20} r={15} fill={col} />}
        {cap && <path d="M24 34 Q60 4 96 34 L112 38 L96 42 Q60 30 24 42 Z" fill={col} stroke={BG} strokeWidth={2} />}
        {q && <text x={60} y={66} textAnchor="middle" fontSize={44} fontWeight={900} fill="#2a2a2a" fontFamily={NUM}>؟</text>}
      </svg>
      {tag && (
        <div style={{ position: 'absolute', left: '50%', top: -26 * s, transform: 'translateX(-50%)', border: `2px solid ${W}`, borderRadius: 20, background: BG, color: W, fontFamily: FONT, fontWeight: 800, fontSize: 15 * Math.max(0.8, s), padding: '1px 12px 3px', whiteSpace: 'nowrap', direction: 'rtl' }}>{tag}</div>
      )}
    </div>
  );
};

/** Shop: x,y = top-left of awning, w = width (base 440). draw: 0..1 line reveal */
export const Shop: React.FC<{ x: number; y: number; w?: number; draw?: number; o?: number; dim?: number }> = ({ x, y, w = 440, draw = 1, o = 1, dim = 0 }) => {
  const s = w / 440;
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, height: 330 * s, opacity: o, filter: glowW(7 * s, 0.6), clipPath: `inset(0 ${100 - draw * 100}% 0 0)` }}>
      <svg width={w} height={330 * s} viewBox="0 0 440 330" style={{ overflow: 'visible' }}>
        <g opacity={1 - dim * 0.5}>
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <rect key={i} x={i * (440 / 7)} y={0} width={440 / 7} height={72} fill={i % 2 ? BG : W} stroke={W} strokeWidth={4} />
          ))}
          <rect x={18} y={72} width={404} height={256} fill={BG} stroke={W} strokeWidth={5} />
          <rect x={98} y={148} width={74} height={180} fill="none" stroke={W} strokeWidth={5} />
          <rect x={248} y={130} width={130} height={92} fill="none" stroke={W} strokeWidth={5} />
          <line x1={302} y1={152} x2={302} y2={200} stroke={W} strokeWidth={5} />
          <line x1={324} y1={152} x2={324} y2={200} stroke={W} strokeWidth={5} />
        </g>
      </svg>
    </div>
  );
};

export const Ground: React.FC<{ x1: number; x2: number; y: number; o?: number; col?: string }> = ({ x1, x2, y, o = 1, col = 'rgba(255,255,255,.85)' }) => (
  <div style={{ position: 'absolute', left: x1, top: y - 1, width: x2 - x1, height: 3, background: col, opacity: o, boxShadow: '0 0 6px rgba(255,240,210,.5)' }} />
);

export const Table: React.FC<{ x: number; y: number; w?: number; groundY: number; col?: string }> = ({ x, y, w = 274, groundY, col = W }) => (
  <>
    <div style={{ position: 'absolute', left: x, top: y, width: w, height: 22, background: col, borderRadius: 3, boxShadow: col === W ? '0 0 14px rgba(255,240,210,.8)' : 'none' }} />
    <div style={{ position: 'absolute', left: x + w * 0.15, top: y + 22, width: 7, height: groundY - y - 22, background: col }} />
    <div style={{ position: 'absolute', left: x + w * 0.85 - 7, top: y + 22, width: 7, height: groundY - y - 22, background: col }} />
  </>
);

/** deterministic QR-like code */
export const QR: React.FC<{ size: number; col?: string; reveal?: number }> = ({ size, col = W, reveal = 1 }) => {
  const n = 25;
  const cells: React.ReactNode[] = [];
  const f = (x: number, y: number) => (x < 7 && y < 7) || (x > n - 8 && y < 7) || (x < 7 && y > n - 8);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    if (f(x, y)) continue;
    const v = Math.abs(Math.sin(x * 12.9898 + y * 78.233) * 43758.5453) % 1;
    if (v > 0.52 && v < 0.52 + 0.48 * reveal) cells.push(<rect key={`${x}-${y}`} x={x} y={y} width={1.02} height={1.02} fill={col} />);
  }
  const F = ({ x, y }: { x: number; y: number }) => (<g opacity={reveal}><rect x={x + 0.5} y={y + 0.5} width={6} height={6} fill="none" stroke={col} strokeWidth={1} /><rect x={x + 2} y={y + 2} width={3} height={3} fill={col} /></g>);
  return (
    <svg width={size} height={size} viewBox="0 0 25 25" shapeRendering="crispEdges">{cells}<F x={0} y={0} /><F x={n - 7} y={0} /><F x={0} y={n - 7} /></svg>
  );
};

export const QRCard: React.FC<{ x: number; y: number; size: number; o?: number; pad?: number; reveal?: number; border?: string }> = ({ x, y, size, o = 1, pad, reveal = 1, border = W }) => {
  const p = pad ?? size * 0.09;
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: size, height: size, borderRadius: size * 0.07, border: `${Math.max(2, size * 0.012)}px solid ${border}`, background: BG, opacity: o, boxShadow: '0 0 16px rgba(255,240,210,.55)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box' }}>
      <QR size={size - p * 2} reveal={reveal} />
    </div>
  );
};

/** Phone frame. x,y top-left; w,h. line: white or gold */
export const Phone: React.FC<{ x: number; y: number; w: number; h: number; line?: string; o?: number; children?: React.ReactNode; notch?: boolean }> = ({ x, y, w, h, line = W, o = 1, children, notch = true }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: w * 0.11, border: `3px solid ${line}`, background: 'linear-gradient(180deg,#0d0b08 0%,#070605 100%)', boxShadow: line === W ? '0 0 18px rgba(255,240,210,.55), inset 0 0 10px rgba(255,240,210,.12)' : '0 0 22px rgba(242,179,61,.6), inset 0 0 12px rgba(242,179,61,.15)', opacity: o, overflow: 'hidden', boxSizing: 'border-box', direction: 'rtl', fontFamily: FONT, color: W }}>
    {notch && <div style={{ position: 'absolute', top: 12, left: w / 2 - 42, width: 84, height: 22, borderRadius: 12, border: `2px solid ${line === W ? 'rgba(255,255,255,.75)' : G}` }} />}
    {children}
    <div style={{ position: 'absolute', bottom: 12, left: w / 2 - 60, width: 120, height: 5, borderRadius: 3, background: 'rgba(255,255,255,.8)' }} />
  </div>
);

export const Tap: React.FC<{ x: number; y: number; s: number; at: number }> = ({ x, y, s, at }) => {
  const k = (s - at) / 0.6;
  if (k < 0 || k > 1) return null;
  return (
    <>
      <div style={{ position: 'absolute', left: x - 9, top: y - 9, width: 18, height: 18, borderRadius: 9, background: G, opacity: 1 - k }} />
      <div style={{ position: 'absolute', left: x - 34 * (0.5 + k), top: y - 34 * (0.5 + k), width: 68 * (0.5 + k), height: 68 * (0.5 + k), borderRadius: '50%', border: `2px solid ${GL}`, opacity: 1 - k }} />
    </>
  );
};

export const Spinner: React.FC<{ s: number; size?: number; col?: string }> = ({ s, size = 14, col = W }) => (
  <div style={{ width: size, height: size, borderRadius: '50%', border: `2px solid ${col}`, borderTopColor: 'transparent', transform: `rotate(${s * 540}deg)`, display: 'inline-block' }} />
);

export const easeO = easeOut;

export const GiftIcon: React.FC<{ size: number; col?: string }> = ({ size, col = W }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none" stroke={col} strokeWidth={2.6} strokeLinejoin="round">
    <rect x={7} y={17} width={34} height={9} rx={1.5} />
    <rect x={10} y={26} width={28} height={17} rx={1.5} />
    <line x1={24} y1={17} x2={24} y2={43} />
    <path d="M24 17 C18 9 11 11 15 16 Z M24 17 C30 9 37 11 33 16 Z" />
  </svg>
);
