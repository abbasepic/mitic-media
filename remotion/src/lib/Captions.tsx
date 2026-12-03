import React from 'react';
import { backOut, clamp } from './anim';

export type Word = { w: string; t0: number; t1: number };

/** One big word at a time, like eqtisadak / many viral explainers. */
export const WordCaption: React.FC<{ t: number; words: Word[]; y?: number; size?: number; gold?: string[] }> = ({ t, words, y = 1330, size = 104, gold = [] }) => {
  const cur = words.find((w) => t >= w.t0 && t < w.t1 + 0.08);
  if (!cur) return null;
  const k = backOut((t - cur.t0) / 0.14);
  const clean = cur.w.replace(/[.،؛:!؟?…]+$/u, '');
  const isGold = gold.some((g) => clean.includes(g));
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center', direction: 'rtl' }}>
      <span style={{
        display: 'inline-block', fontFamily: 'Estedad', fontWeight: 900, fontSize: size, lineHeight: 1.2,
        color: isGold ? '#FFD25A' : '#fff', transform: `scale(${0.75 + 0.25 * k})`, opacity: clamp(k * 1.5),
        WebkitTextStroke: '10px #1b1712', paintOrder: 'stroke fill', textShadow: '0 8px 0 rgba(0,0,0,.35)',
      }}>{clean}</span>
    </div>
  );
};
