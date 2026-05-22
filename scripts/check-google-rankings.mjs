/**
 * Vérifie le positionnement Google.fr pour "agence web [ville]"
 * sur toutes les pages /agence-web-* du site yk-groupe.com
 *
 * Usage : node scripts/check-google-rankings.mjs
 */

import { chromium } from 'playwright';

const CITIES = [
  { name: 'Ambert',       query: 'agence web Ambert' },
  { name: 'Billom',       query: 'agence web Billom' },
  { name: 'Cébazat',      query: 'agence web Cébazat' },
  { name: 'Ceyrat',       query: 'agence web Ceyrat' },
  { name: 'Chamalières',  query: 'agence web Chamalières' },
  { name: 'Issoire',      query: 'agence web Issoire' },
  { name: 'Mozac',        query: 'agence web Mozac' },
  { name: 'Royat',        query: 'agence web Royat' },
  { name: 'Thiers',       query: 'agence web Thiers' },
  { name: 'Vichy',        query: 'agence web Vichy' },
  // Pages présentes sur le site mais pas encore confirmées indexées
  { name: 'Gerzat',       query: 'agence web Gerzat' },
  { name: 'Clermont-Fd',  query: 'agence web Clermont-Ferrand' },
  { name: 'Riom',         query: 'agence web Riom' },
  { name: 'Aubière',      query: 'agence web Aubière' },
  { name: 'Cournon',      query: 'agence web Cournon d\'Auvergne' },
];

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
  extraHTTPHeaders: { 'Accept-Language': 'fr-FR,fr;q=0.9' },
});

const page = await context.newPage();
await page.addInitScript(() => {
  Object.defineProperty(navigator, 'webdriver', { get: () => undefined });
});

// Ouverture initiale + consentement
console.log('Initialisation Google.fr…');
await page.goto('https://www.google.fr/', { waitUntil: 'domcontentloaded', timeout: 30_000 });
await page.waitForTimeout(1200);

const consentBtn = page.locator('button:has-text("Tout accepter"), button:has-text("J\'accepte")').first();
if (await consentBtn.isVisible({ timeout: 5000 }).catch(() => false)) {
  console.log('Consentement GDPR accepté');
  await consentBtn.click();
  await page.waitForTimeout(1000);
}

const results = [];

for (const city of CITIES) {
  process.stdout.write(`Recherche "${city.query}"… `);

  try {
    // Encode la requête
    const encoded = encodeURIComponent(city.query);
    await page.goto(
      `https://www.google.fr/search?q=${encoded}&hl=fr&gl=FR&num=30`,
      { waitUntil: 'domcontentloaded', timeout: 30_000 }
    );
    await page.waitForTimeout(1500 + Math.random() * 800);

    // Vérifier CAPTCHA
    const bodyText = await page.textContent('body');
    if (bodyText?.includes('trafic inhabituel') || bodyText?.includes('captcha')) {
      console.log('CAPTCHA ❌');
      results.push({ city: city.name, query: city.query, position: 'CAPTCHA', competitors: [] });
      break;
    }

    // Extraire tous les liens de résultats organiques
    const links = await page.evaluate(() => {
      const anchors = [...document.querySelectorAll('#search a[href], #rso a[href]')];
      return anchors
        .map((a) => {
          const href = a.getAttribute('href') || '';
          const parentText = a.closest('[data-sokoban-container], .g, [class*="result"]')?.textContent?.slice(0, 80) || '';
          return { href, text: parentText };
        })
        .filter((l) => l.href.startsWith('http') && !l.href.includes('google.'));
    });

    // Trouver position yk-groupe.com
    let position = null;
    const top3 = [];
    let rank = 0;
    for (const link of links) {
      if (!link.href.includes('google.') && link.href.startsWith('http')) {
        rank++;
        if (rank <= 3) top3.push({ rank, url: link.href });
        if (link.href.includes('yk-groupe.com') && position === null) {
          position = rank;
        }
      }
    }

    if (position !== null) {
      console.log(`✅ Position #${position}`);
    } else if (links.length === 0) {
      console.log(`⚠️  Aucun résultat extrait`);
    } else {
      console.log(`— Non classé dans le top ${rank}`);
    }

    results.push({ city: city.name, query: city.query, position, top3 });

  } catch (err) {
    console.log(`Erreur : ${err.message}`);
    results.push({ city: city.name, query: city.query, position: 'Erreur', top3: [] });
  }

  // Délai anti-ban entre chaque recherche
  await page.waitForTimeout(2000 + Math.random() * 1500);
}

await browser.close();

// ── Tableau récapitulatif ──────────────────────────────
console.log('\n═══════════════════════════════════════════════════════════');
console.log(' POSITIONNEMENT Google.fr — "agence web [ville]"');
console.log('═══════════════════════════════════════════════════════════');
console.log(` ${'Ville'.padEnd(16)} ${'Requête'.padEnd(32)} ${'Position'}`);
console.log('─'.repeat(60));

for (const r of results) {
  const pos =
    r.position === null ? '—  (hors top 30)' :
    r.position === 'CAPTCHA' ? '❌ CAPTCHA' :
    r.position === 'Erreur' ? '⚠️  Erreur' :
    `#${r.position}${r.position === 1 ? ' 🥇' : r.position === 2 ? ' 🥈' : r.position === 3 ? ' 🥉' : ''}`;
  console.log(` ${r.city.padEnd(16)} ${r.query.padEnd(32)} ${pos}`);
}

console.log('─'.repeat(60));
console.log('\nTop 3 concurrents par ville :');
for (const r of results) {
  if (r.top3 && r.top3.length > 0) {
    console.log(`\n  ${r.city} :`);
    r.top3.forEach((t) => console.log(`    #${t.rank} → ${t.url.slice(0, 80)}`));
  }
}
