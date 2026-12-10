// usage: node stills.mjs <outdir> <scale> <comp> t1 t2 ...   (times in seconds of that comp)
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition, openBrowser } from '@remotion/renderer';
import fs from 'fs';
const [outdir, scale, comp, ...ts] = process.argv.slice(2);
const exe = process.env.CHR;
const serveUrl = process.env.BUNDLE || await bundle({ entryPoint: './src/index.ts' });
const browser = await openBrowser('chrome', { browserExecutable: exe, chromiumOptions: { gl: process.env.GL || 'swangle' } });
const composition = await selectComposition({ serveUrl, id: comp, puppeteerInstance: browser, browserExecutable: exe });
for (const t of ts) {
  const frame = Math.min(composition.durationInFrames - 1, Math.round(parseFloat(t) * 30));
  await renderStill({ composition, serveUrl, chromiumOptions: { gl: process.env.GL || 'swangle' }, output: `${outdir}/o_${t}.png`, frame, scale: parseFloat(scale), puppeteerInstance: browser, browserExecutable: exe });
}
await browser.close({ silent: true });
console.log('done', ts.length);
