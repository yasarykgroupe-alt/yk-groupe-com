/**
 * Check rankings via DuckDuckGo (fr) + Bing.fr — sans CAPTCHA
 * Usage : node scripts/check-rankings-ddg.mjs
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
  // Re-check les 4 déjà faites sur Google pour comparaison
  { name: 'Ambert',       query: 'agence web Ambert' },
  { name: 'Billom',       query: 'agence web Billom' },
  { name: 'Cébazat',      query: 'agence web Cébazat' },
  { name: 'Ceyrat',       query: 'agence web Ceyrat' },
];

const browser = await chromium.launch({
  headless: true,
  args: ['--no-sandbox', '--disable-blink-features=AutomationControlled'],
});

const context = await browser.newContext({
  userAgent:
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
  locale: 'fr-FR',
  timezoneId: 'Europe/Paris',
  viewport: { width: 1280, height: 800 },
  extraHTTPHeaders: { 'Accept-Language': 'fr-FR,fr;q=0.9,en;q=0.8' },
});

const page = await context.newPage();
await page.addInitScript(() => {
  Object.defineProperty(navigator, 'webdriver', { get: () => undefined });
});

const results = [];

for (let i = 0; i < CITIES.length; i++) {
  const city = CITIES[i];
  process.stdout.write(`[${i + 1}/${CITIES.length}] "${city.query}"… `);

  try {
    // DuckDuckGo avec paramètres FR (kl=fr-fr, region France)
    const encoded = encodeURIComponent(city.query);
    await page.goto(
      `https://html.duckduckgo.com/html/?q=${encoded}&kl=fr-fr`,
      { waitUntil: 'domcontentloaded', timeout: 30_000 }
    );
    await page.waitForTimeout(1000 + Math.random() * 500);

    // Extraire les liens de résultats DDG
    const links = await page.evaluate(() => {
      const anchors = [...document.querySelectorAll('.result__a, .result__url, a.result__snippet')];
      const results = [];
      // DDG html version: liens dans .result__a
      document.querySelectorAll('.result').forEach((result, idx) => {
        const a = result.querySelector('.result__a');
        if (a) {
          const href = a.getAttribute('href') || '';
          // DDG encode les URLs via /l/?uddg=
          let realUrl = href;
          if (href.includes('uddg=')) {
            try {
              realUrl = decodeURIComponent(href.split('uddg=')[1].split('&')[0]);
            } catch {}
          }
          results.push({ rank: idx + 1, url: realUrl });
        }
      });
      return results;
    });

    let position = null;
    const top3 = links.slice(0, 3);

    for (const link of links) {
      if (link.url.includes('yk-groupe.com')) {
        position = link.rank;
        break;
      }
    }

    if (position !== null) {
      console.log(`✅ #${position}`);
    } else if (links.length === 0) {
      console.log(`⚠️  Aucun résultat`);
    } else {
      console.log(`— hors top ${links.length}`);
    }

    results.push({ city: city.name, query: city.query, position, top3 });

  } catch (err) {
    console.log(`Erreur : ${err.message.slice(0, 60)}`);
    results.push({ city: city.name, query: city.query, position: 'Erreur', top3: [] });
  }

  await page.waitForTimeout(800 + Math.random() * 500);
}

await browser.close();

// ── Tableau récapitulatif ──────────────────────────────
console.log('\n═══════════════════════════════════════════════════════════════');
console.log(' POSITIONNEMENT DuckDuckGo.fr — "agence web [ville]"');
console.log('═══════════════════════════════════════════════════════════════');
console.log(` ${'Ville'.padEnd(16)} ${'Requête'.padEnd(35)} ${'Position DDG'}`);
console.log('─'.repeat(65));

for (const r of results) {
  const pos =
    r.position === null ? '—  (hors résultats)' :
    r.position === 'Erreur' ? '⚠️  Erreur' :
    `#${r.position}${r.position === 1 ? ' 🥇' : r.position === 2 ? ' 🥈' : r.position === 3 ? ' 🥉' : ''}`;
  console.log(` ${r.city.padEnd(16)} ${r.query.padEnd(35)} ${pos}`);
}

console.log('─'.repeat(65));
console.log('\nTop 3 concurrents par ville (DuckDuckGo) :');
for (const r of results) {
  if (r.top3?.length > 0) {
    console.log(`\n  ${r.city} :`);
    r.top3.forEach((t) => console.log(`    #${t.rank} → ${String(t.url).slice(0, 90)}`));
  }
}
