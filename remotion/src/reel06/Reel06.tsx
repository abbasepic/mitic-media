import React from 'react';
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { clamp, easeInOut, easeOut, fa, fadeIn, kf, lerp, pop } from '../lib/anim';
import { useMiticFonts } from '../lib/Fonts';
import { SCENE_T, REEL06_DURATION } from './timing';

// telotree-style line art, Mitic gold instead of purple
const G = '#F2B33D';
const GLOW = '#FFE1A0';
const IV = '#F5EFE2';
const SOFT = '#ADA390';
const BG = '#060504';
const glow = (r = 14, a = 0.55) => `drop-shadow(0 0 ${r}px rgba(242,179,61,${a}))`;
const FONT = 'Vazirmatn';
export { REEL06_DURATION };

type P = { t: number; d: number };

// ---------- shared pieces ----------
const Label: React.FC<{ text: string; t: number; top?: number }> = ({ text, t, top = 300 }) => (
  <div style={{ position: 'absolute', top, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: fadeIn(t, 0.05, 0.25) }}>
    <div style={{ background: IV, color: '#111', fontFamily: FONT, fontWeight: 800, fontSize: 34, padding: '8px 28px', borderRadius: 40, direction: 'rtl', scale: `${0.85 + 0.15 * pop(t, 0.05, 0.35)}` }}>{text}</div>
  </div>
);

const Phone: React.FC<{ t: number; children: React.ReactNode; top?: number; header?: string; enter?: boolean }> = ({ t, children, top = 420, header, enter = true }) => {
  const k = enter ? easeOut(t / 0.45) : 1;
  return (
    <div style={{ position: 'absolute', left: 230, top: top + (1 - k) * 120, width: 620, height: 1220, borderRadius: 64, border: `4px solid ${G}`, background: '#0B0906', filter: glow(18, 0.45), opacity: k, overflow: 'hidden', direction: 'rtl', fontFamily: FONT, color: IV }}>
      <div style={{ position: 'absolute', top: 18, left: 250, width: 120, height: 30, borderRadius: 16, border: `3px solid ${G}` }} />
      {header && (
        <div style={{ position: 'absolute', top: 70, left: 36, right: 36, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontWeight: 900, fontSize: 34 }}>{header}</div>
          <div style={{ fontSize: 22, color: G, fontWeight: 700 }}>✦ منوی هوشمند</div>
        </div>
      )}
      {children}
      <div style={{ position: 'absolute', bottom: 18, left: 230, width: 160, height: 8, borderRadius: 4, background: SOFT }} />
    </div>
  );
};

const Person: React.FC<{ x: number; y: number; s?: number; o?: number; bag?: boolean }> = ({ x, y, s = 1, o = 1 }) => (
  <svg style={{ position: 'absolute', left: x - 60 * s, top: y - 200 * s, opacity: o }} width={120 * s} height={200 * s} viewBox="0 0 120 200">
    <circle cx="60" cy="38" r="30" fill={IV} />
    <path d="M14 200 L14 120 Q14 78 60 78 Q106 78 106 120 L106 200 Z" fill={IV} />
  </svg>
);

const QR: React.FC<{ size: number; color?: string }> = ({ size, color = IV }) => {
  // deterministic pseudo QR
  const n = 21;
  const cells: React.ReactNode[] = [];
  const finder = (x: number, y: number) => x >= 0 && x < 7 && y >= 0 && y < 7;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const inF = finder(x, y) || finder(x - 14, y) || finder(x, y - 14);
    if (inF) continue;
    const v = (Math.sin(x * 12.9898 + y * 78.233) * 43758.5453) % 1;
    if (Math.abs(v) > 0.5) cells.push(<rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={color} />);
  }
  const F = ({ x, y }: { x: number; y: number }) => (<g><rect x={x + 0.5} y={y + 0.5} width={6} height={6} fill="none" stroke={color} strokeWidth={1} /><rect x={x + 2} y={y + 2} width={3} height={3} fill={color} /></g>);
  return (
    <svg width={size} height={size} viewBox="-1 -1 23 23" shapeRendering="crispEdges">
      {cells}<F x={0} y={0} /><F x={14} y={0} /><F x={0} y={14} />
    </svg>
  );
};

const Check: React.FC<{ k: number }> = ({ k }) => (
  <div style={{ width: 34, height: 34, borderRadius: 17, background: G, color: '#111', fontSize: 22, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', scale: `${clamp(k)}` }}>✓</div>
);

const Bubble: React.FC<{ me?: boolean; k: number; children: React.ReactNode; w?: number }> = ({ me, k, children, w }) => (
  <div style={{ alignSelf: me ? 'flex-start' : 'flex-end', maxWidth: w ?? 460, background: me ? G : '#1E1A12', color: me ? '#111' : IV, border: me ? 'none' : `2px solid rgba(242,179,61,.35)`, borderRadius: 26, padding: '14px 22px', fontSize: 28, fontWeight: me ? 800 : 500, lineHeight: 1.5, opacity: clamp(k * 3), translate: `0 ${(1 - easeOut(k)) * 30}px` }}>{children}</div>
);

const Typing: React.FC<{ text: string; k: number }> = ({ text, k }) => <>{text.slice(0, Math.round(text.length * clamp(k)))}</>;

const Shop: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <svg style={{ position: 'absolute', left: x, top: y, filter: glow() }} width={560 * s} height={420 * s} viewBox="0 0 560 420">
    <rect x="50" y="130" width="460" height="280" fill="none" stroke={G} strokeWidth="7" />
    {[0, 1, 2, 3, 4, 5, 6].map((i) => (
      <path key={i} d={`M${30 + i * 71.4} 40 h71.4 v70 q-35.7 30 -71.4 0 z`} fill={i % 2 ? 'none' : G} stroke={G} strokeWidth="6" />
    ))}
    <rect x="90" y="220" width="110" height="190" fill="none" stroke={G} strokeWidth="6" />
    <rect x="270" y="200" width="180" height="120" fill="none" stroke={G} strokeWidth="6" />
    <line x1="340" y1="230" x2="340" y2="290" stroke={G} strokeWidth="6" /><line x1="380" y1="230" x2="380" y2="290" stroke={G} strokeWidth="6" />
    <circle cx="280" cy="80" r="0" fill={G} />
  </svg>
);

const Ground: React.FC<{ y: number; k?: number }> = ({ y, k = 1 }) => (
  <div style={{ position: 'absolute', top: y, left: 540 - 470 * k, width: 940 * k, height: 4, background: G, filter: glow(10) }} />
);

const Halo: React.FC<{ t: number; size?: number; y?: number }> = ({ t, size = 760, y = 960 }) => (
  <>
    {[1, 0.72].map((m, i) => (
      <div key={i} style={{ position: 'absolute', left: 540 - (size * m) / 2, top: y - (size * m) / 2, width: size * m, height: size * m, borderRadius: '50%', border: `${i ? 3 : 2}px solid rgba(242,179,61,${i ? 0.55 : 0.3})`, scale: `${0.9 + 0.1 * easeOut(t / 0.6) + 0.015 * Math.sin(t * 2 + i)}`, filter: glow(20, 0.4) }} />
    ))}
  </>
);

const Spark: React.FC<{ x: number; y: number; t: number; s?: number }> = ({ x, y, t, s = 1 }) => (
  <div style={{ position: 'absolute', left: x, top: y, color: GLOW, fontSize: 40 * s, opacity: 0.5 + 0.5 * Math.sin(t * 4 + x), filter: glow(8, 0.9) }}>✦</div>
);

// ---------- scenes ----------
const S1Hook: React.FC<P> = ({ t }) => {
  const n = Math.round(kf(t, [[0.4, 0], [3.4, 1407]], easeOut));
  return (
    <AbsoluteFill>
      <Label t={t} text="سیستم اتوماسیون رستوران" top={330} />
      <Shop x={260} y={470} />
      <Person x={215} y={890} s={1} o={fadeIn(t, 0.1)} />
      <Person x={880} y={890} s={1.05} o={fadeIn(t, 0.25)} />
      <Ground y={890} k={easeOut(t / 0.6)} />
      <div style={{ position: 'absolute', top: 1040, left: 0, right: 0, textAlign: 'center', direction: 'rtl', fontFamily: FONT, color: SOFT, fontSize: 36, fontWeight: 700, letterSpacing: 1 }}>مشتری‌های برگشته</div>
      <div style={{ position: 'absolute', top: 1090, left: 0, right: 0, textAlign: 'center', fontFamily: 'Estedad', color: IV, fontSize: 190, fontWeight: 900, filter: glow(30, 0.6) }}>{fa(n)}</div>
      <div style={{ position: 'absolute', top: 1360, left: 0, right: 0, textAlign: 'center', direction: 'rtl', fontFamily: FONT, color: G, fontSize: 48, fontWeight: 900, opacity: fadeIn(t, 1.6, 0.4) }}>فقط با یه کیوآر کد</div>
    </AbsoluteFill>
  );
};

const S2Leave: React.FC<P> = ({ t, d }) => {
  const walk = kf(t, [[0, 0], [d * 0.55, 0], [d, 1]]);
  return (
    <AbsoluteFill>
      <Label t={t} text="حساب می‌کنه… و می‌ره" />
      <Shop x={420} y={560} s={0.85} />
      <Ground y={919} />
      <Person x={lerp(400, 40, walk)} y={918} o={1 - walk} />
      {/* coin */}
      <div style={{ position: 'absolute', left: 420, top: lerp(760, 680, easeOut(t / 0.8)), width: 56, height: 56, borderRadius: 28, background: G, color: '#111', fontFamily: 'Estedad', fontWeight: 900, fontSize: 30, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: clamp(1 - (t - 1.1) / 0.4), filter: glow() }}>ت</div>
      <div style={{ position: 'absolute', top: 1150, left: 0, right: 0, textAlign: 'center', direction: 'rtl', fontFamily: FONT, color: SOFT, fontSize: 40, fontWeight: 700, opacity: fadeIn(t, d * 0.6) }}>…و دیگه هیچ‌وقت برنمی‌گرده</div>
    </AbsoluteFill>
  );
};

const S3Change: React.FC<P> = ({ t }) => (
  <AbsoluteFill>
    <Label t={t} text="حالا اینو عوض می‌کنیم" />
    <Halo t={t} />
    <div style={{ position: 'absolute', left: 540 - 190, top: 960 - 190, scale: `${0.6 + 0.4 * pop(t, 0.1, 0.5)}`, filter: glow(16, 0.6), border: `5px solid ${G}`, borderRadius: 30, padding: 26, background: BG }}><QR size={328} /></div>
    <Spark x={830} y={620} t={t} /><Spark x={200} y={1250} t={t} s={0.8} /><Spark x={880} y={1260} t={t} s={0.6} />
  </AbsoluteFill>
);

const S4Scan: React.FC<P> = ({ t, d }) => {
  const scan = (t * 0.9) % 1;
  return (
    <AbsoluteFill>
      <Label t={t} text="اسکن برای دیدن منو" />
      <div style={{ position: 'absolute', left: 540 - 220, top: 560, width: 440, padding: '34px 0 26px', border: `5px solid ${G}`, borderRadius: 24, background: BG, filter: glow(), display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22 }}>
        <div style={{ fontFamily: FONT, direction: 'rtl', fontWeight: 900, color: G, fontSize: 34 }}>رستوران بلوط</div>
        <div style={{ position: 'relative' }}>
          <QR size={300} />
          {t > d * 0.6 && <div style={{ position: 'absolute', left: -20, right: -20, top: scan * 300, height: 6, background: GLOW, boxShadow: `0 0 24px ${GLOW}` }} />}
        </div>
        <div style={{ fontFamily: FONT, direction: 'rtl', fontWeight: 700, color: IV, fontSize: 30 }}>برای دیدن منو اسکن کنید</div>
      </div>
      {/* table */}
      <div style={{ position: 'absolute', left: 140, top: 1210, width: 800, height: 10, background: G, filter: glow() }} />
      <div style={{ position: 'absolute', left: 250, top: 1220, width: 8, height: 300, background: G }} />
      <div style={{ position: 'absolute', left: 822, top: 1220, width: 8, height: 300, background: G }} />
      <Ground y={1520} />
    </AbsoluteFill>
  );
};

const S5Offer: React.FC<P> = ({ t, d }) => {
  const press = d * 0.82;
  return (
    <AbsoluteFill>
      <Label t={t} text="یه پیشنهاد خوش‌آمد" />
      <Phone t={t}>
        <div style={{ position: 'absolute', top: 90, left: 36, fontWeight: 900, fontSize: 32, color: SOFT }}>رستوران بلوط</div>
        <div style={{ position: 'absolute', top: 230, left: 46, right: 46, height: 620, border: `3px solid ${G}`, borderRadius: 36, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 26, scale: `${0.85 + 0.15 * pop(t, 0.35)}` }}>
          <div style={{ fontSize: 120, filter: glow(14, 0.8) }}>🎁</div>
          <div style={{ fontSize: 26, color: SOFT, fontWeight: 700 }}>قبل از اینکه منو باز شه</div>
          <div style={{ fontSize: 40, fontWeight: 800, textAlign: 'center', lineHeight: 1.5 }}>دفعه‌ی بعد مهمون ما باشی؟</div>
          <div style={{ fontSize: 52, fontWeight: 900, color: G, filter: glow(10, 0.6) }}>پیش‌غذای رایگان</div>
        </div>
        <div style={{ position: 'absolute', top: 900, left: 80, right: 80, height: 96, borderRadius: 48, background: t > press ? G : 'transparent', border: `3px solid ${G}`, color: t > press ? '#111' : G, fontSize: 38, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', scale: `${t > press && t < press + 0.15 ? 0.94 : 1}` }}>{t > press ? 'آره، می‌خوام! ✓' : 'آره، می‌خوام!'}</div>
      </Phone>
    </AbsoluteFill>
  );
};

const S6Form: React.FC<P> = ({ t, d }) => {
  const fields: [string, string][] = [['نام', 'مریم رضایی'], ['موبایل', '۰۹۱۲ ۳۴۵ ۶۷۸۹'], ['تاریخ تولد', '۱۴ دی']];
  const per = (d * 0.6) / 3;
  const codeAt = d * 0.66;
  return (
    <AbsoluteFill>
      <Label t={t} text="مشخصات مشتری ثبت شد" />
      <Phone t={t}>
        <div style={{ position: 'absolute', top: 110, right: 46, left: 46 }}>
          <div style={{ fontSize: 44, fontWeight: 900 }}>جایزه‌ات رو بگیر</div>
          <div style={{ fontSize: 24, color: SOFT, marginTop: 6 }}>یه کم از خودت بگو</div>
          {fields.map(([l, v], i) => {
            const a = 0.3 + i * per;
            const k = clamp((t - a) / (per * 0.7));
            return (
              <div key={i} style={{ marginTop: 34 }}>
                <div style={{ fontSize: 22, color: SOFT, fontWeight: 700, marginBottom: 8 }}>{l}</div>
                <div style={{ height: 78, borderRadius: 18, border: `3px solid ${t > a ? G : 'rgba(242,179,61,.3)'}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 20px', fontSize: 30, fontWeight: 700 }}>
                  <span style={{ direction: i === 1 ? 'ltr' : 'rtl' }}><Typing text={v} k={k} /></span>
                  {k >= 1 && <Check k={pop(t, a + per * 0.7, 0.3)} />}
                </div>
              </div>
            );
          })}
          {t > codeAt && (
            <div style={{ marginTop: 56, border: `3px dashed ${G}`, borderRadius: 26, padding: '22px 0', textAlign: 'center', scale: `${0.7 + 0.3 * pop(t, codeAt, 0.4)}` }}>
              <div style={{ fontSize: 24, color: SOFT, fontWeight: 700 }}>کد اختصاصی تو</div>
              <div style={{ fontFamily: 'Estedad', fontSize: 64, fontWeight: 900, color: G, direction: 'ltr', letterSpacing: 6, filter: glow(10, 0.6) }}>BLT-۱۴۰۷</div>
              <div style={{ fontSize: 26, fontWeight: 800 }}>اعتبار: {fa(14)} روز</div>
            </div>
          )}
        </div>
      </Phone>
    </AbsoluteFill>
  );
};

const S7OldMenu: React.FC<P> = ({ t }) => {
  const scroll = kf(t, [[0.2, 0], [3, -420]]);
  return (
    <AbsoluteFill>
      <Label t={t} text="منوی قدیمی" />
      <Phone t={t}>
        <div style={{ position: 'absolute', top: 230 + scroll, left: 40, right: 40, left: 40, right: 40 }}>
          {Array.from({ length: 9 }).map((_, s) => (
            <div key={s} style={{ marginBottom: 34 }}>
              <div style={{ width: 120, height: 14, background: G, borderRadius: 7, marginBottom: 16, opacity: 0.8 }} />
              {Array.from({ length: 5 }).map((__, r) => (
                <div key={r} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
                  <div style={{ width: 300 - ((r * 37 + s * 11) % 120), height: 9, background: SOFT, borderRadius: 5, opacity: 0.6 }} />
                  <div style={{ width: 60, height: 9, background: SOFT, borderRadius: 5, opacity: 0.6 }} />
                </div>
              ))}
            </div>
          ))}
        </div>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 190, background: '#0B0906', borderBottom: `2px solid rgba(242,179,61,.3)`, textAlign: 'center', paddingTop: 80, fontSize: 46, fontWeight: 900 }}>منو</div>
      </Phone>
    </AbsoluteFill>
  );
};

const DISHES: [string, string, number][] = [
  ['چلو جوجه‌کباب', 'برنج ایرانی، گوجه کبابی', 485],
  ['زرشک‌پلو با مرغ', 'مرغ زعفرانی، زرشک', 420],
  ['چلو مرغ سرخ‌شده', 'ران مرغ، سیب‌زمینی', 390],
  ['جوجه‌کباب ترش', 'رب انار، گردو، فلفل', 510],
];

const ChatInput = () => (
  <div style={{ position: 'absolute', bottom: 60, left: 30, right: 30, height: 80, borderRadius: 40, border: `3px solid rgba(242,179,61,.5)`, display: 'flex', alignItems: 'center', padding: '0 26px', color: SOFT, fontSize: 24 }}>از منو بپرس…</div>
);

const DishRow: React.FC<{ d: [string, string, number]; k: number; sel?: boolean; tag?: string }> = ({ d: [n, s, p], k, sel, tag }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 18px', borderRadius: 18, border: sel ? `3px solid ${G}` : '3px solid transparent', background: sel ? 'rgba(242,179,61,.1)' : 'transparent', opacity: clamp(k * 2), translate: `${(1 - easeOut(k)) * -40}px 0` }}>
    <div>
      <div style={{ fontSize: 30, fontWeight: 800 }}>{n} {tag && <span style={{ fontSize: 20, background: G, color: '#111', borderRadius: 10, padding: '2px 10px', marginRight: 8 }}>{tag}</span>}</div>
      <div style={{ fontSize: 21, color: SOFT }}>{s}</div>
    </div>
    <div style={{ fontSize: 28, fontWeight: 900, color: G }}>{fa(p)}</div>
  </div>
);

const S8Chat: React.FC<P> = ({ t }) => (
  <AbsoluteFill>
    <Label t={t} text="منوی هوشمند چت‌دار" />
    <Phone t={t} header="رستوران بلوط">
      <div style={{ position: 'absolute', top: 160, left: 30, right: 30, display: 'flex', flexDirection: 'column', gap: 18 }}>
        <Bubble me k={clamp((t - 0.6) / 0.4)}><Typing text="چلو مرغ دارین؟" k={(t - 0.6) / 0.7} /></Bubble>
        {t > 1.6 && <Bubble k={clamp((t - 1.6) / 0.4)}>✦ آره! اینا غذاهای مرغ ماست:</Bubble>}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {DISHES.map((d, i) => <DishRow key={i} d={d} k={clamp((t - 2.0 - i * 0.25) / 0.4)} />)}
        </div>
        {t > 2 && <div style={{ fontSize: 20, color: SOFT, textAlign: 'left', opacity: fadeIn(t, 3) }}>قیمت‌ها به هزار تومان</div>}
      </div>
      <ChatInput />
    </Phone>
  </AbsoluteFill>
);

const S9Spicy: React.FC<P> = ({ t, d }) => {
  const check = t > 2.4 && t < 4.0;
  return (
    <AbsoluteFill>
      <Label t={t} text="هوش مصنوعی منو رو چک می‌کنه" />
      <Phone t={t} header="رستوران بلوط" enter={false}>
        <div style={{ position: 'absolute', top: 160, left: 30, right: 30, display: 'flex', flexDirection: 'column', gap: 18 }}>
          <Bubble me k={clamp((t - 1.5) / 0.4)}><Typing text="جوجه‌کباب ترش تنده؟" k={(t - 1.5) / 0.7} /></Bubble>
          {check && <Bubble k={1}><span style={{ color: G }}>✦ در حال بررسی منو{'.'.repeat(1 + (Math.floor(t * 4) % 3))}</span></Bubble>}
          {t >= 4.0 && <Bubble k={clamp((t - 4.0) / 0.4)} w={520}>✦ یه کم تنده چون فلفل داره ولی <b style={{ color: G }}>زرشک‌پلو با مرغ</b> اصلاً تند نیست و پرطرفدارترین غذامونه.</Bubble>}
          {t >= d * 0.7 && (
            <div style={{ marginTop: 6 }}>
              <div style={{ fontSize: 22, color: G, fontWeight: 800, marginBottom: 6, opacity: fadeIn(t, d * 0.7) }}>پیشنهاد بدون تندی</div>
              <DishRow d={DISHES[1]} k={clamp((t - d * 0.7) / 0.4)} sel tag="بدون تندی" />
            </div>
          )}
        </div>
        <ChatInput />
      </Phone>
    </AbsoluteFill>
  );
};

const S10Order: React.FC<P> = ({ t, d }) => {
  const done = t > d * 0.5;
  return (
    <AbsoluteFill>
      <Label t={t} text="سفارش ثبت شد" />
      <Phone t={t} header="رستوران بلوط" enter={false}>
        <div style={{ position: 'absolute', top: 170, left: 30, right: 30 }}>
          <DishRow d={DISHES[1]} k={1} sel tag={done ? 'به سبد اضافه شد ✓' : undefined} />
        </div>
        <div style={{ position: 'absolute', bottom: 170, left: 30, right: 30, height: 110, borderRadius: 26, border: `3px solid ${G}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px' }}>
          <div><div style={{ fontSize: 20, color: SOFT }}>جمع کل</div><div style={{ fontSize: 34, fontWeight: 900 }}>{fa(420000)} تومان</div></div>
          <div style={{ background: done ? G : 'transparent', border: `3px solid ${G}`, color: done ? '#111' : G, borderRadius: 30, padding: '12px 26px', fontSize: 28, fontWeight: 900, scale: `${done && t < d * 0.5 + 0.15 ? 0.92 : 1}` }}>{done ? 'ثبت شد ✓' : 'ثبت سفارش'}</div>
        </div>
        <ChatInput />
      </Phone>
    </AbsoluteFill>
  );
};

const S11Review: React.FC<P> = ({ t, d }) => (
  <AbsoluteFill>
    <Label t={t} text="نظر در گوگل‌مپ" />
    <Phone t={t}>
      <div style={{ position: 'absolute', top: 120, right: 46, left: 46 }}>
        <div style={{ fontSize: 26, color: SOFT, fontWeight: 700 }}>تجربه‌ات چطور بود؟</div>
        <div style={{ fontSize: 46, fontWeight: 900, marginTop: 8 }}>نظرت رو بنویس</div>
        <div style={{ display: 'flex', gap: 14, marginTop: 30, direction: 'rtl' }}>
          {[0, 1, 2, 3, 4].map((i) => {
            const on = t > 0.5 + i * 0.18;
            return <div key={i} style={{ fontSize: 76, color: on ? G : 'rgba(242,179,61,.25)', scale: `${on ? 0.8 + 0.2 * pop(t, 0.5 + i * 0.18, 0.3) : 1}`, filter: on ? glow(10, 0.7) : 'none' }}>★</div>;
          })}
        </div>
        <div style={{ marginTop: 30, height: 260, borderRadius: 22, border: `3px solid ${G}`, padding: 22, fontSize: 30, lineHeight: 1.6 }}>
          <Typing text="غذا عالی بود، زرشک‌پلوش حرف نداشت!" k={(t - 1.6) / 1.6} />
          {t > 1.6 && Math.floor(t * 3) % 2 === 0 && <span style={{ color: G }}>|</span>}
        </div>
        <div style={{ marginTop: 34, height: 92, borderRadius: 46, background: t > d * 0.8 ? G : IV, color: '#111', fontSize: 32, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{t > d * 0.8 ? 'ثبت شد در گوگل‌مپ ✓' : 'ثبت در گوگل‌مپ'}</div>
      </div>
    </Phone>
  </AbsoluteFill>
);

const S12Birthday: React.FC<P> = ({ t, d }) => {
  const days = 7;
  const smsAt = d * 0.6;
  return (
    <AbsoluteFill>
      <Label t={t} text="یه هفته قبل از تولدش" />
      <div style={{ position: 'absolute', top: 560, left: 60, right: 60, display: 'flex', direction: 'rtl', justifyContent: 'space-between', alignItems: 'center' }}>
        {Array.from({ length: days }).map((_, i) => {
          const active = t > 0.3 + i * 0.2;
          return <div key={i} style={{ width: 92, height: 92, borderRadius: 46, border: `3px solid ${G}`, background: active ? G : 'transparent', color: active ? '#111' : IV, fontFamily: 'Estedad', fontSize: 40, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', filter: active ? glow(10, 0.6) : 'none' }}>{fa(days - i)}</div>;
        })}
        <div style={{ fontSize: 80, filter: glow(12, 0.8) }}>🎂</div>
      </div>
      <div style={{ position: 'absolute', top: 690, left: 0, right: 0, display: 'flex', justifyContent: 'space-between', padding: '0 70px', direction: 'rtl', fontFamily: FONT, color: SOFT, fontSize: 26, fontWeight: 700 }}><span>روز مونده</span><span>تولد</span></div>
      {t > smsAt && (
        <div style={{ position: 'absolute', top: 900, left: 120, right: 120, borderRadius: 34, border: `3px solid ${G}`, background: '#0B0906', padding: '30px 34px', direction: 'rtl', fontFamily: FONT, color: IV, filter: glow(16, 0.45), scale: `${0.8 + 0.2 * pop(t, smsAt, 0.4)}`, opacity: fadeIn(t, smsAt, 0.2) }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 18 }}>
            <div style={{ width: 60, height: 60, borderRadius: 30, background: G, color: '#111', fontWeight: 900, fontSize: 32, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>ب</div>
            <div><div style={{ fontWeight: 900, fontSize: 30 }}>رستوران بلوط</div><div style={{ color: SOFT, fontSize: 22 }}>پیامک · همین الان</div></div>
          </div>
          <div style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.6 }}>تولدت نزدیکه! 🎁 یه هدیه‌ی ویژه منتظرته.</div>
        </div>
      )}
    </AbsoluteFill>
  );
};

const S13Empty: React.FC<P> = ({ t }) => {
  const day = Math.min(7, Math.floor(kf(t, [[0.2, 0], [2.2, 7]], (x) => x)));
  return (
    <AbsoluteFill>
      <Label t={t} text="هنوز برنگشته" />
      <div style={{ position: 'absolute', top: 520, left: 0, right: 0, textAlign: 'center', fontFamily: 'Estedad', color: IV, fontSize: 150, fontWeight: 900, direction: 'rtl', filter: glow(24, 0.5) }}>{fa(day)} روز</div>
      <div style={{ position: 'absolute', top: 720, left: 0, right: 0, textAlign: 'center', fontFamily: FONT, color: SOFT, fontSize: 36, direction: 'rtl', fontWeight: 700 }}>گذشت…</div>
      <div style={{ position: 'absolute', left: 540 - 60, top: 1040, border: `4px solid ${G}`, borderRadius: 12, padding: 12, background: BG, filter: glow() }}><QR size={96} /></div>
      <div style={{ position: 'absolute', left: 290, top: 1180, width: 500, height: 10, background: G, filter: glow() }} />
      <div style={{ position: 'absolute', left: 350, top: 1190, width: 8, height: 230, background: G }} />
      <div style={{ position: 'absolute', left: 722, top: 1190, width: 8, height: 230, background: G }} />
      <Ground y={1420} />
    </AbsoluteFill>
  );
};

const S14Reminder: React.FC<P> = ({ t }) => (
  <AbsoluteFill>
    <Label t={t} text="یه یادآوری دیگه" />
    <Phone t={t}>
      <div style={{ position: 'absolute', top: 70, left: 36, right: 36, display: 'flex', alignItems: 'center', gap: 16, borderBottom: `2px solid rgba(242,179,61,.25)`, paddingBottom: 20 }}>
        <div style={{ width: 64, height: 64, borderRadius: 32, background: G, color: '#111', fontWeight: 900, fontSize: 34, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>ب</div>
        <div><div style={{ fontWeight: 900, fontSize: 32 }}>رستوران بلوط</div><div style={{ color: SOFT, fontSize: 22 }}>پیامک</div></div>
      </div>
      <div style={{ position: 'absolute', top: 210, left: 30, right: 30, display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div style={{ alignSelf: 'flex-end', maxWidth: 460, background: '#1E1A12', borderRadius: 26, padding: '14px 22px', fontSize: 27, lineHeight: 1.5, color: SOFT }}>تولدت نزدیکه! 🎁 یه هدیه‌ی ویژه منتظرته.</div>
        <div style={{ alignSelf: 'center', fontSize: 20, color: SOFT }}>۷ روز بعد</div>
        <Bubble k={clamp((t - 0.6) / 0.5)} w={500}><b style={{ color: G }}>مریم جان،</b> هنوز یه پیش‌غذای رایگان پیش ما داری 🎁 تا {fa(7)} روز دیگه اعتبار داره.</Bubble>
      </div>
    </Phone>
  </AbsoluteFill>
);

const S15Points: React.FC<P> = ({ t, d }) => {
  const add = t > d * 0.55;
  const pts = Math.round(kf(t, [[d * 0.55, 119], [d * 0.8, 169]], easeOut));
  const climb = kf(t, [[0.2, 0], [d * 0.7, 3]]);
  const bars = [140, 260, 380, 520];
  const stepI = Math.min(3, Math.floor(climb));
  const fx = 290 + stepI * 150 + 55;
  return (
    <AbsoluteFill>
      <Label t={t} text="امتیاز وفاداری بالا رفت" />
      <div style={{ position: 'absolute', top: 520, left: 130, direction: 'rtl', fontFamily: FONT, color: SOFT, fontSize: 30, fontWeight: 700 }}>امتیاز وفاداری</div>
      <div style={{ position: 'absolute', top: 560, left: 130, display: 'flex', alignItems: 'baseline', gap: 20 }}>
        <div style={{ fontFamily: 'Estedad', color: IV, fontSize: 150, fontWeight: 900, filter: glow(20, 0.5) }}>{fa(pts)}</div>
        {add && <div style={{ fontFamily: 'Estedad', color: G, fontSize: 64, fontWeight: 900, opacity: fadeIn(t, d * 0.55), filter: glow(10, 0.7) }}>{fa(50)}+</div>}
      </div>
      {bars.map((h, i) => (
        <div key={i} style={{ position: 'absolute', left: 290 + i * 150, top: 1500 - h * easeOut((t - i * 0.1) / 0.5), width: 110, height: h * easeOut((t - i * 0.1) / 0.5), border: `4px solid ${G}`, borderBottom: 'none', background: `rgba(242,179,61,${0.06 + i * 0.05})`, filter: glow(10, 0.4) }} />
      ))}
      <Person x={fx} y={1500 - bars[stepI] - 4} s={0.7} />
      <Ground y={1500} />
    </AbsoluteFill>
  );
};

const S16Friend: React.FC<P> = ({ t, d }) => {
  const sent = t > d * 0.7;
  return (
    <AbsoluteFill>
      <Label t={t} text="با دوستت بیا" />
      <Phone t={t}>
        <div style={{ position: 'absolute', top: 70, left: 36, right: 36, display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ width: 64, height: 64, borderRadius: 32, background: G, color: '#111', fontWeight: 900, fontSize: 34, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>ب</div>
          <div style={{ fontWeight: 900, fontSize: 32 }}>رستوران بلوط</div>
        </div>
        <div style={{ position: 'absolute', top: 210, left: 30, right: 30 }}>
          <Bubble k={clamp((t - 0.2) / 0.4)} w={520}>جایزه‌ات فعال شد ✓ یه پیشنهاد دیگه هم داریم:</Bubble>
          <div style={{ marginTop: 26, border: `3px solid ${G}`, borderRadius: 34, padding: '34px 20px', textAlign: 'center', scale: `${0.8 + 0.2 * pop(t, 0.6, 0.4)}`, opacity: fadeIn(t, 0.6) }}>
            <div style={{ fontSize: 24, color: SOFT, fontWeight: 800 }}>دوستت رو بیار</div>
            <div style={{ position: 'relative', height: 200, marginTop: 10 }}>
              <Person x={200} y={200} s={0.85} /><Person x={360} y={200} s={0.85} />
              <div style={{ position: 'absolute', left: 250, top: 110, width: 60, height: 4, background: G }} />
            </div>
            <div style={{ fontSize: 44, fontWeight: 900, color: G, marginTop: 16 }}>تخفیف ویژه</div>
            <div style={{ fontSize: 26, fontWeight: 700 }}>برای هر دوتون</div>
            <div style={{ margin: '26px 40px 0', height: 84, borderRadius: 42, background: sent ? G : 'transparent', border: `3px solid ${G}`, color: sent ? '#111' : G, fontSize: 30, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{sent ? 'برای دوستت فرستاده شد ✓' : 'ارسال برای دوست'}</div>
          </div>
        </div>
      </Phone>
    </AbsoluteFill>
  );
};

const CYCLE = ['اسکن', 'پیشنهاد', 'منوی هوشمند', 'نظر', 'یادآوری', 'جایزه', 'معرفی'];
const S17Cycle: React.FC<P> = ({ t, d }) => {
  const R = 330, cx = 540, cy = 1000;
  const prog = kf(t, [[0.3, 0], [d * 0.85, 7]], (x) => x);
  return (
    <AbsoluteFill>
      <Label t={t} text="همون مسیر خودکار" />
      <svg style={{ position: 'absolute', left: 0, top: 0, filter: glow(10, 0.5) }} width={1080} height={1920}>
        <circle cx={cx} cy={cy} r={R} fill="none" stroke="rgba(242,179,61,.25)" strokeWidth={4} />
        <circle cx={cx} cy={cy} r={R} fill="none" stroke={G} strokeWidth={5} strokeDasharray={`${(2 * Math.PI * R * prog) / 7} 9999`} transform={`rotate(-90 ${cx} ${cy})`} />
      </svg>
      {CYCLE.map((s, i) => {
        const a = -Math.PI / 2 + (i / 7) * Math.PI * 2;
        const x = cx + R * Math.cos(a), y = cy + R * Math.sin(a);
        const on = prog >= i;
        const lx = cx + (R + 130) * Math.cos(a);
        const ly = cy + (R + 80) * Math.sin(a);
        return (
          <React.Fragment key={i}>
            <div style={{ position: 'absolute', left: x - 42, top: y - 42, width: 84, height: 84, borderRadius: 42, border: `4px solid ${G}`, background: on ? G : BG, color: on ? '#111' : IV, fontFamily: 'Estedad', fontWeight: 900, fontSize: 38, display: 'flex', alignItems: 'center', justifyContent: 'center', scale: `${on ? 0.85 + 0.15 * pop(t, 0.3 + (i * (d * 0.85 - 0.3)) / 7, 0.3) : 1}` }}>{fa(i + 1)}</div>
            <div style={{ position: 'absolute', left: lx - 100, top: ly - 22, width: 200, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 28, color: on ? IV : SOFT, direction: 'rtl', lineHeight: 1.1, whiteSpace: 'pre-line' }}>{s.replace(' ', '\n')}</div>
          </React.Fragment>
        );
      })}
      <div style={{ position: 'absolute', top: cy - 70, left: 0, right: 0, textAlign: 'center', fontFamily: FONT, direction: 'rtl' }}>
        <div style={{ fontSize: 32, color: SOFT, fontWeight: 700 }}>دوست مریم</div>
        <div style={{ fontSize: 56, color: IV, fontWeight: 900 }}>مشتری جدید</div>
      </div>
    </AbsoluteFill>
  );
};

const S18Relation: React.FC<P> = ({ t }) => {
  const N = 6;
  return (
    <AbsoluteFill>
      <Label t={t} text="یه رابطه‌ی همیشگی" />
      <Halo t={t} size={820} y={1000} />
      {Array.from({ length: N }).map((_, i) => {
        const a = (i / N) * Math.PI * 2 + t * 0.35;
        const r = lerp(520, 330, easeOut((t - i * 0.12) / 0.8));
        const x = 540 + r * Math.cos(a), y = 1000 + r * Math.sin(a);
        return (
          <React.Fragment key={i}>
            <svg style={{ position: 'absolute', left: 0, top: 0 }} width={1080} height={1920}><line x1={540} y1={1000} x2={x} y2={y} stroke="rgba(242,179,61,.45)" strokeWidth={3} /></svg>
            <Person x={x} y={y + 40} s={0.4} />
          </React.Fragment>
        );
      })}
      <div style={{ position: 'absolute', left: 540 - 110, top: 1000 - 110, border: `5px solid ${G}`, borderRadius: 24, padding: 18, background: BG, filter: glow(16, 0.6) }}><QR size={184} /></div>
      <div style={{ position: 'absolute', top: 1520, left: 0, right: 0, textAlign: 'center', direction: 'rtl', fontFamily: FONT, color: G, fontSize: 46, fontWeight: 900, opacity: fadeIn(t, 1.2, 0.4) }}>برگشتن دوباره + معرفی جدید</div>
    </AbsoluteFill>
  );
};

const S19End: React.FC<P> = ({ t }) => (
  <AbsoluteFill>
    <div style={{ position: 'absolute', top: 560, left: 0, right: 0, textAlign: 'center', direction: 'rtl', fontFamily: FONT }}>
      <div style={{ fontSize: 44, color: SOFT, fontWeight: 700, opacity: fadeIn(t, 0.1) }}>رستوران یا کافه داری؟</div>
      <div style={{ fontSize: 64, color: IV, fontWeight: 900, marginTop: 40, opacity: fadeIn(t, 0.4) }}>کامنت بذار</div>
      <div style={{ display: 'inline-block', marginTop: 34, fontSize: 150, fontWeight: 900, color: '#111', background: G, borderRadius: 40, padding: '6px 70px 20px', filter: glow(30, 0.7), scale: `${0.6 + 0.4 * pop(t, 0.8, 0.5)}` }}>منو</div>
      <div style={{ fontSize: 38, color: IV, fontWeight: 700, marginTop: 50, opacity: fadeIn(t, 1.4), lineHeight: 1.6 }}>تا بگم برای کسب‌وکار تو<br />چطور ساخته می‌شه</div>
    </div>
    <div style={{ position: 'absolute', bottom: 260, left: 0, right: 0, textAlign: 'center', fontFamily: 'Estedad', fontWeight: 900, fontSize: 50, color: G, opacity: fadeIn(t, 1.8) }}>میتیک <span style={{ fontFamily: FONT, fontSize: 32, color: SOFT }}>mitic.ai@</span></div>
  </AbsoluteFill>
);

const SCENES: React.FC<P>[] = [S1Hook, S2Leave, S3Change, S4Scan, S5Offer, S6Form, S7OldMenu, S8Chat, S9Spicy, S10Order, S11Review, S12Birthday, S13Empty, S14Reminder, S15Points, S16Friend, S17Cycle, S18Relation, S19End];

export const Reel06: React.FC = () => {
  useMiticFonts();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const T = frame / fps;
  let idx = 0;
  SCENE_T.forEach((s, i) => { if (T >= s) idx = i; });
  const start = SCENE_T[idx];
  const end = SCENE_T[idx + 1] ?? REEL06_DURATION;
  const t = T - start;
  const Sc = SCENES[idx];
  // quick fade-through between scenes
  const fadeInK = idx === 0 ? 1 : clamp(t / 0.18);
  const fadeOutK = clamp((end - T) / 0.12);
  return (
    <AbsoluteFill style={{ background: BG }}>
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse 70% 45% at 50% 50%, rgba(242,179,61,.13), rgba(0,0,0,0) 70%)' }} />
      <AbsoluteFill style={{ opacity: Math.min(fadeInK, fadeOutK), scale: `${1 + 0.02 * easeInOut(t / (end - start))}` }}>
        <Sc t={t} d={end - start} />
      </AbsoluteFill>
      <Audio src={staticFile('reel06/mix.wav')} />
    </AbsoluteFill>
  );
};
