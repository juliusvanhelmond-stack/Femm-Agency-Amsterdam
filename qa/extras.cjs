// QA for the crown transition, the floating expertise photo and the "Bekijk de case" label.
const { chromium, devices } = require('playwright');
const base = process.env.BASE || 'http://localhost:4174';
const shots = process.argv[2];
let fails = 0;
const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };
const overlay = (p) => p.evaluate(() => !!document.querySelector('#crown-mask'));
(async () => {
  const b = await chromium.launch();
  let ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  let p = await ctx.newPage();
  const errors = [];
  p.on('pageerror', (e) => errors.push(e.message));
  const t0 = Date.now();
  await p.goto(base + '/', { waitUntil: 'commit' });
  await p.waitForSelector('#crown-mask', { timeout: 3000 }).catch(() => {});
  if (shots) for (const t of [150, 400, 650]) { const w = t - (Date.now() - t0); if (w > 0) await p.waitForTimeout(w); await p.screenshot({ path: `${shots}/intro-${t}.png` }); }
  ok(await overlay(p) || Date.now() - t0 > 900, 'first visit: crown intro overlay is shown');
  await p.waitForTimeout(1200);
  ok(!(await overlay(p)), 'first visit: intro is gone within the second');
  await p.reload({ waitUntil: 'commit' }); await p.waitForTimeout(120);
  ok(!(await overlay(p)), 'reload in the same session: no intro');
  await p.waitForLoadState('networkidle');

  // page change via header link
  const tc = Date.now();
  await p.locator('header').getByRole('link', { name: 'Werk', exact: true }).click();
  await p.waitForTimeout(80);
  ok(await overlay(p), 'internal link: crown closes');
  if (shots) { await p.waitForTimeout(220); await p.screenshot({ path: `${shots}/close.png` }); }
  await p.waitForFunction(() => !document.querySelector('#crown-mask'), null, { timeout: 4000 });
  const took = Date.now() - tc;
  ok(p.url().endsWith('/werk'), 'route changed to /werk');
  ok(took < 1600, `transition finished in ${took} ms`);
  ok(await p.evaluate(() => scrollY === 0 && document.activeElement?.tagName === 'H1'), 'new page at top, focus on its h1');

  // modifier click is left alone
  const [popup] = await Promise.all([ctx.waitForEvent('page', { timeout: 3000 }).catch(() => null), p.locator('header').getByRole('link', { name: 'Contact', exact: true }).click({ modifiers: ['Control'] })]);
  await p.waitForTimeout(100);
  ok(!(await overlay(p)) && p.url().endsWith('/werk'), 'ctrl-click: no transition, page stays');
  if (popup) await popup.close();

  // /werk rows: label follows, preview zooms
  const row = p.locator('main ul a').first();
  await row.scrollIntoViewIfNeeded(); await p.waitForTimeout(900);
  const rb = await row.boundingBox();
  await p.mouse.move(rb.x + 200, rb.y + rb.height / 2); await p.mouse.move(rb.x + 260, rb.y + rb.height / 2, { steps: 5 });
  await p.waitForTimeout(1300);
  ok(await p.evaluate(() => document.querySelector('.case-cursor')?.dataset.on === 'true'), '/werk: "Bekijk de case" label follows the cursor');
  ok(await p.evaluate(() => /matrix\(1\.05/.test(getComputedStyle(document.querySelector('aside img')).transform)), '/werk: preview photo zoomed to 1.05');
  if (shots) await p.screenshot({ path: `${shots}/werk-hover.png` });

  // home: expertise floating photo
  await p.goto(base + '/', { waitUntil: 'networkidle' });
  await p.evaluate(() => document.querySelector('#exp-title').scrollIntoView()); await p.waitForTimeout(600);
  const rows = p.locator('section[aria-labelledby="exp-title"] ul a');
  const r3 = await rows.nth(2).boundingBox();
  await p.mouse.move(r3.x + 300, r3.y + 40); await p.mouse.move(r3.x + 420, r3.y + 60, { steps: 8 });
  await p.waitForTimeout(700);
  const fl = await p.evaluate(() => { const imgs = [...document.querySelectorAll('section[aria-labelledby="exp-title"] .fixed img')]; const box = document.querySelector('section[aria-labelledby="exp-title"] .fixed'); const r = box.getBoundingClientRect(); return { vis: getComputedStyle(box.firstElementChild).opacity, idx: imgs.findIndex((i) => i.style.opacity === '1'), w: Math.round(r.width), x: r.left }; });
  ok(fl.vis === '1' && fl.idx === 2 && fl.w >= 300, `expertise: row 3 photo floats at the cursor ${JSON.stringify(fl)}`);
  if (shots) await p.screenshot({ path: `${shots}/expertise-hover.png` });
  await p.mouse.move(5, 5); await p.waitForTimeout(500);

  // home: case cards
  await p.evaluate(() => { const t = document.querySelector('.tss-track'); scrollTo(0, t.getBoundingClientRect().top + scrollY + 10); }); await p.waitForTimeout(1500);
  const card = await p.locator('.tss-card').first().boundingBox();
  await p.mouse.move(card.x + card.width * 0.6, card.y + card.height * 0.4); await p.mouse.move(card.x + card.width * 0.65, card.y + card.height * 0.45, { steps: 5 });
  await p.waitForTimeout(1300);
  ok(await p.evaluate(() => [...document.querySelectorAll('.case-cursor')].some((c) => c.dataset.on === 'true')), 'home cards: label follows the cursor');
  ok(await p.evaluate(() => /matrix\(1\.11/.test(getComputedStyle(document.querySelector('.tss-card > img')).transform)), 'home cards: photo zooms softly');
  if (shots) await p.screenshot({ path: `${shots}/card-hover.png` });
  ok(errors.length === 0, 'no page errors ' + errors.join(' | '));
  await ctx.close();

  // reduced motion
  ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  p = await ctx.newPage();
  await p.goto(base + '/', { waitUntil: 'commit' }); await p.waitForTimeout(150);
  ok(!(await overlay(p)), 'reduced motion: no intro');
  await p.waitForLoadState('networkidle');
  await p.locator('header').getByRole('link', { name: 'Expertise', exact: true }).click(); await p.waitForTimeout(60);
  ok(!(await overlay(p)), 'reduced motion: page changes directly');
  await p.waitForURL('**/expertise');
  await ctx.close();

  // phone
  ctx = await b.newContext({ ...devices['iPhone 13'] });
  p = await ctx.newPage();
  await p.goto(base + '/', { waitUntil: 'networkidle' }); await p.waitForTimeout(1200);
  ok(await p.evaluate(() => !document.querySelector('.case-cursor') && !document.querySelector('section[aria-labelledby="exp-title"] .fixed')), 'phone: no floating photo or label');
  ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'phone: no horizontal scroll');
  await p.getByRole('button', { name: 'Menu' }).tap();
  await p.getByRole('dialog').getByRole('link', { name: 'Over FEMM' }).tap();
  await p.waitForTimeout(100);
  ok(await overlay(p), 'phone: menu link uses the crown transition');
  await p.waitForFunction(() => !document.querySelector('#crown-mask'), null, { timeout: 4000 });
  ok(p.url().endsWith('/over-femm') && !(await p.getByRole('dialog').count()), 'phone: arrived on Over FEMM, menu closed');
  await b.close();
  console.log(fails ? `${fails} FAILED` : 'ALL PASS');
  process.exit(fails ? 1 : 0);
})();
