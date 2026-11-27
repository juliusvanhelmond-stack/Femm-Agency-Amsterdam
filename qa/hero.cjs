const { chromium } = require('playwright');
(async () => {
  const w = +(process.argv[2] || 1440), out = process.argv[3];
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: w, height: w < 800 ? 812 : 900 } });
  await p.goto('http://localhost:4174/', { waitUntil: 'networkidle' }); await p.waitForTimeout(1800);
  const h = await p.evaluate(() => document.querySelector('#hero-title').closest('section').offsetHeight - innerHeight);
  for (const f of [0, 0.3, 0.6, 1]) { await p.evaluate(y => scrollTo(0, y), h * f); await p.waitForTimeout(500); await p.screenshot({ path: `${out}-${w}-${f * 100}.png` }); }
  await b.close();
})();
