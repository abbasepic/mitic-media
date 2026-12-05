import React from 'react';
import { clamp, easeInOut, easeOut, lerp } from '../lib/anim';
import { A, AT, BG, BORDER, Box, BellIcon, CalIcon, CARD, Clock, PhoneIcon, ClinicBuilding, FONT, GREYP, GROUND, Gear, Guy, INK, IconBox, K, MUTE, Msg, NUM, PhoneFrame, Pill, Title, Tree, WaIcon, fa, on, pop, typed } from './kit7';

type P = { s: number };
const Abs: React.FC<{ children: React.ReactNode }> = ({ children }) => <div style={{ position: 'absolute', inset: 0 }}>{children}</div>;
const Ground = ({ x1, x2, y }: { x1: number; x2: number; y: number }) => <div style={{ position: 'absolute', left: x1, top: y - 2, width: x2 - x1, height: 4, background: GROUND, borderRadius: 2 }} />;

// S1 0–3.4
export const C1: React.FC<P> = ({ s }) => {
  const full = s > 0.8;
  return (
    <Abs>
      <Title l1="اتوماسیون نوبت‌دهی" l2="کلینیک" s={s} a={0.0} />
      <Ground x1={88} x2={632} y={740} />
      {full && <><Tree x={122} y={740} k={pop(s, 0.8)} /><Tree x={596} y={740} k={pop(s, 0.85)} /></>}
      <ClinicBuilding x={144} y={372} w={432} s={s} full={full} k={0.7 + 0.3 * pop(s, 0.0, 0.4)} />
      {s > 2.0 && <><Gear x={584} y={404} r={34} rot={s * 120} k={pop(s, 2.0)} /><Gear x={632} y={464} r={20} rot={-s * 160} k={pop(s, 2.1)} /></>}
      {s > 2.1 && <Pill x={360} y={828} k={pop(s, 2.1)} text={<><span style={{ display: 'inline-flex' }}><WaIcon size={26} /></span>واتس‌اپ + هوش مصنوعی + تقویم</>} />}
    </Abs>
  );
};

const MiniClinic: React.FC<{ x: number; label: string; k: number; s: number }> = ({ x, label, k, s }) => (
  <Box x={x} y={616} w={170} h={224} k={k}>
    <div style={{ position: 'absolute', left: 14, top: 16, width: 142, height: 140 }}>
      <svg width={142} height={140} viewBox="0 0 142 140">
        <rect x={34} y={6} width={74} height={16} rx={4} fill={INK} />
        <rect x={4} y={30} width={134} height={16} rx={3} fill={A} stroke={INK} strokeWidth={2.5} />
        <rect x={10} y={46} width={122} height={84} fill="#FFFDF8" stroke={INK} strokeWidth={2.5} />
        <rect x={20} y={60} width={28} height={28} fill="none" stroke={INK} strokeWidth={2} /><rect x={57} y={60} width={28} height={28} fill="none" stroke={INK} strokeWidth={2} /><rect x={66} y={66} width={10} height={16} fill={A} />
        <rect x={94} y={60} width={28} height={28} fill="none" stroke={INK} strokeWidth={2} />
        <rect x={58} y={96} width={26} height={34} fill={A} stroke={INK} strokeWidth={2} />
      </svg>
    </div>
    <Guy x={128} y={150} h={58} col={label.endsWith('۲') ? GREYP : CARD} />
    <div style={{ position: 'absolute', bottom: 16, left: 0, right: 0, textAlign: 'center', fontSize: 19, fontWeight: 800 }}>{label}</div>
    <span style={{ display: 'none' }}>{s}</span>
  </Box>
);

// S2 3.4–7.5
export const C2: React.FC<P> = ({ s }) => {
  const v = K(s, [[5.8, 0], [7.2, 4]], easeOut);
  return (
    <Abs>
      <Title l1="منشیِ هر کلینیک" l2="روزی ۴ ساعت" s={s} a={3.4} />
      <Box x={80} y={314} w={556} h={264} k={easeOut((s - 3.4) / 0.35)}>
        <div style={{ position: 'absolute', right: 34, top: 36, fontSize: 15, fontWeight: 800, color: MUTE }}>زمان نوبت‌دهی منشی</div>
        <div style={{ position: 'absolute', right: 34, top: 70, fontFamily: NUM, fontSize: 74, fontWeight: 900, color: AT, lineHeight: 1.1 }}>{fa(Math.floor(v))} ساعت</div>
        <div style={{ position: 'absolute', right: 34, top: 176, fontSize: 18, fontWeight: 700 }}>هر روز · تلفن + دفتر</div>
        <div style={{ position: 'absolute', left: 34, right: 34, top: 222, height: 10, borderRadius: 5, background: '#F1E8D6', direction: 'rtl' }}>
          <div style={{ width: `${(v / 4) * 100}%`, height: '100%', borderRadius: 5, background: A }} />
        </div>
      </Box>
      {[0, 1, 2].map((i) => s > 4.9 + i * 0.12 && <MiniClinic key={i} x={[474, 274, 74][i]} label={`کلینیک ${fa(i + 1)}`} k={pop(s, 4.9 + i * 0.12)} s={s} />)}
      {s > 6.2 && s < 7.4 && (() => {
        const k = clamp((s - 6.2) / 0.7);
        const x = lerp(250, 360, k), y = 560 + Math.pow(k * 2 - 1, 2) * 50 - 50;
        return <div style={{ position: 'absolute', left: x - 22, top: y - 22, width: 44, height: 44, borderRadius: 22, background: A, border: `3px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22 }}>⏱</div>;
      })()}
    </Abs>
  );
};

const PEOPLE_COL = [A, GREYP, CARD, A, GREYP, CARD, GREYP, CARD, A, GREYP, CARD, A];
// S3 7.5–12.9
export const C3: React.FC<P> = ({ s }) => {
  const kc = easeOut((s - 7.55) / 0.4);
  const cnt = K(s, [[9.2, 0], [9.9, 60]], easeOut);
  return (
    <Abs>
      <Title l1="روزانه ۵۰ تا ۶۰" l2="بیمار" s={s} a={7.5} />
      <Box x={lerp(126, 60, kc)} y={lerp(330, 316, kc)} w={lerp(468, 600, kc)} h={lerp(376, 476, kc)} k={1} style={{ opacity: kc }}>
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 104, background: '#F1E9D9' }} />
      </Box>
      {PEOPLE_COL.map((c, i) => {
        const r = Math.floor(i / 6), col = i % 6;
        const a = 8.2 + i * 0.085;
        return s > a && <Guy key={i} x={608 - col * 99} y={r ? 616 : 490} h={86} col={c} k={pop(s, a, 0.3)} />;
      })}
      {s > 9.0 && (
        <Box x={386} y={260} w={288} h={136} k={pop(s, 9.0)}>
          <div style={{ position: 'absolute', right: 24, top: 20, fontSize: 14, fontWeight: 800, color: MUTE }}>بیمار / روز</div>
          <div style={{ position: 'absolute', right: 24, top: 46, fontFamily: NUM, fontSize: 54, fontWeight: 900, color: AT }}>{cnt < 50 ? fa(cnt) : '۵۰–۶۰'}</div>
        </Box>
      )}
      {s > 11.4 && (
        <>
          <div style={{ position: 'absolute', left: 24, top: 780, width: 36, height: 36, borderRadius: 18, background: A, border: `2px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, transform: `scale(${pop(s, 11.4)})` }}><PhoneIcon size={22} /></div>
          <div style={{ position: 'absolute', left: 60, top: 752, transform: `scale(${pop(s, 11.5)})` }}><WaIcon size={40} /></div>
          <div style={{ position: 'absolute', left: 244, top: 556, width: 36, height: 36, borderRadius: 18, background: A, border: `2px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, transform: `scale(${pop(s, 11.6)})` }}><PhoneIcon size={22} /></div>
        </>
      )}
      {s > 11.8 && <><Pill x={430} y={842} acc text="تماس" k={pop(s, 11.8)} /><Pill x={300} y={842} text={<><WaIcon size={22} />واتس‌اپ</>} k={pop(s, 11.9)} /></>}
    </Abs>
  );
};

const ROWS: [string, string, string][] = [['رضا', '۱۰:۳۰', 'دکتر محمدی'], ['سارا', '۱۱:۰۰', '؟'], ['علی', '۱۱:۰۰', 'دکتر رحیمی'], ['مریم', '۱۲:۱۵', '؟؟'], ['امیر', '؟', 'دکتر محمدی'], ['نگار', '۴:۳۰', 'یادآوری؟'], ['کیان', '۵:۰۰', '؟']];
const Notebook: React.FC<{ s: number; x: number; y: number; w: number; h: number; rows: number; write: boolean; rot?: number; k?: number; circles?: number }> = ({ s, x, y, w, h, rows, write, rot = 0, k = 1, circles = 0 }) => {
  const sc = w / 414;
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: 414, height: h / sc, transform: `scale(${sc * k}) rotate(${rot}deg)`, transformOrigin: '0 0', background: CARD, border: `2px solid ${BORDER}`, borderRadius: 12, boxShadow: '0 6px 14px rgba(60,45,20,.10)', direction: 'rtl', fontFamily: FONT, overflow: 'hidden' }}>
      {Array.from({ length: 9 }).map((_, i) => <div key={i} style={{ position: 'absolute', left: 0, right: 0, top: 70 + i * 44, height: 1, background: '#EFE6D2' }} />)}
      <div style={{ position: 'absolute', right: 36, top: 0, bottom: 0, width: 2, background: A }} />
      <div style={{ position: 'absolute', right: 52, top: 22, fontSize: 24, fontWeight: 600, fontStyle: 'italic', color: '#3a3226' }}>نوبت‌ها</div>
      {ROWS.slice(0, rows).map(([n, t, d], i) => {
        const vis = write ? clamp((s - (13.75 + i * 0.32)) / 0.3) : 1;
        if (vis <= 0) return null;
        const q = d.includes('؟') || t.includes('؟');
        return (
          <div key={i} style={{ position: 'absolute', right: 52, left: 20, top: 74 + i * 44, height: 40, display: 'flex', alignItems: 'center', fontSize: 23, color: '#3a3226', clipPath: `inset(0 0 0 ${(1 - vis) * 100}%)` }}>
            <span style={{ width: 90 }}>{n}</span><span style={{ width: 90, color: t.includes('؟') ? AT : undefined }}>{t}</span><span style={{ color: q ? AT : undefined }}>{d}</span>
          </div>
        );
      })}
      {[1, 3].slice(0, circles).map((r, i) => <div key={i} style={{ position: 'absolute', right: 150, top: 74 + r * 44 + 3, width: 160, height: 34, borderRadius: '50%', border: `3px solid ${A}`, transform: `scale(${pop(s, 17.8 + i * 0.25)})` }} />)}
    </div>
  );
};

const Receptionist: React.FC<{ s: number; x: number; y: number; k: number }> = ({ x, y, k }) => (
  <Box x={x} y={y} w={192} h={240} k={k}>
    <div style={{ position: 'absolute', left: 30, right: 30, top: 44, height: 5, background: INK, borderRadius: 3 }} />
    <Guy x={96} y={178} h={118} col={A} headset />
    <div style={{ position: 'absolute', bottom: 16, left: 0, right: 0, textAlign: 'center', fontSize: 19, fontWeight: 800 }}>منشی</div>
  </Box>
);

// S4 12.9–16.4  &  S5 16.4–21.7
export const C4: React.FC<P> = ({ s }) => (
  <Abs>
    <Title l1="منشی" l2="نوبت‌دهی دستی" s={s} a={12.9} />
    <Notebook s={s} x={lerp(260, 246, clamp((s - 13.4) / 0.4))} y={lerp(326, 314, clamp((s - 13.4) / 0.4))} w={lerp(386, 414, clamp((s - 13.4) / 0.4))} h={396} rows={6} write k={easeOut((s - 12.95) / 0.35)} />
    {s > 13.55 && <Receptionist s={s} x={34} y={708} k={pop(s, 13.55)} />}
    {s > 13.75 && s < 16.1 && (() => {
      const i = Math.min(5, Math.floor((s - 13.75) / 0.32));
      const fr = ((s - 13.75) / 0.32) % 1;
      return <div style={{ position: 'absolute', left: 560 - fr * 260, top: 314 + 74 + i * 44 - 30, fontSize: 40, transform: 'rotate(200deg)' }}>✏️</div>;
    })()}
  </Abs>
);

const QCard: React.FC<{ x: number; y: number; w: number; h: number; k: number; icon: React.ReactNode; text: string }> = ({ x, y, w, h, k, icon, text }) => (
  <Box x={x} y={y} w={w} h={h} k={k} origin="0% 50%">
    <div style={{ position: 'absolute', right: 20, top: 16, width: 42, height: 42, borderRadius: 21, background: A, color: INK, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, fontWeight: 900 }}>{icon}</div>
    <div style={{ position: 'absolute', right: 20, left: 12, bottom: 14, fontSize: 24, fontWeight: 900, lineHeight: 1.25 }}>{text}</div>
  </Box>
);
export const C5: React.FC<P> = ({ s }) => {
  const m = easeInOut(clamp((s - 16.4) / 0.45));
  return (
    <Abs>
      <Title l1="کِیه؟ کدوم دکتر؟" l2="یادآوری به کی؟" s={s} a={16.4} />
      <Notebook s={s} x={lerp(246, 60, m)} y={lerp(314, 400, m)} w={lerp(414, 330, m)} h={lerp(396, 330, m)} rows={7} write={false} rot={-3 * m} circles={s > 17.8 ? 2 : 0} />
      {s > 16.85 && <QCard x={400} y={346} w={276} h={134} k={pop(s, 16.85)} icon="؟" text="نوبت کِیه؟" />}
      {s > 18.3 && <QCard x={390} y={516} w={300} h={148} k={pop(s, 18.3)} icon="✚" text="کدوم دکتر هست؟" />}
      {s > 19.8 && <QCard x={384} y={686} w={310} h={154} k={pop(s, 19.8)} icon={<BellIcon size={26} col="#1A1205" />} text="یادآوری به کی بفرستم؟" />}
    </Abs>
  );
};

// S6 21.7–27.7
export const C6: React.FC<P> = ({ s }) => {
  const m = easeInOut(clamp((s - 23.0) / 0.5));
  const x = lerp(50, 60, m), y = lerp(306, 320, m), w = lerp(334, 312, m), h = lerp(400, 370, m);
  const spin = (s - 21.7) * 0.9;
  return (
    <Abs>
      <Title l1="کار دستی =" l2="وقت + جاافتادن" s={s} a={21.7} />
      <Box x={x} y={y} w={w} h={h} k={easeOut((s - 21.75) / 0.35)} origin="0% 0%">
        <div style={{ position: 'absolute', bottom: 30, left: 0, right: 0, textAlign: 'center', fontSize: 34, fontWeight: 900 }}>۴ ساعت <span style={{ color: AT }}>/ روز</span></div>
      </Box>
      <div style={{ position: 'absolute', inset: 0, opacity: on(s, 21.8, 0.3) }}>
        <Clock cx={x + w / 2} cy={y + h * 0.43} r={lerp(122, 112, m)} hour={2 + spin * 3} minute={(spin * 180) % 60} arc={s > 23.3 ? clamp((s - 23.3) / 1.6) * 0.8 : 0} />
      </div>
      {s > 23.3 && <Pill x={x + w / 2} y={740} dark size={15} text="تلفن + دفتر + واتس‌اپ" k={pop(s, 23.3)} />}
      {s > 25.4 && <Box x={400} y={324} w={266} h={100} k={pop(s, 25.4)} origin="0% 50%"><div style={{ position: 'absolute', right: 18, top: 30, display: 'flex', alignItems: 'center', gap: 12, fontSize: 21, fontWeight: 800 }}><span style={{ width: 36, height: 36, borderRadius: 18, background: '#C94A3A', color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>✕</span>نوبت تکراری</div></Box>}
      {s > 25.9 && <Box x={390} y={444} w={286} h={112} k={pop(s, 25.9)} origin="0% 50%"><div style={{ position: 'absolute', right: 18, top: 36, display: 'flex', alignItems: 'center', gap: 12, fontSize: 21, fontWeight: 800 }}><span style={{ width: 36, height: 36, borderRadius: 18, background: '#C94A3A', color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>✕</span>نوبتِ جاافتاده</div></Box>}
    </Abs>
  );
};

// S7 27.7–30.5
const Dotted = ({ x1, y1, x2, y2, k }: { x1: number; y1: number; x2: number; y2: number; k: number }) => (
  <line x1={x1} y1={y1} x2={lerp(x1, x2, k)} y2={lerp(y1, y2, k)} stroke={INK} strokeWidth={3} strokeDasharray="6 7" />
);
export const C7: React.FC<P> = ({ s }) => {
  const cx = 360, cy = 600;
  const corners: [number, number][] = [[144, 426], [574, 426], [146, 774], [574, 774]];
  const lk = clamp((s - 28.5) / 0.4);
  const auto = s > 29.9;
  return (
    <Abs>
      <Title l1="اینجاست که" l2="اتوماسیون به کار میاد!" s={s} a={27.7} />
      <svg style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }} width={720} height={1280}>
        {corners.map(([x, y], i) => <Dotted key={i} x1={x} y1={y} x2={cx} y2={cy} k={lk} />)}
        {!auto && s > 29.1 && <><line x1={cx - 60} y1={cy - 60} x2={cx - 60 + 120 * clamp((s - 29.1) / 0.3)} y2={cy - 60 + 120 * clamp((s - 29.1) / 0.3)} stroke={INK} strokeWidth={3} strokeDasharray="6 7" /><line x1={cx + 60} y1={cy - 60} x2={cx + 60 - 120 * clamp((s - 29.3) / 0.3)} y2={cy - 60 + 120 * clamp((s - 29.3) / 0.3)} stroke={INK} strokeWidth={3} strokeDasharray="6 7" /></>}
        {lk > 0.3 && [0.35, 0.7].map((t, i) => corners.map(([x, y], j) => <circle key={`${i}${j}`} cx={lerp(x, cx, ((s * 0.8 + t + j * 0.13) % 1) * 0.75)} cy={lerp(y, cy, ((s * 0.8 + t + j * 0.13) % 1) * 0.75)} r={5} fill={A} />))}
      </svg>
      <div style={{ position: 'absolute', left: cx - 100, top: cy - 100, width: 200, height: 200, borderRadius: 100, border: `4px solid ${A}`, transform: `scale(${pop(s, 27.85)})`, opacity: auto ? 0.4 : 1 }} />
      {auto && <div style={{ position: 'absolute', left: cx - 160, top: cy - 160, width: 320, height: 320, borderRadius: 160, border: `2px solid ${A}`, opacity: 0.4 * on(s, 29.9, 0.3) }} />}
      <IconBox x={144} y={426} k={pop(s, 27.8)}><WaIcon size={62} /></IconBox>
      <IconBox x={574} y={426} k={pop(s, 28.2)}><span style={{ fontSize: 50, color: A }}>✦</span></IconBox>
      <IconBox x={146} y={774} k={pop(s, 28.3)}><CalIcon size={58} /></IconBox>
      <IconBox x={574} y={774} k={pop(s, 28.4)}><BellIcon size={58} /></IconBox>
      {auto && <div style={{ position: 'absolute', left: 184, top: 544, width: 352, height: 112, borderRadius: 30, background: A, border: `5px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 46, color: INK, transform: `scale(${pop(s, 29.9)})` }}>اتوماسیون</div>}
    </Abs>
  );
};

// S8–S10 30.5–49.1 (phone + agent card + calendar)
const SLOTS: [string, boolean][] = [['۹:۰۰', false], ['۱۰:۳۰', true], ['۱۱:۰۰', false], ['۱۲:۰۰', true], ['۲:۰۰', false], ['۴:۳۰', true]];
export const C8to10: React.FC<P> = ({ s }) => {
  const P = { x: 34, y: 290, w: 342, h: 634 };
  const agentK = s > 35.1 && s < 38.4 ? pop(s, 35.1) : 0;
  const calIn = s > 40.1 ? easeOut((s - 40.1) / 0.4) : 0;
  const scanY = s > 41.6 && s < 43.0 ? (s - 41.6) / 1.4 : -1;
  const booked = s > 47.6;
  const sel = s > 47.0;
  return (
    <Abs>
      {s < 38.3 && <Title l1="بیمار می‌گه" l2="«نوبت»" s={s} a={30.5} />}
      {s >= 38.3 && s < 44.7 && <Title l1="چک تقویم،" l2="ساعت‌های خالی" s={s} a={38.3} />}
      {s >= 44.7 && <Title l1="انتخاب ساعت،" l2="ثبت خودکار" s={s} a={44.7} />}
      <PhoneFrame x={P.x} y={P.y} w={P.w} h={P.h} k={pop(s, 30.55, 0.4)}>
        {s > 33.4 && <Msg y={98} text="نوبت" k={pop(s, 33.4)} />}
        {s > 34.9 && <Msg y={152} bot text="سلام! اسمتون؟" k={pop(s, 34.9)} />}
        {s > 36.0 && <Msg y={208} text="رضا رحیمی" k={pop(s, 36.0)} />}
        {s > 36.6 && <Msg y={262} bot text={<>مشکلتون چیه؟<br />چه روزی؟</>} k={pop(s, 36.6)} />}
        {s > 38.9 && <Msg y={350} text="تب دارم. فردا میشه؟" k={pop(s, 38.9)} />}
        {s > 40.0 && s < 44.9 && <Msg y={410} bot text={<span style={{ letterSpacing: 3 }}>•••</span>} k={pop(s, 40.0)} />}
        {s > 44.9 && (
          <div style={{ position: 'absolute', right: 20, top: 410, width: 280, background: A, borderRadius: 14, padding: '10px 12px', transform: `scale(${pop(s, 44.9)})`, transformOrigin: '100% 0', fontFamily: FONT }}>
            <div style={{ fontSize: 16, fontWeight: 800, marginBottom: 8 }}>ساعت‌های خالی فردا:</div>
            <div style={{ display: 'flex', gap: 8 }}>
              {['۱۰:۳۰', '۱۲:۰۰', '۱۶:۳۰'].map((t, i) => <div key={i} style={{ flex: 1, background: sel && i === 1 ? INK : CARD, color: sel && i === 1 ? '#FFF8EA' : INK, borderRadius: 8, textAlign: 'center', fontSize: 16, fontWeight: 800, padding: '8px 0' }}>{t}</div>)}
            </div>
            {booked && <div style={{ marginTop: 8, fontSize: 14, fontWeight: 800, opacity: on(s, 47.6, 0.2) }}>✓ ثبت شد · فردا ۱۲:۰۰، دکتر محمدی</div>}
          </div>
        )}
      </PhoneFrame>
      {agentK > 0 && (
        <Box x={410} y={306} w={266} h={424} k={agentK} origin="0% 50%">
          <div style={{ position: 'absolute', right: 18, top: 22, display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 44, height: 44, borderRadius: 22, background: A, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24 }}>✦</div>
            <div><div style={{ fontSize: 19, fontWeight: 900 }}>ایجنت هوشمند</div><div style={{ fontSize: 12, fontWeight: 700, color: AT }}>پرسش خودکار</div></div>
          </div>
          {['اسم', 'مشکل', 'تاریخ دلخواه'].map((t, i) => {
            const lit = s > [35.3, 36.6, 37.0][i];
            return <div key={i} style={{ position: 'absolute', left: 18, right: 18, top: 136 + i * 92, height: 74, borderRadius: 12, background: lit ? A : CARD, border: lit ? `2px solid ${A}` : `2px solid ${BORDER}`, display: 'flex', alignItems: 'center', gap: 12, padding: '0 16px', fontSize: 21, fontWeight: 800 }}><span style={{ width: 30, height: 30, borderRadius: 15, background: lit ? CARD : '#EDE4D1', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 15 }}>{fa(i + 1)}</span>{t}</div>;
          })}
        </Box>
      )}
      {calIn > 0 && (
        <Box x={lerp(720, 400, calIn)} y={288} w={286} h={504} k={1}>
          <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 74, background: INK, color: '#FFF8EA', padding: '12px 18px' }}><div style={{ fontSize: 19, fontWeight: 900 }}>تقویم گوگل</div><div style={{ fontSize: 12 }}>دکتر محمدی · فردا</div></div>
          {SLOTS.map(([t, free], i) => {
            const hl = free && s > 43.0;
            const isBooked = booked && i === 3;
            return <div key={i} style={{ position: 'absolute', left: 18, right: 18, top: 92 + i * 68, height: 52, borderRadius: 10, border: `2px solid ${hl && !isBooked ? A : BORDER}`, background: isBooked ? A : free ? CARD : '#F1EBDD', display: 'flex', alignItems: 'center', gap: 10, padding: '0 14px', fontSize: 23, fontWeight: 900 }}>{t}<span style={{ fontSize: 14, fontWeight: 700, color: free ? AT : MUTE }}>{isBooked ? 'رضا · ثبت شد' : free ? 'خالی' : 'پُر'}</span></div>;
          })}
          {scanY >= 0 && <div style={{ position: 'absolute', left: 0, right: 0, top: 92 + scanY * 400, height: 3, background: '#C94A3A' }} />}
        </Box>
      )}
      {s > 41.5 && s < 44.7 && <Pill x={544} y={834} dark={s > 42.9} text="در حال چک ساعت‌ها…" size={14} k={pop(s, 41.5)} />}
    </Abs>
  );
};

// S11 49.1–54.5
export const C11: React.FC<P> = ({ s }) => {
  const m = easeInOut(clamp((s - 50.2) / 0.4));
  const x = lerp(54, 60, m), y = lerp(306, 314, m), w = lerp(266, 252, m), h = lerp(308, 290, m);
  const ph = s > 51.7 ? easeOut((s - 51.7) / 0.45) : 0;
  return (
    <Abs>
      <Title l1="۱ ساعت قبل" l2="یادآوری خودکار" s={s} a={49.1} />
      <Box x={x} y={y} w={w} h={h} k={pop(s, 49.2)} origin="0% 0%">
        <div style={{ position: 'absolute', bottom: 22, left: 0, right: 0, textAlign: 'center', fontSize: 30, fontWeight: 900 }}>۱۱:۰۰ <span style={{ color: AT }}>صبح</span></div>
      </Box>
      <div style={{ position: 'absolute', inset: 0, opacity: on(s, 49.3, 0.2) }}><Clock cx={x + w / 2} cy={y + h * 0.42} r={lerp(88, 84, m)} hour={11} minute={0} wedge={s > 50.4 ? clamp((s - 50.4) / 0.5) : 0} /></div>
      {s > 50.5 && <Pill x={x + w / 2} y={650} acc text="۱ ساعت قبل" size={15} k={pop(s, 50.5)} />}
      {ph > 0 && (
        <PhoneFrame x={lerp(720, 346, ph)} y={294} w={330} h={576} sub="یادآوری خودکار" waBadge>
          {s > 52.2 && <div style={{ position: 'absolute', left: 14, right: 14, top: 100, background: A, borderRadius: 12, padding: '10px 14px', fontSize: 16, fontWeight: 800, lineHeight: 1.6, transform: `scale(${pop(s, 52.2)})`, transformOrigin: '100% 0' }}>یادآوری: رضا جان، نوبت شما امروز ساعت ۱۲:۰۰ با دکتر محمدی، کلینیک شهر.<div style={{ fontSize: 11, textAlign: 'left' }}>۱۱:۰۰ ✓✓</div></div>}
        </PhoneFrame>
      )}
    </Abs>
  );
};

// S12 54.5–61.6
export const C12: React.FC<P> = ({ s }) => {
  const k = s > 56.3 ? easeOut((s - 56.3) / 0.45) : 0;
  const rows: [string, string, string][] = [['رضا ر.', '۱۲:۰۰', 'دکتر محمدی'], ['سارا ک.', '۱۲:۳۰', 'دکتر رحیمی'], ['امیر م.', '۱۳:۱۵', 'دکتر محمدی']];
  const Stat = ({ x, l, v, a, accent }: { x: number; l: string; v: number; a: number; accent?: boolean }) => s > a ? (
    <div style={{ position: 'absolute', right: x, top: 116, width: 180, height: 150, borderRadius: 12, border: `2px solid ${BORDER}`, background: '#FBF6EC', transform: `scale(${pop(s, a)})` }}>
      <div style={{ position: 'absolute', right: 18, top: 16, fontSize: 18, fontWeight: 800 }}>{l}</div>
      <div style={{ position: 'absolute', right: 18, top: 52, fontFamily: NUM, fontSize: 64, fontWeight: 900, color: accent ? AT : INK }}>{fa(K(s, [[a, 0], [a + 0.6, v]], easeOut))}</div>
    </div>
  ) : null;
  return (
    <Abs>
      <Title l1="گزارش" l2="روزانه" s={s} a={54.5} />
      {k > 0 && (
        <Box x={40} y={lerp(310, 296, k)} w={640} h={596} k={0.9 + 0.1 * k}>
          <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 84, background: A, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 30px' }}>
            <div style={{ fontSize: 28, fontWeight: 900 }}>گزارش روزانه</div><div style={{ fontSize: 17, fontWeight: 700 }}>کلینیک شهر · ۸:۰۰ صبح</div>
          </div>
          <Stat x={30} l="ثبت‌شده" v={42} a={57.9} accent />
          <Stat x={226} l="لغوشده" v={3} a={58.6} />
          <Stat x={422} l="پیش‌رو" v={18} a={59.9} accent />
          {s > 60.1 && <div style={{ position: 'absolute', right: 30, top: 290, fontSize: 15, fontWeight: 800, color: MUTE }}>بیمارهای بعدی</div>}
          {rows.map(([n, t, d], i) => s > 60.2 + i * 0.2 && (
            <div key={i} style={{ position: 'absolute', left: 30, right: 30, top: 330 + i * 80, height: 64, borderRadius: 10, border: `2px solid ${BORDER}`, display: 'flex', alignItems: 'center', padding: '0 20px', fontSize: 20, fontWeight: 800, opacity: on(s, 60.2 + i * 0.2, 0.2) }}>
              <span style={{ width: 170 }}>{n}</span><span style={{ width: 160, color: AT }}>{t}</span><span>{d}</span>
            </div>
          ))}
        </Box>
      )}
    </Abs>
  );
};

// S13 61.6–66.9
export const C13: React.FC<P> = ({ s }) => {
  const m = easeInOut(clamp((s - 62.9) / 0.5));
  const pct = K(s, [[62.9, 100], [63.8, 45], [64.6, 20]], easeOut);
  const x = lerp(26, 60, m), y = lerp(300, 314, m), w = lerp(668, 600, m), h = lerp(280, 252, m);
  return (
    <Abs>
      <Title l1="کار کمتر،" l2="۱۰۰٪ خودکار" s={s} a={61.6} />
      <Box x={x} y={y} w={w} h={h} k={pop(s, 61.95)}>
        <Guy x={w - 92} y={h - 30} h={196} col={A} />
        <div style={{ position: 'absolute', right: 180, top: 46, fontSize: 15, fontWeight: 800, color: MUTE }}>حجم کار منشی</div>
        <div style={{ position: 'absolute', right: 180, top: 76, fontFamily: NUM, fontSize: 78, fontWeight: 900, color: AT, lineHeight: 1.1 }}>{fa(pct)}٪</div>
        <div style={{ position: 'absolute', right: 180, left: 40, top: 196, height: 14, borderRadius: 7, background: '#F1E8D6' }}><div style={{ position: 'absolute', right: 0, width: `${pct}%`, height: '100%', borderRadius: 7, background: A }} /></div>
      </Box>
      {['نوبت‌دهی', 'یادآوری', 'گزارش'].map((t, i) => s > 64.9 + i * 0.12 && (
        <Box key={i} x={466 - i * 200} y={600} w={186} h={110} k={pop(s, 64.9 + i * 0.12)}>
          <div style={{ position: 'absolute', left: '50%', top: 14, transform: 'translateX(-50%)', width: 38, height: 38, borderRadius: 19, background: A, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: 22 }}>✓</div>
          <div style={{ position: 'absolute', bottom: 14, left: 0, right: 0, textAlign: 'center', fontSize: 19, fontWeight: 800 }}>{t}</div>
        </Box>
      ))}
      {s > 65.5 && <div style={{ position: 'absolute', left: 160, top: 734, padding: '6px 26px 10px', border: `4px solid ${AT}`, borderRadius: 12, color: AT, fontFamily: FONT, fontWeight: 900, fontSize: 40, transform: `rotate(-5deg) scale(${lerp(1.6, 1, easeOut((s - 65.5) / 0.25))})`, opacity: on(s, 65.5, 0.15), direction: 'rtl' }}>خودکار شد</div>}
    </Abs>
  );
};

// S14 66.9–end
export const C14: React.FC<P> = ({ s }) => {
  const chain = ['واتس‌اپ', 'هوش', 'تقویم', 'یادآوری', 'گزارش'];
  const txt = s > 69.3 ? typed('نوبت', s, 69.3, 8) : '';
  return (
    <Abs>
      <Title l1="کامنت بذار" l2="«نوبت»" s={s} a={66.9} />
      <div style={{ position: 'absolute', left: 60, right: 60, top: 389, height: 4, background: INK, transform: `scaleX(${clamp((s - 67.7) / 0.6)})`, transformOrigin: '100% 50%' }} />
      {chain.map((t, i) => s > 67.7 + i * 0.12 && (
        <div key={i} style={{ position: 'absolute', left: 608 - i * 125 - 57, top: 333, width: 114, height: 114, borderRadius: 16, background: i % 2 ? CARD : A, border: `4px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 18, transform: `scale(${pop(s, 67.7 + i * 0.12)})` }}>{i === 0 ? <WaIcon size={56} /> : t}</div>
      ))}
      {s > 68.3 && <Pill x={360} y={486} dark size={16} text="سیستم کامل · آماده‌ی استفاده" k={pop(s, 68.3)} />}
      {s > 69.8 && <Pill x={360} y={530} text={<><span style={{ width: 24, height: 24, borderRadius: 7, background: 'linear-gradient(45deg,#F9A825,#E91E63,#7B1FA2)', display: 'inline-block' }} />کامنت زیر همین ریل</>} size={15} k={pop(s, 69.8)} />}
      {s > 68.6 && (
        <Box x={10} y={564} w={700} h={150} k={pop(s, 68.6)}>
          <div style={{ position: 'absolute', right: 26, top: 44, width: 60, height: 60, borderRadius: 30, border: `2px solid ${BORDER}`, overflow: 'hidden', background: '#FBF6EC' }}><Guy x={30} y={66} h={56} col={A} /></div>
          <div style={{ position: 'absolute', right: 106, left: 120, top: 40, height: 70, borderRadius: 35, border: `2px solid ${BORDER}`, display: 'flex', alignItems: 'center', padding: '0 24px', fontSize: 26, fontWeight: 800, color: txt ? AT : MUTE }}>{txt || 'یه کامنت بنویس…'}</div>
          <div style={{ position: 'absolute', left: 26, top: 40, width: 72, height: 72, borderRadius: 36, background: A, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30, transform: 'scaleX(-1)' }}>➤</div>
        </Box>
      )}
      {s > 70.6 && (
        <Box x={134} y={740} w={450} h={130} k={pop(s, 70.6)}>
          <div style={{ position: 'absolute', right: 26, top: 22, fontSize: 13, fontWeight: 800, color: MUTE }}>دایرکت</div>
          <div style={{ position: 'absolute', right: 26, top: 54, fontSize: 24, fontWeight: 900 }}>جزئیاتش رو <span style={{ color: AT }}>برات دایرکت کردم!</span></div>
        </Box>
      )}
    </Abs>
  );
};

export const _u = { BG, FONT, GREYP };
