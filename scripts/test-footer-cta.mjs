/**
 * Test responsive iPhone 15 du nouveau CTA Footer + plan du site.
 */
import { chromium } from 'playwright';
import { resolve } from 'node:path';
import { mkdir } from 'node:fs/promises';

const baseUrl = process.argv.includes('--local') ? 'http://localhost:4321' : 'https://yk-groupe.com';
const outDir = resolve('screenshots-iphone15/footer-cta');
await mkdir(outDir, { recursive: true });

const browser = await chromium.launch();
const ctx = await browser.newContext({
  viewport: { width: 393, height: 852 },
  userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148',
  deviceScaleFactor: 3, isMobile: true, hasTouch: true,
});
const page = await ctx.newPage();
console.log(`Base: ${baseUrl}\n`);

// On va direct sur plan-du-site (page courte, footer accessible vite)
await page.goto(`${baseUrl}/plan-du-site/`, { waitUntil: 'networkidle' });
await page.waitForSelector('footer a[href="/estimer-mon-projet/"]', { state: 'attached', timeout: 30000 });
await page.locator('footer a[href="/estimer-mon-projet/"]').scrollIntoViewIfNeeded();
await page.waitForTimeout(600);
await page.screenshot({ path: resolve(outDir, '01-footer-cta-mobile.png'), fullPage: false });
const cta = await page.locator('footer a[href="/estimer-mon-projet/"]').boundingBox();
console.log('Footer CTA bounds:', cta);

await page.goto(`${baseUrl}/plan-du-site/`, { waitUntil: 'networkidle' });
await page.waitForTimeout(800);
await page.screenshot({ path: resolve(outDir, '02-plan-du-site-mobile.png'), fullPage: false });
const count = await page.locator('a[href="/estimer-mon-projet/"]').count();
console.log(`Plan du site links to estimer-mon-projet: ${count}`);

const sitemapResp = await page.request.get(`${baseUrl}/sitemap-0.xml`);
const sitemapXml = await sitemapResp.text();
const inSitemap = sitemapXml.includes('estimer-mon-projet');
const m = sitemapXml.match(/<loc>https:\/\/yk-groupe\.com\/estimer-mon-projet\/<\/loc>[\s\S]*?<priority>([^<]+)/);
console.log(`Sitemap inclus : ${inSitemap}, priority: ${m ? m[1] : 'N/A'}`);

await browser.close();
