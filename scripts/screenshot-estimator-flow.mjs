/**
 * Screenshot le flow estimateur étape par étape sur iPhone 15.
 *   step-1 : choix service
 *   step-2 : 1ère question (input number)
 *   step-3 : question Oui/Non
 *   step-4 : étape coordonnées (focus sur boutons CTA)
 *   step-5 : résultat
 */
import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';

const baseUrl = process.argv.includes('--local') ? 'http://localhost:4321' : 'https://yk-groupe.com';
const outDir = resolve('screenshots-iphone15/estimator-flow');
await mkdir(outDir, { recursive: true });

const iphone15 = {
  viewport: { width: 393, height: 852 },
  userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1',
  deviceScaleFactor: 3,
  isMobile: true,
  hasTouch: true,
};

const browser = await chromium.launch();
const context = await browser.newContext(iphone15);
const page = await context.newPage();

console.log(`Base: ${baseUrl}\n`);

await page.goto(`${baseUrl}/estimer-mon-projet/`, { waitUntil: 'networkidle' });
await page.waitForTimeout(800);

// ─── Step 1 : choix service ─────────
await page.evaluate(() => {
  document.getElementById('estimateur-step-service')?.scrollIntoView({ behavior: 'instant', block: 'start' });
});
await page.waitForTimeout(400);
await page.screenshot({ path: resolve(outDir, '01-step-service.png'), fullPage: false });
console.log('✓ 01-step-service');

// Clique "Site vitrine"
await page.click('button[data-service-choice="site-vitrine"]');
await page.waitForTimeout(800);

// ─── Step 2 : 1ère question (input number) ─────────
await page.evaluate(() => {
  document.getElementById('estimateur-step-question')?.scrollIntoView({ behavior: 'instant', block: 'start' });
});
await page.waitForTimeout(400);
await page.screenshot({ path: resolve(outDir, '02-question-number.png'), fullPage: false });
console.log('✓ 02-question-number (input number)');

// Suivant
await page.click('#estimateur-q-next');
await page.waitForTimeout(500);

// ─── Step 3 : question Oui/Non ─────────
await page.screenshot({ path: resolve(outDir, '03-question-radio.png'), fullPage: false });
console.log('✓ 03-question-radio (Oui/Non)');

// Click "Oui"
await page.click('button[data-option="Oui"]');
await page.waitForTimeout(300);
await page.screenshot({ path: resolve(outDir, '03b-question-radio-selected.png'), fullPage: false });
console.log('✓ 03b-question-radio-selected (état actif)');

// Cliquer Suivant 4 fois pour passer toutes les questions
for (let i = 0; i < 4; i++) {
  await page.click('#estimateur-q-next');
  await page.waitForTimeout(300);
  // Sélectionne premier choix Oui pour avancer
  const hasOuiBtn = await page.$('button[data-option="Oui"]');
  if (hasOuiBtn) {
    await hasOuiBtn.click();
    await page.waitForTimeout(200);
  }
}
await page.click('#estimateur-q-next');
await page.waitForTimeout(500);

// ─── Step 4 : coordonnées + Turnstile + boutons CTA ─────────
await page.evaluate(() => {
  document.getElementById('estimateur-step-contact')?.scrollIntoView({ behavior: 'instant', block: 'start' });
});
await page.waitForTimeout(400);
await page.screenshot({ path: resolve(outDir, '04-contact-form.png'), fullPage: true });
console.log('✓ 04-contact-form (full page pour voir submit + back)');

await page.screenshot({ path: resolve(outDir, '04b-contact-form-viewport.png'), fullPage: false });
console.log('✓ 04b-contact-form-viewport (above-the-fold)');

// Scroll vers bas pour voir CTAs
await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
await page.waitForTimeout(400);
await page.screenshot({ path: resolve(outDir, '04c-contact-form-bottom.png'), fullPage: false });
console.log('✓ 04c-contact-form-bottom (bas avec CTAs Précédent/Recevoir)');

await browser.close();
console.log(`\n✓ Saved to ${outDir}`);
