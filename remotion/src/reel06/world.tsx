// World (non-phone) shots. s = source time (seconds). Coordinates = source px (720x1280).
import React from 'react';
import { clamp, easeInOut, easeOut, lerp, fa } from '../lib/anim';
import { Abs, Backdrop, BG, FONT, G, GL, Ground, K, Label, NUM, Person, QR, QRCard, Shop, Table, W, glowG, glowW, off, on, INK } from './kit';

const walkBob = (s: number) => Math.abs(Math.sin(s * 9)) * 4;

// ---------- S1: 0 – 3.55  hook ----------
export const S1: React.FC<{ s: number }> = ({ s }) => {
  const draw = K(s, [[0.15, 0.02], [0.6, 1]]);
  const zoom = K(s, [[0, 0.92], [1.2, 1], [3.6, 1.03]]);
  const people = on(s, 0.7, 0.35);
  const grey = s < 1.05 ? 'rgba(200,200,200,1)' : W;
  const cheer = K(s, [[2.85, 0], [3.1, 1]]);
  const n = Math.round(K(s, [[1.95, 0], [3.0, 2000]], easeOut));
  const fade = off(s, 3.55, 0.3);
  return (
    <Abs x={0} y={0} w={720} h={1280} style={{ opacity: fade }}>
      <Backdrop gx={360} gy={700} gr={330} ga={0.16} />
      <div style={{ position: 'absolute', left: 60, top: 760, width: 600, height: 460, borderRadius: '50%', background: 'radial-gradient(ellipse, rgba(242,179,61,.32), rgba(242,179,61,0) 68%)', opacity: on(s, 1.7, 0.4) }} />
      <div style={{ position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: '360px 700px' }}>
        <Ground x1={10} x2={710} y={779} />
        <Shop x={139} y={459} w={440} draw={draw} />
        <Person x={112} y={779} h={232} o={people} col={grey} arms={[lerp(0, 150, cheer), lerp(0, 150, cheer)]} />
        <Person x={621} y={779} h={232} o={people} col={grey} arms={[0, s > 1.6 ? 70 : 0]} />
        {s > 1.55 && (
          <div style={{ position: 'absolute', left: 548, top: 518, width: 30, height: 30, borderRadius: 15, border: `2px solid ${W}`, background: BG, color: W, fontFamily: NUM, fontWeight: 900, fontSize: 17, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${easeOut((s - 1.55) / 0.3)})`, boxShadow: '0 0 10px rgba(255,240,210,.8)' }}>ت</div>
        )}
      </div>
      {s > 1.93 && (
        <>
          <div style={{ position: 'absolute', top: 888, left: 0, right: 0, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 18, color: 'rgba(255,255,255,.75)', direction: 'rtl', opacity: on(s, 1.93, 0.2) }}>مشتری‌های برگشته</div>
          <div style={{ position: 'absolute', top: 915, left: 0, right: 0, textAlign: 'center', fontFamily: NUM, fontWeight: 900, fontSize: 118, lineHeight: 1.1, color: W, opacity: on(s, 1.93, 0.2), textShadow: '0 0 24px rgba(255,236,200,.75), 0 0 60px rgba(242,179,61,.5)' }}>{fa(n)}</div>
        </>
      )}
      <Label text="سیستم اتوماسیون رستوران" s={s} a={0.45} b={3.4} y={333} />
    </Abs>
  );
};

// ---------- S2–S6: 3.55 – 11.25  the problem (one continuous world) ----------
export const S2to6: React.FC<{ s: number }> = ({ s }) => {
  const fadeIn = on(s, 3.6, 0.3);
  const fade = off(s, 11.25, 0.3);
  // three guests walk in from the left
  const g = [
    { keys: [[4.45, -60], [5.0, 48], [6.0, 244], [7.0, 432]] as [number, number][], grey: 8.25 },
    { keys: [[5.45, -60], [6.0, 64], [7.0, 245], [8.2, 311]] as [number, number][], grey: 7.75 },
  ];
  const disappear = (i: number) => clamp((s - g[i].grey) / 0.4);
  return (
    <Abs x={0} y={0} w={720} h={1280} style={{ opacity: Math.min(fadeIn, fade) }}>
      <Backdrop gx={360} gy={330} gr={230} ga={0.28} />
      <Ground x1={0} x2={688} y={808} />
      <Shop x={395} y={592} w={288} />
      {g.map((p, i) => {
        if (s < p.keys[0][0]) return null;
        const x = K(s, p.keys, (v) => v);
        const moving = s < p.keys[p.keys.length - 1][0];
        const d = disappear(i);
        return <Person key={i} x={x} y={808 - (moving ? walkBob(s) : 0)} h={190} col={d > 0 ? `rgb(${255 - 170 * d},${255 - 170 * d},${255 - 170 * d})` : W} glow={d < 0.5} o={1 - clamp((s - (p.grey + 0.55)) / 0.4)} arms={[0, i === 0 && s > 6.6 && s < 7.9 ? 55 : 0]} />;
      })}
      {/* coin paid at the door */}
      {s > 6.6 && s < 7.9 && (
        <div style={{ position: 'absolute', left: 440, top: lerp(620, 590, easeOut((s - 6.6) / 0.4)), width: 30, height: 30, borderRadius: 15, border: `2px solid ${W}`, background: BG, color: W, fontFamily: NUM, fontWeight: 900, fontSize: 17, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: off(s, 7.9, 0.3), boxShadow: '0 0 10px rgba(255,240,210,.8)' }}>ت</div>
      )}
      {/* no follow-up */}
      {s > 9.0 && (
        <>
          <div style={{ position: 'absolute', left: 93, top: 432, width: 179, height: 320, border: '2px dashed rgba(255,255,255,.75)', borderRadius: 10, opacity: on(s, 9.0, 0.3) }}>
            <div style={{ position: 'absolute', top: 92, width: '100%', textAlign: 'center', fontFamily: NUM, fontWeight: 900, fontSize: 120, color: W, lineHeight: 1, textShadow: '0 0 18px rgba(255,236,200,.7)' }}>0</div>
            <div style={{ position: 'absolute', top: 246, width: '100%', textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 13, color: 'rgba(255,255,255,.7)', direction: 'rtl' }}>پیام ارسال‌شده</div>
          </div>
          <div style={{ position: 'absolute', left: 272, top: 682, width: (395 - 272) * clamp((s - 9.2) / 0.5), height: 0, borderTop: '2px dashed rgba(255,255,255,.6)' }} />
          {s > 9.6 && <div style={{ position: 'absolute', left: 282, top: 668, color: W, fontFamily: NUM, fontSize: 26, fontWeight: 900, opacity: on(s, 9.6, 0.2) }}>×</div>}
        </>
      )}
      <Label text="مشکل" s={s} a={3.8} b={5.45} y={340} />
      <Label text="فقط یه بار میاد" s={s} a={5.55} b={6.4} y={340} />
      <Label text="حساب می‌کنه" s={s} a={6.45} b={7.6} y={340} />
      <Label text="و غیب می‌شه" s={s} a={7.65} b={8.95} y={340} />
      <Label text="هیچ پیگیری‌ای. هیچ‌وقت." s={s} a={9.05} b={11.15} y={330} />
    </Abs>
  );
};

// ---------- S7: 11.2 – 12.6 QR assembles ----------
export const S7: React.FC<{ s: number }> = ({ s }) => {
  const assemble = K(s, [[11.3, 0], [11.95, 1]]);
  const zoom = K(s, [[11.3, 1], [12.6, 1.06]]);
  return (
    <Abs x={0} y={0} w={720} h={1280} style={{ opacity: Math.min(on(s, 11.2, 0.2), off(s, 12.6, 0.2)) }}>
      <Backdrop gx={362} gy={672} gr={380} ga={0.3 * assemble} />
      <div style={{ position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: '362px 672px' }}>
        {[360, 245].map((r, i) => (
          <div key={i} style={{ position: 'absolute', left: 362 - r, top: 672 - r, width: r * 2, height: r * 2, borderRadius: '50%', border: `${i ? 2 : 1.5}px solid rgba(242,179,61,${0.55 * assemble})`, boxShadow: `0 0 18px rgba(242,179,61,${0.35 * assemble})` }} />
        ))}
        <QRCard x={194} y={503} size={338} reveal={assemble} />
        {assemble > 0.6 && <div style={{ position: 'absolute', left: 535, top: 488, color: GL, fontSize: 30, opacity: on(s, 11.9, 0.3), filter: glowG(8, 1) }}>✦</div>}
        {assemble > 0.6 && <div style={{ position: 'absolute', left: 160, top: 846, color: W, fontSize: 22, opacity: on(s, 12.0, 0.3) }}>✦</div>}
      </div>
      <Label text="حالا اینو عوض می‌کنیم" s={s} a={11.45} b={12.5} y={333} />
    </Abs>
  );
};

// ---------- S8–S11: 12.6 – 18.45 Mary walks in, notices, scan ----------
export const S8to11: React.FC<{ s: number }> = ({ s }) => {
  const mx = K(s, [[12.7, 57], [13.3, 57], [14.4, 268], [15.0, 280]]);
  const walking = s > 13.3 && s < 14.4;
  const zoomQR = K(s, [[16.42, 0], [16.64, 1]]);
  const qrX = lerp(468, 165, zoomQR), qrY = lerp(584, 480, zoomQR), qrS = lerp(72, 387, zoomQR);
  const scene = 1 - clamp((s - 16.42) / 0.2) * 0.65;
  const flash = clamp((s - 18.2) / 0.25);
  return (
    <Abs x={0} y={0} w={720} h={1280} style={{ opacity: on(s, 12.6, 0.2) }}>
      <Backdrop gx={360} gy={360} gr={240} ga={0.28} />
      <div style={{ opacity: s < 16.64 ? scene : 0 }}>
        <Ground x1={0} x2={720} y={838} />
        <div style={{ position: 'absolute', left: 10, top: 585, width: 108, height: 253, border: `3px solid ${W}`, background: BG, boxShadow: '0 0 10px rgba(255,240,210,.5)' }}>
          <div style={{ position: 'absolute', right: 10, top: 130, width: 8, height: 8, borderRadius: 4, background: W }} />
        </div>
        <Table x={367} y={680} w={274} groundY={838} />
        <Person x={mx} y={838 - (walking ? walkBob(s) : 0)} h={220} bun tag="مریم" arms={[walking ? 18 * Math.sin(s * 9) : 0, s > 14.8 ? 75 : walking ? -18 * Math.sin(s * 9) : 0]} />
        {s > 14.85 && (
          <div style={{ position: 'absolute', left: 340, top: 590, color: G, fontFamily: NUM, fontWeight: 900, fontSize: 40, transform: `scale(${easeOut((s - 14.85) / 0.3)})`, filter: glowG(8, 1) }}>!</div>
        )}
        {s > 14.9 && s < 16.25 && [0, 1].map((i) => {
          const k = ((s - 14.9) * 0.9 + i * 0.5) % 1;
          const r = 50 + k * 70;
          return <div key={i} style={{ position: 'absolute', left: 504 - r, top: 632 - r, width: r * 2, height: r * 2, borderRadius: '50%', border: `2px solid rgba(242,179,61,${0.8 * (1 - k)})` }} />;
        })}
      </div>
      {/* QR stand → big QR */}
      {s < 16.64 ? (
        <QRCard x={qrX} y={qrY} size={qrS} pad={qrS * 0.12} />
      ) : (
        <>
          <Ground x1={0} x2={720} y={832} o={0.6} />
          <QRCard x={165} y={480} size={387} />
          <div style={{ position: 'absolute', top: 884, left: 0, right: 0, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 14, color: 'rgba(255,255,255,.75)', direction: 'rtl' }}>دوربینت رو بگیر سمتش</div>
          {s > 17.6 && [[0, 0], [1, 0], [0, 1], [1, 1]].map(([cx, cy], i) => {
            const k = easeOut((s - 17.6) / 0.3);
            const x = 165 + cx * 387, y = 480 + cy * 387;
            const o = 22 * (1 - k) + 4;
            return <div key={i} style={{ position: 'absolute', left: x - 26 + (cx ? o : -o), top: y - 26 + (cy ? o : -o), width: 52, height: 52, borderTop: cy ? 'none' : `4px solid ${G}`, borderBottom: cy ? `4px solid ${G}` : 'none', borderLeft: cx ? 'none' : `4px solid ${G}`, borderRight: cx ? `4px solid ${G}` : 'none', transform: `translate(${cx ? -26 : 26}px, ${cy ? -26 : 26}px)`, filter: glowG(6, 1) }} />;
          })}
        </>
      )}
      <Label text="مریم وارد می‌شه" s={s} a={12.75} b={14.8} y={360} />
      <Label text="یه کیوآر کد می‌بینه" s={s} a={14.85} b={16.5} y={360} />
      <Label text="برای دیدن منو اسکن کنید" s={s} a={16.55} b={17.55} y={363} />
      <Label text="اسکنش می‌کنه" s={s} a={17.6} b={18.3} y={363} />
      {/* blur-flash transition into phone */}
    </Abs>
  );
};

// ---------- S26: 58.6 – 61.0 she leaves, the system stays ----------
export const S26: React.FC<{ s: number }> = ({ s }) => {
  const cam = K(s, [[58.6, 0], [59.6, 1]]);
  const mx = K(s, [[58.7, 300], [59.5, 331], [60.5, 600]]);
  const arcK = clamp((s - 59.0) / 0.8);
  const sx = 245, sy = 600 - lerp(40, 0, cam);
  const ex = mx - 4, ey = 590;
  const px = (t: number) => lerp(sx, ex, t);
  const py = (t: number) => lerp(sy, ey, t) - Math.sin(Math.PI * t) * 120;
  const pts = Array.from({ length: 40 }, (_, i) => i / 39).filter((t) => t <= arcK);
  return (
    <Abs x={0} y={0} w={720} h={1280} style={{ opacity: Math.min(on(s, 58.6, 0.2), off(s, 61.0, 0.25)) }}>
      <Backdrop gx={360} gy={360} gr={230} ga={0.26} />
      <Ground x1={0} x2={720} y={808} />
      <Shop x={13} y={lerp(560, 595, cam)} w={lerp(270, 288, cam)} />
      <svg style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible', filter: glowG(5, 0.9) }} width={720} height={1280}>
        <polyline points={pts.map((t) => `${px(t)},${py(t)}`).join(' ')} fill="none" stroke={GL} strokeWidth={2.5} />
        {[0.12, 0.5, 0.86].filter((t) => t <= arcK).map((t, i) => <circle key={i} cx={px(t)} cy={py(t)} r={6} fill={W} />)}
      </svg>
      <Person x={mx} y={808 - (s < 60.5 ? walkBob(s) : 0)} h={200} bun tag="مریم" arms={[s > 60.5 ? 40 : 0, s > 60.5 ? 40 : 0]} />
      <Label text="مریم می‌ره. سیستم می‌مونه." s={s} a={58.9} b={60.95} y={341} />
    </Abs>
  );
};

// ---------- S27/S28 countdown row (shared) ----------
export const Countdown: React.FC<{ s: number; y: number; x0?: number; step?: number; hot?: boolean }> = ({ s, y, x0 = 64, step = 81.4, hot }) => (
  <>
    {Array.from({ length: 7 }).map((_, i) => {
      const k = easeOut((s - (61.25 + i * 0.12)) / 0.25);
      return (
        <React.Fragment key={i}>
          {i > 0 && <div style={{ position: 'absolute', left: x0 + (i - 1) * step + 27, top: y - 1, width: (step - 54) * k, height: 2, background: 'rgba(255,255,255,.6)' }} />}
          <div style={{ position: 'absolute', left: x0 + i * step - 27, top: y - 27, width: 54, height: 54, borderRadius: 27, border: `2px solid ${W}`, background: s > 61.9 + i * 0.3 ? W : BG, color: s > 61.9 + i * 0.3 ? BG : W, fontFamily: NUM, fontWeight: 900, fontSize: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${k})`, boxShadow: '0 0 10px rgba(255,240,210,.6)' }}>{fa(7 - i)}</div>
        </React.Fragment>
      );
    })}
    <div style={{ position: 'absolute', left: x0 + 6 * step + 27, top: y - 1, width: (step - 54) * clamp((s - 62.2) / 0.2), height: 2, background: 'rgba(255,255,255,.6)' }} />
    <div style={{ position: 'absolute', left: x0 + 7 * step - 30, top: y - 30, width: 60, height: 60, borderRadius: 30, border: `2px solid ${hot ? G : W}`, background: hot ? 'rgba(242,179,61,.18)' : BG, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, transform: `scale(${easeOut((s - 62.3) / 0.3)})`, boxShadow: hot ? '0 0 18px rgba(242,179,61,.8)' : '0 0 10px rgba(255,240,210,.5)' }}>🎂</div>
    <div style={{ position: 'absolute', left: x0 - 10, top: y + 66, fontFamily: FONT, fontWeight: 700, fontSize: 14, color: 'rgba(255,255,255,.7)', direction: 'rtl', width: 160, textAlign: 'right', transform: 'translateX(-60%)' }}>روز مونده</div>
    <div style={{ position: 'absolute', left: x0 + 7 * step - 60, top: y + 66, width: 120, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 14, color: hot ? G : 'rgba(255,255,255,.7)', direction: 'rtl' }}>تولد</div>
  </>
);

// ---------- S29: 67.1 – 69.85 seven days later ----------
export const S29: React.FC<{ s: number }> = ({ s }) => {
  const day = Math.min(7, 1 + Math.floor(clamp((s - 67.7) / 1.25) * 6.99));
  const showFig = s > 67.65;
  return (
    <Abs x={0} y={0} w={720} h={1280} style={{ opacity: Math.min(on(s, 67.15, 0.2), off(s, 69.85, 0.25)) }}>
      <Backdrop gx={360} gy={430} gr={260} ga={0.22} />
      <Ground x1={0} x2={720} y={899} />
      <Table x={304} y={755} w={269} groundY={899} />
      <QRCard x={400} y={653} size={75} pad={9} />
      {s > 67.6 && (
        <>
          {Array.from({ length: 7 }).map((_, i) => (
            <div key={i} style={{ position: 'absolute', left: 93 + i * 89 - 24, top: 421 - 24, width: 48, height: 48, borderRadius: 24, border: `2px solid ${W}`, background: i < day ? W : BG, color: i < day ? BG : W, fontFamily: NUM, fontWeight: 900, fontSize: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: on(s, 67.6 + i * 0.04, 0.2) }}>{fa(i + 1)}</div>
          ))}
          <div style={{ position: 'absolute', top: 500, left: 0, right: 0, textAlign: 'center', fontFamily: NUM, fontWeight: 900, fontSize: 76, color: W, direction: 'rtl', textShadow: '0 0 20px rgba(255,236,200,.7)' }}>روز {fa(day)}</div>
          {day >= 6 && <div style={{ position: 'absolute', top: 598, left: 0, right: 0, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 15, color: 'rgba(255,255,255,.75)', direction: 'rtl' }}>نه بازدیدی. نه درآمدی.</div>}
        </>
      )}
      {showFig && <Person x={216} y={899} h={210} col="#5b5b5b" glow={false} q o={on(s, 67.65, 0.3)} />}
      <Label text="هفت روز بعد" s={s} a={67.6} b={69.05} y={208} />
      <Label text="هنوز برنگشته" s={s} a={69.1} b={69.8} y={208} />
    </Abs>
  );
};

// ---------- S31–S33: 77.4 – 83.1 reason to visit, redeem, loyalty ----------
export const S31to33: React.FC<{ s: number }> = ({ s }) => {
  const parts: React.ReactNode[] = [];
  if (s < 79.5) {
    const mx = K(s, [[78.8, 435], [79.45, 330]]);
    parts.push(
      <Abs key="a" x={0} y={0} w={720} h={1280} style={{ opacity: Math.min(on(s, 77.45, 0.2), off(s, 79.5, 0.15)) }}>
        <Backdrop gx={360} gy={400} gr={240} ga={0.26} />
        <Ground x1={0} x2={699} y={808} />
        <Shop x={19} y={605} w={280} />
        <Person x={mx} y={808} h={190} bun arms={[s > 78.8 ? 40 : 0, s > 78.8 ? 40 : 0]} />
        <div style={{ position: 'absolute', left: mx - 8 - 16, top: 541, width: 48, height: 48, borderRadius: 24, border: `3px solid ${G}`, boxShadow: '0 0 14px rgba(242,179,61,.9)', opacity: on(s, 77.9, 0.25) }} />
        <div style={{ position: 'absolute', left: mx - 8, top: 488, transform: 'translateX(-50%)', border: `2px solid ${G}`, borderRadius: 14, padding: '2px 12px 4px', color: GL, fontFamily: FONT, fontWeight: 800, fontSize: 13, whiteSpace: 'nowrap', direction: 'rtl', opacity: on(s, 77.9, 0.25), background: BG }}>پیش‌غذای رایگان</div>
        <Label text="یه دلیل دیگه برای برگشتن" s={s} a={77.7} b={79.4} y={352} />
      </Abs>,
    );
  } else if (s < 81.45) {
    const redeemed = s > 80.8;
    parts.push(
      <Abs key="b" x={0} y={0} w={720} h={1280} style={{ opacity: Math.min(on(s, 79.5, 0.2), off(s, 81.45, 0.15)) }}>
        <Backdrop gx={460} gy={560} gr={300} ga={0.26} />
        <Ground x1={13} x2={701} y={899} />
        <Person x={152} y={899} h={210} bun arms={[0, s > 79.9 ? 120 : 30]} />
        <div style={{ position: 'absolute', left: 245, top: 467, width: 435, height: 258, borderRadius: 14, border: `3px solid ${G}`, background: 'rgba(14,12,9,.92)', boxShadow: '0 0 22px rgba(242,179,61,.55)', transform: `scale(${easeOut((s - 79.6) / 0.35)})`, transformOrigin: '0% 100%', direction: 'rtl', fontFamily: FONT }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '26px 30px 0' }}>
            <div style={{ width: 52, height: 52, borderRadius: 26, border: `3px solid ${W}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><div style={{ width: 30, height: 30, borderRadius: 15, border: `2px solid ${W}` }} /></div>
            <div style={{ color: W, fontWeight: 900, fontSize: 30 }}>پیش‌غذای رایگان</div>
          </div>
          <div style={{ margin: '28px 30px 0', borderTop: '2px dashed rgba(255,255,255,.45)' }} />
          <div style={{ textAlign: 'center', marginTop: 26, fontFamily: NUM, fontWeight: 900, fontSize: 38, color: G, letterSpacing: 3, direction: 'ltr' }}>MR-7K2Q</div>
          {redeemed && <div style={{ position: 'absolute', left: '50%', top: 86, transform: `translateX(-50%) scale(${lerp(1.5, 1, easeOut((s - 80.8) / 0.2))})`, background: GL, color: '#3a2a08', fontWeight: 900, fontSize: 22, padding: '3px 34px 5px', borderRadius: 20, opacity: on(s, 80.8, 0.12), boxShadow: '0 0 16px rgba(242,179,61,.8)' }}>استفاده شد</div>}
        </div>
        <Label text="جایزه‌ش رو می‌گیره" s={s} a={79.8} b={81.35} y={240} />
      </Abs>,
    );
  } else {
    const climb = K(s, [[81.7, 0], [82.45, 4]], (x) => x);
    const tops = [951, 856, 761, 663, 645];
    const step = Math.min(4, Math.floor(climb));
    const frac = climb - Math.floor(climb);
    const bx = (i: number) => 36 + i * 84;
    const pts = Math.round(K(s, [[81.6, 120], [82.5, 169]], easeOut));
    const fy = step < 4 ? lerp(tops[step], tops[step + 1], easeInOut(frac)) - Math.sin(frac * Math.PI) * 28 : tops[4];
    const fx = step < 4 ? lerp(bx(step), bx(step + 1), frac) : bx(4);
    parts.push(
      <Abs key="c" x={0} y={0} w={720} h={1280} style={{ opacity: Math.min(on(s, 81.45, 0.15), off(s, 83.1, 0.25)) }}>
        <Backdrop gx={300} gy={700} gr={320} ga={0.24} />
        <div style={{ position: 'absolute', left: 43, top: 330, fontFamily: FONT, fontWeight: 800, fontSize: 18, color: 'rgba(255,255,255,.7)', direction: 'rtl' }}>امتیاز وفاداری</div>
        <div style={{ position: 'absolute', left: 40, top: 362, display: 'flex', alignItems: 'baseline', gap: 14 }}>
          <div style={{ fontFamily: NUM, fontWeight: 900, fontSize: 96, lineHeight: 1, color: s < 81.7 ? 'rgba(255,255,255,.45)' : W, textShadow: '0 0 18px rgba(255,236,200,.6)' }}>{fa(pts)}</div>
          {s > 82.2 && <div style={{ fontFamily: NUM, fontWeight: 900, fontSize: 40, color: G, opacity: on(s, 82.2, 0.2), filter: glowG(6, 0.9) }}>+{fa(50)}</div>}
        </div>
        <Ground x1={0} x2={lerp(375, 697, clamp((s - 82.0) / 0.4))} y={1051} />
        {tops.map((t, i) => {
          const g = i < 3 ? 1 : easeOut((climb - (i - 1.2)) / 0.6);
          const h = (1051 - t) * clamp(g);
          return <div key={i} style={{ position: 'absolute', left: bx(i) - 40, top: 1051 - h, width: 80, height: h, border: `3px solid ${W}`, borderBottom: 'none', background: `rgba(255,255,255,${0.12 + i * 0.05})`, boxShadow: '0 0 12px rgba(255,240,210,.5)', boxSizing: 'border-box' }} />;
        })}
        {s > 82.3 && <div style={{ position: 'absolute', left: 475, top: 493, width: 44, height: 26, border: '2px dashed rgba(255,255,255,.6)', borderRadius: 4 }} />}
        <Person x={fx} y={fy} h={130} bun />
        <Label text="امتیاز وفاداری بالا می‌ره" s={s} a={81.65} b={83.0} x={480} y={213} />
      </Abs>,
    );
  }
  return <>{parts}</>;
};

// ---------- S35–S36: 88.1 – 91.85 share, friend visits ----------
export const S35to36: React.FC<{ s: number }> = ({ s }) => {
  if (s < 89.9) {
    const arcK = clamp((s - 88.85) / 0.65);
    const sx = 182, sy = 590, ex = 560, ey = 590;
    const px = (t: number) => lerp(sx, ex, t);
    const py = (t: number) => lerp(sy, ey, t) - Math.sin(Math.PI * t) * 240;
    const pts = Array.from({ length: 50 }, (_, i) => i / 49).filter((t) => t <= arcK);
    const joined = s > 88.45;
    return (
      <Abs x={0} y={0} w={720} h={1280} style={{ opacity: Math.min(on(s, 88.1, 0.2), off(s, 89.9, 0.15)) }}>
        <Backdrop gx={480} gy={620} gr={300} ga={0.22 + 0.15 * arcK} />
        <Ground x1={0} x2={720} y={835} />
        <Person x={147} y={835} h={200} bun arms={[0, s > 88.6 ? 110 : 0]} />
        <Person x={579} y={835} h={200} cap col={joined ? W : '#6a6a6a'} glow={joined} arms={s > 89.5 ? [140, 140] : [0, 0]} />
        <svg style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible', filter: glowG(6, 0.9) }} width={720} height={1280}>
          <polyline points={pts.map((t) => `${px(t)},${py(t)}`).join(' ')} fill="none" stroke={GL} strokeWidth={3} />
        </svg>
        {s > 88.5 && s < 89.5 && (
          <div style={{ position: 'absolute', left: px(arcK) - 18, top: py(arcK) - 18, width: 36, height: 30, borderRadius: 6, border: `2px solid ${G}`, background: BG, color: GL, fontFamily: 'Arial', fontWeight: 900, fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>%</div>
        )}
        <Label text="مریم پیشنهاد رو می‌فرسته" s={s} a={88.4} b={89.35} y={347} />
        <Label text="یه دوست اضافه می‌شه" s={s} a={89.45} b={89.85} y={350} size={13} />
      </Abs>
    );
  }
  const fx = K(s, [[90.25, -60], [90.6, 0], [91.05, 381]]);
  return (
    <Abs x={0} y={0} w={720} h={1280} style={{ opacity: Math.min(on(s, 89.9, 0.15), off(s, 91.85, 0.15)) }}>
      <Backdrop gx={360} gy={344} gr={230} ga={0.26} />
      <Ground x1={0} x2={720} y={835} />
      <Shop x={347} y={581} w={341} />
      <Person x={fx} y={835 - (s < 91.05 ? walkBob(s) : 0)} h={200} cap arms={s > 91.05 ? [60, 60] : [0, 0]} />
      {s > 91.45 && <QRCard x={461} y={405} size={94} pad={11} o={on(s, 91.45, 0.15)} />}
      <Label text="دوستش میاد" s={s} a={90.05} b={91.35} y={344} />
      <Label text="یه مشتری جدید" s={s} a={91.4} b={91.85} y={344} />
    </Abs>
  );
};

// ---------- S37: 91.85 – 95.25 the same automated journey ----------
const CYC = ['اسکن', 'پیشنهاد', 'منوی هوشمند', 'نظر', 'یادآوری', 'جایزه', 'معرفی'];
export const S37: React.FC<{ s: number }> = ({ s }) => {
  const cx = 360, cy = 720, R = 196;
  const prog = K(s, [[92.2, 0], [94.9, 7]], (x) => x);
  const ang = (i: number) => -Math.PI / 2 + (i / 7) * Math.PI * 2;
  const a = ang(prog);
  return (
    <Abs x={0} y={0} w={720} h={1280} style={{ opacity: Math.min(on(s, 91.85, 0.2), off(s, 95.25, 0.25)) }}>
      <Backdrop gx={360} gy={720} gr={330} ga={0.22} />
      <svg style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }} width={720} height={1280}>
        <circle cx={cx} cy={cy} r={R} fill="none" stroke="rgba(255,255,255,.35)" strokeWidth={2} />
        <circle cx={cx} cy={cy} r={R} fill="none" stroke={G} strokeWidth={3} strokeDasharray={`${(2 * Math.PI * R * prog) / 7} 9999`} transform={`rotate(-90 ${cx} ${cy})`} style={{ filter: glowG(6, 1) }} />
      </svg>
      {CYC.map((t, i) => {
        const x = cx + R * Math.cos(ang(i)), y = cy + R * Math.sin(ang(i));
        const lit = prog >= i;
        const lx = cx + (R + (i === 0 ? 0 : 58)) * Math.cos(ang(i)), ly = cy + (R + (i === 0 ? 50 : 6)) * Math.sin(ang(i));
        return (
          <React.Fragment key={i}>
            <div style={{ position: 'absolute', left: x - 31, top: y - 31, width: 62, height: 62, borderRadius: 31, border: `2.5px solid ${lit ? W : 'rgba(255,255,255,.55)'}`, background: BG, color: lit ? W : 'rgba(255,255,255,.6)', fontFamily: NUM, fontWeight: 900, fontSize: 26, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: lit ? '0 0 12px rgba(255,240,210,.7)' : 'none', transform: `scale(${easeOut((s - (91.95 + i * 0.05)) / 0.3)})` }}>{fa(i + 1)}</div>
            <div style={{ position: 'absolute', left: lx - 70, top: ly - 12 + (i === 0 ? -42 : 0), width: 140, textAlign: Math.cos(ang(i)) > 0.2 ? 'left' : Math.cos(ang(i)) < -0.2 ? 'right' : 'center', transform: `translateX(${Math.cos(ang(i)) > 0.2 ? 75 : Math.cos(ang(i)) < -0.2 ? -75 : 0}px)`, fontFamily: FONT, fontWeight: 800, fontSize: 15, color: lit ? W : 'rgba(255,255,255,.6)', direction: 'rtl', whiteSpace: 'nowrap' }}>{t}</div>
          </React.Fragment>
        );
      })}
      <div style={{ position: 'absolute', left: cx + R * Math.cos(a) + 12, top: cy + R * Math.sin(a) - 54 }}>
        <Person x={0} y={44} h={44} cap />
      </div>
      <div style={{ position: 'absolute', top: cy - 42, left: 0, right: 0, textAlign: 'center', fontFamily: FONT, direction: 'rtl' }}>
        <div style={{ fontSize: 16, color: 'rgba(255,255,255,.7)', fontWeight: 700 }}>جدید</div>
        <div style={{ fontSize: 34, color: W, fontWeight: 900, lineHeight: 1.2 }}>مشتری</div>
      </div>
      <Label text="همون مسیر خودکار" s={s} a={91.95} b={95.15} y={237} />
    </Abs>
  );
};

// ---------- S38–S40: 95.25 – end, one scan → network ----------
const NODES: [number, number, number, number][] = (() => {
  // [angle deg, radius, appear time, parent index (-1 = centre)]
  const out: [number, number, number, number][] = [];
  const inner = [-75, -10, 50, 115, 170, 235];
  inner.forEach((a, i) => out.push([a, 150, 96.45 + i * 0.2, -1]));
  const mid = [-95, -45, 5, 40, 85, 140, 195, 260];
  mid.forEach((a, i) => out.push([a, 262, 97.6 + i * 0.13, Math.round(((a + 360) % 360) / 60) % 6]));
  const outer = [-60, -20, 25, 70, 110, 160, 215, 300];
  outer.forEach((a, i) => out.push([a, 345, 98.6 + i * 0.12, 6 + i]));
  return out;
})();
export const S38to40: React.FC<{ s: number; endText?: boolean }> = ({ s }) => {
  const cx = 360, cy = 709;
  const grow = K(s, [[95.4, 0.35], [96.4, 1]]);
  const qs = lerp(80, 160, grow);
  return (
    <Abs x={0} y={0} w={720} h={1280} style={{ opacity: on(s, 95.3, 0.2) }}>
      <Backdrop gx={cx} gy={cy} gr={460} ga={0.18 + 0.22 * clamp((s - 96.3) / 2.5)} />
      {s > 96.2 && [90, 245, 375].map((r, i) => (
        <div key={i} style={{ position: 'absolute', left: cx - r, top: cy - r, width: r * 2, height: r * 2, borderRadius: '50%', border: `2px solid rgba(242,179,61,${0.6 - i * 0.12})`, boxShadow: `0 0 14px rgba(242,179,61,${0.3 - i * 0.07})`, transform: `scale(${easeOut((s - 96.2 - i * 0.12) / 0.5)})` }} />
      ))}
      <svg style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }} width={720} height={1280}>
        {NODES.map(([a, r, t], i) => {
          if (s < t) return null;
          const k = easeOut((s - t) / 0.4);
          const x = cx + r * k * Math.cos((a * Math.PI) / 180), y = cy + r * k * Math.sin((a * Math.PI) / 180);
          const par = NODES[i][3];
          const pa = par < 0 ? [cx, cy] : [cx + NODES[par][1] * Math.cos((NODES[par][0] * Math.PI) / 180), cy + NODES[par][1] * Math.sin((NODES[par][0] * Math.PI) / 180)];
          return <line key={i} x1={pa[0]} y1={pa[1]} x2={x} y2={y} stroke={GL} strokeOpacity={0.7} strokeWidth={2} />;
        })}
      </svg>
      {NODES.map(([a, r, t], i) => {
        if (s < t) return null;
        const k = easeOut((s - t) / 0.4);
        const x = cx + r * k * Math.cos((a * Math.PI) / 180), y = cy + r * k * Math.sin((a * Math.PI) / 180);
        return (
          <div key={i} style={{ position: 'absolute', left: x - 24, top: y - 24, width: 48, height: 48, borderRadius: 24, border: i < 14 ? `2.5px solid ${W}` : 'none', background: BG, overflow: 'hidden', boxShadow: i < 14 ? '0 0 10px rgba(255,240,210,.6)' : 'none' }}>
            <Person x={24} y={46} h={38} glow={false} cap={i % 3 === 1} bun={i % 3 === 0} />
          </div>
        );
      })}
      <QRCard x={cx - qs / 2} y={cy - qs / 2} size={qs} pad={qs * 0.12} />
      {s > 98.75 && (
        <div style={{ position: 'absolute', top: 1090, left: 0, right: 0, textAlign: 'center', direction: 'rtl', fontFamily: FONT, opacity: on(s, 98.75, 0.6) }}>
          <div style={{ fontSize: 66, fontWeight: 900, color: W, textShadow: '0 0 20px rgba(255,236,200,.7)' }}>یه اسکن.</div>
          <div style={{ fontSize: 24, fontWeight: 800, color: G, marginTop: 2 }}>یه مشتری همیشگی.</div>
        </div>
      )}
      <Label text="یه اسکن" s={s} a={95.55} b={96.25} y={203} />
      <Label text="یه رابطه‌ی همیشگی" s={s} a={96.3} b={98.65} y={200} />
      <Label text="برگشتن دوباره و معرفی" s={s} a={98.7} b={200} y={200} />
    </Abs>
  );
};

export { INK };
