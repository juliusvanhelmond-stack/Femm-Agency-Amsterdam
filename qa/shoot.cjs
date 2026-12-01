// QA: full-page screenshots per route and width, console errors, failed requests, horizontal overflow, broken images.
const { chromium } = require('playwright');
const fs = require('fs');
const base = process.env.BASE || 'http://localhost:4174';
const out = process.argv[2] || 'qa/shots';
const routes = (process.env.ROUTES || '/,/diensten,/diensten/bruiloften,/diensten/marketing,/projecten,/projecten/bruiloft-olofs-kapel-scheepvaartmuseum,/projecten/jubileum-miss-elegance,/over-femm,/contact,/beeldverantwoording,/bestaat-niet').split(',');
const widths = (process.env.WIDTHS || '375,768,1280,1440').split(',').map(Number);
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  const report = [];
  for (const w of widths) {
    const ctx = await b.newContext({ viewport: { width: w, height: w < 800 ? 812 : 900 }, deviceScaleFactor: 1, reducedMotion: process.env.REDUCED ? 'reduce' : 'no-preference' });
    for (const r of routes) {
      const p = await ctx.newPage();
      const errs = [], bad = [];
      p.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') errs.push(m.type() + ': ' + m.text()); });
      p.on('pageerror', e => errs.push('pageerror: ' + e.message));
      p.on('requestfailed', q => bad.push(q.url() + ' ' + (q.failure() || {}).errorText));
      p.on('response', s => { if (s.status() >= 400) bad.push(s.status() + ' ' + s.url()); });
      await p.goto(base + r, { waitUntil: 'networkidle' });
      // scroll through to trigger in-view reveals and lazy images
      const H = await p.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y < H; y += 500) { await p.evaluate(yy => window.scrollTo(0, yy), y); await p.waitForTimeout(60); }
      await p.waitForTimeout(900);
      await p.evaluate(() => window.scrollTo(0, 0)); await p.waitForTimeout(500);
      const info = await p.evaluate(() => {
        const sw = document.documentElement.scrollWidth, cw = document.documentElement.clientWidth;
        const wide = [...document.querySelectorAll('body *')].filter(e => { const r = e.getBoundingClientRect(); return r.right > cw + 1 && getComputedStyle(e).position !== 'fixed'; }).slice(0, 5).map(e => e.tagName + '.' + (e.className && e.className.baseVal === undefined ? String(e.className).slice(0, 60) : ''));
        const broken = [...document.images].filter(i => i.complete && i.naturalWidth === 0).map(i => i.currentSrc || i.src);
        const h1 = [...document.querySelectorAll('h1')].length;
        return { overflow: sw > cw, sw, cw, wide, broken, h1, title: document.title };
      });
      const name = `${out}/${w}${r === '/' ? '-home' : r.replace(/\//g, '-')}.png`;
      await p.screenshot({ path: name, fullPage: true });
      report.push({ w, r, ...info, errs, bad: [...new Set(bad)] });
      await p.close();
    }
    await ctx.close();
  }
  await b.close();
  for (const x of report) {
    const flags = [];
    if (x.overflow) flags.push(`OVERFLOW ${x.sw}>${x.cw} ${x.wide.join(' | ')}`);
    if (x.broken.length) flags.push('BROKEN ' + x.broken.join(', '));
    if (x.errs.length) flags.push('CONSOLE ' + x.errs.join(' || '));
    if (x.bad.length) flags.push('NET ' + x.bad.join(', '));
    if (x.h1 !== 1) flags.push('H1 count ' + x.h1);
    console.log(`${x.w} ${x.r} :: ${x.title} :: ${flags.length ? flags.join(' ;; ') : 'ok'}`);
  }
})();
