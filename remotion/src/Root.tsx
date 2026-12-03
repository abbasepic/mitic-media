import { Composition } from 'remotion';
import { Test } from './Test';
import { Reel04, REEL04_DURATION } from './reel04/Reel04';
export const Root = () => (
  <>
    <Composition id="Test" component={Test} durationInFrames={60} fps={30} width={1080} height={1920} />
    <Composition id="Reel04" component={Reel04} durationInFrames={Math.round(REEL04_DURATION * 30)} fps={30} width={1080} height={1920} />
  </>
);
