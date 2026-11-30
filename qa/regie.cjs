// Full-page screenshot of a route with the regie ("achter de schermen") view switched on, plus a stability check.
const { chromium } = require('playwright');
(async () => {
  const [w, route, out] = [+process.argv[2], process.argv[3], process.argv[4]];
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: w, height: w < 800 ? 844 : 900 } });
  await p.goto('http://localhost:4174' + route, { waitUntil: 'networkidle' });
  const btn = p.getByRole('button', { name: 'Kijk achter de schermen' }).nth(1);
  await btn.scrollIntoViewIfNeeded();
  const y0 = await p.evaluate(() => scrollY); const h0 = await p.evaluate(() => document.documentElement.scrollHeight);
  const box0 = await btn.boundingBox();
  await btn.click(); await p.waitForTimeout(1200);
  const y1 = await p.evaluate(() => scrollY); const h1 = await p.evaluate(() => document.documentElement.scrollHeight);
  const box1 = await p.getByRole('button', { name: 'Terug naar het moment' }).nth(1).boundingBox();
  console.log(JSON.stringify({ scrollBefore: y0, scrollAfter: y1, heightBefore: h0, heightAfter: h1, buttonMovedPx: Math.round(Math.abs(box1.y - box0.y)), pressed: await p.getByRole('button', { name: 'Terug naar het moment' }).first().getAttribute('aria-pressed'), allSwitched: await p.getByRole('button', { name: 'Kijk achter de schermen' }).count() === 0 }));
  const H = await p.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < H; y += 500) { await p.evaluate(v => scrollTo(0, v), y); await p.waitForTimeout(40); }
  await p.waitForTimeout(800); await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(300);
  await p.screenshot({ path: out, fullPage: true }); await b.close();
})();
