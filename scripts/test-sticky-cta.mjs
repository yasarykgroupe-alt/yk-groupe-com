import { chromium } from 'playwright';
import { resolve } from 'node:path';

const browser = await chromium.launch();
const ctx = await browser.newContext({
  viewport: { width: 393, height: 852 },
  userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 Safari/604.1',
  deviceScaleFactor: 3,
  isMobile: true, hasTouch: true,
});
const page = await ctx.newPage();

await page.goto('https://yk-groupe.com/', { waitUntil: 'networkidle' });
await page.waitForTimeout(800);

// Scroll de 500px pour déclencher le sticky CTA
await page.evaluate(() => window.scrollTo({ top: 500, behavior: 'instant' }));
await page.waitForTimeout(800);

await page.screenshot({ path: resolve('screenshots-iphone15/sticky-cta-floating.png'), fullPage: false });
console.log('✓ sticky-cta-floating.png');

// Bounds
const cta = await page.locator('#sticky-cta > div').boundingBox();
console.log('Sticky CTA bounds:', cta);

await browser.close();
