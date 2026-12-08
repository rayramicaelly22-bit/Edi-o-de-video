// Renderiza cena.html quadro a quadro com a narração (rode antes: python3 audio.py).
// Uso: node render.js <saida.mp4>   |   node render.js --previa <pasta> t1 t2 ...
// HORIZONTAL=1 gera em 1920x1080; sem ele, 1080x1920.
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

(async () => {
  const h = process.env.HORIZONTAL === '1';
  const R = JSON.parse(fs.readFileSync(path.join(__dirname, 'roteiro.json'), 'utf8'));
  const T = JSON.parse(fs.readFileSync(path.join(__dirname, 'out', 'tempos.json'), 'utf8'));
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: h ? { width: 1920, height: 1080 } : { width: 1080, height: 1920 } });
  await page.goto('file://' + path.join(__dirname, 'cena.html') + (h ? '#h' : ''));
  await page.evaluate(([r, t]) => montar(r, t), [R, T]);
  await page.evaluate(() => document.fonts.ready);

  if (process.argv[2] === '--previa') {
    for (const t of process.argv.slice(4)) {
      await page.evaluate(x => render(x), +t);
      await page.screenshot({ path: path.join(process.argv[3], `previa_${t}.png`) });
    }
    return browser.close();
  }

  const saida = process.argv[2];
  const fps = 30, total = Math.round(T.duracao * fps);
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-i', '-',
    '-i', path.join(__dirname, 'out', 'narracao.wav'),
    '-c:v', 'libx264', '-crf', '20', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k',
    '-movflags', '+faststart', saida], { stdio: ['pipe', 'inherit', 'inherit'] });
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
