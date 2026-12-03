// Shared motion helpers for Mitic 2D reels.
export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const easeInOut = (x: number) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
export const easeOut = (x: number) => 1 - Math.pow(1 - clamp(x), 3);
export const backOut = (x: number) => { x = clamp(x); const c = 1.7; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const fa = (n: number, digits = 0) => Number(n.toFixed(digits)).toLocaleString('fa-IR');

/** Keyframes: [[time, value], ...] sorted by time; eased between neighbours. */
export function kf(t: number, keys: [number, number][], ease = easeInOut, dur?: number): number {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) {
    const [t0, v0] = keys[i], [t1, v1] = keys[i + 1];
    if (t < t1) {
      const span = dur ? Math.min(dur, t1 - t0) : t1 - t0;
      return lerp(v0, v1, ease((t - t0) / span));
    }
  }
  return keys[keys.length - 1][1];
}
/** Step value that changes at given times. */
export function step<T>(t: number, keys: [number, T][]): T {
  let v = keys[0][1];
  for (const [k, val] of keys) if (t >= k) v = val;
  return v;
}
/** 0→1 appear progress with pop. */
export const pop = (t: number, at: number, d = 0.35) => backOut((t - at) / d);
export const fadeIn = (t: number, at: number, d = 0.3) => clamp((t - at) / d);
