// Renderiza cena.html quadro a quadro e monta o MP4 (1080x1920, 30 fps, H.264 CRF 20).
// Uso: node render.js <saida.mp4>        |  node render.js --previa <pasta> t1 t2 ...
// Defina HORIZONTAL=1 para gerar em 1920x1080.
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path');

(async () => {
  const browser = await chromium.launch();
  const h = process.env.HORIZONTAL === '1';
  const page = await browser.newPage({ viewport: h ? { width: 1920, height: 1080 } : { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  await page.goto('file://' + path.join(__dirname, 'cena.html') + (h ? '#h' : ''));
  await page.evaluate(() => document.fonts.ready);

  if (process.argv[2] === '--previa') {
    const dir = process.argv[3];
    for (const t of process.argv.slice(4)) {
      await page.evaluate(x => render(x), +t);
      await page.screenshot({ path: path.join(dir, `previa_${t}.png`) });
    }
    await browser.close();
    return;
  }

  const saida = process.argv[2] || 'cobranca-indevida.mp4';
  const fps = 30;
  const dur = await page.evaluate(() => DUR);
  const ff = spawn('ffmpeg', ['-y', '-f', 'image2pipe', '-framerate', String(fps), '-i', '-',
    '-c:v', 'libx264', '-crf', '20', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', saida],
    { stdio: ['pipe', 'inherit', 'inherit'] });
  const total = Math.round(dur * fps);
  for (let f = 0; f < total; f++) {
    await page.evaluate(x => render(x), f / fps);
    const buf = await page.screenshot({ type: 'jpeg', quality: 92 });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
  }
  ff.stdin.end();
  await new Promise(r => ff.on('close', r));
  await browser.close();
  console.log('ok:', saida, total, 'quadros');
})();
