// Phone shots. s = source time. Phone-internal coords are relative to the phone's top-left (source px).
import React from 'react';
import { clamp, easeInOut, easeOut, lerp, fa } from '../lib/anim';
import { Abs, Backdrop, BG, FONT, G, GiftIcon, GL, K, Label, NUM, Phone, Spinner, Tap, W, glowG, off, on, typed } from './kit';
import { Countdown } from './world';

const R = (x: number, y: number, w?: number, h?: number, style?: React.CSSProperties, children?: React.ReactNode) => (
  <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, ...style }}>{children}</div>
);
const grey = 'rgba(255,255,255,.15)';
const BubbleIn: React.FC<{ y: number; text: string; dim?: boolean; o?: number; w?: number }> = ({ y, text, dim, o = 1, w = 330 }) => (
  <div style={{ position: 'absolute', right: 24, top: y, maxWidth: w, background: dim ? 'rgba(255,255,255,.07)' : 'rgba(255,255,255,.14)', color: dim ? 'rgba(255,255,255,.45)' : W, borderRadius: 16, padding: '12px 18px 14px', fontSize: 21, lineHeight: 1.5, opacity: o, minHeight: 26 }}>{text}</div>
);
const Dots: React.FC<{ s: number; x?: number; y: number; right?: boolean }> = ({ s, y, right = true }) => (
  <div style={{ position: 'absolute', [right ? 'right' : 'left']: 24, top: y, background: 'rgba(255,255,255,.14)', borderRadius: 14, padding: '10px 14px', display: 'flex', gap: 5 }}>
    {[0, 1, 2].map((i) => <div key={i} style={{ width: 8, height: 8, borderRadius: 4, background: W, opacity: 0.4 + 0.6 * Math.abs(Math.sin(s * 6 - i * 0.7)) }} />)}
  </div>
);
const SmsHeader: React.FC = () => (
  <>
    {R(0, 42, undefined, undefined, { right: 22, display: 'flex', alignItems: 'center', gap: 10 }, (
      <>
        <div style={{ color: W, fontSize: 24, marginLeft: 2 }}>›</div>
        <div style={{ width: 30, height: 30, borderRadius: 15, background: W, color: BG, fontWeight: 900, fontSize: 19, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>ب</div>
        <div><div style={{ fontWeight: 800, fontSize: 18 }}>رستوران بلوط</div><div style={{ fontSize: 12, color: 'rgba(255,255,255,.55)' }}>پیامک</div></div>
      </>
    ))}
    {R(0, 98, undefined, 1, { left: 0, right: 0, background: 'rgba(255,255,255,.12)' })}
  </>
);
const SmsInput: React.FC<{ h: number }> = ({ h }) => (
  <div style={{ position: 'absolute', left: 16, right: 16, top: h - 70, height: 30, display: 'flex', alignItems: 'center', gap: 8 }}>
    <div style={{ flex: 1, height: 28, borderRadius: 14, border: '1.5px solid rgba(255,255,255,.35)', fontSize: 13, color: 'rgba(255,255,255,.4)', padding: '0 12px', display: 'flex', alignItems: 'center' }}>پیامک</div>
    <div style={{ width: 18, height: 18, borderRadius: 9, border: '1.5px solid rgba(255,255,255,.5)' }} />
  </div>
);

// ---------- S12–S16: 18.45 – 32.35 (white phone) ----------
export const S12to16: React.FC<{ s: number }> = ({ s }) => {
  const P = { x: 120, y: 176, w: 484, h: 920 };
  const zoom = K(s, [[18.6, 0.94], [19.4, 1]]);
  const modal = s > 21.0 && s < 25.25;
  const mk = easeOut((s - 21.0) / 0.35);
  const modalDrop = K(s, [[24.75, 0], [25.2, 700]]);
  const yes = s > 24.35;
  const showForm = s >= 25.25 && s < 28.65;
  const showCode = s >= 28.65;
  const loadP = K(s, [[19.0, 0.05], [21.0, 0.62], [25.0, 0.85]]);
  const fields = [
    { l: 'نام', v: 'مریم رضایی', a: 25.6, ltr: false },
    { l: 'موبایل', v: '۰۹۱۲ ۳۴۵ ۶۷۸۹', a: 26.25, ltr: true },
    { l: 'ایمیل', v: 'maryam@email.com', a: 26.85, ltr: true },
    { l: 'تاریخ تولد', v: '۱۴ دی', a: 27.55, ltr: false },
  ];
  const scramble = (t: number) => {
    const fin = 'MR-7K2Q';
    if (t > 30.5) return fin;
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789';
    return Array.from(fin).map((c, i) => (c === '-' ? '-' : t > 29.6 + i * 0.12 ? c : chars[Math.floor(Math.abs(Math.sin(t * 37 + i * 11)) * chars.length)])).join('');
  };
  const days = Math.round(K(s, [[30.2, 0], [31.65, 14]], (x) => x));
  return (
    <Abs x={0} y={0} w={720} h={1280} style={{ opacity: Math.min(on(s, 18.5, 0.3), off(s, 32.35, 0.12)) }}>
      <Backdrop gx={360} gy={160} gr={300} ga={0.3} />
      <div style={{ position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: '360px 640px' }}>
        <Phone x={P.x} y={P.y} w={P.w} h={P.h}>
          {s < 25.25 && (
            <>
              {R(0, 52, undefined, undefined, { right: 27, fontWeight: 800, fontSize: 22, color: modal ? 'rgba(255,255,255,.45)' : W }, 'رستوران بلوط')}
              {Array.from({ length: 7 }).map((_, i) => (
                <React.Fragment key={i}>
                  {R(0, 140 + i * 80, 187, 11, { right: 27, borderRadius: 6, background: grey })}
                  {R(0, 160 + i * 80, 120, 8, { right: 27, borderRadius: 5, background: 'rgba(255,255,255,.05)' })}
                  {R(27, 140 + i * 80, 50, 11, { borderRadius: 6, background: grey })}
                </React.Fragment>
              ))}
              {R(0, 780, undefined, undefined, { left: 0, right: 0, textAlign: 'center', fontSize: 14, color: 'rgba(255,255,255,.5)' }, 'در حال باز کردن منو…')}
              {R(93, 812, 299, 5, { borderRadius: 3, background: 'rgba(255,255,255,.1)', direction: 'ltr' }, <div style={{ width: `${loadP * 100}%`, height: '100%', borderRadius: 3, background: G }} />)}
              {modal && (
                <div style={{ position: 'absolute', left: 27, top: 214 + modalDrop, width: 408, height: 485, borderRadius: 26, border: `2.5px solid ${G}`, background: 'rgba(16,13,9,.96)', boxShadow: '0 0 20px rgba(242,179,61,.45)', transform: `scale(${0.3 + 0.7 * mk})`, opacity: mk, textAlign: 'center' }}>
                  <div style={{ position: 'absolute', top: 46, left: 0, right: 0, display: 'flex', justifyContent: 'center', filter: 'drop-shadow(0 0 6px rgba(255,240,210,.8))' }}><GiftIcon size={78} /></div>
                  {s > 21.6 && (
                    <>
                      <div style={{ position: 'absolute', top: 158, left: 0, right: 0, fontSize: 14, fontWeight: 700, color: 'rgba(255,255,255,.55)' }}>{typed('یه هدیه قبل از سفارش', s, 21.6, 40)}</div>
                      <div style={{ position: 'absolute', top: 196, left: 0, right: 0, fontSize: 22, fontWeight: 600 }}>{typed('دوست داری دفعه‌ی بعد', s, 21.85, 40)}</div>
                      <div style={{ position: 'absolute', top: 228, left: 0, right: 0, fontSize: 35, fontWeight: 900 }}>{typed('پیش‌غذای رایگان', s, 22.2, 30)}</div>
                      <div style={{ position: 'absolute', top: 284, left: 0, right: 0, fontSize: 19, fontWeight: 600 }}>{typed('مهمون ما باشی؟', s, 22.6, 30)}</div>
                    </>
                  )}
                  {s > 22.85 && (
                    <>
                      <div style={{ position: 'absolute', left: 14, right: 14, top: 352, height: 56, borderRadius: 28, background: yes ? GL : W, color: '#2a2010', fontSize: 23, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: on(s, 22.85, 0.25), boxShadow: yes ? '0 0 18px rgba(242,179,61,.8)' : 'none' }}>آره، حتماً!</div>
                      <div style={{ position: 'absolute', left: 104, right: 104, top: 428, height: 30, borderRadius: 15, border: '1.5px solid rgba(255,255,255,.5)', color: 'rgba(255,255,255,.65)', fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: on(s, 23.0, 0.25) }}>شاید بعداً</div>
                    </>
                  )}
                </div>
              )}
            </>
          )}
          {showForm && (
            <>
              {R(0, 86, undefined, undefined, { right: 27, fontSize: 31, fontWeight: 900 }, 'جایزه‌ت رو بگیر')}
              {R(0, 126, undefined, undefined, { right: 27, fontSize: 16, color: 'rgba(255,255,255,.55)' }, 'یه کم از خودت بگو.')}
              {fields.map((f, i) => {
                const active = s > f.a - 0.2;
                const done = s > fields[i + 1]?.a - 0.25 || (i === 3 && s > 28.05);
                const txt = typed(f.v, s, f.a, 24);
                return (
                  <React.Fragment key={i}>
                    {R(0, 178 + i * 120, undefined, undefined, { right: 24, fontSize: 13, fontWeight: 800, color: active ? GL : 'rgba(255,255,255,.5)' }, f.l)}
                    {R(24, 201 + i * 120, 432, 59, { borderRadius: 12, border: `2px solid ${active && !done ? G : 'rgba(255,255,255,.3)'}`, boxShadow: active && !done ? '0 0 12px rgba(242,179,61,.5)' : 'none', boxSizing: 'border-box', display: 'flex', alignItems: 'center', padding: '0 16px', gap: 10 }, (
                      <>
                        <div style={{ flex: 1, fontSize: 20, direction: f.ltr ? 'ltr' : 'rtl', textAlign: 'right' }}>{txt}{active && !done && Math.floor(s * 3) % 2 === 0 ? <span style={{ color: G }}>|</span> : null}</div>
                        {done && <div style={{ width: 24, height: 24, borderRadius: 12, background: GL, color: BG, fontSize: 17, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>✓</div>}
                      </>
                    ))}
                  </React.Fragment>
                );
              })}
              {s > 28.0 && R(35, 688, 400, 48, { borderRadius: 24, background: s > 28.15 ? GL : W, color: '#2a2010', fontSize: 20, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: on(s, 28.0, 0.15) }, 'جایزه‌م رو بده')}
              <Tap x={235} y={712} s={s} at={28.05} />
            </>
          )}
          {showCode && (
            <>
              {R(0, 84, undefined, undefined, { left: 0, right: 0, textAlign: 'center', fontSize: 22, fontWeight: 800 }, 'جایزه‌ت آماده‌ست')}
              <div style={{ position: 'absolute', left: 27, top: 152, width: 408, height: 384, borderRadius: 18, border: `2.5px solid ${G}`, boxShadow: '0 0 18px rgba(242,179,61,.5)', textAlign: 'center', transform: `scale(${0.85 + 0.15 * easeOut((s - 28.7) / 0.35)})`, opacity: on(s, 28.7, 0.25) }}>
                <div style={{ position: 'absolute', left: 204 - 36, top: 36, width: 72, height: 72, borderRadius: 36, border: `3px solid ${W}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><div style={{ width: 44, height: 44, borderRadius: 22, border: `2px solid ${W}` }} /></div>
                <div style={{ position: 'absolute', top: 136, left: 0, right: 0, fontSize: 29, fontWeight: 900 }}>پیش‌غذای رایگان</div>
                <div style={{ position: 'absolute', top: 178, left: 0, right: 0, fontSize: 14, color: 'rgba(255,255,255,.55)' }}>برای مریم · دفعه‌ی بعد</div>
                <div style={{ position: 'absolute', top: 226, left: 24, right: 24, borderTop: '2px dashed rgba(255,255,255,.4)' }} />
                <div style={{ position: 'absolute', top: 250, left: 0, right: 0, fontSize: 13, fontWeight: 800, color: 'rgba(255,255,255,.55)' }}>کد اختصاصی تو</div>
                <div style={{ position: 'absolute', top: 282, left: 0, right: 0, fontFamily: NUM, fontSize: 46, fontWeight: 900, color: s > 30.5 ? GL : W, letterSpacing: 3, direction: 'ltr', textShadow: s > 30.5 ? '0 0 16px rgba(242,179,61,.8)' : 'none' }}>{scramble(s)}</div>
              </div>
              {s > 30.0 && (
                <>
                  {R(0, 624, undefined, undefined, { right: 40, display: 'flex', alignItems: 'baseline', gap: 10, opacity: on(s, 30.0, 0.2) }, (
                    <>
                      <div style={{ fontFamily: NUM, fontSize: 66, fontWeight: 900, lineHeight: 1 }}>{fa(days)}</div>
                      <div style={{ lineHeight: 1.1 }}><div style={{ fontSize: 13, color: 'rgba(255,255,255,.55)', fontWeight: 700 }}>اعتبار</div><div style={{ fontSize: 22, color: GL, fontWeight: 900 }}>روز</div></div>
                    </>
                  ))}
                  {Array.from({ length: 14 }).map((_, i) => R(440 - i * 28.4 - 18, 748, 18, 18, { borderRadius: 9, border: `2px solid ${i < days ? GL : 'rgba(255,255,255,.35)'}`, background: i < days ? GL : 'transparent', boxSizing: 'border-box', boxShadow: i < days ? '0 0 8px rgba(242,179,61,.8)' : 'none' }))}
                </>
              )}
            </>
          )}
          {modal && <Tap x={27 + 204} y={214 + 380} s={s} at={24.0} />}
        </Phone>
      </div>
      <Label text="قبل از باز شدن منو" s={s} a={19.1} b={21.55} y={107} />
      <Label text="یه پیشنهاد خوش‌آمد" s={s} a={21.65} b={24.2} y={100} />
      <Label text="مریم می‌گه آره" s={s} a={24.3} b={25.1} y={100} />
      <Label text="چهار اطلاعات ثبت شد" s={s} a={25.4} b={28.6} y={100} />
      <Label text="کد اختصاصی · ۱۴ روز" s={s} a={28.8} b={32.25} y={104} />
    </Abs>
  );
};

// ---------- S17–S23: 32.35 – 54.2 (gold phone) ----------
const MENU: [string, string, string][] = [
  ['__پیش‌غذا', '', ''], ['سالاد شیرازی', 'خیار، گوجه، آب‌غوره', '۹۵'], ['کشک بادمجان', 'نعناداغ، گردو، پیاز داغ', '۱۸۰'], ['میرزاقاسمی', 'بادمجان کبابی، سیر، تخم‌مرغ', '۱۷۵'], ['بال مرغ سوخاری', 'سس تند، سبزی تازه', '۲۴۰'],
  ['__غذای اصلی', '', ''], ['چلو کباب کوبیده', 'دو سیخ، برنج ایرانی', '۳۹۰'], ['قورمه‌سبزی', 'گوشت گوسفندی، لوبیا قرمز', '۳۲۰'], ['زرشک‌پلو با مرغ', 'ران مرغ زعفرانی', '۴۲۰'], ['چلو جوجه‌کباب', 'جوجه‌ی زعفرانی، گوجه کبابی', '۴۸۵'], ['جوجه‌کباب ترش', 'رب انار، گردو، فلفل', '۵۱۰'],
  ['__دسر', '', ''], ['شله‌زرد', 'زعفران، دارچین', '۹۰'], ['فالوده‌ی شیرازی', 'آبلیمو، شربت', '۸۵'], ['بستنی سنتی', 'زعفرانی، پسته', '۱۱۰'],
  ['__نوشیدنی', '', ''], ['دوغ محلی', 'نعنا، گل‌محمدی', '۴۵'], ['لیموناد', 'لیمو تازه، نعنا', '۷۵'], ['چای دارچین', 'قوری کوچک', '۵۵'],
];
const CHICKEN: [string, string, string][] = [['زرشک‌پلو با مرغ', 'ران مرغ زعفرانی', '۴۲۰'], ['چلو جوجه‌کباب', 'جوجه‌ی زعفرانی، گوجه کبابی', '۴۸۵'], ['جوجه‌کباب ترش', 'رب انار، گردو، فلفل', '۵۱۰'], ['بال مرغ سوخاری', 'سس تند، سبزی تازه', '۲۴۰']];
const Row: React.FC<{ r: [string, string, string]; y: number; o?: number }> = ({ r: [n, d, p], y, o = 1 }) => n.startsWith('__') ? (
  R(0, y + 26, undefined, undefined, { right: 24, fontSize: 13, fontWeight: 800, color: 'rgba(255,255,255,.5)', opacity: o }, n.slice(2))
) : (
  <div style={{ position: 'absolute', left: 24, right: 24, top: y, height: 72, borderBottom: '1px solid rgba(255,255,255,.12)', opacity: o }}>
    <div style={{ position: 'absolute', right: 0, top: 6, fontSize: 19, fontWeight: 800 }}>{n}</div>
    <div style={{ position: 'absolute', right: 0, top: 33, fontSize: 13, color: 'rgba(255,255,255,.5)' }}>{d}</div>
    <div style={{ position: 'absolute', left: 0, top: 6, fontSize: 19, fontWeight: 800 }}>{p}</div>
    <div style={{ position: 'absolute', left: 0, top: 34, width: 16, height: 16, borderRadius: 8, border: '1.5px solid rgba(255,255,255,.7)', fontSize: 14, lineHeight: '14px', textAlign: 'center' }}>+</div>
  </div>
);
const ChatHeader: React.FC = () => (
  <>
    {R(0, 40, undefined, undefined, { right: 24, fontSize: 22, fontWeight: 900 }, 'رستوران بلوط')}
    {R(24, 44, undefined, undefined, { fontSize: 13, fontWeight: 800, color: GL }, 'منوی هوشمند ✦')}
  </>
);
const ChatInput: React.FC<{ text?: string; active?: boolean }> = ({ text, active }) => (
  <div style={{ position: 'absolute', left: 21, right: 21, top: 805, height: 53, borderRadius: 27, border: `2px solid ${active ? GL : 'rgba(255,255,255,.4)'}`, boxShadow: active ? '0 0 12px rgba(242,179,61,.6)' : 'none', display: 'flex', alignItems: 'center', padding: '0 16px', gap: 10, boxSizing: 'border-box', background: BG }}>
    <div style={{ color: GL, fontSize: 22 }}>+</div>
    <div style={{ flex: 1, fontSize: 18, color: text ? W : 'rgba(255,255,255,.45)' }}>{text || 'از منو بپرس…'}</div>
    <div style={{ width: 30, height: 30, borderRadius: 15, background: text ? W : 'rgba(255,255,255,.3)', color: BG, fontSize: 19, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>↑</div>
  </div>
);
const Me: React.FC<{ y: number; text: string; o?: number }> = ({ y, text, o = 1 }) => (
  <div style={{ position: 'absolute', right: 24, top: y, background: W, color: '#1d1708', borderRadius: 18, padding: '8px 16px 10px', fontSize: 18, fontWeight: 600, opacity: o, boxShadow: '0 0 12px rgba(255,240,210,.5)' }}>{text}</div>
);
const AiTag: React.FC<{ y: number }> = ({ y }) => R(0, y, undefined, undefined, { right: 24, fontSize: 13, fontWeight: 800, color: GL }, '✦ هوش بلوط');

export const S17to23: React.FC<{ s: number }> = ({ s }) => {
  const P = { x: 112, y: 165, w: 488, h: 928 };
  const old = s < 34.3;
  const wipe = clamp((s - 34.3) / 0.3);
  const scroll = K(s, [[35.4, 0], [36.8, -110], [38.4, -560]]);
  const asked = s > 39.55;
  const q1 = typed('چلو مرغ دارین؟', s, 38.65, 18);
  const q2 = typed('غذاهای مرغتون تندن؟', s, 43.75, 20);
  const listOut = K(s, [[45.15, 0], [45.6, -420]]);
  const bubble2Y = K(s, [[45.2, 211], [45.85, 110]]);
  const answer = 'بعضی‌هاش آره. جوجه‌کباب ترش و بال سوخاری تندن، ولی زرشک‌پلو با مرغ اصلاً تند نیست.';
  const added = s > 52.05;
  const placed = s > 53.25;
  return (
    <Abs x={0} y={0} w={720} h={1280} style={{ opacity: Math.min(on(s, 32.35, 0.15), off(s, 54.2, 0.15)) }}>
      <Backdrop gx={360} gy={140} gr={300} ga={0.3} />
      <Phone x={P.x} y={P.y} w={P.w} h={P.h} line={G}>
        {(old || wipe < 1) && (
          <div style={{ position: 'absolute', inset: 0, clipPath: `inset(${wipe * 100}% 0 0 0)` }}>
            {R(0, 78, undefined, undefined, { left: 0, right: 0, textAlign: 'center', fontSize: 34, fontWeight: 300, letterSpacing: 8 }, 'منو')}
            {R(130, 130, 228, 1.5, { background: 'rgba(255,255,255,.5)' })}
            {[['پیش‌غذا', 'کباب'], ['خورش', 'پلو'], ['دسر', 'نوشیدنی']].map((pair, sec) => pair.map((h, c) => (
              <React.Fragment key={`${sec}-${c}`}>
                {R(0, 155 + sec * 255, 200, undefined, { right: 30 + c * 220, fontSize: 12, fontWeight: 800, color: 'rgba(255,255,255,.6)' }, h)}
                {Array.from({ length: 9 }).map((_, i) => R(0, 180 + sec * 255 + i * 22, 130 - ((i * 37 + sec * 13 + c * 7) % 50), 5, { right: 70 + c * 220, borderRadius: 3, background: 'rgba(255,255,255,.35)' }))}
                {Array.from({ length: 9 }).map((_, i) => R(0, 180 + sec * 255 + i * 22, 22, 5, { right: 30 + c * 220, borderRadius: 3, background: 'rgba(255,255,255,.35)' }))}
              </React.Fragment>
            )))}
            {s > 33.18 && (
              <svg style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible', filter: glowG(5, 1) }} width={488} height={928}>
                <line x1={40} y1={150} x2={40 + 400 * clamp((s - 33.18) / 0.2)} y2={150 + 700 * clamp((s - 33.18) / 0.2)} stroke={GL} strokeWidth={4} strokeLinecap="round" />
                <line x1={440} y1={150} x2={440 - 400 * clamp((s - 33.38) / 0.2)} y2={150 + 700 * clamp((s - 33.38) / 0.2)} stroke={GL} strokeWidth={4} strokeLinecap="round" />
              </svg>
            )}
          </div>
        )}
        {!old && (
          <div style={{ position: 'absolute', inset: 0, clipPath: `inset(0 0 ${(1 - wipe) * 100}% 0)` }}>
            <ChatHeader />
            <div style={{ position: 'absolute', left: 0, right: 0, top: 84, bottom: 100, overflow: 'hidden' }}>
              {s < 40.1 && (
                <div style={{ position: 'absolute', left: 0, right: 0, top: scroll, opacity: off(s, 40.1, 0.2) }}>
                  {R(0, 22, undefined, undefined, { right: 24, fontSize: 31, fontWeight: 900 }, 'منوی ما')}
                  {R(0, 62, undefined, undefined, { right: 24, fontSize: 14, color: 'rgba(255,255,255,.55)' }, 'ببین، یا هرچی خواستی ازم بپرس.')}
                  {(() => { let y = 92; return MENU.map((r, i) => { const el = <Row key={i} r={r} y={y} />; y += r[0].startsWith('__') ? 50 : 78; return el; }); })()}
                </div>
              )}
              {asked && s < 45.6 && (
                <div style={{ position: 'absolute', left: 0, right: 0, top: listOut }}>
                  <Me y={K(s, [[39.55, 700], [39.85, 690], [40.1, 22]])} text="چلو مرغ دارین؟" o={on(s, 39.55, 0.1)} />
                  {s > 40.05 && s < 40.3 && <Dots s={s} y={84} />}
                  {s > 40.3 && (
                    <>
                      <AiTag y={84} />
                      {R(0, 112, undefined, undefined, { right: 24, fontSize: 18, fontWeight: 600 }, typed('آره! ۴ تا غذای مرغ داریم:', s, 40.3, 40))}
                      {CHICKEN.map((r, i) => <Row key={i} r={r} y={150 + i * 78} o={on(s, 40.7 + i * 0.32, 0.25)} />)}
                    </>
                  )}
                </div>
              )}
              {s > 45.0 && (
                <>
                  <Me y={bubble2Y - 84} text="غذاهای مرغتون تندن؟" o={on(s, 45.0, 0.15)} />
                  {s > 45.5 && <AiTag y={bubble2Y - 84 + 60} />}
                  {s > 45.75 && s < 47.15 && [['بررسی اطلاعات منو', 45.75], ['خوندن جزئیات ادویه', 46.25], ['تطبیق با سؤالت', 46.75]].map(([t, a], i) => s > (a as number) && (
                    <div key={i} style={{ position: 'absolute', right: 24, top: 120 + i * 34, display: 'flex', alignItems: 'center', gap: 8, fontSize: 16, color: 'rgba(255,255,255,.8)' }}>
                      {s > (a as number) + 0.45 ? <span style={{ color: GL, fontWeight: 900 }}>✓</span> : <Spinner s={s} size={12} col={GL} />}{t as string}
                    </div>
                  ))}
                  {s > 47.15 && R(24, 118, undefined, undefined, { right: 24, fontSize: 19, lineHeight: 1.65, fontWeight: 500 }, typed(answer, s, 47.15, 42))}
                  {s > 49.1 && R(0, 222, undefined, undefined, { right: 24, fontSize: 17, fontWeight: 800, color: GL }, typed('من اینو پیشنهاد می‌کنم:', s, 49.1, 40))}
                  {s > 49.45 && (
                    <>
                      <div style={{ position: 'absolute', left: 21, right: 21, top: 250, height: 88, borderRadius: 14, border: `2px solid ${GL}`, boxShadow: '0 0 14px rgba(242,179,61,.55)', opacity: on(s, 49.45, 0.2) }}>
                        <div style={{ position: 'absolute', right: 14, top: 14, fontSize: 20, fontWeight: 900, display: 'flex', alignItems: 'center', gap: 8 }}>زرشک‌پلو با مرغ <span style={{ fontSize: 12, border: `1.5px solid ${GL}`, color: GL, borderRadius: 8, padding: '0 6px' }}>بدون تندی</span></div>
                        <div style={{ position: 'absolute', right: 14, top: 46, fontSize: 13, color: 'rgba(255,255,255,.55)' }}>ران مرغ زعفرانی</div>
                        <div style={{ position: 'absolute', left: 14, top: 14, fontSize: 20, fontWeight: 900 }}>۴۲۰</div>
                        <div style={{ position: 'absolute', left: 14, top: -11, fontSize: 11, fontWeight: 800, color: GL, background: BG, border: `1.5px solid ${GL}`, borderRadius: 8, padding: '0 6px' }}>انتخاب اول</div>
                      </div>
                      <div style={{ position: 'absolute', left: 21, right: 21, top: 352, height: 46, borderRadius: 23, background: added ? GL : W, color: '#2a2010', fontSize: 18, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: on(s, 49.9, 0.2), boxShadow: added ? '0 0 16px rgba(242,179,61,.8)' : 'none' }}>{added ? '✓ به سفارش اضافه شد' : 'افزودن به سفارش'}</div>
                    </>
                  )}
                </>
              )}
            </div>
            {s > 52.3 && (
              <div style={{ position: 'absolute', left: 21, right: 21, top: 726, height: 66, borderRadius: 16, border: `2px solid ${W}`, background: BG, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 14px', boxSizing: 'border-box', opacity: on(s, 52.3, 0.2) }}>
                <div><div style={{ fontSize: 12, color: 'rgba(255,255,255,.55)' }}>۱ آیتم</div><div style={{ fontSize: 20, fontWeight: 900 }}>۴۲۰٬۰۰۰ تومان</div></div>
                <div style={{ background: GL, color: '#2a2010', borderRadius: 18, padding: '8px 24px', fontSize: 17, fontWeight: 800 }}>ثبت سفارش</div>
              </div>
            )}
            <ChatInput text={s > 38.6 && s < 39.6 ? q1 : s > 43.7 && s < 45.0 ? q2 : undefined} active={(s > 38.6 && s < 39.6) || (s > 43.7 && s < 45.0)} />
            <Tap x={P.w / 2} y={84 + 375} s={s} at={51.95} />
            <Tap x={110} y={759} s={s} at={53.05} />
            <Tap x={445} y={831} s={s} at={39.45} />
            <Tap x={445} y={831} s={s} at={44.9} />
            {placed && (
              <div style={{ position: 'absolute', inset: 0, background: '#0b0907', textAlign: 'center' }}>
                <svg style={{ position: 'absolute', left: 244 - 72, top: 400 - 72 }} width={144} height={144}>
                  <circle cx={72} cy={72} r={66} fill="none" stroke={W} strokeWidth={3} strokeDasharray={`${415 * clamp((s - 53.28) / 0.17)} 999`} transform="rotate(-90 72 72)" style={{ filter: 'drop-shadow(0 0 8px rgba(255,240,210,.9))' }} />
                  <polyline points="44,74 64,94 102,54" fill="none" stroke={W} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${90 * clamp((s - 53.42) / 0.12)} 999`} />
                </svg>
                {s > 53.48 && <div style={{ position: 'absolute', top: 500, left: 0, right: 0, fontSize: 26, fontWeight: 900, opacity: on(s, 53.48, 0.15) }}>سفارش ثبت شد</div>}
                {s > 53.55 && <div style={{ position: 'absolute', top: 538, left: 0, right: 0, fontSize: 16, color: 'rgba(255,255,255,.55)', opacity: on(s, 53.55, 0.15) }}>مستقیم رفت آشپزخونه.</div>}
              </div>
            )}
          </div>
        )}
      </Phone>
      <Label text="روش قدیمی" s={s} a={32.35} b={34.1} y={104} />
      <Label text="منوی چت هوشمند" s={s} a={34.2} b={38.55} y={100} />
      <Label text="فقط می‌پرسه" s={s} a={38.7} b={40.0} y={98} />
      <Label text="جواب فوری" s={s} a={40.1} b={45.2} y={98} />
      <Label text="هوش مصنوعی منو رو چک می‌کنه" s={s} a={45.35} b={48.9} y={88} />
      <Label text="یه پیشنهاد مطمئن" s={s} a={49.05} b={51.95} y={84} />
      <Label text="سفارش ثبت شد" s={s} a={52.05} b={54.15} y={88} />
    </Abs>
  );
};

// ---------- S24–S25: 54.2 – 58.6 feedback (white phone) ----------
export const S24to25: React.FC<{ s: number }> = ({ s }) => {
  const P = { x: 99, y: 152, w: 514, h: 968 };
  const stars = [54.85, 55.05, 55.25, 55.55, 55.85].filter((a) => s > a).length;
  const write = s > 56.65;
  const posted = s > 58.05;
  return (
    <Abs x={0} y={0} w={720} h={1280} style={{ opacity: Math.min(on(s, 54.2, 0.15), off(s, 58.6, 0.15)) }}>
      <Backdrop gx={360} gy={120} gr={300} ga={0.3} />
      <Phone x={P.x} y={P.y} w={P.w} h={P.h}>
        {!write && (
          <>
            {R(0, 156, undefined, undefined, { left: 0, right: 0, textAlign: 'center', fontSize: 20, color: 'rgba(255,255,255,.75)' }, 'ممنون که اومدی،')}
            {R(0, 186, undefined, undefined, { left: 0, right: 0, textAlign: 'center', fontSize: 32, fontWeight: 900 }, 'مریم!')}
            {R(0, 258, undefined, undefined, { left: 0, right: 0, textAlign: 'center', fontSize: 23, fontWeight: 700, color: s > 54.6 ? W : 'rgba(255,255,255,.7)' }, 'تجربه‌ت چطور بود؟')}
            {[0, 1, 2, 3, 4].map((i) => {
              const lit = i < stars;
              return R(434 - i * 88.5 - 31, 352, 62, 62, { fontSize: 58, lineHeight: '62px', textAlign: 'center', color: lit ? GL : 'transparent', WebkitTextStroke: lit ? '0' : '2px rgba(255,255,255,.75)', filter: lit ? glowG(8, 1) : 'none', transform: lit ? `scale(${0.8 + 0.2 * easeOut((s - [54.85, 55.05, 55.25, 55.55, 55.85][i]) / 0.25)})` : 'none' } as React.CSSProperties, '★');
            })}
            {s > 56.0 && (
              <div style={{ position: 'absolute', left: 34, right: 26, top: 483, height: 184, borderRadius: 16, border: '2px solid rgba(255,255,255,.45)', background: 'rgba(255,255,255,.04)', opacity: on(s, 56.0, 0.2), transform: `translateY(${(1 - easeOut((s - 56.0) / 0.3)) * 30}px)` }}>
                <div style={{ position: 'absolute', right: 18, top: 22, width: 42, height: 42, borderRadius: 21, background: W, color: '#222', fontFamily: 'Arial', fontWeight: 900, fontSize: 29, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>G</div>
                <div style={{ position: 'absolute', right: 74, top: 20, fontSize: 19, fontWeight: 800 }}>تو گوگل به اشتراک بذار</div>
                <div style={{ position: 'absolute', right: 74, top: 46, fontSize: 13, color: 'rgba(255,255,255,.55)' }}>به بقیه کمک کن پیدامون کنن</div>
                <div style={{ position: 'absolute', left: 16, right: 16, top: 118, height: 42, borderRadius: 21, background: GL, color: '#2a2010', fontSize: 17, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 14px rgba(242,179,61,.7)' }}>ثبت نظر در گوگل</div>
              </div>
            )}
            <Tap x={257} y={622} s={s} at={56.4} />
          </>
        )}
        {write && (
          <>
            {R(0, 84, undefined, undefined, { right: 40, fontSize: 25, fontWeight: 900 }, 'نظرت رو بنویس')}
            {R(0, 160, undefined, undefined, { right: 40, fontSize: 29, color: GL, letterSpacing: 2, filter: glowG(5, 1) }, '★★★★★')}
            <div style={{ position: 'absolute', left: 40, right: 21, top: 221, height: 246, borderRadius: 14, border: `2px solid ${GL}`, boxShadow: '0 0 12px rgba(242,179,61,.5)', padding: '18px 18px', fontSize: 19, lineHeight: 1.7, boxSizing: 'border-box' }}>{typed('غذا عالی بود، منوی هوشمند سفارش دادن رو خیلی راحت کرد!', s, 56.85, 48)}</div>
            <div style={{ position: 'absolute', left: 40, right: 21, top: 520, height: 48, borderRadius: 24, background: posted ? GL : W, color: '#2a2010', fontSize: 19, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: posted ? '0 0 16px rgba(242,179,61,.8)' : 'none' }}>{posted ? '✓ ارسال شد' : 'ارسال نظر'}</div>
            <Tap x={300} y={544} s={s} at={57.95} />
          </>
        )}
      </Phone>
      <Label text="لحظه‌ی بازخورد" s={s} a={54.35} b={56.2} y={88} />
      <Label text="نظر در گوگل" s={s} a={56.3} b={58.5} y={80} />
    </Abs>
  );
};

// ---------- S27–S28: 61.0 – 67.15 countdown + text arrives ----------
export const S27to28: React.FC<{ s: number }> = ({ s }) => {
  const up = K(s, [[63.55, 1280], [64.1, 427]]);
  const P = { x: 155, y: up, w: 418, h: 786 };
  return (
    <Abs x={0} y={0} w={720} h={1280} style={{ opacity: Math.min(on(s, 61.05, 0.2), off(s, 67.15, 0.15)) }}>
      <Backdrop gx={360} gy={300} gr={280} ga={0.22 + 0.1 * clamp((s - 64) / 0.4)} />
      <Countdown s={s} y={301} hot={s > 64.0} />
      {s > 63.5 && (
        <Phone x={P.x} y={P.y} w={P.w} h={P.h} line={G}>
          <SmsHeader />
          {s > 63.95 && s < 64.1 && <Dots s={s} y={130} />}
          {s > 64.05 && <BubbleIn y={130} text={typed('تولدت نزدیکه!', s, 64.05, 22)} w={260} />}
          {s > 64.9 && s < 65.25 && <Dots s={s} y={196} />}
          {s > 65.25 && <BubbleIn y={196} text={typed('یه هدیه‌ی ویژه منتظرته.', s, 65.25, 24)} w={260} />}
          {s > 66.15 && (
            <div style={{ position: 'absolute', right: 24, top: 268, width: 210, height: 110, borderRadius: 12, border: `2px solid ${GL}`, boxShadow: '0 0 12px rgba(242,179,61,.6)', textAlign: 'center', transform: `scale(${0.6 + 0.4 * easeOut((s - 66.15) / 0.3)})`, transformOrigin: '100% 0%' }}>
              <div style={{ display: 'flex', justifyContent: 'center', marginTop: 14 }}><GiftIcon size={50} /></div>
              <div style={{ fontSize: 12, fontWeight: 800, color: GL }}>هدیه‌ی تولد</div>
            </div>
          )}
          <SmsInput h={786} />
        </Phone>
      )}
      <Label text="یه هفته قبل از تولدش" s={s} a={61.3} b={64.05} y={173} />
      <Label text="یه پیامک میاد" s={s} a={64.1} b={67.1} y={173} />
    </Abs>
  );
};

// ---------- S30: 69.9 – 77.45 another reminder ----------
export const S30: React.FC<{ s: number }> = ({ s }) => {
  const P = { x: 117, y: 173, w: 491, h: 934 };
  const fade = s > 76.95 ? 0.3 + 0.7 * off(s, 77.3, 0.35) : 1;
  return (
    <Abs x={0} y={0} w={720} h={1280} style={{ opacity: Math.min(on(s, 69.9, 0.2), off(s, 77.45, 0.12)) }}>
      <Backdrop gx={360} gy={120} gr={300} ga={0.3 * fade} />
      <div style={{ opacity: fade }}>
        <Phone x={P.x} y={P.y} w={P.w} h={P.h} line={G}>
          <SmsHeader />
          <BubbleIn y={140} text="تولدت نزدیکه!" dim />
          <BubbleIn y={208} text="یه هدیه‌ی ویژه منتظرته." dim />
          {s > 71.85 && <BubbleIn y={288} text={typed('مریم جان، هنوز یه پیش‌غذای رایگان پیش ما داری!', s, 71.85, 26)} />}
          {s > 73.55 && s < 74.65 && <Dots s={s} y={390} />}
          {s > 74.65 && <BubbleIn y={390} text={typed('جایزه‌ت تا هفت روز دیگه فعاله.', s, 74.65, 26)} />}
          {s > 75.9 && (
            <div style={{ position: 'absolute', left: 35, right: 21, top: 627, height: 101, borderRadius: 14, border: `2px solid ${GL}`, boxShadow: '0 0 14px rgba(242,179,61,.6)', transform: `translateY(${(1 - easeOut((s - 75.9) / 0.35)) * 40}px)`, opacity: on(s, 75.9, 0.25) }}>
              <div style={{ position: 'absolute', right: 16, top: 26, width: 46, height: 46, borderRadius: 23, border: `2.5px solid ${W}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><div style={{ width: 26, height: 26, borderRadius: 13, border: `2px solid ${W}` }} /></div>
              <div style={{ position: 'absolute', right: 76, top: 24, fontSize: 19, fontWeight: 900 }}>پیش‌غذای رایگان</div>
              <div style={{ position: 'absolute', right: 76, top: 52, fontSize: 13, color: 'rgba(255,255,255,.55)' }}>مریم · MR-7K2Q</div>
              <div style={{ position: 'absolute', left: 18, top: 10, fontFamily: NUM, fontSize: 46, fontWeight: 900, color: GL, lineHeight: 1.2, textShadow: '0 0 12px rgba(242,179,61,.8)' }}>{fa(7)}</div>
              <div style={{ position: 'absolute', left: 12, top: 72, fontSize: 11, fontWeight: 800, color: 'rgba(255,255,255,.55)' }}>روز مونده</div>
            </div>
          )}
          <SmsInput h={934} />
        </Phone>
      </div>
      <Label text="یه یادآوری دیگه" s={s} a={70.3} b={74.85} y={88} />
      <Label text="جایزه هنوز فعاله" s={s} a={74.95} b={77.35} y={88} />
    </Abs>
  );
};

// ---------- S34: 83.05 – 88.1 a new offer ----------
export const S34: React.FC<{ s: number }> = ({ s }) => {
  const P = { x: 112, y: 165, w: 496, h: 936 };
  const shared = s > 86.55;
  return (
    <Abs x={0} y={0} w={720} h={1280} style={{ opacity: Math.min(on(s, 83.05, 0.2), off(s, 88.1, 0.15)) }}>
      <Backdrop gx={360} gy={120} gr={300} ga={0.3} />
      <Phone x={P.x} y={P.y} w={P.w} h={P.h} line={G}>
        <SmsHeader />
        <BubbleIn y={140} text="مریم جان، هنوز یه پیش‌غذای رایگان پیش ما داری!" dim />
        {s > 83.45 && s < 84.05 && <Dots s={s} y={240} />}
        {s > 84.05 && <BubbleIn y={240} text={typed('با یه دوستت بیا و با هم تخفیف ویژه بگیرین.', s, 84.05, 34)} />}
        {s > 85.1 && (
          <div style={{ position: 'absolute', left: 29, right: 35, top: 336, height: 360, borderRadius: 18, border: `2.5px solid ${GL}`, boxShadow: '0 0 18px rgba(242,179,61,.55)', textAlign: 'center', transform: `scale(${0.7 + 0.3 * easeOut((s - 85.1) / 0.35)})`, opacity: on(s, 85.1, 0.2) }}>
            <div style={{ position: 'absolute', top: 30, left: 0, right: 0, fontSize: 14, fontWeight: 800, color: GL }}>دوستت رو بیار</div>
            <div style={{ position: 'absolute', top: 70, left: 0, right: 0, height: 90 }}>
              <div style={{ position: 'absolute', left: 140, top: 0, width: 60, height: 90 }}><svg width={60} height={90} viewBox="0 0 120 180"><circle cx={60} cy={40} r={34} fill={W} /><path d="M14 180 L18 112 Q20 80 60 78 Q100 80 102 112 L106 180 Z" fill={W} /></svg></div>
              <div style={{ position: 'absolute', left: 212, top: 44, width: 32, height: 3, background: W }} />
              <div style={{ position: 'absolute', left: 256, top: 0, width: 60, height: 90 }}><svg width={60} height={90} viewBox="0 0 120 180"><circle cx={60} cy={40} r={34} fill={W} /><path d="M14 180 L18 112 Q20 80 60 78 Q100 80 102 112 L106 180 Z" fill={W} /></svg></div>
            </div>
            <div style={{ position: 'absolute', top: 196, left: 0, right: 0, fontSize: 30, fontWeight: 900 }}>تخفیف ویژه</div>
            <div style={{ position: 'absolute', top: 236, left: 0, right: 0, fontSize: 16, color: 'rgba(255,255,255,.65)' }}>برای هر دوتون</div>
            <div style={{ position: 'absolute', left: 16, right: 16, top: 290, height: 46, borderRadius: 23, background: shared ? GL : W, color: '#2a2010', fontSize: 18, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: shared ? '0 0 16px rgba(242,179,61,.8)' : 'none' }}>{shared ? '✓ ارسال شد!' : 'ارسال برای دوست'}</div>
          </div>
        )}
        <Tap x={248} y={336 + 313} s={s} at={86.45} />
        <SmsInput h={936} />
      </Phone>
      <Label text="یه پیشنهاد جدید" s={s} a={83.4} b={85.5} y={88} />
      <Label text="تخفیف ویژه" s={s} a={85.6} b={87.15} y={92} />
      <Label text="آماده‌ی ارسال" s={s} a={87.3} b={88.05} y={90} />
    </Abs>
  );
};

export const _unused = { easeInOut, lerp, FONT, G };
