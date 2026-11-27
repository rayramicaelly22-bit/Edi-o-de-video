// Gera prints de conferência: node scripts/stills.mjs <pasta> <frame1> <frame2> ...
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'node:path';
const [out, ...frames] = process.argv.slice(2);
const browserExecutable = '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell';
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const composition = await selectComposition({serveUrl, id: process.env.COMP || 'EuEtiqueta', browserExecutable});
for (const f of frames) {
  await renderStill({serveUrl, composition, frame: Number(f), output: path.join(out, `f${String(f).padStart(4, '0')}.png`), scale: 0.5, browserExecutable});
  console.log('ok', f);
}
