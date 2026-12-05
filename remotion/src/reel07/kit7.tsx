// Drawing kit for reel 07 (shot-for-shot remake of scalerevenue.ai clinic reel) in Mitic colours.
// Coordinates are SOURCE pixels (720x1280); the stage is scaled 1.5x.
import React from 'react';
import { clamp, easeInOut, easeOut, lerp } from '../lib/anim';

export const BG = '#F5EFE2';
export const A = '#E9A630'; // accent fill (source brick #C05E3A)
export const AT = '#A86C0C'; // accent text
export const INK = '#1A1205';
export const CARD = '#FFFDF8';
export const BORDER = '#E2D9C6';
export const MUTE = '#8E877A';
export const GREYP = '#B9B2A4';
export const GROUND = '#B9B09C';
export const FONT = 'Vazirmatn';
export const NUM = 'Estedad';
export const WA = '#25D366';

export const K = (s: number, keys: [number, number][], ease = easeInOut) => {
  if (s <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) {
    const [t0, v0] = keys[i], [t1, v1] = keys[i + 1];
    if (s < t1) return lerp(v0, v1, ease((s - t0) / (t1 - t0)));
  }
  return keys[keys.length - 1][1];
};
export const on = (s: number, a: number, d = 0.25) => clamp((s - a) / d);
export const pop = (s: number, a: number, d = 0.35) => {
  const x = clamp((s - a) / d);
  const c = 1.7;
  return x <= 0 ? 0 : 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2);
};
export const typed = (txt: string, s: number, a: number, cps = 22) => Array.from(txt).slice(0, Math.max(0, Math.floor((s - a) * cps))).join('');
export const fa = (n: number) => Math.round(n).toLocaleString('fa-IR');

export const Box: React.FC<{ x: number; y: number; w: number; h: number; k?: number; style?: React.CSSProperties; children?: React.ReactNode; origin?: string }> = ({ x, y, w, h, k = 1, style, children, origin = '50% 50%' }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, background: CARD, border: `2px solid ${BORDER}`, borderRadius: 14, boxShadow: '0 6px 14px rgba(60,45,20,.10)', boxSizing: 'border-box', transform: `scale(${k})`, transformOrigin: origin, opacity: clamp(k * 1.5), direction: 'rtl', fontFamily: FONT, color: INK, overflow: 'hidden', ...style }}>{children}</div>
);

export const Pill: React.FC<{ x: number; y: number; text: React.ReactNode; dark?: boolean; acc?: boolean; size?: number; k?: number; center?: boolean }> = ({ x, y, text, dark, acc, size = 15, k = 1, center = true }) => (
  <div style={{ position: 'absolute', left: x, top: y, transform: `translate(${center ? '-50%' : '0'},-50%) scale(${k})`, opacity: clamp(k * 1.5), background: dark ? INK : acc ? A : CARD, color: dark ? '#FFF8EA' : INK, border: dark || acc ? 'none' : `2px solid ${BORDER}`, borderRadius: 30, padding: '4px 14px 6px', fontFamily: FONT, fontWeight: 800, fontSize: size, whiteSpace: 'nowrap', direction: 'rtl', display: 'flex', alignItems: 'center', gap: 6 }}>{text}</div>
);

/** Two-line title at the top: dark line + italic accent line; slides/fades in at `a`. */
export const Title: React.FC<{ l1: string; l2: string; s: number; a: number }> = ({ l1, l2, s, a }) => {
  const k = easeOut((s - a) / 0.45);
  return (
    <div style={{ position: 'absolute', top: 96, left: 0, right: 0, textAlign: 'center', direction: 'rtl', fontFamily: FONT, transform: `translateY(${(1 - k) * 14}px)`, opacity: 0.35 + 0.65 * k }}>
      <div style={{ fontSize: 64, fontWeight: 900, color: INK, lineHeight: 1.12 }}>{l1}</div>
      <div style={{ fontSize: 64, fontWeight: 900, color: AT, lineHeight: 1.12, fontStyle: 'italic', opacity: 0.4 + 0.6 * k }}>{l2}</div>
    </div>
  );
};

/** Simple cartoon person (source style): hair cap, face, coloured body, black legs. x=centre, y=feet */
export const Guy: React.FC<{ x: number; y: number; h?: number; col?: string; k?: number; headset?: boolean }> = ({ x, y, h = 74, col = CARD, k = 1, headset }) => {
  const s = h / 74;
  return (
    <svg style={{ position: 'absolute', left: x - 20 * s, top: y - 74 * s, overflow: 'visible', transform: `scale(${k})`, transformOrigin: '50% 100%', opacity: clamp(k * 2) }} width={40 * s} height={74 * s} viewBox="0 0 40 74">
      <rect x={12} y={56} width={6} height={17} rx={2} fill={INK} />
      <rect x={22} y={56} width={6} height={17} rx={2} fill={INK} />
      <rect x={7} y={30} width={26} height={30} rx={11} fill={col} stroke={INK} strokeWidth={2.4} />
      <circle cx={20} cy={18} r={11} fill="#FFFDF8" stroke={INK} strokeWidth={2.4} />
      <path d="M9 16 Q10 5 20 6 Q30 5 31 16 Q26 10 20 10 Q14 10 9 16 Z" fill={INK} />
      <circle cx={16} cy={18.5} r={1.4} fill={INK} /><circle cx={24} cy={18.5} r={1.4} fill={INK} />
      <path d="M16 23 Q20 26 24 23" stroke={INK} strokeWidth={1.6} fill="none" strokeLinecap="round" />
      {headset && <><path d="M7 18 Q7 3 20 3 Q33 3 33 18" stroke={INK} strokeWidth={2.2} fill="none" /><circle cx={6} cy={22} r={3.2} fill={INK} /></>}
    </svg>
  );
};

export const ClinicBuilding: React.FC<{ x: number; y: number; w?: number; s: number; full?: boolean; sign?: boolean; k?: number }> = ({ x, y, w = 432, full = true, sign = true, k = 1 }) => {
  const sc = w / 432;
  return (
    <svg style={{ position: 'absolute', left: x, top: y, overflow: 'visible', transform: `scale(${k})`, transformOrigin: '50% 100%' }} width={w} height={360 * sc} viewBox="0 0 432 360">
      {sign && full && (
        <g>
          <rect x={90} y={-38} width={250} height={56} rx={10} fill={INK} />
          <circle cx={124} cy={-10} r={14} fill="#FFF8EA" /><rect x={118} y={-20} width={12} height={20} fill={A} /><rect x={114} y={-16} width={20} height={12} fill={A} />
          <text x={240} y={-1} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={30} fill="#FFF8EA" direction="rtl">کلینیک شهر</text>
        </g>
      )}
      <rect x={0} y={42} width={432} height={42} rx={6} fill={A} stroke={INK} strokeWidth={4} />
      <rect x={16} y={84} width={400} height={286} fill="#FFFDF8" stroke={INK} strokeWidth={4} />
      {full && (
        <g>
          <rect x={42} y={140} width={100} height={100} rx={5} fill="none" stroke={INK} strokeWidth={4} /><line x1={92} y1={140} x2={92} y2={240} stroke={INK} strokeWidth={3} /><line x1={42} y1={182} x2={142} y2={182} stroke={INK} strokeWidth={3} />
          <rect x={162} y={140} width={108} height={100} rx={5} fill="#FFFDF8" stroke={INK} strokeWidth={4} />
          <rect x={206} y={160} width={20} height={60} fill={A} /><rect x={186} y={180} width={60} height={20} fill={A} />
          <rect x={290} y={140} width={100} height={100} rx={5} fill="none" stroke={INK} strokeWidth={4} /><line x1={340} y1={140} x2={340} y2={240} stroke={INK} strokeWidth={3} /><line x1={290} y1={182} x2={390} y2={182} stroke={INK} strokeWidth={3} />
        </g>
      )}
      <rect x={176} y={250} width={80} height={120} fill={A} stroke={INK} strokeWidth={4} />
      <line x1={216} y1={250} x2={216} y2={370} stroke={INK} strokeWidth={3} />
      <circle cx={206} cy={312} r={3} fill="#FFFDF8" /><circle cx={226} cy={312} r={3} fill="#FFFDF8" />
    </svg>
  );
};

export const Tree: React.FC<{ x: number; y: number; r?: number; k?: number }> = ({ x, y, r = 32, k = 1 }) => (
  <div style={{ position: 'absolute', left: x - r, top: y - r * 2 - 6, transform: `scale(${k})`, transformOrigin: '50% 100%' }}>
    <div style={{ width: r * 2, height: r * 2, borderRadius: r, background: GREYP, border: `3px solid ${INK}`, boxSizing: 'border-box' }} />
    <div style={{ width: 4, height: 8, background: INK, margin: '0 auto' }} />
  </div>
);

export const Gear: React.FC<{ x: number; y: number; r: number; rot: number; k?: number }> = ({ x, y, r, rot, k = 1 }) => (
  <svg style={{ position: 'absolute', left: x - r, top: y - r, transform: `rotate(${rot}deg) scale(${k})` }} width={r * 2} height={r * 2} viewBox="-50 -50 100 100">
    {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={-9} y={-50} width={18} height={20} rx={3} fill={A} stroke={INK} strokeWidth={4} transform={`rotate(${i * 45})`} />)}
    <circle r={34} fill={A} stroke={INK} strokeWidth={5} /><circle r={13} fill="#FFFDF8" stroke={INK} strokeWidth={5} />
  </svg>
);

export const WaIcon: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 32 32"><circle cx={16} cy={16} r={15} fill={WA} /><path d="M9 23 L10.3 19.2 A8 8 0 1 1 13.2 22 Z" fill="none" stroke="#fff" strokeWidth={2} strokeLinejoin="round" /><path d="M13 12.5 q0.5 3 4 5 l1.4-1 1.6 1 -0.4 1.6 q-4 0.6 -7-4 l0.8-1.6z" fill="#fff" /></svg>
);

export const PhoneFrame: React.FC<{ x: number; y: number; w: number; h: number; k?: number; title?: string; sub?: string; children?: React.ReactNode; waBadge?: boolean }> = ({ x, y, w, h, k = 1, title = 'کلینیک شهر', sub = 'واتس‌اپ · دستیار هوشمند', children, waBadge }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 38, border: `8px solid ${INK}`, background: CARD, boxSizing: 'border-box', overflow: 'visible', transform: `scale(${k})`, transformOrigin: '50% 50%', opacity: clamp(k * 1.5), direction: 'rtl', fontFamily: FONT, color: INK }}>
    <div style={{ position: 'absolute', inset: 0, borderRadius: 30, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 78, background: A, display: 'flex', alignItems: 'center', gap: 12, padding: '6px 18px 0' }}>
        <div style={{ width: 38, height: 38, borderRadius: 19, background: '#FFF8EA', color: INK, fontWeight: 900, fontSize: 15, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>ک‌ش</div>
        <div style={{ lineHeight: 1.25 }}><div style={{ fontWeight: 900, fontSize: 19 }}>{title}</div><div style={{ fontSize: 12, fontWeight: 600 }}>{sub}</div></div>
        <div style={{ flex: 1 }} />
        {!waBadge && <WaIcon size={34} />}
      </div>
      {children}
    </div>
    {waBadge && <div style={{ position: 'absolute', left: -14, top: -16 }}><WaIcon size={44} /></div>}
  </div>
);

/** chat bubble: me=patient (white, right side in RTL), bot=accent (left side) */
export const Msg: React.FC<{ y: number; text: React.ReactNode; bot?: boolean; k?: number; w?: number }> = ({ y, text, bot, k = 1, w }) => (
  <div style={{ position: 'absolute', top: y, [bot ? 'right' : 'left']: 20, maxWidth: w ?? 260, background: bot ? A : CARD, border: bot ? 'none' : `2px solid ${BORDER}`, borderRadius: 14, padding: '8px 14px 10px', fontSize: 20, fontWeight: 800, lineHeight: 1.4, color: INK, transform: `scale(${k})`, transformOrigin: bot ? '100% 0%' : '0% 0%', opacity: clamp(k * 2) }}>{text}</div>
);

export const Clock: React.FC<{ cx: number; cy: number; r: number; hour: number; minute: number; arc?: number; wedge?: number }> = ({ cx, cy, r, hour, minute, arc = 0, wedge = 0 }) => {
  const ha = ((hour % 12) / 12 + minute / 720) * 360, ma = (minute / 60) * 360;
  const p = (ang: number, rr: number) => [cx + rr * Math.sin((ang * Math.PI) / 180), cy - rr * Math.cos((ang * Math.PI) / 180)];
  const [hx, hy] = p(ha, r * 0.5), [mx, my] = p(ma, r * 0.78);
  const arcPts = Array.from({ length: 60 }, (_, i) => p((i / 59) * 360 * arc, r + 6)).map((q) => q.join(',')).join(' ');
  return (
    <svg style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }} width={1} height={1}>
      {wedge > 0 && <path d={`M${cx},${cy} L${p(330, r * 0.9).join(',')} A${r * 0.9},${r * 0.9} 0 0 1 ${p(330 + 30 * wedge, r * 0.9).join(',')} Z`} fill={A} />}
      <circle cx={cx} cy={cy} r={r} fill="#FFFDF8" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 12 }).map((_, i) => { const [a1, b1] = p(i * 30, r * 0.82), [a2, b2] = p(i * 30, r * 0.94); return <line key={i} x1={a1} y1={b1} x2={a2} y2={b2} stroke={INK} strokeWidth={i % 3 ? 2.5 : 4} />; })}
      {arc > 0 && <polyline points={arcPts} fill="none" stroke={A} strokeWidth={7} strokeLinecap="round" />}
      <line x1={cx} y1={cy} x2={hx} y2={hy} stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <line x1={cx} y1={cy} x2={mx} y2={my} stroke={INK} strokeWidth={4} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={6} fill={INK} />
    </svg>
  );
};

export const IconBox: React.FC<{ x: number; y: number; size?: number; k?: number; children: React.ReactNode }> = ({ x, y, size = 110, k = 1, children }) => (
  <div style={{ position: 'absolute', left: x - size / 2, top: y - size / 2, width: size, height: size, borderRadius: 20, border: `4px solid ${INK}`, background: CARD, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${k})`, opacity: clamp(k * 2), boxSizing: 'border-box' }}>{children}</div>
);

export const easeO = easeOut;

export const CalIcon: React.FC<{ size: number; col?: string }> = ({ size, col = A }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" stroke={col} strokeWidth={2.8} strokeLinecap="round"><rect x={5} y={7} width={22} height={20} rx={3} /><line x1={5} y1={13} x2={27} y2={13} /><line x1={11} y1={4} x2={11} y2={9} /><line x1={21} y1={4} x2={21} y2={9} /><rect x={10} y={17} width={4} height={4} fill={col} stroke="none" /></svg>
);
export const BellIcon: React.FC<{ size: number; col?: string }> = ({ size, col = A }) => (
  <svg width={size} height={size} viewBox="0 0 32 32"><path d="M8 22 V15 a8 8 0 0 1 16 0 V22 l2 2 H6 Z" fill={col} /><circle cx={16} cy={27} r={2.6} fill={col} /></svg>
);
export const PhoneIcon: React.FC<{ size: number; col?: string }> = ({ size, col = '#FFF8EA' }) => (
  <svg width={size} height={size} viewBox="0 0 32 32"><path d="M10 6 l4 6 -2.5 2.5 q2 4.5 6 6 l2.5-2.5 6 4 -2 4 q-10 1 -16-9 q-2-5 0-9 z" fill={col} /></svg>
);
