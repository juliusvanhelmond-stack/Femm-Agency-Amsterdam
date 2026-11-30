// Functional checks for "Alles komt samen": perspective switch (mouse, keyboard, touch), layout stability,
// shared state, the sentence flow to contact, the form, menu, links, a missing image and reduced motion.
const { chromium, devices } = require('playwright');
const base = process.env.BASE || 'http://localhost:4174';
const ok = (c, m) => console.log((c ? 'PASS ' : 'FAIL ') + m);
(async () => {
  const b = await chromium.launch();
  let ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  let p = await ctx.newPage();
  await p.goto(base + '/', { waitUntil: 'networkidle' });

  // first screen: who, what, how to reach
  const fold = await p.evaluate(() => {
    const vis = (el) => el && el.getBoundingClientRect().bottom <= innerHeight && el.getBoundingClientRect().top >= 0;
    return {
      h1: vis(document.querySelector('h1')),
      what: vis([...document.querySelectorAll('p')].find((x) => x.textContent.includes('Creatief evenementenbureau uit Amsterdam'))),
      contact: vis(document.querySelector('main a[href^="tel:"]')) && vis(document.querySelector('main a[href^="mailto:"]')),
      cta: vis([...document.querySelectorAll('main a')].find((a) => a.textContent.includes('Vertel je idee'))),
    };
  });
  ok(fold.h1 && fold.what && fold.contact && fold.cta, 'first screen shows who FEMM is, what she does, contact and CTA');
  ok((await p.getByRole('button', { name: 'Kijk achter de schermen' }).count()) >= 5, 'every home scene has the switch');
  ok((await p.locator('[aria-pressed="true"]').count()) === 0, 'everyone starts at the moment');

  // keyboard: Tab to the first switch, Enter toggles, Space toggles back
  const first = p.getByRole('button', { name: 'Kijk achter de schermen' }).first();
  await first.focus();
  ok(await first.evaluate((e) => e.matches(':focus-visible') || document.activeElement === e), 'switch is focusable');
  const y0 = await p.evaluate(() => scrollY);
  await p.keyboard.press('Enter'); await p.waitForTimeout(1000);
  ok((await p.getByRole('button', { name: 'Terug naar het moment' }).count()) >= 5, 'Enter switches every scene to behind the scenes (shared state)');
  ok((await p.getByRole('button', { name: 'Terug naar het moment' }).first().getAttribute('aria-pressed')) === 'true', 'active view exposed with aria-pressed');
  ok((await p.evaluate(() => scrollY)) === y0, 'scroll position unchanged after switching');
  ok(await p.locator('main').getByText('Een ruimte vol gasten begint met keuzes over ontvangst, routing en timing.').isVisible(), 'regie text visible as plain HTML');
  await p.keyboard.press('Space'); await p.waitForTimeout(1000);
  ok((await p.getByRole('button', { name: 'Kijk achter de schermen' }).count()) >= 5, 'Space switches back to the moment');

  // stability of a scene frame
  const frame = p.locator('[data-view]').nth(1);
  const own = frame.locator('xpath=preceding-sibling::div[1]//button');
  await own.evaluate((e) => e.scrollIntoView({ block: 'center' })); await p.waitForTimeout(900);
  const f0 = await frame.boundingBox(); const h0 = await p.evaluate(() => document.documentElement.scrollHeight);
  await own.click(); await p.waitForTimeout(1100);
  const f1 = await frame.boundingBox(); const h1 = await p.evaluate(() => document.documentElement.scrollHeight);
  ok(Math.abs(f1.y - f0.y) < 1 && Math.abs(f1.height - f0.height) < 1 && h0 === h1, 'frame, heading and page height stay put');
  await own.click();

  // the sentence travels to the contact step
  await p.locator('#volgend-title').scrollIntoViewIfNeeded();
  await p.getByLabel('Jouw eerste zin').fill('Een jubileum dat ons team nooit vergeet');
  ok((await p.locator('[data-view]').last().innerText()).includes('Een jubileum dat ons team nooit vergeet'), 'visitor sentence appears in the opening frame');
  await p.getByRole('button', { name: /Maak je briefing/ }).click();
  await p.waitForURL('**/contact?idee=*');
  ok((await p.getByLabel(/Wat wil jij dat je gasten bijblijft/).inputValue()) === 'Een jubileum dat ons team nooit vergeet', 'sentence prefilled in the contact form');

  // form
  await p.getByRole('button', { name: /Open als e-mail/ }).click();
  ok((await p.locator('.field-error').count()) === 3, 'type, name and email are required (3 errors)');
  ok(await p.evaluate(() => document.activeElement?.getAttribute('data-field') === 'type'), 'focus moves to the first error');
  await p.locator('label.chip', { hasText: /^Bedrijfsevenement$/ }).click();
  await p.getByLabel(/Naam/).fill('Sanne de Vries');
  await p.getByLabel(/E-mail/).fill('sanne@voorbeeld.nl');
  await p.getByRole('button', { name: /Open als e-mail/ }).click(); await p.waitForTimeout(400);
  const st = await p.locator('[role=status]').innerText();
  ok(st.includes('Er is niets verzonden'), 'honest status after opening the mail draft (date and guests optional)');
  ok(await p.getByRole('link', { name: 'info@femmagency.nl' }).first().isVisible() && await p.getByRole('link', { name: '+31 6 41 84 42 98' }).first().isVisible(), 'direct mail and phone offered on contact');

  // work filter + case structure
  await p.goto(base + '/werk', { waitUntil: 'networkidle' });
  await p.getByRole('button', { name: /Bruiloften/ }).click();
  ok(p.url().includes('type=bruiloft') && (await p.locator('section[aria-label=Cases] li').count()) === 3, 'work filter works and writes to URL');
  await p.goto(base + '/werk/bruiloft-olofs-kapel-scheepvaartmuseum', { waitUntil: 'networkidle' });
  const heads = await p.locator('section[aria-label="Het verhaal"] h2').allInnerTexts();
  ok(heads.map((x) => x.toLowerCase()).join('|') === 'de vraag|wat femm deed|wat de opdrachtgever teruggeeft', 'case follows De vraag → Wat FEMM deed → Wat de opdrachtgever teruggeeft');
  ok((await p.getByRole('button', { name: 'Kijk achter de schermen' }).count()) === 1, 'the same switch appears on case pages');
  await p.getByRole('link', { name: /Al het werk/ }).click(); await p.waitForURL('**/werk');
  ok(true, 'back navigation from case to work');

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

  // missing image: block the hero photo, layout must hold and text stay readable
  ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  p = await ctx.newPage();
  await p.route('**/media/gala-dinner-*', (r) => r.abort());
  await p.addInitScript(() => { window.__cls = 0; new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value; }).observe({ type: 'layout-shift', buffered: true }); });
  await p.goto(base + '/', { waitUntil: 'networkidle' }); await p.waitForTimeout(800);
  ok(await p.locator('h1').isVisible() && (await p.evaluate(() => window.__cls)) < 0.1, 'hero holds without its image (CLS ' + (await p.evaluate(() => window.__cls)).toFixed(3) + ')');
  ok((await p.evaluate(() => [...document.images].filter((i) => i.fetchPriority === 'high').length)) === 1, 'only the hero image loads with high priority');
  await ctx.close();

  // mobile + touch
  ctx = await b.newContext({ ...devices['iPhone 13'] });
  p = await ctx.newPage();
  await p.goto(base + '/', { waitUntil: 'networkidle' });
  const sw = p.getByRole('button', { name: 'Kijk achter de schermen' }).first();
  const fr = await p.locator('main img').first().boundingBox(); const bx = await sw.boundingBox();
  ok(bx.y < fr.y, 'phone: switch sits above the still image');
  await sw.tap(); await p.waitForTimeout(500);
  ok((await p.getByRole('button', { name: 'Terug naar het moment' }).count()) >= 5, 'phone: tap switches');
  await p.getByRole('button', { name: 'Menu' }).tap();
  ok(await p.getByRole('dialog', { name: 'Menu' }).isVisible(), 'mobile menu opens');
  await p.keyboard.press('Escape');
  ok(!(await p.getByRole('dialog').count()), 'Escape closes the menu');
  await ctx.close();

  // reduced motion: instant switch
  ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  p = await ctx.newPage();
  await p.goto(base + '/', { waitUntil: 'networkidle' });
  const tr = await p.evaluate(() => getComputedStyle(document.querySelector('.curtain')).transitionDuration);
  ok(tr.split(',').every((x) => parseFloat(x) <= 0.001), 'reduced motion: views switch without transition (' + tr + ')');
  await ctx.close();
  await b.close();
})();
