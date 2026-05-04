import { chromium } from 'playwright';
import { resolve } from 'node:path';

const baseUrl = process.argv.includes('--prod') ? 'https://yk-groupe.com' : 'http://localhost:4321';

const browser = await chromium.launch();
const ctx = await browser.newContext({
  viewport: { width: 393, height: 852 },
  userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 Safari/604.1',
  deviceScaleFactor: 3,
  isMobile: true, hasTouch: true,
});
const page = await ctx.newPage();

// Service preset via URL → skip step-service, va direct aux questions
await page.goto(`${baseUrl}/estimer-mon-projet/?service=site-vitrine`, { waitUntil: 'networkidle' });

// Attendre que l'étape question soit visible (loadQuestions est async)
await page.waitForFunction(() => {
  const step = document.getElementById('estimateur-step-question');
  return step && !step.classList.contains('hidden');
}, { timeout: 10000 });
await page.waitForTimeout(500);

// Scroll précis vers le bouton retour pour le voir bien dans le viewport
await page.locator('#estimateur-q-back').scrollIntoViewIfNeeded();
await page.waitForTimeout(400);

await page.screenshot({ path: resolve('screenshots-iphone15/estimator-flow/back-btn-q1.png'), fullPage: false });
console.log('✓ back-btn-q1 (Q1 vitrine, Retour activable)');

// Screenshot full estimateur (input + boutons en pleine vue)
const card = await page.locator('#estimateur-card').boundingBox();
if (card) {
  await page.screenshot({
    path: resolve('screenshots-iphone15/estimator-flow/back-btn-clip.png'),
    clip: { x: 0, y: card.y, width: 393, height: Math.min(card.height + 40, 700) },
  });
  console.log('✓ back-btn-clip (clip carte estimateur)');
}

const backBtn = await page.locator('#estimateur-q-back').boundingBox();
console.log('Back button bounds:', backBtn);

await browser.close();
