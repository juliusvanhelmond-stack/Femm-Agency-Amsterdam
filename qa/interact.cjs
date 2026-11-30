// Functional checks for the rebuild: menu, hero video, the two 21st.dev scenes, hover list, tabs, marquee,
// reviews, briefing form, headings that must become visible, internal links and reduced motion.
const { chromium, devices } = require('playwright');
const base = process.env.BASE || 'http://localhost:4174';
const ok = (c, m) => console.log((c ? 'PASS ' : 'FAIL ') + m);
const scrollAll = async (p) => { const H = await p.evaluate(() => document.documentElement.scrollHeight); for (let y = 0; y < H; y += 400) { await p.evaluate((v) => scrollTo(0, v), y); await p.waitForTimeout(35); } };
(async () => {
  const b = await chromium.launch();

  // phone
  let ctx = await b.newContext({ ...devices['iPhone 13'] });
  let p = await ctx.newPage();
  await p.goto(base + '/', { waitUntil: 'networkidle' });
  const cur = () => p.evaluate(() => document.querySelector('#hero-title').closest('section').querySelector('a[href^="/expertise/"]').textContent);
  const first = await cur(); await p.waitForTimeout(5600);
  ok((await cur()) !== first, 'phone: hero opens moving and cuts to the next kind of event');
  await p.getByRole('button', { name: 'Pauzeer de beeldwissel' }).tap();
  const held = await cur(); await p.waitForTimeout(4000);
  ok((await cur()) === held && (await p.getByRole('button', { name: 'Speel de beeldwissel af' }).count()) === 1, 'phone: pause holds the picture');
  await p.getByRole('button', { name: 'Toon Bruiloften' }).tap(); await p.waitForTimeout(300);
  ok((await cur()).startsWith('Bruiloften'), 'phone: rail jumps to a chosen kind of event');
  await p.getByRole('button', { name: 'Menu' }).tap();
  ok(await p.getByRole('dialog', { name: 'Menu' }).isVisible(), 'mobile menu opens as dialog');
  ok(await p.evaluate(() => document.getElementById('main').hasAttribute('inert')), 'page behind menu is inert');
  for (let i = 0; i < 10; i++) await p.keyboard.press('Tab');
  ok(await p.evaluate(() => !!document.activeElement?.closest('[role=dialog]')), 'focus trapped in menu');
  await p.keyboard.press('Escape');
  ok(!(await p.getByRole('dialog').count()), 'Escape closes the menu');
  await ctx.close();

  // desktop home
  ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  p = await ctx.newPage();
  const errors = [];
  p.on('pageerror', (e) => errors.push(e.message));
  p.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await p.goto(base + '/', { waitUntil: 'networkidle' });
  ok(await p.evaluate(() => document.querySelector('#hero-title').textContent.includes('Events die je voelt.')), 'desktop: hero headline is real text');
  const fold = await p.evaluate(() => { const r = (s) => document.querySelector(s)?.getBoundingClientRect(); return r('h1').bottom < innerHeight && !!r('main a[href="/werk"]') && r('main a[href="/werk"]').bottom < innerHeight; });
  ok(fold, 'first screen: headline and primary CTA visible');
  await scrollAll(p); await p.waitForTimeout(800);
  const hidden = await p.evaluate(() => [...document.querySelectorAll('h2')].filter((h) => { const s = h.querySelector('span > span'); return s && getComputedStyle(s).transform !== 'none' && !getComputedStyle(s).transform.includes('1, 0, 0, 1, 0, 0'); }).map((h) => h.textContent));
  ok(hidden.length === 0, 'all mask-reveal headings became visible after scrolling ' + (hidden.length ? JSON.stringify(hidden) : ''));
  ok((await p.locator('.tss-card').count()) === 4, 'work stack (21st.dev) shows 4 cases');
  ok((await p.locator('section[aria-labelledby="spot-title"] img').count()) === 7, 'zoom parallax (21st.dev) shows 7 images');
  ok((await p.locator('#exp-title').locator('xpath=ancestor::section').locator('ul a[href^="/expertise/"]').count()) === 5, 'expertise list has 5 service links');
  const reviews = p.locator('#reviews-title').locator('xpath=ancestor::section').locator('figure');
  ok((await reviews.count()) === 3 && (await reviews.first().innerText()).toUpperCase().includes('REVIEW'), 'reviews: 3 labelled cards');
  const pause = p.getByRole('button', { name: 'Pauzeer de namenrij' });
  await pause.click();
  ok((await p.getByRole('button', { name: 'Speel de namenrij af' }).getAttribute('aria-pressed')) === 'true', 'marquee can be paused');
  await p.locator('.tss-cta').first().scrollIntoViewIfNeeded().catch(() => {});
  await p.evaluate(() => document.querySelector('.tss-cta').click());
  await p.waitForURL('**/werk/**');
  ok(p.url().includes('/werk/bruiloft-olofs-kapel'), 'stack card CTA navigates in-app to the case');
  ok(errors.length === 0, 'no console errors on home' + (errors.length ? ': ' + errors.join(' | ') : ''));

  // case page structure
  await p.waitForSelector('h2.label');
  ok((await p.locator('h2.label').allInnerTexts()).map((x) => x.toLowerCase()).join('|').includes('de vraag|wat femm deed'), 'case page: De vraag → Wat FEMM deed');
  // work filter
  await p.goto(base + '/werk', { waitUntil: 'networkidle' });
  await p.getByRole('button', { name: /Bruiloften/ }).click();
  ok(p.url().includes('type=bruiloft') && (await p.locator('section[aria-label=Cases] li').count()) === 3, 'work filter: 3 weddings, state in URL');
  // expertise tabs + preset into briefing
  await p.goto(base + '/expertise', { waitUntil: 'networkidle' });
  await p.getByRole('tab', { name: 'Bruiloft' }).click(); await p.waitForTimeout(600);
  ok((await p.getByRole('tabpanel').locator('h3').innerText()).replace(/\u00AD/g,'') === 'Bruiloften', 'expertise tab switches the panel');
  await p.getByRole('tab', { name: 'Bruiloft' }).press('ArrowRight'); await p.waitForTimeout(300);
  ok((await p.getByRole('tab', { name: 'Privé' }).getAttribute('aria-selected')) === 'true', 'tabs work with arrow keys');
  await p.getByRole('tab', { name: 'Bruiloft' }).click(); await p.waitForTimeout(600);
  await p.getByRole('tabpanel').getByRole('link', { name: /kennismaking/i }).click();
  await p.waitForURL('**/contact?type=*'); await p.waitForTimeout(600);
  ok(await p.evaluate(() => document.querySelector('input[value="Bruiloft"]').checked), 'expertise CTA preselects the event type in the briefing');

  // briefing
  await p.goto(base + '/contact', { waitUntil: 'networkidle' });
  await p.getByRole('button', { name: /Open als e-mail/ }).click();
  ok((await p.locator('.field-error').count()) === 4, 'empty briefing shows 4 errors');
  ok(await p.evaluate(() => document.activeElement?.getAttribute('data-field') === 'type'), 'focus moves to first error');
  await p.locator('label.chip', { hasText: /^Bedrijfsevenement$/ }).click();
  await p.getByLabel(/Naam/).fill('Sanne de Vries');
  await p.getByLabel(/E-mail/).fill('sanne@voorbeeld.nl');
  await p.getByLabel(/Je idee/).fill('Een jubileum aan het water in september.');
  ok((await p.locator('aside').innerText()).includes('Bedrijfsevenement voor Sanne'), 'draaiboek preview updates live');
  await p.getByRole('button', { name: /Open als e-mail/ }).click(); await p.waitForTimeout(400);
  ok((await p.locator('[role=status]').innerText()).includes('Er is niets via deze website verstuurd'), 'honest status, nothing sent');

  // internal links
  const hrefs = new Set();
  for (const r of ['/', '/werk', '/expertise', '/over-femm', '/contact']) {
    await p.goto(base + r, { waitUntil: 'networkidle' });
    (await p.$$eval('a[href^="/"]', (as) => as.map((a) => a.getAttribute('href')))).forEach((h) => hrefs.add(h.split('#')[0].split('?')[0]));
  }
  let dead = 0;
  for (const h of hrefs) { await p.goto(base + h, { waitUntil: 'networkidle' }); if ((await p.title()).startsWith('Pagina niet gevonden')) { dead++; ok(false, 'dead link ' + h); } }
  ok(dead === 0, `checked ${hrefs.size} internal links`);
  await ctx.close();

  // reduced motion
  ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  p = await ctx.newPage();
  await p.goto(base + '/', { waitUntil: 'networkidle' });
  { const a = await p.evaluate(() => document.querySelector('#hero-title').closest('section').querySelector('a[href^="/expertise/"]').textContent); await p.waitForTimeout(4500);
    ok(a === await p.evaluate(() => document.querySelector('#hero-title').closest('section').querySelector('a[href^="/expertise/"]').textContent), 'reduced motion: hero picture does not cycle'); }
  ok(await p.evaluate(() => document.querySelector('section[aria-labelledby="spot-title"]').offsetHeight < innerHeight * 2), 'reduced motion: zoom scene is a still, not a 300vh pin');
  await ctx.close();
  await b.close();
})();
