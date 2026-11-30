// Screenshot one section by selector at a given width: node qa/section.cjs <width> <selector> <out.png>
const { chromium } = require('playwright');
(async () => {
  const [w, sel, out] = process.argv.slice(2);
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: +w, height: +w < 800 ? 812 : 900 } });
  await p.goto(process.env.BASE || 'http://localhost:4174/', { waitUntil: 'networkidle' });
  const el = p.locator(sel).first(); await el.scrollIntoViewIfNeeded(); await p.waitForTimeout(1600);
  await el.screenshot({ path: out }); await b.close();
})();
