/**
 * Suite du check rankings — villes non vérifiées
 * Usage : node scripts/check-rankings-2.mjs
 */

import { chromium } from 'playwright';

const CITIES = [
  { name: 'Chamalières',  query: 'agence web Chamalières' },
  { name: 'Issoire',      query: 'agence web Issoire' },
  { name: 'Mozac',        query: 'agence web Mozac' },
  { name: 'Royat',        query: 'agence web Royat' },
  { name: 'Thiers',       query: 'agence web Thiers' },
  { name: 'Vichy',        query: 'agence web Vichy' },
  { name: 'Gerzat',       query: 'agence web Gerzat' },
  { name: 'Clermont-Fd',  query: 'agence web Clermont-Ferrand' },
  { name: 'Riom',         query: 'agence web Riom' },
  { name: 'Aubière',      query: 'agence web Aubière' },
  { name: 'Cournon',      query: "agence web Cournon d'Auvergne" },
];

const browser = await chromium.launch({
  headless: true,
  args: ['--no-sandbox', '--disable-blink-features=AutomationControlled'],
});

const context = await browser.newContext({
  userAgent:
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 14_4_1) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4.1 Safari/605.1.15',
  locale: 'fr-FR',
  timezoneId: 'Europe/Paris',
  viewport: { width: 1440, height: 900 },
  extraHTTPHeaders: { 'Accept-Language': 'fr-FR,fr;q=0.9' },
});

const page = await context.newPage();
await page.addInitScript(() => {
  Object.defineProperty(navigator, 'webdriver', { get: () => undefined });
  Object.defineProperty(navigator, 'plugins', { get: () => [1, 2, 3] });
  Object.defineProperty(navigator, 'languages', { get: () => ['fr-FR', 'fr'] });
});

console.log('Initialisation…');
await page.goto('https://www.google.fr/', { waitUntil: 'domcontentloaded', timeout: 30_000 });
await page.waitForTimeout(2000);

const consentBtn = page.locator('button:has-text("Tout accepter")').first();
if (await consentBtn.isVisible({ timeout: 5000 }).catch(() => false)) {
  console.log('Consentement accepté');
  await consentBtn.click();
  await page.waitForTimeout(1500);
}

const results = [];

for (let i = 0; i < CITIES.length; i++) {
  const city = CITIES[i];
  process.stdout.write(`[${i + 1}/${CITIES.length}] "${city.query}"… `);

  try {
    const encoded = encodeURIComponent(city.query);
    await page.goto(
      `https://www.google.fr/search?q=${encoded}&hl=fr&gl=FR&num=30`,
      { waitUntil: 'domcontentloaded', timeout: 30_000 }
    );
    // Délai plus long entre chaque recherche
    await page.waitForTimeout(3000 + Math.random() * 2000);

    const bodyText = await page.textContent('body');
    if (bodyText?.includes('trafic inhabituel') || bodyText?.includes('captcha')) {
      console.log('CAPTCHA ❌');
      results.push({ city: city.name, query: city.query, position: 'CAPTCHA', top3: [] });
      // Pause longue avant de continuer
      await page.waitForTimeout(8000);
      continue;
    }

    const links = await page.evaluate(() => {
      const anchors = [...document.querySelectorAll('#search a[href], #rso a[href]')];
      return anchors
        .map((a) => a.getAttribute('href') || '')
        .filter((h) => h.startsWith('http') && !h.includes('google.'));
    });

    let position = null;
    const top3 = [];
    let rank = 0;

    for (const href of links) {
      rank++;
      if (rank <= 3) top3.push({ rank, url: href });
      if (href.includes('yk-groupe.com') && position === null) {
        position = rank;
      }
    }

    if (position !== null) {
      console.log(`✅ #${position}`);
    } else {
      console.log(`— hors top ${Math.min(rank, 30)}`);
    }

    results.push({ city: city.name, query: city.query, position, top3 });

  } catch (err) {
    console.log(`Erreur : ${err.message.slice(0, 60)}`);
    results.push({ city: city.name, query: city.query, position: 'Erreur', top3: [] });
  }
}

await browser.close();

console.log('\n═══════════════════════════════════════════════════════════');
console.log(' POSITIONNEMENT Google.fr (suite)');
console.log('═══════════════════════════════════════════════════════════');
console.log(` ${'Ville'.padEnd(16)} ${'Position'}`);
console.log('─'.repeat(35));

for (const r of results) {
  const pos =
    r.position === null ? '— (hors top 30)' :
    r.position === 'CAPTCHA' ? '❌ CAPTCHA' :
    r.position === 'Erreur' ? '⚠️  Erreur' :
    `#${r.position}${r.position === 1 ? ' 🥇' : r.position === 2 ? ' 🥈' : r.position === 3 ? ' 🥉' : ''}`;
  console.log(` ${r.city.padEnd(16)} ${pos}`);
}

console.log('\nTop 3 concurrents :');
for (const r of results) {
  if (r.top3?.length > 0) {
    console.log(`\n  ${r.city} (${r.query}) :`);
    r.top3.forEach((t) => console.log(`    #${t.rank} → ${t.url.slice(0, 90)}`));
  }
}
