import { Composition } from 'remotion';
import { Reel10, R10Src, REEL10_DURATION, SRC10 } from './reel10/Reel10';
import { Test } from './Test';
import { Reel04, REEL04_DURATION } from './reel04/Reel04';
import { Reel06, R06Src, REEL06_DURATION, SRC_DURATION } from './reel06/Reel06';
import { Reel08, R08Src, REEL08_DURATION, SRC8 } from './reel08/Reel08';
import { Reel09, R09Src, REEL09_DURATION, SRC9 } from './reel09/Reel09';
import { Reel07, R07Src, REEL07_DURATION, SRC7 } from './reel07/Reel07';
export const Root = () => (
  <>
    <Composition id="Test" component={Test} durationInFrames={60} fps={30} width={1080} height={1920} />
    <Composition id="Reel04" component={Reel04} durationInFrames={Math.round(REEL04_DURATION * 30)} fps={30} width={1080} height={1920} />
    <Composition id="Reel06" component={Reel06} durationInFrames={Math.round(REEL06_DURATION * 30)} fps={30} width={1080} height={1920} />
    <Composition id="R06Src" component={R06Src} durationInFrames={Math.round(SRC_DURATION * 30)} fps={30} width={1080} height={1920} />
    <Composition id="Reel07" component={Reel07} durationInFrames={Math.round(REEL07_DURATION * 30)} fps={30} width={1080} height={1920} />
    <Composition id="R07Src" component={R07Src} durationInFrames={Math.round(SRC7 * 30)} fps={30} width={1080} height={1920} />
    <Composition id="Reel08" component={Reel08} durationInFrames={Math.round(REEL08_DURATION * 30)} fps={30} width={1080} height={1920} />
    <Composition id="R08Src" component={R08Src} durationInFrames={Math.round(SRC8 * 30)} fps={30} width={1080} height={1920} />
    <Composition id="Reel09" component={Reel09} durationInFrames={Math.round(REEL09_DURATION * 30)} fps={30} width={1080} height={1920} />
    <Composition id="R09Src" component={R09Src} durationInFrames={Math.round(SRC9 * 30)} fps={30} width={1080} height={1920} />
    <Composition id="Reel10" component={Reel10} durationInFrames={Math.round(REEL10_DURATION * 30)} fps={30} width={1080} height={1920} />
    <Composition id="R10Src" component={R10Src} durationInFrames={Math.round(SRC10 * 30)} fps={30} width={1080} height={1920} />
  </>
);
