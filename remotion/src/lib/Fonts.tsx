import { useEffect, useState } from 'react';
import { continueRender, delayRender, staticFile } from 'remotion';

/** Loads Estedad + Vazirmatn from public/ before the first frame renders. */
export const useMiticFonts = () => {
  const [handle] = useState(() => delayRender('fonts'));
  useEffect(() => {
    const faces = [
      new FontFace('Estedad', `url(${staticFile('EstedadVF.ttf')})`, { weight: '100 900' }),
      new FontFace('Vazirmatn', `url(${staticFile('Vazirmatn-VF.woff2')})`, { weight: '100 900' }),
    ];
    Promise.all(faces.map((f) => f.load().then((l) => document.fonts.add(l))))
      .then(() => continueRender(handle))
      .catch(() => continueRender(handle));
  }, [handle]);
};
