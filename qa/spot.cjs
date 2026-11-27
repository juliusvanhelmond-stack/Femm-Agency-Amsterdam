// Viewport screenshots of the Backstage-to-spotlight scene at several scroll positions.
const { chromium } = require('playwright');
(async () => {
  const [w, out] = [+(process.argv[2] || 1440), process.argv[3] || 'qa/spot'];
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: w, height: w < 800 ? 812 : 900 } });
  await p.goto('http://localhost:4174/', { waitUntil: 'networkidle' });
  const top = await p.evaluate(() => document.querySelector('#spot-title').closest('section').getBoundingClientRect().top + scrollY);
  const h = await p.evaluate(() => document.querySelector('#spot-title').closest('section').offsetHeight - innerHeight);
  for (const f of [0, 0.25, 0.5, 0.75, 1]) {
    await p.evaluate(y => scrollTo(0, y), top + h * f); await p.waitForTimeout(700);
    await p.screenshot({ path: `${out}-${w}-${Math.round(f * 100)}.png` });
  }
  await b.close();
})();
