/**
 * Vérifie quelles pages /agence-web-* sont indexées sur Google.fr
 * via site:yk-groupe.com/agence-web
 *
 * Usage : node scripts/check-google-index.mjs
 */

import { chromium } from 'playwright';

const browser = await chromium.launch({
  headless: true,
  args: [
    '--no-sandbox',
    '--disable-blink-features=AutomationControlled',
    '--disable-infobars',
    '--disable-dev-shm-usage',
  ],
});

const context = await browser.newContext({
  userAgent:
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
  locale: 'fr-FR',
  timezoneId: 'Europe/Paris',
  viewport: { width: 1280, height: 800 },
  extraHTTPHeaders: {
    'Accept-Language': 'fr-FR,fr;q=0.9',
  },
});

const page = await context.newPage();

// Masquer webdriver
await page.addInitScript(() => {
  Object.defineProperty(navigator, 'webdriver', { get: () => undefined });
});

console.log('Ouverture de Google.fr…');
await page.goto('https://www.google.fr/', {
  waitUntil: 'domcontentloaded',
  timeout: 30_000,
});
await page.waitForTimeout(1500);

// Gestion popup consentement GDPR
const consentBtn = await page
  .locator('button:has-text("Tout accepter"), button:has-text("J\'accepte"), [aria-label*="Accept"]')
  .first();
if (await consentBtn.isVisible({ timeout: 5000 }).catch(() => false)) {
  console.log('Popup consentement détecté — clic "Tout accepter"');
  await consentBtn.click();
  await page.waitForTimeout(1000);
} else {
  console.log('Pas de popup consentement');
}

// Recherche via la barre Google
const searchBox = page.locator('textarea[name="q"], input[name="q"]').first();
await searchBox.fill('site:yk-groupe.com/agence-web');
await page.waitForTimeout(500);
await searchBox.press('Enter');
await page.waitForTimeout(3000);

// Vérifier si CAPTCHA
const bodyText = await page.textContent('body');
if (bodyText && (bodyText.includes('trafic inhabituel') || bodyText.includes('reCAPTCHA') || bodyText.includes('captcha'))) {
  console.log('❌ CAPTCHA détecté — impossible de récupérer les résultats automatiquement');
  await browser.close();
  process.exit(1);
}

// Récupérer jusqu'à 100 résultats via &num=100
const currentUrl = page.url();
const searchUrl = currentUrl.replace(/&num=\d+/, '') + '&num=100';
if (currentUrl !== searchUrl) {
  await page.goto(searchUrl, { waitUntil: 'domcontentloaded', timeout: 30_000 });
  await page.waitForTimeout(2000);
}

// Extraire les URLs résultats
const results = await page.evaluate(() => {
  const links = [...document.querySelectorAll('a[href*="yk-groupe.com"]')];
  return links
    .map((a) => a.href)
    .filter((h) => h.includes('/agence-web'))
    .map((h) => {
      try { return new URL(h).pathname; } catch { return h; }
    });
});

const unique = [...new Set(results)].sort();

if (unique.length === 0) {
  console.log('Aucun résultat trouvé (ou page différente)');
  // Dump URL pour debug
  console.log('URL courante :', page.url());
  const snippet = await page.textContent('body');
  console.log('Extrait page :', snippet?.slice(0, 500));
} else {
  console.log(`\n✅ ${unique.length} page(s) /agence-web-* indexée(s) sur Google.fr :\n`);
  unique.forEach((p) => console.log(' ', p));
}

await browser.close();
