// Drawing kit for reel 08 (shot-for-shot remake of a barbershop "if I opened a barbershop" reel) in Mitic colours.
// Coordinates are SOURCE pixels (720x1280); the stage is scaled 1.5x.
import React from 'react';
import { clamp, easeInOut, easeOut, lerp } from '../lib/anim';

export const NIGHT = '#141A2E';
export const NIGHT2 = '#0B0F1D';
export const GOLD = '#F2B33D';
export const GOLDL = '#FFD98A';
export const DEEP = '#7F520C';
export const PINK = '#F2559A';
export const PURPLE = '#9B7BF0';
export const CARDBG = '#202A44';
export const SKIN = '#E9B48C';
export const SKIN2 = '#C98F68';
export const SKIN3 = '#8A5A3E';
export const HAIR = '#6B4026';
export const HAIRD = '#2E1E14';
export const FONT = 'Vazirmatn';
export const NUM = 'Estedad';
export const SHIRTS = ['#2F9E6B', '#D9473C', '#3B6FD8', '#8F6BE0', '#C9A12E', '#262A33', '#E07A3C', '#2BA0A6'];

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
export const fa = (n: number) => Math.round(n).toLocaleString('fa-IR');
export const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

/** Dark stage: navy wall with specks, spotlight cones from the top, glowing floor. */
export const Stage: React.FC<{ dim?: number; floor?: boolean }> = ({ dim = 0, floor = true }) => (
  <svg style={{ position: 'absolute', left: 0, top: 0 }} width={720} height={1280} viewBox="0 0 720 1280">
    <defs>
      <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F3E6C8" stopOpacity="0.55" /><stop offset="0.7" stopColor="#F3E6C8" stopOpacity="0.10" /><stop offset="1" stopColor="#F3E6C8" stopOpacity="0" /></linearGradient>
      <radialGradient id="floorg" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor={GOLD} stopOpacity="0.35" /><stop offset="1" stopColor={GOLD} stopOpacity="0" /></radialGradient>
      <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1B2540" /><stop offset="1" stopColor="#10162A" /></linearGradient>
    </defs>
    <rect width={720} height={1280} fill="url(#wall)" />
    {Array.from({ length: 120 }).map((_, i) => <circle key={i} cx={rnd(i) * 720} cy={rnd(i + 500) * 1050} r={0.6 + rnd(i + 900) * 1.1} fill="#C8D2F0" opacity={0.25 + rnd(i + 77) * 0.35} />)}
    {[[60, -1], [230, 1], [360, -1], [490, 1], [660, -1], [150, 1], [580, -1]].map(([x, d], i) => (
      <polygon key={i} points={`${x - 14},0 ${x + 14},0 ${x + d * 120 + 70},1000 ${x + d * 120 - 70},1000`} fill="url(#beam)" opacity={0.55} />
    ))}
    {floor && <>
      <rect x={0} y={1000} width={720} height={280} fill="#0D1222" />
      <ellipse cx={360} cy={1010} rx={330} ry={34} fill="url(#floorg)" />
    </>}
    {dim > 0 && <rect width={720} height={1280} fill="#000" opacity={dim} />}
  </svg>
);

/** Front-facing bust (head + shoulders). x = centre, y = bottom. */
export const Face: React.FC<{ x: number; y: number; w?: number; skin?: string; hair?: string; shirt?: string; beard?: boolean; k?: number; style?: React.CSSProperties; plus?: number; mouth?: boolean }> = ({ x, y, w = 100, skin = SKIN, hair = HAIRD, shirt = SHIRTS[0], beard = true, k = 1, style, plus = 0, mouth }) => {
  const h = w * 1.2;
  return (
    <svg style={{ position: 'absolute', left: x - w / 2, top: y - h, overflow: 'visible', transform: `scale(${k})`, transformOrigin: '50% 100%', opacity: clamp(k * 2), ...style }} width={w} height={h} viewBox="0 0 100 120">
      <path d="M4 120 Q6 92 30 86 L70 86 Q94 92 96 120 Z" fill={shirt} />
      <rect x={40} y={70} width={20} height={20} fill={skin} />
      <path d="M40 84 Q50 92 60 84 L60 88 Q50 96 40 88Z" fill="#000" opacity={0.15} />
      <ellipse cx={24} cy={50} rx={5} ry={8} fill={skin} /><ellipse cx={76} cy={50} rx={5} ry={8} fill={skin} />
      <ellipse cx={50} cy={46} rx={25} ry={31} fill={skin} />
      <path d="M24 42 Q22 14 50 13 Q78 14 76 42 Q72 26 50 25 Q30 26 24 42 Z" fill={hair} />
      {beard && <path d="M25 48 Q26 76 50 79 Q74 76 75 48 Q72 62 64 64 Q50 60 36 64 Q28 62 25 48 Z" fill={hair} opacity={0.95} />}
      <path d="M35 39 Q41 36 46 39" stroke={hair} strokeWidth={2.6} fill="none" strokeLinecap="round" />
      <path d="M54 39 Q59 36 65 39" stroke={hair} strokeWidth={2.6} fill="none" strokeLinecap="round" />
      <ellipse cx={41} cy={46} rx={3.6} ry={2.6} fill="#fff" /><circle cx={41} cy={46} r={1.8} fill="#2A1A10" />
      <ellipse cx={59} cy={46} rx={3.6} ry={2.6} fill="#fff" /><circle cx={59} cy={46} r={1.8} fill="#2A1A10" />
      <path d="M50 48 Q48 56 51 58" stroke="#000" strokeOpacity={0.25} strokeWidth={1.6} fill="none" />
      <path d={mouth ? 'M43 66 Q50 71 57 66 Q50 68 43 66Z' : 'M44 66 Q50 68 56 66'} stroke="#7A2E22" strokeWidth={1.8} fill={mouth ? '#fff' : 'none'} strokeLinecap="round" />
      {plus > 0 && <g transform={`translate(84 74) scale(${plus})`}><circle r={10} fill={GOLD} stroke="#141A2E" strokeWidth={2} /><text y={4} textAnchor="middle" fontFamily={NUM} fontWeight={900} fontSize={11} fill="#141A2E">+۱</text></g>}
    </svg>
  );
};

/** A crowd grid of faces. */
export const Crowd: React.FC<{ y: number; rows: number; per: number; w: number; s: number; a: number; dim?: number; stamps?: number }> = ({ y, rows, per, w, s, a, dim = 0, stamps = -1 }) => (
  <>
    {Array.from({ length: rows }).map((_, r) => {
      const rowY = y + r * w * 0.9;
      const rise = easeOut((s - a - r * 0.12) / 0.45);
      return Array.from({ length: per + (r % 2) }).map((__, c) => {
        const i = r * 20 + c;
        const sp = w * 0.52; const off = (r % 2) ? -sp / 2 : 0;
        const skins = [SKIN, SKIN2, SKIN3, '#F0C29E'];
        return (
          <div key={i} style={{ position: 'absolute', left: 0, top: 0, filter: dim ? `brightness(${1 - dim})` : undefined }}>
            <Face x={off + sp / 2 + c * sp + (rnd(i) - 0.5) * 8} y={rowY + (1 - rise) * 500} w={w * 1.05} skin={skins[Math.floor(rnd(i + 3) * 4)]} hair={rnd(i + 9) > 0.5 ? HAIRD : '#4A2E1C'} shirt={SHIRTS[Math.floor(rnd(i + 5) * SHIRTS.length)]} beard={rnd(i + 11) > 0.3} />
            {stamps >= 0 && <Stamp x={off + sp / 2 + c * sp} y={rowY - w * 0.95} r={16} k={pop(s, stamps + (c + r) * 0.05)} />}
          </div>
        );
      });
    })}
  </>
);

export const Stamp: React.FC<{ x: number; y: number; r: number; k?: number; filled?: boolean }> = ({ x, y, r, k = 1, filled = true }) => (
  <div style={{ position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: r, background: filled ? '#FFF4DE' : 'transparent', border: `2px solid ${GOLD}`, boxSizing: 'border-box', transform: `scale(${k})`, opacity: clamp(k * 2), display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: r * 1.0, color: '#C2352A' }}>✂</div>
);

/** Big 3D-ish number / word with depth shadow. */
export const Big: React.FC<{ x: number; y: number; text: string; size: number; col: string; shade: string; k?: number; rot?: number; op?: number }> = ({ x, y, text, size, col, shade, k = 1, rot = 0, op = 1 }) => (
  <div style={{ position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${k}) rotate(${rot}deg)`, opacity: clamp(k * 2) * op, fontFamily: NUM, fontWeight: 900, fontSize: size, color: col, lineHeight: 1, whiteSpace: 'nowrap', direction: 'ltr', textShadow: Array.from({ length: 8 }).map((_, i) => `${i * 0.6}px ${i + 1}px 0 ${shade}`).join(',') + ', 0 14px 22px rgba(0,0,0,.5)' }}>{text}</div>
);

/** QR-like block pattern */
export const QR: React.FC<{ x: number; y: number; size: number; seed?: number }> = ({ x, y, size, seed = 1 }) => {
  const n = 21, c = size / n;
  const finder = (i: number, j: number) => (i < 7 && j < 7) || (i < 7 && j >= n - 7) || (i >= n - 7 && j < 7);
  const fill = (i: number, j: number) => {
    if (finder(i, j)) { const a = i % (n - 7), b = j % (n - 7); const ii = i < 7 ? i : i - (n - 7), jj = j < 7 ? j : j - (n - 7); void a; void b; return ii === 0 || ii === 6 || jj === 0 || jj === 6 || (ii >= 2 && ii <= 4 && jj >= 2 && jj <= 4); }
    return rnd(i * 31 + j * 7 + seed * 1000) > 0.52;
  };
  return (
    <svg style={{ position: 'absolute', left: x, top: y }} width={size} height={size}>
      <rect width={size} height={size} fill="#fff" />
      {Array.from({ length: n * n }).map((_, k) => { const i = Math.floor(k / n), j = k % n; return fill(i, j) ? <rect key={k} x={j * c} y={i * c} width={c + 0.3} height={c + 0.3} fill="#111" /> : null; })}
    </svg>
  );
};

/** The stamp card (navy, gold stamps). w ~ 290 */
export const StampCard: React.FC<{ x: number; y: number; w?: number; n: number; k?: number; qr?: boolean; bump?: number; style?: React.CSSProperties }> = ({ x, y, w = 290, n, k = 1, qr, bump = -1, style }) => {
  const sc = w / 290;
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: 290, transform: `scale(${sc * k})`, transformOrigin: '0 0', opacity: clamp(k * 2), background: CARDBG, borderRadius: 14, padding: '12px 14px 12px', boxSizing: 'border-box', direction: 'rtl', fontFamily: FONT, color: '#fff', boxShadow: '0 10px 30px rgba(0,0,0,.45)', ...style }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{ width: 26, height: 26, borderRadius: 13, background: '#fff', color: '#141A2E', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14 }}>✂</div>
        <div style={{ lineHeight: 1.15 }}><div style={{ fontWeight: 900, fontSize: 14 }}>آرایشگاه آرش</div><div style={{ fontSize: 9, opacity: 0.7 }}>کارت مهر</div></div>
        <div style={{ flex: 1 }} />
        <div style={{ textAlign: 'center', lineHeight: 1 }}><div style={{ fontSize: 8, opacity: 0.7 }}>مهرها</div><div style={{ fontFamily: NUM, fontWeight: 900, fontSize: 20, color: GOLD }}>{fa(n)}/{fa(10)}</div></div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 8, margin: '12px 4px 10px', direction: 'rtl' }}>
        {Array.from({ length: 10 }).map((_, i) => {
          const f = i < n; const gift = i === 9;
          return <div key={i} style={{ width: 34, height: 34, borderRadius: 17, background: f ? GOLD : 'transparent', border: f ? 'none' : '1.5px solid rgba(255,255,255,.55)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15, color: f ? '#3A2604' : 'rgba(255,255,255,.75)', transform: `scale(${i === bump ? 1.25 : 1})`, margin: '0 auto' }}>{gift ? '🎁' : '✂'}</div>;
        })}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10 }}>
        <div><div style={{ opacity: 0.6, fontSize: 8 }}>جایزه</div><div style={{ fontWeight: 800 }}>اصلاح رایگان</div></div>
        <div style={{ textAlign: 'left' }}><div style={{ opacity: 0.6, fontSize: 8 }}>مشتری</div><div style={{ fontWeight: 800 }}>دانیال</div></div>
      </div>
      {qr && <div style={{ position: 'relative', height: 100, marginTop: 10 }}><div style={{ position: 'absolute', left: 95, top: 0 }}><QR x={0} y={0} size={96} seed={3} /></div></div>}
    </div>
  );
};

/** Hand holding a phone from the bottom. x,y = phone top-left, w,h phone size. */
export const HandPhone: React.FC<{ x: number; y: number; w: number; h: number; rot?: number; children?: React.ReactNode; screen?: string }> = ({ x, y, w, h, rot = -4, children, screen = '#111318' }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, transform: `rotate(${rot}deg)`, transformOrigin: '50% 100%' }}>
    {/* arm + palm behind phone */}
    <div style={{ position: 'absolute', left: w * 0.08, top: h * 0.70, width: w * 0.84, height: h * 0.42, background: SKIN, borderRadius: '45% 45% 35% 35%' }} />
    <div style={{ position: 'absolute', left: w * 0.22, top: h * 0.98, width: w * 0.56, height: h * 0.7, background: SKIN, borderRadius: '30%' }} />
    <div style={{ position: 'absolute', left: w * 0.16, top: h * 1.18, width: w * 0.68, height: h * 0.6, background: '#1E2638', borderRadius: '24px 24px 0 0' }} />
    <div style={{ position: 'absolute', inset: 0, borderRadius: w * 0.13, background: '#0A0B0F', padding: 9, boxSizing: 'border-box', boxShadow: '0 20px 50px rgba(0,0,0,.55)' }}>
      <div style={{ position: 'relative', width: '100%', height: '100%', borderRadius: w * 0.1, background: screen, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', left: '50%', top: 10, width: w * 0.3, height: 20, borderRadius: 10, background: '#000', transform: 'translateX(-50%)', zIndex: 5 }} />
        {children}
      </div>
    </div>
    {/* fingers on the right edge + thumb */}
    {[0.44, 0.56, 0.68, 0.8].map((p, i) => <div key={i} style={{ position: 'absolute', left: w - 14, top: h * p, width: 38, height: h * 0.1, borderRadius: 20, background: SKIN, boxShadow: 'inset -4px -3px 0 rgba(0,0,0,.08)' }} />)}
    <div style={{ position: 'absolute', left: -6, top: h * 0.74, width: 44, height: h * 0.2, borderRadius: 24, background: SKIN, transform: 'rotate(-28deg)' }}>
      <div style={{ position: 'absolute', left: 8, top: 6, width: 18, height: 18, borderRadius: 7, background: GOLD }} />
    </div>
  </div>
);

export const LockScreen: React.FC<{ time: string; date: string; s: number; a: number; title: string; body: string; sub: string }> = ({ time, date, s, a, title, body, sub }) => {
  const k = easeOut((s - a) / 0.35);
  return (
    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg,#1E4A55 0%,#0F2C33 70%,#0B2228 100%)', direction: 'rtl', fontFamily: FONT, color: '#fff' }}>
      <div style={{ position: 'absolute', top: 62, width: '100%', textAlign: 'center', fontSize: 17, fontWeight: 700, opacity: 0.9 }}>{date}</div>
      <div style={{ position: 'absolute', top: 86, width: '100%', textAlign: 'center', fontFamily: NUM, fontSize: 78, fontWeight: 800, letterSpacing: -2 }}>{time}</div>
      <div style={{ position: 'absolute', left: 14, right: 14, top: 210 + (1 - k) * -40, opacity: k, background: 'rgba(255,255,255,.94)', borderRadius: 16, padding: '10px 12px', color: '#1A1A1A', boxShadow: '0 8px 20px rgba(0,0,0,.3)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, opacity: 0.7 }}><div style={{ width: 18, height: 18, borderRadius: 4, background: '#141A2E', color: GOLD, fontSize: 9, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>✂</div>{title}<div style={{ flex: 1 }} />الان</div>
        <div style={{ fontWeight: 900, fontSize: 21, margin: '4px 0 2px', lineHeight: 1.35 }}>{body}</div>
        <div style={{ fontSize: 14, opacity: 0.6 }}>{sub}</div>
      </div>
    </div>
  );
};

/** Profile head (facing right) with fade haircut and beard. x,y = top-left of a 520x700 box. hair 0..1 = regrowth */
export const Profile: React.FC<{ x: number; y: number; sc?: number; hair?: number; clipper?: React.ReactNode }> = ({ x, y, sc = 1, hair = 0, clipper }) => (
  <svg style={{ position: 'absolute', left: x, top: y, overflow: 'visible', transform: `scale(${sc})`, transformOrigin: '0 0' }} width={520} height={700} viewBox="0 0 520 700">
    <defs>
      <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={HAIR} stopOpacity={1} /><stop offset={0.35 + hair * 0.4} stopColor="#7A5238" stopOpacity={0.55 + hair * 0.4} /><stop offset="1" stopColor={SKIN} stopOpacity={0} /></linearGradient>
    </defs>
    {/* cape */}
    <path d="M20 700 Q40 560 200 540 L360 540 Q500 560 520 700 Z" fill="#1F232B" />
    <path d="M150 572 Q260 600 380 570 L384 592 Q262 626 146 594 Z" fill="#F3F0EA" />
    {/* neck */}
    <path d="M190 470 L340 470 L350 580 Q260 600 180 580 Z" fill={SKIN2} />
    {/* head */}
    <path d="M110 260 Q100 120 250 100 Q400 92 420 230 Q432 300 440 330 Q470 360 452 380 Q446 420 430 440 Q420 500 360 512 Q300 520 230 480 Q140 440 120 360 Z" fill={SKIN} />
    {/* fade zone */}
    <path d="M110 250 Q108 330 140 400 Q190 470 250 482 L250 260 Z" fill="url(#fade)" />
    {Array.from({ length: 90 }).map((_, i) => <circle key={i} cx={125 + rnd(i) * 140} cy={270 + rnd(i + 40) * 190} r={0.9 + hair * 0.5} fill="#3A2416" opacity={0.18 + hair * 0.22} />)}
    {/* hair cap */}
    <path d={`M100 ${262 - hair * 18} Q92 ${110 - hair * 30} 255 ${88 - hair * 28} Q410 ${84 - hair * 28} 428 ${222 - hair * 10} Q380 ${180 - hair * 10} 330 200 Q250 220 100 ${262 - hair * 18} Z`} fill={HAIR} />
    {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${140 + i * 34} ${120 + Math.abs(i - 4) * 6 - hair * 20} q20 20 30 70`} stroke="#4E2D1A" strokeWidth={3} fill="none" opacity={0.6} />)}
    {/* ear */}
    <ellipse cx={280} cy={330} rx={34} ry={50} fill={SKIN2} />
    <path d="M270 300 Q296 312 288 340 Q280 362 268 360" stroke="#A86F4E" strokeWidth={6} fill="none" />
    {/* sideburn + beard */}
    <path d="M330 220 L362 222 L366 380 Q380 450 430 450 Q420 506 360 512 Q300 516 262 480 Q320 470 334 400 Z" fill="#4A2E1C" />
    {/* eye, brow, nose, lips, cheek */}
    <path d="M378 272 Q396 262 414 272" stroke="#2E1E14" strokeWidth={8} fill="none" strokeLinecap="round" />
    <ellipse cx={398} cy={298} rx={10} ry={7} fill="#fff" /><circle cx={403} cy={298} r={5} fill="#1A120C" />
    <ellipse cx={378} cy={360} rx={24} ry={16} fill="#E88A7A" opacity={0.5} />
    <path d="M444 382 Q452 394 438 400" stroke="#B5483C" strokeWidth={6} fill="none" strokeLinecap="round" />
    {clipper}
  </svg>
);

export const Clipper: React.FC<{ x: number; y: number; rot: number; sc?: number }> = ({ x, y, rot, sc = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${sc})`}>
    <path d="M-10 -260 Q-60 -330 -40 -380" stroke="#111" strokeWidth={5} fill="none" />
    <rect x={-34} y={-260} width={68} height={210} rx={30} fill="#1C1D22" />
    <rect x={-34} y={-150} width={68} height={12} fill={GOLD} />
    <circle cx={0} cy={-190} r={7} fill={GOLD} />
    <rect x={-40} y={-56} width={80} height={44} rx={6} fill="#B9BEC8" />
    {Array.from({ length: 9 }).map((_, i) => <rect key={i} x={-38 + i * 9} y={-14} width={5} height={14} fill="#D5D9E0" />)}
    {/* hand */}
    <path d="M-60 -170 Q-80 -130 -50 -100 L40 -100 Q70 -150 40 -200 Z" fill={SKIN} />
    {[0, 1, 2].map((i) => <rect key={i} x={-58 + i * 4} y={-190 + i * 30} width={50} height={26} rx={13} fill={SKIN} />)}
  </g>
);

export const Scissors: React.FC<{ x: number; y: number; rot: number; open: number }> = ({ x, y, rot, open }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <g transform={`rotate(${-open})`}><path d="M0 0 L150 8 L150 -2 Z" fill="#E6E9EE" stroke="#9AA0AA" strokeWidth={2} /><circle cx={-40} cy={-18} r={22} fill="none" stroke={GOLD} strokeWidth={9} /></g>
    <g transform={`rotate(${open})`}><path d="M0 0 L150 -8 L150 2 Z" fill="#E6E9EE" stroke="#9AA0AA" strokeWidth={2} /><circle cx={-40} cy={18} r={22} fill="none" stroke={GOLD} strokeWidth={9} /></g>
    <circle r={5} fill="#555" />
  </g>
);

/** On-stage label at the top-left (1/2/3). */
export const Num: React.FC<{ n: string; col: string; shade: string; s: number; a: number; x?: number; y?: number; size?: number }> = ({ n, col, shade, s, a, x = 60, y = 300, size = 150 }) => (
  <Big x={x} y={y} text={n} size={size} col={col} shade={shade} k={pop(s, a)} />
);
