import React from 'react';
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { useMiticFonts } from '../lib/Fonts';
import { clamp, easeInOut, easeOut } from '../lib/anim';
import {
  Big, Clipper, Crowd, Face, FONT, GOLD, GOLDL, HandPhone, K, LockScreen, Num, on, PINK, pop, Profile, PURPLE, QR, rnd, Scissors,
  SHIRTS, SKIN2, SKIN3, Stage, StampCard, DEEP, fa,
} from './kit8';
import { ANCHORS, REEL08_DURATION, SRC8 } from './timing';
import { WORDS } from './words';

export { REEL08_DURATION, SRC8 };
type P = { s: number };

const Brick: React.FC = () => (
  <div style={{ position: 'absolute', inset: 0, background: '#F1EEE8', backgroundImage: 'linear-gradient(#D9D4CA 2px, transparent 2px), linear-gradient(90deg, #D9D4CA 2px, transparent 2px)', backgroundSize: '120px 48px' }} />
);

// 0 – 1.0 : close-up of the clipper on the back of the head
const C1: React.FC<P> = ({ s }) => {
  const z = K(s, [[0, 2.6], [0.7, 2.4]]);
  return (
    <>
      <Brick />
      <Profile x={-150 + (2.6 - z) * 60} y={-20} sc={z} hair={0.05} clipper={<Clipper x={185 + K(s, [[0, 0], [1, 18]])} y={223} rot={-38} sc={0.9} />} />
      <div style={{ position: 'absolute', left: 300, top: -40, width: 120, height: 180, background: '#2A8C77', transform: 'rotate(18deg)', opacity: 0.9 }} />
    </>
  );
};

// 1.0 – 2.3 : barbershop wide shot
const C2: React.FC<P> = ({ s }) => {
  const z = K(s, [[0.7, 1.06], [1.8, 1.0]]);
  return (
    <div style={{ position: 'absolute', inset: 0, transform: `scale(${z})`, transformOrigin: '50% 40%' }}>
      <div style={{ position: 'absolute', inset: 0, background: '#1F2D52' }} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 690, height: 340, background: '#F1EEE8', backgroundImage: 'linear-gradient(#D9D4CA 2px, transparent 2px), linear-gradient(90deg, #D9D4CA 2px, transparent 2px)', backgroundSize: '110px 44px' }} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1020, bottom: 0, background: 'repeating-linear-gradient(90deg,#B8742E 0 60px,#A5652A 60px 64px)' }} />
      {/* mirror */}
      <div style={{ position: 'absolute', left: 30, top: 250, width: 180, height: 520, borderRadius: '90px 90px 20px 20px', border: '10px solid #C9A12E', background: 'linear-gradient(135deg,#9FB6C9,#6F8BA6)' }} />
      <div style={{ position: 'absolute', left: 200, top: 210, width: 110, height: 260, background: '#2A8C77', transform: 'skewX(-8deg)' }} />
      {/* sign + shelves */}
      <div style={{ position: 'absolute', left: 450, top: 270, width: 240, height: 92, border: '3px solid #C9A12E', borderRadius: 8, background: '#14203D', textAlign: 'center', fontFamily: FONT, color: GOLD, direction: 'rtl' }}>
        <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: 2, marginTop: 6 }}>آرایشگاه</div>
        <div style={{ fontSize: 38, fontWeight: 900, lineHeight: 1 }}>آرش</div>
      </div>
      {[400, 520].map((y, r) => (
        <React.Fragment key={y}>
          <div style={{ position: 'absolute', left: 470, top: y + 50, width: 220, height: 10, background: '#8A4B22' }} />
          {Array.from({ length: 7 }).map((_, i) => <div key={i} style={{ position: 'absolute', left: 480 + i * 29, top: y, width: 20, height: 50, borderRadius: '6px 6px 2px 2px', background: SHIRTS[(i + r * 3) % SHIRTS.length] }} />)}
        </React.Fragment>
      ))}
      <div style={{ position: 'absolute', left: 650, top: 560, width: 26, height: 140, borderRadius: 13, background: 'repeating-linear-gradient(135deg,#D9473C 0 14px,#fff 14px 28px,#3B6FD8 28px 42px,#fff 42px 56px)' }} />
      <Profile x={110} y={470} sc={1.25} hair={0.05} clipper={<Clipper x={130} y={250 + Math.sin(s * 9) * 10} rot={-30} sc={0.8} />} />
    </div>
  );
};

// 2.3 – 4.9 : crowd, then -50% struck out
const C3: React.FC<P> = ({ s }) => {
  const dim = K(s, [[3.25, 0], [3.5, 0.45]]);
  const strike = easeOut((s - 3.8) / 0.35);
  return (
    <>
      <Stage />
      <Crowd y={760} rows={3} per={7} w={200} s={s} a={1.8} dim={dim} />
      <Face x={430} y={1290 + (1 - easeOut((s - 2.1) / 0.4)) * 400} w={200} skin={SKIN2} shirt="#2A2D36" mouth k={1} style={{ filter: dim ? `brightness(${1 - dim})` : undefined }} />
      {s > 3.5 && (
        <div style={{ position: 'absolute', left: 0, top: 0 }}>
          <Big x={360} y={565} text="-۵۰٪" size={170} col={GOLD} shade={DEEP} k={pop(s, 3.3)} />
          <svg style={{ position: 'absolute', left: 0, top: 0 }} width={720} height={1280}>
            <path d="M120 640 Q360 540 610 545" stroke="#E5383B" strokeWidth={14} fill="none" strokeLinecap="round" strokeDasharray={600} strokeDashoffset={600 * (1 - strike)} />
          </svg>
        </div>
      )}
    </>
  );
};

// 4.9 – 6.3 : 1 2 3
const C4: React.FC<P> = ({ s }) => (
  <>
    <Stage />
    <Big x={110} y={570} text="۱" size={270} col={PINK} shade="#8E1F55" k={pop(s, 4.95)} rot={-6} />
    <Big x={290} y={560} text="۲" size={270} col={GOLD} shade={DEEP} k={pop(s, 5.3)} />
    <Big x={470} y={580} text="۳" size={270} col={PURPLE} shade="#4A2F99" k={pop(s, 5.6)} rot={6} />
  </>
);

const Confetti: React.FC<{ s: number; a: number }> = ({ s, a }) => (
  <>
    {Array.from({ length: 26 }).map((_, i) => {
      const t = s - a - rnd(i) * 0.4; if (t < 0) return null;
      const x = 80 + rnd(i + 1) * 560, y = 200 + t * (220 + rnd(i + 2) * 200), r = t * 300 * (rnd(i + 3) - 0.5);
      return <div key={i} style={{ position: 'absolute', left: x, top: y, width: 9, height: 14, background: [GOLD, PINK, PURPLE, '#3BC9A8', '#fff'][i % 5], transform: `rotate(${r}deg)`, opacity: clamp(2.2 - t) }} />;
    })}
  </>
);

// 6.3 – 15.3 : ONE — stamp card on the phone, QR on the counter, no app; reminder notification
const C5: React.FC<P> = ({ s }) => {
  const inK = easeOut((s - 6.3) / 0.45);
  const lock = s >= 11.0;
  const z = K(s, [[11.0, 1], [12.8, 1], [13.2, 1.1]]);
  const n = s < 7.0 ? 0 : s < 7.6 ? 1 : Math.min(9, 1 + Math.floor((s - 7.5) / 0.2));
  return (
    <>
      <Stage />
      <Num n="۱" col={PINK} shade="#8E1F55" s={s} a={6.3} />
      <div style={{ position: 'absolute', left: 0, top: (1 - inK) * 700, width: 720, height: 1280, transform: `scale(${z})`, transformOrigin: '50% 60%' }}>
        <HandPhone x={lock ? 170 : 150} y={lock ? 240 : 245} w={lock ? 400 : 390} h={lock ? 790 : 760} rot={lock ? 3 : -4}>
          {!lock ? (
            <div style={{ position: 'absolute', inset: 0, background: '#121318', direction: 'rtl', fontFamily: FONT }}>
              <div style={{ position: 'absolute', right: 22, top: 52, color: '#fff', fontWeight: 900, fontSize: 22 }}>کیف کارت</div>
              {n === 0 ? <div style={{ position: 'absolute', left: 18, right: 18, top: 100, height: 400, border: '2px dashed rgba(255,255,255,.35)', borderRadius: 16 }} />
                : <StampCard x={14} y={100} w={344} n={n} qr bump={n - 1} k={easeOut((s - 7.0) / 0.3)} />}
            </div>
          ) : (
            <LockScreen time="۱۷:۳۰" date="سه‌شنبه، ۱۱ آذر" s={s} a={12.0} title="آرایشگاه آرش" body="فقط ۱ مهر تا اصلاح رایگانت مونده! ✂" sub="آرایشگاه آرش · منتظرتیم" />
          )}
        </HandPhone>
      </div>
      {!lock && s > 9.0 && (
        <div style={{ position: 'absolute', left: 24, top: 720 + (1 - easeOut((s - 9.0) / 0.4)) * 500, width: 150, height: 210, background: '#fff', borderRadius: 12, transform: 'rotate(-6deg)', boxShadow: '0 10px 20px rgba(0,0,0,.4)', direction: 'rtl', fontFamily: FONT, textAlign: 'center' }}>
          <QR x={20} y={16} size={110} seed={7} />
          <div style={{ position: 'absolute', top: 134, width: '100%', fontSize: 15, fontWeight: 900, color: '#111', lineHeight: 1.25 }}>اسکن کن و<br />ذخیره کن</div>
          <div style={{ position: 'absolute', top: 182, width: '100%', fontSize: 9, color: '#777' }}>آرایشگاه آرش</div>
        </div>
      )}
      {!lock && s > 10.2 && (
        <div style={{ position: 'absolute', left: 470, top: 300, transform: `scale(${pop(s, 10.25)}) rotate(-8deg)`, background: GOLD, color: '#2A1A02', borderRadius: 20, padding: '4px 14px 7px', fontFamily: FONT, fontWeight: 900, fontSize: 24, direction: 'rtl', boxShadow: '0 6px 14px rgba(0,0,0,.4)' }}>✓ بدون اپ</div>
      )}
      {lock && <Confetti s={s} a={12.8} />}
    </>
  );
};

// 15.3 – 21.6 : TWO — bring a friend, double stamps, referral tree, no ads
const C6: React.FC<P> = ({ s }) => {
  const tree = s >= 18.9;
  const n = s < 18.5 ? 4 : 6;
  return (
    <>
      <Stage />
      <Num n="۲" col={GOLD} shade={DEEP} s={s} a={15.3} />
      {s >= 15.4 && s < 17.1 && (
        <>
          <Face x={250} y={1040} w={260} shirt="#2F9E6B" k={pop(s, 15.45)} />
          <Face x={480} y={1040} w={260} skin={SKIN3} shirt="#C9A12E" k={pop(s, 16.1)} />
          <div style={{ position: 'absolute', left: 320, top: 700, fontSize: 80, transform: `scale(${pop(s, 16.4)})` }}>🤝</div>
        </>
      )}
      {s >= 17.1 && !tree && (
        <>
          <StampCard x={190} y={K(s, [[17.1, 390], [17.6, 340]])} w={310} n={n} k={pop(s, 17.1)} bump={s > 18.5 && s < 18.8 ? 5 : -1} />
          <StampCard x={250} y={K(s, [[17.2, 700], [17.7, 650]])} w={310} n={n} k={pop(s, 17.25)} bump={s > 18.5 && s < 18.8 ? 5 : -1} />
          <Big x={560} y={600} text="×۲" size={140} col={GOLD} shade={DEEP} k={pop(s, 18.2)} />
        </>
      )}
      {tree && (
        <>
          <svg style={{ position: 'absolute', left: 0, top: 0 }} width={720} height={1280}>
            {[[360, 540, 220, 690], [360, 540, 500, 690], [220, 760, 130, 880], [220, 760, 290, 880], [500, 760, 430, 880], [500, 760, 590, 880]].map(([x1, y1, x2, y2], i) => {
              const k = clamp((s - (i < 2 ? 19.2 : 19.55)) / 0.3);
              return <line key={i} x1={x1} y1={y1} x2={x1 + (x2 - x1) * k} y2={y1 + (y2 - y1) * k} stroke={GOLD} strokeWidth={4} opacity={0.9} />;
            })}
          </svg>
          <Face x={360} y={600} w={180} shirt="#D9473C" k={pop(s, 18.9)} plus={pop(s, 19.1)} />
          <Face x={220} y={810} w={160} skin={SKIN3} shirt="#C9A12E" k={pop(s, 19.2)} plus={pop(s, 19.4)} />
          <Face x={500} y={810} w={160} shirt="#3B6FD8" k={pop(s, 19.25)} plus={pop(s, 19.45)} />
          {[[130, '#8F6BE0', 0], [290, '#262A33', 1], [430, '#2F9E6B', 2], [590, '#D9473C', 3]].map(([x, c, i]) => (
            <Face key={i as number} x={x as number} y={1000} w={140} skin={(i as number) === 2 ? SKIN3 : SKIN2} shirt={c as string} k={pop(s, 19.6 + (i as number) * 0.08)} plus={pop(s, 19.85 + (i as number) * 0.08)} />
          ))}
          {s > 20.8 && (
            <div style={{ position: 'absolute', left: 360, top: 1110, transform: `translate(-50%,-50%) scale(${pop(s, 20.8)})`, display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: 54 }}>📢</span>
              <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: 64, color: '#E8E4DC', textShadow: '0 5px 0 #8A8478' }}>تبلیغات</span>
              <svg style={{ position: 'absolute', left: -10, top: 0 }} width={330} height={90}><path d="M0 60 L330 30" stroke="#E5383B" strokeWidth={10} strokeLinecap="round" strokeDasharray={340} strokeDashoffset={340 * (1 - clamp((s - 21.0) / 0.25))} /></svg>
            </div>
          )}
        </>
      )}
    </>
  );
};

const Week: React.FC<{ n: number; s: number; a: number }> = ({ n, s, a }) => (
  <div style={{ position: 'absolute', left: 530, top: 270, width: 150, height: 150, borderRadius: 18, background: 'linear-gradient(#fff,#ECE8F8)', boxShadow: '0 8px 20px rgba(0,0,0,.4)', textAlign: 'center', fontFamily: FONT, direction: 'rtl', transform: `scale(${pop(s, a)})` }}>
    <div style={{ fontSize: 22, fontWeight: 900, color: '#3A2F70', marginTop: 8 }}>هفته</div>
    <div style={{ fontFamily: 'Estedad', fontSize: 88, fontWeight: 900, color: PURPLE, lineHeight: 1, textShadow: '0 3px 0 #4A2F99' }}>{fa(n)}</div>
  </div>
);

// 21.6 – 28.0 : THREE — four weeks later, the fade grows out; reminder
const C7: React.FC<P> = ({ s }) => {
  const week = s < 22.9 ? 1 : s < 23.9 ? 2 : 4;
  const hair = K(s, [[22.3, 0.0], [24.3, 1]]);
  const z = K(s, [[24.7, 1], [25.4, 2.3]]);
  const phone = s >= 25.7;
  return (
    <>
      <Stage />
      <div style={{ position: 'absolute', inset: 0, transform: `scale(${z})`, transformOrigin: '42% 42%' }}>
        {s >= 22.2 && <div style={{ position: 'absolute', left: 0, top: (1 - easeOut((s - 22.2) / 0.4)) * 800 }}><Profile x={80} y={360} sc={1.25} hair={hair} /></div>}
      </div>
      {s < 22.2 ? <Big x={300} y={560} text="۳" size={300} col={PURPLE} shade="#4A2F99" k={pop(s, 21.6)} /> : <Num n="۳" col={PURPLE} shade="#4A2F99" s={s} a={22.2} />}
      {s >= 22.3 && !phone && <Week key={week} n={week} s={s} a={week === 1 ? 22.3 : week === 2 ? 22.9 : 23.9} />}
      {phone && (
        <div style={{ position: 'absolute', left: 0, top: (1 - easeOut((s - 25.7) / 0.4)) * 800 }}>
          <HandPhone x={150} y={260} w={400} h={790} rot={-6}>
            <LockScreen time="۱۱:۰۵" date="جمعه، ۵ دی" s={s} a={26.9} title="آرایشگاه آرش" body="یه دستی به فِیدت بکشیم؟ 💈" sub="۴ هفته از اصلاح قبلیت گذشته" />
          </HandPhone>
        </div>
      )}
    </>
  );
};

// 28.0 – 29.7 : cutting hair is easy
const C8: React.FC<P> = ({ s }) => {
  const open = 14 + Math.sin((s - 28) * 18) * 12;
  return (
    <>
      <Stage />
      <Profile x={80} y={360} sc={1.25} hair={0.1} />
      <svg style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }} width={720} height={1280}>
        <g transform={`translate(${K(s, [[28, -200], [28.3, 0]])} 0) scale(1.6)`}>
          <Scissors x={115} y={285} rot={50} open={open} />
          <path d="M-20 230 L60 250 L50 300 L-30 270Z" fill="#2A8C77" />
          <circle cx={68} cy={262} r={26} fill="#E9B48C" />
        </g>
      </svg>
      <div style={{ position: 'absolute', left: 480, top: 345, transform: `translate(-50%,-50%) scale(${pop(s, 28.3)})`, opacity: 1 - on(s, 29.3, 0.35), fontFamily: FONT, fontWeight: 900, fontSize: 100, color: '#E87AA8', textShadow: '0 5px 0 #7E2A52', direction: 'rtl' }}>آسون</div>
    </>
  );
};

// 29.7 – 32.3 : the hard part is that they come back
const C9: React.FC<P> = ({ s }) => (
  <>
    <Stage />
    <Crowd y={930} rows={3} per={6} w={240} s={s} a={29.7} stamps={30.0} />
    <div style={{ position: 'absolute', left: 0, top: 0 }}>
      {Array.from({ length: 7 }).map((_, i) => <div key={i} style={{ position: 'absolute', left: 50 + i * 104 - 30, top: 640, width: 60, height: 60, borderRadius: 30, background: '#FFF4DE', border: `3px solid ${GOLD}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30, color: '#C2352A', transform: `scale(${pop(s, 30.5 + i * 0.06)})` }}>✂</div>)}
    </div>
    <Big x={360} y={470} text="برمی‌گردن" size={120} col={GOLD} shade={DEEP} k={pop(s, 31.0)} />
  </>
);

// 32.3 – end : the card + comment CTA
const C10: React.FC<P> = ({ s }) => {
  const word = 'صندلی';
  const typed = Array.from(word).slice(0, Math.max(0, Math.floor((s - 33.45) * 9))).join('');
  const box = easeOut((s - 32.9) / 0.35);
  return (
    <>
      <Stage />
      <StampCard x={160} y={K(s, [[32.3, 330], [32.8, 280]])} w={400} n={6} k={easeOut((s - 32.3) / 0.35)} />
      <div style={{ position: 'absolute', left: 50, right: 50, top: 715, height: 66, borderRadius: 33, background: '#fff', opacity: box, transform: `translateY(${(1 - box) * 40}px)`, display: 'flex', alignItems: 'center', padding: '0 14px', direction: 'rtl', fontFamily: FONT, gap: 12, boxShadow: '0 8px 20px rgba(0,0,0,.4)' }}>
        <div style={{ width: 38, height: 38, borderRadius: 19, background: '#D8D4CC' }} />
        <div style={{ flex: 1, fontSize: 28, fontWeight: 900, color: typed ? '#111' : '#999' }}>{typed || 'یه کامنت بذار…'}{typed && s < 34.4 && (Math.floor(s * 3) % 2 ? '|' : '')}</div>
        <div style={{ width: 40, height: 40, borderRadius: 20, background: typed.length === word.length ? GOLD : '#E5E1D8', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, color: '#2A1A02' }}>➤</div>
      </div>
      {s > 34.6 && (
        <div style={{ position: 'absolute', left: 50, right: 50, top: 800, borderRadius: 20, background: '#fff', padding: '16px 18px', direction: 'rtl', fontFamily: FONT, color: '#111', transform: `scale(${pop(s, 34.6)})`, transformOrigin: '50% 0', boxShadow: '0 10px 26px rgba(0,0,0,.45)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 34, height: 34, borderRadius: 17, background: '#141A2E', color: GOLD, fontWeight: 900, fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>م</div>
            <div style={{ lineHeight: 1.2 }}><div style={{ fontWeight: 900, fontSize: 17 }}>میتیک</div><div style={{ fontSize: 11, color: '#888' }}>پیام دایرکت</div></div>
          </div>
          <div style={{ fontSize: 19, fontWeight: 700, margin: '12px 0 14px', lineHeight: 1.5 }}>سلام! نشونت می‌دم کارت مهر آرایشگاهت چه شکلی می‌شه ✂</div>
          <div style={{ display: 'flex', gap: 10 }}>
            <div style={{ flex: 1, textAlign: 'center', background: GOLD, color: '#2A1A02', borderRadius: 18, padding: '7px 0 9px', fontWeight: 900, fontSize: 17 }}>آرایشگاه</div>
            <div style={{ flex: 1, textAlign: 'center', border: '2px solid #CFC9BC', borderRadius: 18, padding: '5px 0 7px', fontWeight: 800, fontSize: 17 }}>کسب‌وکار دیگه</div>
          </div>
        </div>
      )}
    </>
  );
};

const SHOTS: [number, number, React.FC<P>][] = [
  [0, 0.7, C1], [0.7, 1.8, C2], [1.8, 4.9, C3], [4.9, 6.3, C4], [6.3, 15.3, C5], [15.3, 21.6, C6], [21.6, 28.0, C7], [28.0, 29.7, C8], [29.7, 32.3, C9], [32.3, 99, C10],
];

const Frame: React.FC<{ s: number; children?: React.ReactNode }> = ({ s, children }) => (
  <AbsoluteFill style={{ background: '#141A2E' }}>
    <div style={{ position: 'absolute', left: 0, top: 0, width: 720, height: 1280, transform: 'scale(1.5)', transformOrigin: '0 0', overflow: 'hidden' }}>
      {SHOTS.filter(([a, b]) => s >= a && s < b).map(([a, , C]) => <C key={a} s={s} />)}
      {children}
    </div>
  </AbsoluteFill>
);

/** Top captions: white bold words, the spoken word framed in gold (source style). */
const Captions: React.FC<{ T: number }> = ({ T }) => {
  const chunks: number[][] = [];
  let cur: number[] = [];
  WORDS.forEach((w, i) => { cur.push(i); if (cur.length === 4 || w[3]) { chunks.push(cur); cur = []; } });
  if (cur.length) chunks.push(cur);
  const ci = chunks.findIndex((c, k) => T >= WORDS[c[0]][1] - 0.05 && (k === chunks.length - 1 || T < WORDS[chunks[k + 1][0]][1] - 0.05));
  if (ci < 0) return null;
  const c = chunks[ci];
  return (
    <div style={{ position: 'absolute', top: 140, left: 16, right: 16, display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 8, direction: 'rtl', fontFamily: FONT }}>
      {c.map((i) => {
        const [w, a, b] = WORDS[i];
        const active = T >= a - 0.03 && T < Math.max(b, a + 0.25) + 0.05;
        const said = T >= a - 0.03;
        return (
          <span key={i} style={{ fontSize: 34, fontWeight: 900, lineHeight: 1.35, padding: '0 6px 2px', borderRadius: 6, border: `2.5px solid ${active ? GOLDL : 'transparent'}`, background: active ? 'rgba(242,179,61,.18)' : 'transparent', color: said ? '#FFFFFF' : 'rgba(255,255,255,.45)', textShadow: '0 2px 8px rgba(0,0,0,.6)' }}>{w}</span>
        );
      })}
    </div>
  );
};

export const R08Src: React.FC = () => {
  useMiticFonts();
  const f = useCurrentFrame();
  return <Frame s={f / 30} />;
};

export const warp8 = (T: number) => {
  const A2 = ANCHORS;
  for (let i = 0; i < A2.length - 1; i++) {
    const [t0, s0] = A2[i], [t1, s1] = A2[i + 1];
    if (T < t1) return s0 + ((T - t0) / (t1 - t0)) * (s1 - s0);
  }
  const [tl, sl] = A2[A2.length - 1];
  return sl + (T - tl);
};

export const Reel08: React.FC = () => {
  useMiticFonts();
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const T = f / fps;
  return (
    <AbsoluteFill>
      <Frame s={warp8(T)}>
        <Captions T={T} />
      </Frame>
      <Audio src={staticFile('reel08/mix.wav')} />
    </AbsoluteFill>
  );
};
void easeInOut;
