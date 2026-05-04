/**
 * Screenshot iPhone 15 — capture les pages clés en viewport mobile pour
 * détecter les problèmes responsive (CTA qui touche, overflow, etc).
 *
 * iPhone 15 : 393×852 logical px, deviceScaleFactor 3, mobile UA, touch.
 *
 * Usage : node scripts/screenshot-iphone15.mjs [--prod | --local]
 *   --prod  : https://yk-groupe.com (default)
 *   --local : http://localhost:4321
 */

import { chromium, devices } from 'playwright';
import { mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';

const baseUrl = process.argv.includes('--local')
  ? 'http://localhost:4321'
  : 'https://yk-groupe.com';

const outDir = resolve('screenshots-iphone15');
await mkdir(outDir, { recursive: true });

const pages = [
  { path: '/estimer-mon-projet/',                       slug: 'estimer-mon-projet' },
  { path: '/estimer-mon-projet/?service=referencement-seo', slug: 'estimer-seo-preset' },
  { path: '/',                                          slug: 'home' },
  { path: '/contact/',                                  slug: 'contact' },
  { path: '/creation-de-site-internet/site-vitrine/',  slug: 'site-vitrine' },
  { path: '/creation-de-site-internet/site-e-commerce/', slug: 'site-ecommerce' },
  { path: '/strategie-digitale/referencement-seo/',    slug: 'seo' },
];

// iPhone 15 — Playwright a un device "iPhone 14 Pro" mais pas iPhone 15.
// Specs identiques au iPhone 14 Pro pour les métriques CSS (393×852).
const iphone15 = {
  viewport: { width: 393, height: 852 },
  userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1',
  deviceScaleFactor: 3,
  isMobile: true,
  hasTouch: true,
};

console.log(`Base URL: ${baseUrl}`);
console.log(`Output: ${outDir}\n`);

const browser = await chromium.launch();
const context = await browser.newContext(iphone15);
const page = await context.newPage();

for (const { path, slug } of pages) {
  const url = `${baseUrl}${path}`;
  process.stdout.write(`📸 ${slug.padEnd(28)} ${path} ... `);
  try {
    await page.goto(url, { waitUntil: 'networkidle', timeout: 30_000 });
    // Attendre un peu pour les animations/lazy load
    await page.waitForTimeout(800);

    // Screenshot full page (toute la longueur)
    await page.screenshot({
      path: resolve(outDir, `${slug}.png`),
      fullPage: true,
    });

    // Screenshot viewport (premier écran visible)
    await page.screenshot({
      path: resolve(outDir, `${slug}--viewport.png`),
      fullPage: false,
    });

    // Détection overflow horizontal (le truc le plus courant)
    const overflowX = await page.evaluate(() => {
      const docW = document.documentElement.scrollWidth;
      const winW = window.innerWidth;
      const offenders = [];
      if (docW > winW + 1) {
        document.querySelectorAll('*').forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.right > winW + 1 && r.width > 0) {
            offenders.push({
              tag: el.tagName.toLowerCase(),
              cls: el.className?.toString?.().slice(0, 80) ?? '',
              right: Math.round(r.right),
              width: Math.round(r.width),
            });
          }
        });
      }
      return { docW, winW, overflow: docW - winW, offenders: offenders.slice(0, 5) };
    });

    if (overflowX.overflow > 1) {
      console.log(`⚠️  OVERFLOW ${overflowX.overflow}px (doc ${overflowX.docW}, win ${overflowX.winW})`);
      for (const o of overflowX.offenders) {
        console.log(`     - <${o.tag}> ".${o.cls}" right=${o.right} w=${o.width}`);
      }
    } else {
      console.log('✓ no overflow');
    }
  } catch (e) {
    console.log(`✗ ERROR ${e.message}`);
  }
}

await browser.close();
console.log(`\n✓ Screenshots saved to ${outDir}`);
