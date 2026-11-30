// Functional checks: mobile menu, filters, form validation + mailto, gallery, review slider, reduced motion, links.
const { chromium } = require('playwright');
const base = 'http://localhost:4174';
const ok = (c, m) => console.log((c ? 'PASS ' : 'FAIL ') + m);
(async () => {
  const b = await chromium.launch();
  // Mobile menu
  let ctx = await b.newContext({ viewport: { width: 375, height: 812 }, hasTouch: true, isMobile: true });
  let p = await ctx.newPage();
  await p.goto(base + '/', { waitUntil: 'networkidle' });
  await p.getByRole('button', { name: 'Menu' }).click();
  const dlg = p.getByRole('dialog', { name: 'Menu' });
  ok(await dlg.isVisible(), 'mobile menu opens as dialog');
  ok(await p.evaluate(() => document.activeElement?.closest('[role=dialog]') !== null), 'focus moves into the menu');
  ok(await p.evaluate(() => document.getElementById('main').hasAttribute('inert')), 'page behind menu is inert');
  for (let i = 0; i < 12; i++) await p.keyboard.press('Tab');
  ok(await p.evaluate(() => document.activeElement?.closest('[role=dialog]') !== null), 'Tab focus stays trapped in the menu');
  await p.keyboard.press('Escape');
  ok(!(await dlg.count()), 'Escape closes the menu');
  ok(await p.evaluate(() => document.activeElement?.textContent?.includes('Menu')), 'focus returns to the Menu button');
  await p.getByRole('button', { name: 'Menu' }).click();
  await p.getByRole('dialog').getByRole('link', { name: 'Expertise' }).click();
  await p.waitForURL('**/expertise'); ok(true, 'menu link navigates to /expertise and closes');
  ok(!(await p.getByRole('dialog').count()), 'menu closed after navigation');
  // Hero play button on phone
  await p.goto(base + '/', { waitUntil: 'networkidle' });
  const play = p.getByRole('button', { name: /sfeermontage/ });
  ok(await play.getAttribute('aria-label') === 'Speel de sfeermontage af', 'phone: video does not autoplay (still)');
  await play.tap(); await p.waitForTimeout(400);
  ok(await p.evaluate(() => !document.querySelector('video').paused), 'phone: play button starts the video');
  ok(await p.evaluate(() => document.querySelector('video').muted), 'video is muted');
  await ctx.close();

  // Desktop: filters, gallery, slider, form
  ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  p = await ctx.newPage();
  await p.goto(base + '/werk', { waitUntil: 'networkidle' });
  await p.getByRole('button', { name: /Bruiloften/ }).click();
  ok(p.url().includes('type=bruiloft'), 'filter writes to the URL');
  ok((await p.locator('section[aria-label=Cases] li').count()) === 3, 'bruiloft filter shows 3 cases');
  await p.reload({ waitUntil: 'networkidle' });
  ok((await p.locator('section[aria-label=Cases] li').count()) === 3, 'filter survives reload');
  await p.goto(base + '/', { waitUntil: 'networkidle' });
  ok(await p.evaluate(() => !document.querySelector('video').paused), 'desktop: video autoplays muted');
  // Moodboard: choose an event type, the board and the copy change; "Dit wil ik" preselects the briefing
  await p.locator('#moodboard').scrollIntoViewIfNeeded();
  await p.getByRole('radio', { name: 'Zakelijk' }).click(); await p.waitForTimeout(700);
  ok((await p.locator('#moodboard h3').innerText()).includes('Bedrijfsevenementen'), 'moodboard switches to Zakelijk');
  ok(await p.getByRole('radio', { name: 'Zakelijk' }).getAttribute('aria-checked') === 'true', 'moodboard radio state');
  await p.getByRole('link', { name: /Dit wil ik/ }).click(); await p.waitForTimeout(900);
  ok(await p.evaluate(() => document.querySelector('#day-after input[value="Bedrijfsevenement"]').checked), '"Dit wil ik" preselects Bedrijfsevenement in the briefing');
  // Header clock follows the chapters
  await p.locator('#deuren-open').scrollIntoViewIfNeeded(); await p.waitForTimeout(700);
  ok(/deuren open/i.test(await p.locator('header').innerText()), 'header clock shows the current chapter');
  // Map: pick a pin, the ticket changes
  await p.getByRole('button', { name: /De Vergulden Eenhoorn/ }).click(); await p.waitForTimeout(600);
  ok((await p.locator('.ticket h3').innerText()).includes('Vergulden Eenhoorn'), 'map pin opens its story');
  // Speeches advance
  const q0 = await p.locator('#speeches blockquote').innerText();
  await p.getByRole('button', { name: 'Volgende speech' }).click(); await p.waitForTimeout(700);
  ok(q0 !== (await p.locator('#speeches blockquote').innerText()), 'speeches advance');
  // Gallery on a service page
  await p.goto(base + '/expertise/bruiloften', { waitUntil: 'networkidle' });
  const row = p.locator('ul.snap-row');
  await row.scrollIntoViewIfNeeded();
  const x0 = await row.evaluate(e => e.scrollLeft);
  await p.getByRole('button', { name: 'Volgende cases' }).click(); await p.waitForTimeout(800);
  ok((await row.evaluate(e => e.scrollLeft)) > x0, 'case gallery arrow scrolls');
  // Review slider on Over FEMM
  await p.goto(base + '/over-femm', { waitUntil: 'networkidle' });
  const r0 = await p.locator('#reviews-title').locator('xpath=../..').locator('blockquote').innerText();
  await p.getByRole('button', { name: 'Volgende review' }).click();
  ok(r0 !== (await p.locator('#reviews-title').locator('xpath=../..').locator('blockquote').innerText()), 'review slider advances');
  // Form
  await p.goto(base + '/contact', { waitUntil: 'networkidle' });
  await p.getByRole('button', { name: /Open als e-mail/ }).click();
  ok((await p.locator('.field-error').count()) === 4, 'empty submit shows 4 errors');
  ok(await p.evaluate(() => document.activeElement?.getAttribute('data-field') === 'type'), 'focus moves to first error');
  await p.locator('#briefing label.chip', { hasText: /^Bruiloft$/ }).click();
  await p.getByLabel(/Naam/).fill('Sanne de Vries');
  await p.getByLabel(/E-mail/).fill('sanne@voorbeeld');
  await p.getByLabel(/Je idee/).fill('Een bruiloft aan het water in september.');
  await p.getByRole('button', { name: /Open als e-mail/ }).click();
  ok((await p.locator('.field-error').count()) === 1, 'invalid email still flagged');
  ok((await p.locator('aside').innerText()).includes('Bruiloft voor Sanne'), 'draaiboek preview updates live');
  await p.getByLabel(/E-mail/).fill('sanne@voorbeeld.nl');
  let mailto = null;
  await p.route('**/*', r => r.continue());
  p.on('framenavigated', () => {});
  await p.evaluate(() => { window.__href = null; const d = Object.getOwnPropertyDescriptor(Location.prototype, 'href'); });
  const [req] = await Promise.all([
    p.waitForEvent('requestfailed', { timeout: 3000 }).catch(() => null),
    p.getByRole('button', { name: /Open als e-mail/ }).click(),
  ]);
  await p.waitForTimeout(500);
  const status = await p.locator('[role=status]').innerText();
  ok(status.includes('Er is niets via deze website verstuurd'), 'status says nothing was sent (no false success)');
  ok(!status.toLowerCase().includes('verzonden!'), 'no fake "sent" claim');
  // Links: every internal href resolves to a real route
  const hrefs = new Set();
  for (const r of ['/', '/werk', '/expertise', '/over-femm', '/contact']) {
    await p.goto(base + r, { waitUntil: 'networkidle' });
    (await p.$$eval('a[href^="/"]', as => as.map(a => a.getAttribute('href')))).forEach(h => hrefs.add(h.split('#')[0].split('?')[0]));
  }
  for (const h of hrefs) {
    await p.goto(base + h, { waitUntil: 'networkidle' });
    const t = await p.title();
    if (t.startsWith('Pagina niet gevonden')) ok(false, 'dead internal link ' + h);
  }
  ok(true, `checked ${hrefs.size} internal links`);
  await ctx.close();

  // Reduced motion: content visible, no sticky hero
  ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  p = await ctx.newPage();
  await p.goto(base + '/', { waitUntil: 'networkidle' });
  ok(await p.evaluate(() => document.querySelector('video').paused), 'reduced motion: video does not autoplay');
  ok(await p.evaluate(() => document.querySelector('#spot-title').closest('section').offsetHeight < innerHeight * 1.2), 'reduced motion: spotlight scene not pinned');
  ok(await p.evaluate(() => !!document.querySelector('#spot-title') && getComputedStyle(document.querySelector('#spot-title')).opacity === '1'), 'reduced motion: spotlight title readable');
  await p.screenshot({ path: 'qa/round2/reduced-1440-fold.png' });
  await ctx.close();
  await b.close();
})();
