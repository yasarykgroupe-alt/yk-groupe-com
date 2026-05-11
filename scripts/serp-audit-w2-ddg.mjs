/**
 * SERP Audit W2 — yk-groupe.com (DuckDuckGo HTML — sans CAPTCHA)
 * Vérifie le positionnement réel pour toutes les requêtes W2 GSC
 *
 * Usage : node scripts/serp-audit-w2-ddg.mjs
 * Sortie : scripts/serp-audit-w2-ddg-results.json
 *
 * Note : DDG ≈ Bing indexation. Les positions diffèrent de Google
 * mais identifient quelle URL yk-groupe.com apparaît sur chaque requête.
 */

import { chromium } from 'playwright';
import { writeFileSync } from 'fs';

const QUERIES = [
  // === PAGES VILLES ===
  { id: 'riom',            query: 'agence web Riom',                             targetUrl: '/agence-web-riom/',                       gscPosW2: 1.0,   gscImpW2: 1,   gscClicksW2: 0 },
  { id: 'la-bourboule',    query: 'agence web La Bourboule',                     targetUrl: '/agence-web-la-bourboule/',               gscPosW2: 2.14,  gscImpW2: 14,  gscClicksW2: 3 },
  { id: 'aulnat',          query: 'agence web Aulnat',                           targetUrl: '/agence-web-aulnat/',                     gscPosW2: 2.24,  gscImpW2: 17,  gscClicksW2: 0 },
  { id: 'royat',           query: 'agence web Royat',                            targetUrl: '/agence-web-royat/',                      gscPosW2: 2.7,   gscImpW2: 33,  gscClicksW2: 0 },
  { id: 'ambert',          query: 'agence web Ambert',                           targetUrl: '/agence-web-ambert/',                     gscPosW2: 3.5,   gscImpW2: 8,   gscClicksW2: 0 },
  { id: 'gerzat',          query: 'agence web Gerzat',                           targetUrl: '/agence-web-gerzat/',                     gscPosW2: 3.08,  gscImpW2: 12,  gscClicksW2: 2 },
  { id: 'cebazat',         query: 'agence web Cébazat',                          targetUrl: '/agence-web-cebazat/',                    gscPosW2: 3.08,  gscImpW2: 40,  gscClicksW2: 3 },
  { id: 'mozac',           query: 'agence web Mozac',                            targetUrl: '/agence-web-mozac/',                      gscPosW2: 3.56,  gscImpW2: 32,  gscClicksW2: 2 },
  { id: 'billom',          query: 'agence web Billom',                           targetUrl: '/agence-web-billom/',                     gscPosW2: 5.61,  gscImpW2: 44,  gscClicksW2: 3 },
  { id: 'chamalieres',     query: 'agence web Chamalières',                      targetUrl: '/agence-web-chamalieres/',                gscPosW2: 5.2,   gscImpW2: 10,  gscClicksW2: 0 },
  { id: 'issoire',         query: 'agence web Issoire',                          targetUrl: '/agence-web-issoire/',                    gscPosW2: 6.1,   gscImpW2: 16,  gscClicksW2: 0 },
  { id: 'ceyrat',          query: 'agence web Ceyrat',                           targetUrl: '/agence-web-ceyrat/',                     gscPosW2: 6.46,  gscImpW2: 13,  gscClicksW2: 3 },
  { id: 'lempdes',         query: 'agence web Lempdes',                          targetUrl: '/agence-web-lempdes/',                    gscPosW2: 7.5,   gscImpW2: 8,   gscClicksW2: 0 },
  { id: 'thiers',          query: 'agence web Thiers',                           targetUrl: '/agence-web-thiers/',                     gscPosW2: 9.3,   gscImpW2: 14,  gscClicksW2: 0 },
  { id: 'pont-du-chateau', query: 'agence web Pont-du-Château',                  targetUrl: '/agence-web-pont-du-chateau/',             gscPosW2: 11.3,  gscImpW2: 11,  gscClicksW2: 1 },
  { id: 'saint-flour',     query: 'agence web Saint-Flour',                      targetUrl: '/agence-web-saint-flour/',                gscPosW2: 12.14, gscImpW2: 37,  gscClicksW2: 0 },
  { id: 'aubiere',         query: 'agence web Aubière',                          targetUrl: '/agence-web-aubiere/',                    gscPosW2: 34.0,  gscImpW2: 6,   gscClicksW2: 1 },
  { id: 'clermont',        query: 'agence web Clermont-Ferrand',                 targetUrl: '/agence-web-clermont-ferrand/',           gscPosW2: 31.0,  gscImpW2: 54,  gscClicksW2: 0 },
  { id: 'cournon',         query: "agence web Cournon-d'Auvergne",               targetUrl: '/agence-web-cournon-dauvergne/',          gscPosW2: 54.7,  gscImpW2: 12,  gscClicksW2: 0 },

  // === CRÉATION SITE WEB — VILLES ===
  { id: 'creation-billom',     query: 'création site web Billom',                targetUrl: '/agence-web-billom/',                     gscPosW2: 3.0,   gscImpW2: 6,   gscClicksW2: 0 },
  { id: 'creation-saint-flour',query: 'création site web Saint-Flour',           targetUrl: '/agence-web-saint-flour/',                gscPosW2: 16.33, gscImpW2: 3,   gscClicksW2: 0 },
  { id: 'creation-thiers',     query: 'création site web Thiers',                targetUrl: '/agence-web-thiers/',                     gscPosW2: 25.67, gscImpW2: 3,   gscClicksW2: 0 },

  // === SERVICES — REQUÊTES COMMERCIALES ===
  { id: 'tarif-seo',           query: 'tarif seo clermont',                      targetUrl: '/tarifs/',                                gscPosW2: 5.0,   gscImpW2: 15,  gscClicksW2: 2 },
  { id: 'strategie-digitale',  query: 'stratégie digitale clermont-ferrand',     targetUrl: '/strategie-digitale/',                    gscPosW2: 5.33,  gscImpW2: 12,  gscClicksW2: 2 },
  { id: 'reseaux-auvergne',    query: 'gestion des réseaux sociaux auvergne',    targetUrl: '/strategie-digitale/reseaux-sociaux/',    gscPosW2: 5.67,  gscImpW2: 11,  gscClicksW2: 0 },
  { id: 'contenu-instagram',   query: 'création contenu instagram clermont',     targetUrl: '/strategie-digitale/reseaux-sociaux/',    gscPosW2: 5.5,   gscImpW2: 2,   gscClicksW2: 0 },
  { id: 'reseaux-clermont',    query: 'gestion réseaux sociaux clermont',        targetUrl: '/strategie-digitale/reseaux-sociaux/',    gscPosW2: 7.0,   gscImpW2: 3,   gscClicksW2: 0 },
  { id: 'instagram-ads',       query: 'expert instagram ads clermont',           targetUrl: '/strategie-digitale/reseaux-sociaux/',    gscPosW2: 7.25,  gscImpW2: 4,   gscClicksW2: 0 },
  { id: 'audit-seo',           query: 'audit seo clermont-ferrand',              targetUrl: '/audit-seo-gratuit/',                     gscPosW2: 10.0,  gscImpW2: 4,   gscClicksW2: 0 },
  { id: 'site-vitrine-cf',     query: 'site vitrine clermont-ferrand',           targetUrl: '/creation-de-site-internet/site-vitrine/',gscPosW2: 9.0,   gscImpW2: 5,   gscClicksW2: 0 },
  { id: 'site-vitrine',        query: 'site vitrine clermont',                   targetUrl: '/creation-de-site-internet/site-vitrine/',gscPosW2: 11.71, gscImpW2: 24,  gscClicksW2: 1 },
  { id: 'agence-referencement',query: 'agence de référencement',                 targetUrl: '/strategie-digitale/referencement-seo/', gscPosW2: 14.0,  gscImpW2: 1,   gscClicksW2: 1 },
  { id: 'google-ads-cf',       query: 'agence google ads clermont-ferrand',      targetUrl: '/strategie-digitale/google-ads/',         gscPosW2: 22.6,  gscImpW2: 53,  gscClicksW2: 1 },
  { id: 'site-resto',          query: 'création site internet restaurant clermont ferrand', targetUrl: '/creation-de-site-internet/site-restaurant/', gscPosW2: 20.0, gscImpW2: 5, gscClicksW2: 0 },
  { id: 'referencement-seo',   query: 'référencement naturel clermont ferrand',  targetUrl: '/strategie-digitale/referencement-seo/', gscPosW2: 24.1,  gscImpW2: 113, gscClicksW2: 2 },
  { id: 'facebook-ads',        query: 'expert facebook ads clermont',            targetUrl: '/strategie-digitale/reseaux-sociaux/',    gscPosW2: 27.67, gscImpW2: 3,   gscClicksW2: 0 },
  { id: 'agence-seo-cf',       query: 'agence seo clermont ferrand',             targetUrl: '/strategie-digitale/referencement-seo/', gscPosW2: 25.4,  gscImpW2: 30,  gscClicksW2: 0 },
  { id: 'creation-site-cf',    query: 'création site internet Clermont-Ferrand', targetUrl: '/creation-de-site-internet/',             gscPosW2: null,  gscImpW2: null,gscClicksW2: 0 },
  { id: 'referencement-auvergne',query: 'référencement seo auvergne',            targetUrl: '/strategie-digitale/referencement-seo/', gscPosW2: 27.0,  gscImpW2: 1,   gscClicksW2: 0 },
  { id: 'sea-cf',              query: 'agence sea clermont ferrand',             targetUrl: '/strategie-digitale/google-ads/',         gscPosW2: 38.0,  gscImpW2: 3,   gscClicksW2: 0 },
  { id: 'creation-auvergne',   query: 'création site internet auvergne',         targetUrl: '/creation-de-site-internet/',             gscPosW2: 35.0,  gscImpW2: 1,   gscClicksW2: 0 },
  { id: 'agence-web-63',       query: 'agence web puy-de-dôme',                  targetUrl: null,                                     gscPosW2: 31.0,  gscImpW2: 1,   gscClicksW2: 0 },
  { id: 'issoire-comm',        query: 'agence de communication à issoire',       targetUrl: null,                                     gscPosW2: 22.0,  gscImpW2: 1,   gscClicksW2: 0 },
];

const browser = await chromium.launch({
  headless: true,
  args: ['--no-sandbox', '--disable-blink-features=AutomationControlled', '--disable-dev-shm-usage'],
});

const context = await browser.newContext({
  userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
  locale: 'fr-FR',
  timezoneId: 'Europe/Paris',
  viewport: { width: 1280, height: 900 },
  extraHTTPHeaders: { 'Accept-Language': 'fr-FR,fr;q=0.9' },
});

const page = await context.newPage();
await page.addInitScript(() => {
  Object.defineProperty(navigator, 'webdriver', { get: () => undefined });
  Object.defineProperty(navigator, 'plugins', { get: () => [1, 2, 3] });
  Object.defineProperty(navigator, 'languages', { get: () => ['fr-FR', 'fr'] });
});

const results = [];

console.log(`\n📡 SERP Audit W2 — ${QUERIES.length} requêtes via DuckDuckGo HTML\n`);

for (let i = 0; i < QUERIES.length; i++) {
  const q = QUERIES[i];
  process.stdout.write(`[${String(i + 1).padStart(2)}/${QUERIES.length}] "${q.query}"… `);

  try {
    const encoded = encodeURIComponent(q.query);
    await page.goto(
      `https://html.duckduckgo.com/html/?q=${encoded}&kl=fr-fr`,
      { waitUntil: 'domcontentloaded', timeout: 30_000 }
    );
    await page.waitForTimeout(800 + Math.random() * 600);

    const links = await page.evaluate(() => {
      const out = [];
      document.querySelectorAll('.result').forEach((result, idx) => {
        const a = result.querySelector('.result__a');
        const snippet = result.querySelector('.result__snippet');
        if (!a) return;
        let href = a.getAttribute('href') || '';
        if (href.includes('uddg=')) {
          try { href = decodeURIComponent(href.split('uddg=')[1].split('&')[0]); } catch {}
        }
        const title = a.textContent?.trim() || '';
        const desc = snippet?.textContent?.trim() || '';
        out.push({ rank: idx + 1, url: href, title, desc });
      });
      return out;
    });

    let realPos = null;
    let realUrl = null;
    const top5 = links.slice(0, 5);

    for (const link of links) {
      if (link.url.includes('yk-groupe.com') && realPos === null) {
        realPos = link.rank;
        realUrl = link.url.replace('https://yk-groupe.com', '').replace('http://yk-groupe.com', '');
      }
    }

    if (realPos !== null) {
      const medal = realPos === 1 ? '🥇' : realPos === 2 ? '🥈' : realPos === 3 ? '🥉' : '';
      console.log(`pos #${realPos} ${medal}  → ${realUrl}`);
    } else if (links.length === 0) {
      console.log(`⚠️  Aucun résultat`);
    } else {
      console.log(`— hors top ${links.length}`);
    }

    results.push({ ...q, realPos, realUrl, top5, error: null });

  } catch (err) {
    console.log(`Erreur : ${err.message.slice(0, 50)}`);
    results.push({ ...q, realPos: null, realUrl: null, top5: [], error: err.message });
  }

  await page.waitForTimeout(600 + Math.random() * 400);
}

await browser.close();

// ── Export JSON ─────────────────────────────────────────────────────────
const ranked = results.filter(r => typeof r.realPos === 'number');
const output = {
  auditDate: new Date().toISOString().split('T')[0],
  engine: 'DuckDuckGo HTML (fr)',
  totalQueries: results.length,
  ranked: ranked.length,
  top3: ranked.filter(r => r.realPos <= 3).length,
  top10: ranked.filter(r => r.realPos <= 10).length,
  results,
};

writeFileSync('scripts/serp-audit-w2-ddg-results.json', JSON.stringify(output, null, 2));
console.log('\n✅ Résultats exportés → scripts/serp-audit-w2-ddg-results.json\n');

// ── Tableau final ────────────────────────────────────────────────────────
const COL = { query: 50, gsc: 9, ddg: 10, delta: 8, url: 35 };
const line = '─'.repeat(COL.query + COL.gsc + COL.ddg + COL.delta + COL.url + 5);

console.log('═'.repeat(line.length));
console.log(' SERP AUDIT W2 — yk-groupe.com · DuckDuckGo.fr (proxy Google)');
console.log('═'.repeat(line.length));
console.log(
  ` ${'Requête'.padEnd(COL.query)} ${'GSC W2'.padEnd(COL.gsc)} ${'DDG pos'.padEnd(COL.ddg)} ${'Δ'.padEnd(COL.delta)} URL classée`
);
console.log(line);

// Tri par position DDG (classés d'abord, puis hors top)
const sorted = [...results].sort((a, b) => {
  const pa = typeof a.realPos === 'number' ? a.realPos : 999;
  const pb = typeof b.realPos === 'number' ? b.realPos : 999;
  return pa - pb;
});

for (const r of sorted) {
  const gsc = r.gscPosW2 ? r.gscPosW2.toFixed(1) : '—';
  const ddg = typeof r.realPos === 'number' ? `#${r.realPos}` : '—';
  const medal = typeof r.realPos === 'number' ? (r.realPos <= 3 ? (r.realPos === 1 ? '🥇' : r.realPos === 2 ? '🥈' : '🥉') : '') : '';
  let delta = '—';
  if (typeof r.realPos === 'number' && r.gscPosW2) {
    const d = Math.round(r.gscPosW2 - r.realPos);
    delta = d > 0 ? `↑${d}` : d < 0 ? `↓${Math.abs(d)}` : '=';
  }
  const url = (r.realUrl || r.targetUrl || '—').slice(0, COL.url);
  console.log(
    ` ${r.query.padEnd(COL.query)} ${gsc.padEnd(COL.gsc)} ${(ddg + medal).padEnd(COL.ddg)} ${delta.padEnd(COL.delta)} ${url}`
  );
}

console.log(line);
console.log(`\n  Classées : ${output.ranked}/${output.totalQueries} · Top 3 : ${output.top3} · Top 10 : ${output.top10}`);
console.log('\n───── TOP 5 CONCURRENTS — requêtes à fort volume GSC ─────\n');

const highImpact = results.filter(r => (r.gscImpW2 || 0) >= 10).sort((a, b) => (b.gscImpW2 || 0) - (a.gscImpW2 || 0));
for (const r of highImpact) {
  if (!r.top5?.length) continue;
  console.log(`📌 "${r.query}" (GSC: pos ${r.gscPosW2?.toFixed(1) || '—'} · ${r.gscImpW2} imp)`);
  r.top5.forEach(t => {
    const isYK = t.url.includes('yk-groupe.com');
    console.log(`   #${t.rank} ${isYK ? '★ YK ' : '    '} ${t.url.slice(0, 80)}`);
  });
  console.log('');
}
