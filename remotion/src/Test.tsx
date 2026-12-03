import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
export const Test = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: '#0D0B08', justifyContent: 'center', alignItems: 'center' }}>
      <div style={{ color: '#F2B33D', fontSize: 120, fontWeight: 900, direction: 'rtl', opacity: interpolate(f, [0, 20], [0, 1]) }}>میتیک</div>
    </AbsoluteFill>
  );
};
