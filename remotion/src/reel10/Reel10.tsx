import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { useMiticFonts } from '../lib/Fonts';
import { Hall3D } from './Hall3D';
import { BEATS, SRC10, VOICE10, toSrc } from './timing';
import { Bang, Captions, DISHES, DishRow, Finger, GOLD, Hologram, KitchenScreen, Notif, OwnerPanel, Phone, Pill, TimerRing, buildWords, clamp, ease, fa, inWin, popIn, toman } from './ui';

export const REEL10_DURATION = VOICE10;
export { SRC10 };
const WORDS = buildWords(BEATS);

const QRImg: React.FC<{ size: number }> = ({ size }) => {
  const cells = 21; const c = size / cells; const on = (x: number, y: number) => {
    const f = (a: number, b: number) => a >= 0 && a < 7 && b >= 0 && b < 7 && (a === 0 || a === 6 || b === 0 || b === 6 || (a > 1 && a < 5 && b > 1 && b < 5));
    if (f(x, y) || f(x - 14, y) || f(x, y - 14)) return true;
    if ((x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12)) return false;
    return ((x * 7 + y * 13 + x * y) % 5) < 2;
  };
  return <svg width={size} height={size}>{Array.from({ length: cells * cells }, (_, i) => { const x = i % cells, y = Math.floor(i / cells); return on(x, y) ? <rect key={i} x={x * c} y={y * c} width={c + 0.3} height={c + 0.3} fill="#111" /> : null; })}</svg>;
};

/** Everything in SOURCE seconds. */
export const Film: React.FC<{ s: number; capT: number }> = ({ s, capT }) => {
  const frame = useCurrentFrame();
  useMiticFonts();
  const t = s;
  const phoneScene = inWin(t, 24.9, 37) || inWin(t, 46, 52) || inWin(t, 63, 72);
  const ownerScene = inWin(t, 52, 62.2);
  const holo = t >= 72.3;
  const blur = phoneScene ? 6 : ownerScene ? 7 : inWin(t, 43.2, 46) ? 8 * ease((t - 43.2) / 0.5) : 0;
  return (
    <AbsoluteFill style={{ background: '#0d1030', overflow: 'hidden' }}>
      {t < 73.4 && <Hall3D t={t} blur={blur} />}
      <div key={frame} style={{ position: 'absolute', inset: 0 }}>
      {/* top & bottom vignette like the source */}
      <AbsoluteFill style={{ background: 'linear-gradient(180deg,rgba(6,8,26,.85) 0%,rgba(6,8,26,0) 26%,rgba(6,8,26,0) 78%,rgba(6,8,26,.55) 100%)' }} />

      {/* intro: smart system + question */}
      {inWin(t, 3.1, 8.65) && <Pill x={530} y={1554} s={popIn(t, 3.1)} icon="▦">سیستم هوشمند</Pill>}
      {inWin(t, 5.0, 7.7) && (
        <div style={{ position: 'absolute', left: 540, top: 737, width: 170, height: 170, borderRadius: '50%', background: GOLD, color: '#1A1205', display: 'grid', placeItems: 'center',
          fontFamily: 'Estedad', fontWeight: 900, fontSize: 110, transform: `translate(-50%,-50%) scale(${popIn(t, 5.0)}) translateY(${Math.sin(t * 4) * 6}px)`, boxShadow: `0 0 50px ${GOLD}99` }}>؟</div>
      )}

      {/* traditional */}
      {inWin(t, 9.17, 18.37) && <>
        <Bang x={85} y={254} s={popIn(t, 9.8)} /><Bang x={1000} y={375} s={popIn(t, 10.0)} />
        {t < 13.1 && <><Pill x={366} y={1577} s={popIn(t, 9.3)} icon="✕" color="#e0403a">سنتی</Pill><Pill x={812} y={1577} s={popIn(t, 9.9)} icon="▦">دیجیتال</Pill></>}
        {t >= 13.0 && <TimerRing x={516} y={507} p={clamp((t - 13) / 5.3)} label={fa(`${Math.floor((t - 12.4) * 3.06)}:${String(Math.floor(((t - 12.4) * 183) % 60)).padStart(2, '0')}`)} />}
        {t >= 15.0 && <Pill x={540} y={1418} s={popIn(t, 15.0)} icon="⏱" color={GOLD}>منو: ۱۵ دقیقه</Pill>}
        {t >= 16.5 && <Pill x={540} y={1549} s={popIn(t, 16.5)} icon="✎" color="#9aa0c0">سفارش دستی</Pill>}
        {t >= 17.9 && <Pill x={540} y={1676} s={popIn(t, 17.9)} icon="✕" color="#e0403a">سفارش اشتباه</Pill>}
      </>}

      {/* one QR per table */}
      {inWin(t, 23.0, 24.0) && <Pill x={560} y={1595} s={popIn(t, 23.0)} icon="▦">یک QR برای هر میز</Pill>}

      {/* phone: scan → menu → cart → status */}
      {inWin(t, 24.9, 26.75) && (
        <div style={{ position: 'absolute', left: 244, top: 560, width: 640, height: 1500, borderRadius: 56, background: '#0b0b0e', padding: 14 }}>
          <div style={{ height: '100%', borderRadius: 44, background: '#141626', display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 230, fontFamily: 'Vazirmatn' }}>
            <div style={{ position: 'relative', padding: 34 }}>
              {[[0, 0], [1, 0], [0, 1], [1, 1]].map(([x, y], i) => <i key={i} style={{ position: 'absolute', width: 60, height: 60, borderColor: '#fff', borderStyle: 'solid', borderWidth: `${y ? 0 : 6}px ${x ? 6 : 0}px ${y ? 6 : 0}px ${x ? 0 : 6}px`, left: x ? undefined : 0, right: x ? 0 : undefined, top: y ? undefined : 0, bottom: y ? 0 : undefined }} />)}
              <div style={{ background: '#fff', borderRadius: 14, padding: 26 }}>
                <div style={{ background: GOLD, color: '#1A1205', fontFamily: 'Estedad', fontWeight: 900, fontSize: 40, textAlign: 'center', borderRadius: 10, marginBottom: 18 }}>اسکن کنید</div>
                <QRImg size={330} />
              </div>
              <i style={{ position: 'absolute', left: 30, right: 30, height: 4, background: GOLD, boxShadow: `0 0 16px ${GOLD}`, top: 90 + 330 * (0.5 + 0.5 * Math.sin(t * 3.2)) }} />
            </div>
            <div style={{ color: '#9aa0c0', fontSize: 26, marginTop: 30 }}>دوربین رو روی QR میز بگیرید</div>
            {t > 25.9 && <div style={{ marginTop: 30, background: GOLD, color: '#1A1205', borderRadius: 18, padding: '16px 40px', fontWeight: 900, fontSize: 30, transform: `scale(${popIn(t, 25.9)})` }}>باز کردن صفحه · میز ۵</div>}
          </div>
        </div>
      )}
      {inWin(t, 26.75, 34.0) && (
        <Phone title="منو">
          {t > 27.4 && DISHES.map((d, i) => {
            const a = 27.4 + i * 0.12;
            if (t < a) return null;
            const picked = (i === 0 && t > 31.6) || (i === 1 && t > 32.0) || (i === 2 && t > 32.4);
            return <div key={i} style={{ opacity: ease((t - a) / 0.2), transform: `translateY(${(1 - ease((t - a) / 0.25)) * 30}px)` }}>
              <DishRow d={d} open={i === 0 && t > 28.9} showPrice={t > 30.1 - i * 0.0} picked={picked} plus={picked ? popIn(t, [31.6, 32.0, 32.4][i]) : 1} />
            </div>;
          })}
          {t > 32.6 && <div style={{ marginTop: 10, borderRadius: 24, padding: '26px 0', textAlign: 'center', fontWeight: 900, fontSize: 32, color: t > 33.4 ? '#fff' : '#1A1205',
            background: t > 33.4 ? '#2fa865' : GOLD, transform: `scale(${popIn(t, 32.6)})` }}>{t > 33.4 ? 'سفارش ارسال شد ✓' : 'سبد خرید (۳) · ثبت سفارش'}</div>}
        </Phone>
      )}
      {inWin(t, 34.0, 37.0) && (
        <Phone title="سفارش شما">
          <div style={{ background: '#fff', borderRadius: 28, padding: '34px 30px', textAlign: 'center' }}>
            <div style={{ color: '#888', fontSize: 28 }}>آماده می‌شه تا</div>
            <div style={{ fontFamily: 'Estedad', fontWeight: 900, fontSize: 104, color: '#16161a' }}>{fa(t < 35 ? 12 : t < 36 ? 11 : 10)} دقیقه</div>
            <div style={{ height: 16, borderRadius: 8, background: '#eee', overflow: 'hidden' }}><i style={{ display: 'block', height: '100%', width: `${12 + (t - 34) * 9}%`, background: GOLD }} /></div>
          </div>
          {[['دریافت شد', 34.0], ['در حال آماده‌سازی', 34.9], ['آماده‌ی سرو', 99]].map(([l, at], i) => {
            const on = t > (at as number);
            return <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 22, padding: '28px 20px', fontSize: 32, fontWeight: 800, color: on ? '#16161a' : '#aaa' }}>
              <span style={{ width: 54, height: 54, borderRadius: '50%', display: 'grid', placeItems: 'center', background: on ? (i === 0 ? '#2fa865' : GOLD) : '#e4e4e8', color: '#fff', fontSize: 30 }}>{on ? (i === 0 ? '✓' : '●') : ''}</span>{l as string}
            </div>;
          })}
        </Phone>
      )}
      {(inWin(t, 29.6, 31.3) || inWin(t, 31.3, 33.6)) && <Finger x={760 - (t > 31.3 ? 0 : 60)} y={t > 31.3 ? 870 + Math.floor((t - 31.3) / 0.4) * 150 : 920} press={Math.sin(t * 8) > 0.6 ? 1 : 0} />}

      {/* call waiter + wifi */}
      {inWin(t, 37.8, 41.02) && <>
        <div style={{ position: 'absolute', left: 520, top: 596, width: 260, height: 260, marginLeft: -130, marginTop: -130, borderRadius: '50%', border: `4px solid ${GOLD}`, opacity: clamp(1 - (t - 37.9) / 1.2), transform: `scale(${0.4 + (t - 37.9) * 0.8})` }} />
        <Pill x={520} y={596} s={popIn(t, 37.9)} icon="🔔">صدا زدن گارسون</Pill>
      </>}

      {/* kitchen */}
      {inWin(t, 41.8, 43.75) && (
        <div style={{ position: 'absolute', left: 60 + ease((t - 43.0) / 0.7) * 420, top: 1350 - ease((t - 43.0) / 0.7) * 760, width: 300, transform: `scale(${1 - ease((t - 43.0) / 0.7) * 0.45})`, transformOrigin: '0 0',
          background: '#fff', borderRadius: 18, padding: 20, direction: 'rtl', fontFamily: 'Vazirmatn', boxShadow: '0 20px 50px rgba(0,0,0,.5)', opacity: popIn(t, 41.8) }}>
          <div style={{ background: GOLD, color: '#1A1205', fontWeight: 900, fontSize: 32, borderRadius: 10, padding: '4px 14px', marginBottom: 10 }}>میز ۵</div>
          {['۲× چلوکباب برگ', '۱× همبرگر', '۲× دوغ'].map((x) => <div key={x} style={{ fontSize: 24, fontWeight: 700, color: '#222', padding: '3px 0' }}>{x}</div>)}
          <div style={{ color: '#2fa865', fontWeight: 900, fontSize: 22, marginTop: 6 }}>● جدید</div>
        </div>
      )}
      {inWin(t, 41.9, 43.2) && <Pill x={290} y={1600} s={popIn(t, 41.9)} icon="➜" color="#2fa865">مستقیم به آشپزخونه</Pill>}
      {inWin(t, 41.02, 46.02) && (() => { const k = ease((t - 43.0) / 0.7);
        return <KitchenScreen t={t} x={770 + (540 - 770) * k} y={560 + (800 - 560) * k} s={0.36 + 0.7 * k} />; })()}

      {/* bill */}
      {inWin(t, 46.02, 52) && (
        <Phone title="صورت‌حساب" s={t > 50.9 ? 1 - ease((t - 50.9) / 0.6) * 0.12 : 1} rot={t > 50.9 ? -ease((t - 50.9) / 0.6) * 6 : 0}>
          <div style={{ background: '#fff', borderRadius: 26, padding: '26px 30px', marginBottom: 26 }}>
            <div style={{ color: '#888', fontSize: 26 }}>جمع کل</div>
            <div style={{ fontFamily: 'Estedad', fontWeight: 900, fontSize: 70, color: '#16161a' }}>{toman(2065)}</div>
          </div>
          {[['پرداخت آنلاین', '💳', 48.6], ['کارت‌خوان سر میز', '🧾', 49.9], ['پرداخت در صندوق', '🏪', 99]].map(([l, ic, at], i) => {
            const sel = t > (at as number) && t < (at as number) + (i === 0 ? 1.3 : 9);
            const done = i === 0 && t > 49.9;
            return <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 20, background: sel ? GOLD : '#fff', border: `3px solid ${sel ? GOLD : done ? GOLD : '#e6e6ec'}`, borderRadius: 22, padding: '26px 26px',
              marginBottom: 18, fontSize: 32, fontWeight: 900, color: sel ? '#1A1205' : '#222' }}><span>{ic as string}</span><span style={{ flex: 1 }}>{l as string}</span>{done && <span style={{ color: '#2fa865' }}>✓</span>}</div>;
          })}
        </Phone>
      )}
      {inWin(t, 48.2, 50.4) && <Finger x={660} y={1060 + (t > 49.5 ? 130 : 0)} press={Math.sin(t * 7) > 0.5 ? 1 : 0} />}

      {/* owner panel + notifications */}
      {ownerScene && <div style={{ opacity: ease((t - 52) / 0.35) }}><OwnerPanel t={t} /></div>}
      {inWin(t, 60.4, 63.0) && <>
        <Notif x={540} y={430} s={popIn(t, 60.4)} title="تلگرام · همین الان" body="سفارش جدید · میز ۵ · ۲٬۰۶۵ هزار" icon="✈️" c="#2AABEE" />
        <Notif x={540} y={580} s={popIn(t, 61.2)} title="گزارش خودکار" body="بستن صندوق امروز · ۱۴۲ سفارش" icon="📄" c={GOLD} />
      </>}

      {/* review */}
      {inWin(t, 63.02, 72.0) && (
        <Phone title="امشب چطور بود؟">
          <div style={{ background: '#fff', borderRadius: 28, padding: '34px 26px', textAlign: 'center' }}>
            <b style={{ fontSize: 36, color: '#16161a' }}>به سفرتون امتیاز بدید</b>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 14, margin: '24px 0', direction: 'ltr' }}>
              {[0, 1, 2, 3, 4].map((i) => { const on = t > 64.8 + (i === 0 ? 0 : 0.6 + i * 0.12); return <span key={i} style={{ fontSize: 76, color: on ? GOLD : '#d9d9e0', transform: `scale(${on ? popIn(t, 64.8 + (i === 0 ? 0 : 0.6 + i * 0.12)) : 1})` }}>★</span>; })}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              {['خوشمزه', 'سریع', 'برخورد خوب', 'باز میام'].map((x, i) => { const on = t > 68.0 + i * 0.15; return <span key={x} style={{ borderRadius: 999, padding: '14px 0', fontSize: 28, fontWeight: 800, background: on ? GOLD : '#f0f0f4', color: on ? '#1A1205' : '#555' }}>{x}</span>; })}
            </div>
            <div style={{ marginTop: 26, borderRadius: 22, padding: '22px 0', fontSize: 32, fontWeight: 900, background: t > 67.0 ? '#2fa865' : '#16161a', color: '#fff' }}>{t > 67.0 ? 'ارسال شد ✓' : 'ارسال نظر'}</div>
          </div>
          {t > 71.0 && <div style={{ marginTop: 26, background: '#fff', border: `3px solid ${GOLD}`, borderRadius: 24, padding: '20px 26px', display: 'flex', alignItems: 'center', gap: 18, transform: `scale(${popIn(t, 71.0)})` }}>
            <span style={{ width: 64, height: 64, borderRadius: '50%', background: '#fff', border: '3px solid #e6e6ec', display: 'grid', placeItems: 'center', fontWeight: 900, fontSize: 36, color: '#4285F4' }}>G</span>
            <div><b style={{ fontSize: 28, color: '#16161a' }}>یه نظر هم در گوگل‌مپ بنویسید</b><div style={{ color: GOLD, fontSize: 30, direction: 'ltr', textAlign: 'right' }}>★★★★★</div></div>
          </div>}
        </Phone>
      )}
      {inWin(t, 64.4, 67.2) && <Finger x={720 - (t > 65.6 ? 0 : 200)} y={t > 66.4 ? 1360 : 990} press={Math.sin(t * 8) > 0.6 ? 1 : 0} />}

      {/* outro */}
      {holo && <Hologram t={t} />}

      <Captions t={capT} beats={WORDS} />
      </div>
      <div style={{ position: 'absolute', inset: 0, background: `rgba(0,0,0,${(frame % 2) * 0.002})` }} />
    </AbsoluteFill>
  );
};

/** Composition in source time, for compare rounds (captions mapped back approximately). */
export const R10Src: React.FC = () => {
  const f = useCurrentFrame(); const s = f / 30;
  // invert the warp for captions
  let lo = 0, hi = VOICE10; for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (toSrc(m) < s) lo = m; else hi = m; }
  return <Film s={s} capT={lo} />;
};
/** Final composition in our voice time. */
export const Reel10: React.FC = () => {
  const f = useCurrentFrame(); const t = f / 30;
  return <Film s={toSrc(t)} capT={t} />;
};
