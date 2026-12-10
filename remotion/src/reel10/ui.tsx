import React from 'react';
import { AbsoluteFill } from 'remotion';

export const GOLD = '#F2B33D';
export const GOLD_L = '#FFD98A';
export const fa = (n: number | string) => String(n).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[+d]);
export const clamp = (x: number) => Math.min(1, Math.max(0, x));
export const ease = (x: number) => { x = clamp(x); return x * x * (3 - 2 * x); };
export const backOut = (x: number) => { x = clamp(x); const c = 1.6; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
export const inWin = (t: number, a: number, b: number) => t >= a && t < b;
export const popIn = (t: number, at: number, d = 0.3) => backOut((t - at) / d);
const disp = 'Estedad, Vazirmatn, sans-serif';
const text = 'Vazirmatn, sans-serif';

/* ---------- small pieces ---------- */
export const Pill: React.FC<{ x: number; y: number; s?: number; icon?: React.ReactNode; color?: string; children: React.ReactNode; size?: number }> = ({ x, y, s = 1, icon, color = GOLD, children, size = 58 }) => (
  <div style={{ position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${s})`, display: 'flex', alignItems: 'center', gap: 14, direction: 'rtl',
    background: 'rgba(14,16,40,.88)', border: '2px solid rgba(255,255,255,.14)', borderRadius: 999, padding: `${size * 0.32}px ${size * 0.7}px ${size * 0.32}px ${size * 0.55}px`,
    color: '#fff', fontFamily: text, fontWeight: 800, fontSize: size, whiteSpace: 'nowrap', boxShadow: '0 10px 30px rgba(0,0,0,.45)', opacity: s <= 0.01 ? 0 : 1 }}>
    {icon !== undefined && <span style={{ width: size * 1.15, height: size * 1.15, borderRadius: '50%', background: color, display: 'grid', placeItems: 'center', color: '#1A1205', fontSize: size * 0.7 }}>{icon}</span>}
    {children}
  </div>
);
export const Bang: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: 54, height: 54, borderRadius: '50%', background: '#e0403a', color: '#fff', display: 'grid', placeItems: 'center',
    fontWeight: 900, fontSize: 34, transform: `translate(-50%,-50%) scale(${s})`, boxShadow: '0 0 0 8px rgba(224,64,58,.25)', fontFamily: text }}>!</div>
);
export const TimerRing: React.FC<{ x: number; y: number; p: number; label: string }> = ({ x, y, p, label }) => (
  <div style={{ position: 'absolute', left: x - 68, top: y - 68, width: 136, height: 136 }}>
    <svg viewBox="0 0 136 136" width={136} height={136}>
      <circle cx="68" cy="68" r="56" fill="rgba(10,12,30,.82)" stroke="rgba(255,255,255,.18)" strokeWidth="9" />
      <circle cx="68" cy="68" r="56" fill="none" stroke="#e0403a" strokeWidth="9" strokeLinecap="round" strokeDasharray={`${p * 352} 400`} transform="rotate(-90 68 68)" />
    </svg>
    <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', color: '#fff', fontFamily: text, fontWeight: 800, fontSize: 30 }}>{label}</div>
  </div>
);

/* ---------- captions (top band) ---------- */
type Word = { w: string; a: number; key: boolean };
export const buildWords = (beats: [number, number, string][]) => {
  const out: { words: Word[]; a: number; b: number }[] = [];
  for (const [a, b, s] of beats) {
    const raw = s.split(' ').filter(Boolean);
    const lens = raw.map((w) => w.replace(/\*/g, '').length + 1);
    const tot = lens.reduce((x, y) => x + y, 0);
    let acc = 0;
    const words = raw.map((w, i) => { const t = a + (acc / tot) * (b - a); acc += lens[i]; return { w: w.replace(/\*/g, ''), a: t, key: w.includes('*') }; });
    out.push({ words, a, b });
  }
  return out;
};
export const Captions: React.FC<{ t: number; beats: ReturnType<typeof buildWords> }> = ({ t, beats }) => {
  const beat = beats.find((x) => t >= x.a && t < x.b + 0.12);
  if (!beat) return null;
  // chunks of 4 words; show the chunk containing the current word
  const idx = Math.max(0, beat.words.findIndex((w, i) => t >= w.a && (i === beat.words.length - 1 || t < beat.words[i + 1].a)));
  const c0 = Math.floor(idx / 4) * 4;
  const chunk = beat.words.slice(c0, c0 + 4);
  return (
    <div style={{ position: 'absolute', top: 318, left: 70, right: 70, display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '6px 16px', direction: 'rtl' }}>
      {chunk.map((w, i) => {
        const on = t >= w.a;
        return (
          <span key={c0 + i} style={{ position: 'relative', fontFamily: disp, fontWeight: 900, fontSize: 62, lineHeight: 1.35, color: on ? '#fff' : 'rgba(255,255,255,.35)',
            textShadow: '0 4px 18px rgba(0,0,0,.65)', padding: w.key && on ? '0 10px' : 0 }}>
            {w.key && on && <span style={{ position: 'absolute', inset: '4px -2px', border: `3px solid ${GOLD}`, borderRadius: 6, boxShadow: `0 0 16px ${GOLD}66` }}>
              {[[0, 0], [1, 0], [0, 1], [1, 1]].map(([x, y], j) => <i key={j} style={{ position: 'absolute', width: 10, height: 10, background: '#fff', border: `2px solid ${GOLD}`, left: x ? undefined : -6, right: x ? -6 : undefined, top: y ? undefined : -6, bottom: y ? -6 : undefined }} />)}
            </span>}
            {w.w}
          </span>
        );
      })}
    </div>
  );
};

/* ---------- phone ---------- */
export const Phone: React.FC<{ x?: number; y?: number; w?: number; s?: number; rot?: number; dark?: boolean; children: React.ReactNode; title: string; tag?: string }> = ({ x = 244, y = 560, w = 640, s = 1, rot = 0, dark, children, title, tag = 'میز ۵' }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: w, height: 1500, transform: `scale(${s}) rotate(${rot}deg)`, transformOrigin: '50% 30%',
    borderRadius: 56, background: '#0b0b0e', padding: 14, boxShadow: '0 40px 90px rgba(0,0,0,.6)' }}>
    <div style={{ width: '100%', height: '100%', borderRadius: 44, background: dark ? '#141626' : '#f2f3f7', overflow: 'hidden', position: 'relative', direction: 'rtl', fontFamily: text }}>
      <div style={{ height: 70, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 40px', fontSize: 24, fontWeight: 800, color: dark ? '#fff' : '#111', direction: 'ltr' }}>
        <span>۹:۴۱</span><span style={{ width: 150, height: 40, borderRadius: 20, background: '#0b0b0e' }} /><span>▮▮▮</span>
      </div>
      <div style={{ background: dark ? '#1c1f38' : GOLD, color: dark ? '#fff' : '#1A1205', padding: '26px 34px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <b style={{ fontFamily: disp, fontWeight: 900, fontSize: 44 }}>{title}</b>
        {tag && <span style={{ background: 'rgba(0,0,0,.14)', borderRadius: 999, padding: '4px 18px', fontSize: 24, fontWeight: 800 }}>{tag}</span>}
      </div>
      <div style={{ padding: 24, zoom: 1.16 } as any}>{children}</div>
    </div>
  </div>
);
export const Finger: React.FC<{ x: number; y: number; press: number }> = ({ x, y, press }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: 110, height: 330, borderRadius: 60, background: 'linear-gradient(90deg,#c98d5e,#e2ab7d 45%,#c98d5e)',
    transform: `rotate(-24deg) scale(${1 - press * 0.06})`, transformOrigin: '50% 0', boxShadow: '0 20px 40px rgba(0,0,0,.4)' }}>
    <div style={{ position: 'absolute', left: 22, top: 14, width: 66, height: 70, borderRadius: '50% 50% 40% 40%', background: '#f1c9a4', opacity: 0.8 }} />
  </div>
);

export const DISHES: [string, string, number, string][] = [
  ['چلوکباب برگ', 'برنج ایرانی، فیله‌ی گوسفندی، گوجه‌ی کبابی', 890, '#c9432e'],
  ['جوجه‌کباب', 'زعفرانی، با برنج و کره', 620, '#e7a93a'],
  ['همبرگر نارنج', 'گوشت ۱۸۰ گرمی، پنیر چدار', 480, '#d65a2b'],
  ['دوغ محلی', 'یک لیوان، خنک', 75, '#8fbf4a'],
];
export const toman = (k: number) => `${fa(k.toLocaleString('en-US').replace(/,/g, '٬'))} هزار تومان`;

export const DishRow: React.FC<{ d: (typeof DISHES)[number]; open?: boolean; picked?: boolean; plus?: number; showPrice?: boolean }> = ({ d, open, picked, plus = 1, showPrice }) => (
  <div style={{ background: '#fff', borderRadius: 26, padding: '22px 24px', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 22,
    border: open ? `3px solid ${GOLD}` : '3px solid transparent', boxShadow: '0 6px 18px rgba(0,0,0,.06)' }}>
    <span style={{ width: 84, height: 84, borderRadius: '50%', background: d[3], flex: 'none', boxShadow: 'inset -8px -8px 0 rgba(0,0,0,.12)' }} />
    <div style={{ flex: 1 }}>
      <b style={{ fontSize: 34, fontWeight: 900, display: 'block', color: '#16161a' }}>{d[0]}</b>
      {showPrice && <span style={{ fontSize: 28, fontWeight: 800, color: '#7F520C' }}>{toman(d[2])}</span>}
      {open && <div style={{ fontSize: 24, color: '#666', marginTop: 4 }}>{d[1]}</div>}
    </div>
    <span style={{ width: 60, height: 60, borderRadius: '50%', background: picked ? '#2fa865' : GOLD, color: picked ? '#fff' : '#1A1205', display: 'grid', placeItems: 'center',
      fontSize: 38, fontWeight: 900, transform: `scale(${plus})` }}>{picked ? '✓' : '+'}</span>
  </div>
);

/* ---------- kitchen display ---------- */
export const KitchenScreen: React.FC<{ t: number; s: number; x: number; y: number }> = ({ t, s, x, y }) => {
  const col = (title: string, c: string, cards: [string, string, string][]) => (
    <div style={{ flex: 1 }}>
      <div style={{ color: c, fontWeight: 900, fontSize: 22, marginBottom: 10 }}>{title}</div>
      {cards.map(([m, it, tm], i) => (
        <div key={i} style={{ background: m === 'میز ۵' ? 'rgba(242,179,61,.16)' : '#1a1e3a', border: m === 'میز ۵' ? `2px solid ${GOLD}` : '2px solid #252a4d', borderRadius: 12, padding: '10px 12px', marginBottom: 10 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: '#fff', fontWeight: 900, fontSize: 22 }}><span>{m}</span><span style={{ background: c, color: '#111', borderRadius: 8, padding: '0 8px', fontSize: 18 }}>{tm}</span></div>
          <div style={{ color: '#aab', fontSize: 16, marginTop: 4 }}>{it}</div>
        </div>
      ))}
    </div>
  );
  const moved = t > 44.6;
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: 1000, transform: `translate(-50%,-50%) scale(${s})`, background: '#0c0e1f', border: '6px solid #05060d', borderRadius: 18, padding: 24, direction: 'rtl', fontFamily: text, boxShadow: '0 30px 80px rgba(0,0,0,.6)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', color: '#fff', fontWeight: 900, fontSize: 26, marginBottom: 16 }}>
        <span>آشپزخونه · زنده <span style={{ color: '#e0403a' }}>●</span></span>
        <span style={{ display: 'flex', gap: 8 }}>{['کباب', 'سرخ‌کردنی', 'نوشیدنی'].map((k, i) => <i key={k} style={{ fontStyle: 'normal', fontSize: 18, padding: '2px 12px', borderRadius: 8, background: ['#e0403a', '#3a7bd5', '#2fa865'][i] }}>{k}</i>)}</span>
      </div>
      <div style={{ display: 'flex', gap: 16 }}>
        {col('جدید', GOLD, moved ? [['میز ۷', '۱× جوجه · ۱× دوغ', '۱:۰۴']] : [['میز ۵', '۲× برگ · ۱× همبرگر · ۲× دوغ', '۰:۰۰'], ['میز ۷', '۱× جوجه · ۱× دوغ', '۱:۰۴']])}
        {col('در حال آماده‌سازی', '#3a7bd5', moved ? [['میز ۵', '۲× برگ · ۱× همبرگر · ۲× دوغ', '۰:۴۱'], ['میز ۲', '۳× برگ', '۴:۴۴']] : [['میز ۲', '۳× برگ', '۴:۴۴'], ['میز ۹', '۱× همبرگر', '۲:۱۸']])}
        {col('آماده', '#2fa865', [['میز ۱۱', '۲× جوجه', '۱۲:۴۴']])}
      </div>
    </div>
  );
};

/* ---------- owner panel ---------- */
export const OwnerPanel: React.FC<{ t: number }> = ({ t }) => {
  const sales = t < 56 ? 0 : t < 57.2 ? 22.7 * ease((t - 56) / 1.2) : 22.7 + 25.5 * ease((t - 57.2) / 1.4);
  const bars = [0.35, 0.55, 0.45, 0.7, 0.62, 0.85, 1];
  const showMenu = t > 53.6;
  return (
    <div style={{ position: 'absolute', left: 70, top: 620, width: 780, height: 1180, zoom: 1.2, borderRadius: 40, background: '#121428', border: '2px solid #262a4c', padding: 40, direction: 'rtl', fontFamily: text, boxShadow: '0 40px 90px rgba(0,0,0,.6)' }}>
      <b style={{ fontFamily: disp, fontWeight: 900, fontSize: 44, color: '#fff' }}>پنل صاحب رستوران</b>
      <div style={{ color: '#2fa865', fontSize: 24, fontWeight: 800, marginTop: 2 }}>● زنده</div>
      <div style={{ marginTop: 28, background: '#1a1d38', borderRadius: 24, padding: 28, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div><div style={{ color: '#9aa0c0', fontSize: 26 }}>فروش امروز</div>
          <div style={{ color: sales ? '#2fd07a' : '#2fd07a', fontFamily: disp, fontWeight: 900, fontSize: 72, lineHeight: 1.2 }}>{sales ? `${fa(sales.toFixed(1)).replace('.', '٫')} م` : '—'}</div>
          <div style={{ color: '#9aa0c0', fontSize: 22 }}>میلیون تومان</div></div>
        <div style={{ display: 'flex', gap: 12, alignItems: 'flex-end', height: 150 }}>
          {bars.map((b, i) => <i key={i} style={{ width: 30, height: `${b * 100 * ease((t - 56.3 - i * 0.08) / 0.6)}%`, background: GOLD, borderRadius: 6 }} />)}
        </div>
      </div>
      <div style={{ marginTop: 34, display: 'flex', color: '#9aa0c0', fontSize: 24, fontWeight: 700 }}><span style={{ flex: 1 }}>منو</span><span style={{ width: 230 }}>قیمت</span><span style={{ width: 110 }}>موجود</span></div>
      {showMenu && DISHES.map((d, i) => {
        const avail = !(i === 3 && t > 57.0);
        const editing = i === 1 && t > 55.2 && t < 56.6;
        return (
          <div key={i} style={{ display: 'flex', alignItems: 'center', padding: '22px 0', borderBottom: '1px solid #232744', opacity: ease((t - 53.6 - i * 0.12) / 0.3) }}>
            <span style={{ width: 56, height: 56, borderRadius: '50%', background: d[3], marginLeft: 20 }} />
            <b style={{ flex: 1, color: '#fff', fontSize: 32 }}>{d[0]}</b>
            <span style={{ width: 230, color: '#fff', fontSize: 26, fontWeight: 800 }}><span style={{ padding: '4px 10px', borderRadius: 8, background: editing ? GOLD : 'transparent', color: editing ? '#1A1205' : '#fff' }}>{fa(d[2] + (i === 1 && t > 56.6 ? 30 : 0))} هزار</span></span>
            <span style={{ width: 110 }}><i style={{ display: 'inline-block', width: 76, height: 42, borderRadius: 21, background: avail ? '#2fa865' : '#3a3e5c', position: 'relative' }}>
              <i style={{ position: 'absolute', top: 5, width: 32, height: 32, borderRadius: '50%', background: '#fff', right: avail ? 5 : 39 }} /></i></span>
          </div>
        );
      })}
    </div>
  );
};

export const Notif: React.FC<{ x: number; y: number; s: number; title: string; body: string; icon: string; c: string }> = ({ x, y, s, title, body, icon, c }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: 900, transform: `translate(-50%,0) scale(${s})`, opacity: s < 0.05 ? 0 : 1, background: 'rgba(18,20,44,.94)', border: '2px solid #2b2f55', borderRadius: 30,
    padding: '22px 26px', display: 'flex', gap: 22, alignItems: 'center', direction: 'rtl', fontFamily: text, boxShadow: '0 20px 50px rgba(0,0,0,.5)' }}>
    <span style={{ width: 76, height: 76, borderRadius: 20, background: c, display: 'grid', placeItems: 'center', fontSize: 40, flex: 'none' }}>{icon}</span>
    <div><div style={{ color: '#9aa0c0', fontSize: 24, fontWeight: 700 }}>{title}</div><div style={{ color: '#fff', fontSize: 32, fontWeight: 900 }}>{body}</div></div>
  </div>
);

/* ---------- hologram outro ---------- */
export const Hologram: React.FC<{ t: number }> = ({ t }) => {
  const k = ease((t - 72.5) / 0.8);
  const glitch = (Math.sin(t * 37) > 0.75 ? 6 : 0) * (t < 78.5 ? 1 : 0);
  const pills: [string, string, string][] = [['سالن', '📶', '#3a7bd5'], ['آشپزخونه', '🍳', GOLD], ['صندوق', '💳', '#2fa865'], ['صاحب رستوران', '📊', '#8a55c9']];
  return (
    <AbsoluteFill style={{ background: 'radial-gradient(120% 70% at 50% 30%,#1b2150 0%,#0b0d22 55%,#07081a 100%)', opacity: k }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        <defs><linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={GOLD} stopOpacity=".05" /><stop offset="1" stopColor={GOLD} stopOpacity=".38" /></linearGradient></defs>
        <polygon points="150,760 930,760 680,1170 400,1170" fill="url(#beam)" />
        <ellipse cx="540" cy="1180" rx="170" ry="34" fill="none" stroke={GOLD_L} strokeWidth="10" />
        <ellipse cx="540" cy="1200" rx="190" ry="40" fill={GOLD} opacity=".55" />
      </svg>
      <div style={{ position: 'absolute', top: 700, width: '100%', textAlign: 'center', transform: `translateX(${glitch}px) scaleX(${t > 77.2 && t < 78.2 ? -1 : 1})`, fontFamily: disp, fontWeight: 900, fontSize: 150,
        color: GOLD_L, textShadow: `0 0 30px ${GOLD}, 0 0 80px ${GOLD}88`, opacity: 0.92, letterSpacing: 2 }}>سیستم QR</div>
      <div style={{ position: 'absolute', top: 900, width: '100%', textAlign: 'center', fontFamily: text, fontWeight: 800, fontSize: 30, color: '#d9dcf0', letterSpacing: 1 }}>سفارش با QR · برای رستوران‌ها</div>
      {pills.map((p, i) => {
        const s = popIn(t, 75.2 + i * 0.45);
        return <Pill key={i} x={i % 2 ? 330 : 750} y={1235 + Math.floor(i / 2) * 120} s={s} icon={p[1]} color={p[2]} size={36}>{p[0]}</Pill>;
      })}
      {t > 78.6 && (
        <div style={{ position: 'absolute', left: 90, right: 90, top: 1460 + (1 - ease((t - 78.6) / 0.4)) * 60, opacity: ease((t - 78.6) / 0.4), height: 120, borderRadius: 60, background: '#141734',
          border: `3px solid ${t > 80.6 ? GOLD : '#2b2f55'}`, display: 'flex', alignItems: 'center', gap: 20, padding: '0 30px', direction: 'rtl', fontFamily: text, boxShadow: t > 80.6 ? `0 0 40px ${GOLD}55` : 'none' }}>
          <span style={{ width: 70, height: 70, borderRadius: 18, background: GOLD, display: 'grid', placeItems: 'center', fontSize: 36 }}>💬</span>
          <span style={{ flex: 1, fontSize: 40, fontWeight: 900, color: t > 80.6 ? '#fff' : '#7d82a8' }}>{t > 80.6 ? 'رستوران'.slice(0, Math.max(1, Math.ceil((t - 80.6) / 0.08))) : 'کامنت بذار…'}</span>
          <span style={{ width: 70, height: 70, borderRadius: '50%', background: GOLD, display: 'grid', placeItems: 'center', fontSize: 34, color: '#1A1205' }}>➤</span>
        </div>
      )}
    </AbsoluteFill>
  );
};
