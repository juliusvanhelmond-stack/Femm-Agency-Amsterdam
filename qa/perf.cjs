// Measures LCP, CLS and transferred bytes with PerformanceObserver (local preview server, so network time is not realistic).
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  for (const [w, label, throttle] of [[1440, 'desktop', false], [390, 'mobile 4G-throttled, 4x CPU', true]]) {
    const ctx = await b.newContext({ viewport: { width: w, height: w < 800 ? 844 : 900 } });
    const p = await ctx.newPage();
    if (throttle) {
      const c = await ctx.newCDPSession(p);
      await c.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 1.6e6 / 8 * 1024 / 1000 * 1000 / 1, uploadThroughput: 750e3 / 8 });
      await c.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    }
    await p.addInitScript(() => {
      window.__lcp = 0; window.__cls = 0;
      new PerformanceObserver(l => { for (const e of l.getEntries()) window.__lcp = e.startTime; }).observe({ type: 'largest-contentful-paint', buffered: true });
      new PerformanceObserver(l => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value; }).observe({ type: 'layout-shift', buffered: true });
    });
    await p.goto('http://localhost:4174/', { waitUntil: 'load' });
    await p.waitForTimeout(3000);
    const r = await p.evaluate(() => ({ lcp: Math.round(window.__lcp), cls: window.__cls.toFixed(3), kb: Math.round(performance.getEntriesByType('resource').reduce((s, e) => s + (e.transferSize || 0), 0) / 1024), el: (() => { return null; })() }));
    console.log(label, JSON.stringify(r));
    await ctx.close();
  }
  await b.close();
})();
