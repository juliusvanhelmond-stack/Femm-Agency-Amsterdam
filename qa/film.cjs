// "Scroll film": viewport screenshots at regular steps down a page, assembled into contact sheets.
// node qa/film.cjs <width> <route> <outdir> [stepInViewports=0.75]
const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  const [w, route, out, step] = [+process.argv[2], process.argv[3], process.argv[4], +(process.argv[5] || 0.75)];
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch(); const vh = w < 800 ? 844 : 900;
  const p = await b.newPage({ viewport: { width: w, height: vh } });
  await p.goto((process.env.BASE || 'http://localhost:4174') + route, { waitUntil: 'networkidle' });
  await p.waitForTimeout(2200);
  const H = await p.evaluate(() => document.documentElement.scrollHeight);
  let i = 0;
  for (let y = 0; y < H - vh * 0.5; y += Math.round(vh * step)) {
    // scroll in small increments so scroll-linked effects update like a real wheel
    const from = await p.evaluate(() => scrollY);
    for (let k = 1; k <= 6; k++) { await p.evaluate(v => scrollTo(0, v), from + ((y - from) * k) / 6); await p.waitForTimeout(40); }
    await p.waitForTimeout(650);
    await p.screenshot({ path: `${out}/f${String(i).padStart(3, '0')}.jpg`, type: 'jpeg', quality: 70 });
    i++;
  }
  console.log('frames', i);
  await b.close();
})();
