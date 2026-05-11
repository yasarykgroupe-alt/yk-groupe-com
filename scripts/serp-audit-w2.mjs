/**
 * SERP Audit W2 — yk-groupe.com
 * Vérifie le positionnement réel Google.fr pour toutes les requêtes
 * significatives identifiées dans le rapport GSC W2 (03-09/05/2026)
 *
 * Usage : node scripts/serp-audit-w2.mjs
 * Sortie : scripts/serp-audit-w2-results.json + tableau console
 */

import { chromium } from 'playwright';
import { writeFileSync } from 'fs';

// ── Toutes les requêtes à vérifier (groupées par catégorie) ─────────────
const QUERIES = [
  // === PAGES VILLES — top performers W2 ===
  { id: 'gerzat',         query: 'agence web Gerzat',                  targetUrl: '/agence-web-gerzat/',         gscPosW2: 3.08,  gscImpW2: 12,  gscCliksW2: 2  },
  { id: 'cebazat',        query: 'agence web Cébazat',                 targetUrl: '/agence-web-cebazat/',        gscPosW2: 3.08,  gscImpW2: 40,  gscCliksW2: 3  },
  { id: 'la-bourboule',   query: 'agence web La Bourboule',            targetUrl: '/agence-web-la-bourboule/',   gscPosW2: 2.14,  gscImpW2: 14,  gscCliksW2: 3  },
  { id: 'billom',         query: 'agence web Billom',                  targetUrl: '/agence-web-billom/',         gscPosW2: 5.61,  gscImpW2: 44,  gscCliksW2: 3  },
  { id: 'mozac',          query: 'agence web Mozac',                   targetUrl: '/agence-web-mozac/',          gscPosW2: 3.56,  gscImpW2: 32,  gscCliksW2: 2  },
  { id: 'ceyrat',         query: 'agence web Ceyrat',                  targetUrl: '/agence-web-ceyrat/',         gscPosW2: 6.46,  gscImpW2: 13,  gscCliksW2: 3  },
  { id: 'aubiere',        query: 'agence web Aubière',                 targetUrl: '/agence-web-aubiere/',        gscPosW2: 34.0,  gscImpW2: 6,   gscCliksW2: 1  },
  { id: 'royat',          query: 'agence web Royat',                   targetUrl: '/agence-web-royat/',          gscPosW2: 2.7,   gscImpW2: 33,  gscCliksW2: 0  },
  { id: 'aulnat',         query: 'agence web Aulnat',                  targetUrl: '/agence-web-aulnat/',         gscPosW2: 2.24,  gscImpW2: 17,  gscCliksW2: 0  },
  { id: 'chamalieres',    query: 'agence web Chamalières',             targetUrl: '/agence-web-chamalieres/',    gscPosW2: 5.2,   gscImpW2: 10,  gscCliksW2: 0  },
  { id: 'lempdes',        query: 'agence web Lempdes',                 targetUrl: '/agence-web-lempdes/',        gscPosW2: 7.5,   gscImpW2: 8,   gscCliksW2: 0  },
  { id: 'pont-du-chateau',query: 'agence web Pont-du-Château',         targetUrl: '/agence-web-pont-du-chateau/',gscPosW2: 11.3,  gscImpW2: 11,  gscCliksW2: 1  },
  { id: 'issoire',        query: 'agence web Issoire',                 targetUrl: '/agence-web-issoire/',        gscPosW2: 6.1,   gscImpW2: 16,  gscCliksW2: 0  },
  { id: 'thiers',         query: 'agence web Thiers',                  targetUrl: '/agence-web-thiers/',         gscPosW2: 9.3,   gscImpW2: 14,  gscCliksW2: 0  },
  { id: 'ambert',         query: 'agence web Ambert',                  targetUrl: '/agence-web-ambert/',         gscPosW2: 3.5,   gscImpW2: 8,   gscCliksW2: 0  },
  { id: 'riom',           query: 'agence web Riom',                    targetUrl: '/agence-web-riom/',           gscPosW2: 1.0,   gscImpW2: 1,   gscCliksW2: 0  },
  { id: 'saint-flour',    query: 'agence web Saint-Flour',             targetUrl: '/agence-web-saint-flour/',    gscPosW2: 12.14, gscImpW2: 37,  gscCliksW2: 0  },
  { id: 'cournon',        query: "agence web Cournon-d'Auvergne",      targetUrl: '/agence-web-cournon-dauvergne/', gscPosW2: 54.7, gscImpW2: 12, gscCliksW2: 0 },
  { id: 'clermont',       query: 'agence web Clermont-Ferrand',        targetUrl: '/agence-web-clermont-ferrand/',  gscPosW2: 31.0,  gscImpW2: 54,  gscCliksW2: 0 },

  // === SERVICES — requêtes clés ===
  { id: 'tarif-seo',          query: 'tarif seo clermont',                      targetUrl: '/tarifs/',                             gscPosW2: 5.0,   gscImpW2: 15,  gscCliksW2: 2  },
  { id: 'tarifs-seo-cf',      query: 'tarif référencement SEO Clermont-Ferrand',targetUrl: '/tarifs/',                             gscPosW2: null,  gscImpW2: null,gscCliksW2: 0  },
  { id: 'audit-seo',          query: 'audit seo clermont-ferrand',              targetUrl: '/audit-seo-gratuit/',                  gscPosW2: 10.0,  gscImpW2: 4,   gscCliksW2: 0  },
  { id: 'agence-seo-cf',      query: 'agence seo clermont ferrand',             targetUrl: '/strategie-digitale/referencement-seo/', gscPosW2: 25.4, gscImpW2: 30,  gscCliksW2: 0  },
  { id: 'referencement-seo',  query: 'référencement naturel clermont ferrand',  targetUrl: '/strategie-digitale/referencement-seo/', gscPosW2: 24.1,  gscImpW2: 113, gscCliksW2: 2  },
  { id: 'referencement-auvergne', query: 'référencement seo auvergne',          targetUrl: '/strategie-digitale/referencement-seo/', gscPosW2: 27.0,  gscImpW2: 1,   gscCliksW2: 0  },
  { id: 'site-vitrine',       query: 'site vitrine clermont',                   targetUrl: '/creation-de-site-internet/site-vitrine/', gscPosW2: 11.71,gscImpW2: 24,  gscCliksW2: 1  },
  { id: 'site-vitrine-cf',    query: 'site vitrine clermont-ferrand',           targetUrl: '/creation-de-site-internet/site-vitrine/', gscPosW2: 9.0,   gscImpW2: 5,   gscCliksW2: 0  },
  { id: 'creation-site-cf',   query: 'création site internet Clermont-Ferrand', targetUrl: '/creation-de-site-internet/',          gscPosW2: null,  gscImpW2: null,gscCliksW2: 0  },
  { id: 'site-resto',         query: 'création site internet restaurant clermont ferrand', targetUrl: '/creation-de-site-internet/site-restaurant/', gscPosW2: 20.0, gscImpW2: 5, gscCliksW2: 0 },
  { id: 'google-ads-cf',      query: 'agence google ads clermont-ferrand',      targetUrl: '/strategie-digitale/google-ads/',       gscPosW2: 22.6,  gscImpW2: 53,  gscCliksW2: 1  },
  { id: 'sea-cf',             query: 'agence sea clermont ferrand',              targetUrl: '/strategie-digitale/google-ads/',       gscPosW2: 38.0,  gscImpW2: 3,   gscCliksW2: 0  },
  { id: 'reseaux-auvergne',   query: 'gestion des réseaux sociaux auvergne',    targetUrl: '/strategie-digitale/reseaux-sociaux/',  gscPosW2: 5.67,  gscImpW2: 11,  gscCliksW2: 0  },
  { id: 'reseaux-clermont',   query: 'gestion réseaux sociaux clermont',        targetUrl: '/strategie-digitale/reseaux-sociaux/',  gscPosW2: 7.0,   gscImpW2: 3,   gscCliksW2: 0  },
  { id: 'instagram-ads',      query: 'expert instagram ads clermont',           targetUrl: '/strategie-digitale/reseaux-sociaux/',  gscPosW2: 7.25,  gscImpW2: 4,   gscCliksW2: 0  },
  { id: 'facebook-ads',       query: 'expert facebook ads clermont',            targetUrl: '/strategie-digitale/reseaux-sociaux/',  gscPosW2: 27.67, gscImpW2: 3,   gscCliksW2: 0  },
  { id: 'contenu-instagram',  query: 'création contenu instagram clermont',     targetUrl: '/strategie-digitale/reseaux-sociaux/',  gscPosW2: 5.5,   gscImpW2: 2,   gscCliksW2: 0  },
  { id: 'strategie-digitale', query: 'stratégie digitale clermont-ferrand',     targetUrl: '/strategie-digitale/',                  gscPosW2: 5.33,  gscImpW2: 12,  gscCliksW2: 2  },

  // === CRÉATION SITE — villes ===
  { id: 'creation-billom',    query: 'création site web Billom',                targetUrl: '/agence-web-billom/',             gscPosW2: 3.0,   gscImpW2: 6,   gscCliksW2: 0  },
  { id: 'creation-thiers',    query: 'création site web Thiers',                targetUrl: '/agence-web-thiers/',             gscPosW2: 25.67, gscImpW2: 3,   gscCliksW2: 0  },
  { id: 'creation-saint-flour',query: 'création site web Saint-Flour',          targetUrl: '/agence-web-saint-flour/',        gscPosW2: 16.33, gscImpW2: 3,   gscCliksW2: 0  },
  { id: 'creation-auvergne',  query: 'création site internet auvergne',         targetUrl: '/creation-de-site-internet/',     gscPosW2: 35.0,  gscImpW2: 1,   gscCliksW2: 0  },

  // === REQUÊTES COMPLÉMENTAIRES IMPORTANTES ===
  { id: 'agence-web-63',      query: 'agence web puy-de-dôme',                  targetUrl: null,                              gscPosW2: 31.0,  gscImpW2: 1,   gscCliksW2: 0  },
  { id: 'agence-referencement',query: 'agence de référencement',                targetUrl: '/strategie-digitale/referencement-seo/', gscPosW2: 14.0, gscImpW2: 1, gscCliksW2: 1 },
  { id: 'agence-communication-issoire', query: 'agence de communication à issoire', targetUrl: null,                          gscPosW2: 22.0,  gscImpW2: 1,   gscCliksW2: 0  },
];

// ── Playwright ──────────────────────────────────────────────────────────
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
  userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
  locale: 'fr-FR',
  timezoneId: 'Europe/Paris',
  viewport: { width: 1280, height: 800 },
  extraHTTPHeaders: { 'Accept-Language': 'fr-FR,fr;q=0.9' },
});

const page = await context.newPage();
await page.addInitScript(() => {
  Object.defineProperty(navigator, 'webdriver', { get: () => undefined });
  Object.defineProperty(navigator, 'plugins', { get: () => [1, 2, 3] });
  Object.defineProperty(navigator, 'languages', { get: () => ['fr-FR', 'fr'] });
});

// Initialisation + consentement GDPR
console.log('\n📡 Initialisation Google.fr…\n');
await page.goto('https://www.google.fr/', { waitUntil: 'domcontentloaded', timeout: 30_000 });
await page.waitForTimeout(1500);

const consentBtn = page.locator('button:has-text("Tout accepter"), button:has-text("J\'accepte")').first();
if (await consentBtn.isVisible({ timeout: 5000 }).catch(() => false)) {
  await consentBtn.click();
  console.log('✓ Consentement GDPR accepté\n');
  await page.waitForTimeout(1200);
}

const results = [];
let captchaHit = false;

for (let i = 0; i < QUERIES.length; i++) {
  const q = QUERIES[i];

  if (captchaHit) {
    results.push({ ...q, realPos: 'CAPTCHA', realUrl: null, top5: [], error: 'CAPTCHA bloqué' });
    continue;
  }

  process.stdout.write(`[${String(i + 1).padStart(2)}/${QUERIES.length}] "${q.query}"… `);

  try {
    const encoded = encodeURIComponent(q.query);
    await page.goto(
      `https://www.google.fr/search?q=${encoded}&hl=fr&gl=FR&num=30`,
      { waitUntil: 'domcontentloaded', timeout: 30_000 }
    );
    await page.waitForTimeout(2000 + Math.random() * 1500);

    const bodyText = await page.textContent('body').catch(() => '');
    if (bodyText.includes('trafic inhabituel') || bodyText.includes('captcha') || bodyText.includes('CAPTCHA')) {
      console.log('CAPTCHA ❌ — pause 10s…');
      captchaHit = true;
      results.push({ ...q, realPos: 'CAPTCHA', realUrl: null, top5: [], error: 'CAPTCHA' });
      await page.waitForTimeout(10_000);
      captchaHit = false; // tentative de reprise
      continue;
    }

    // Extraire résultats organiques (top 30)
    const links = await page.evaluate(() => {
      const seen = new Set();
      const out = [];
      const anchors = [...document.querySelectorAll('#search a[href], #rso a[href]')];
      for (const a of anchors) {
        const href = a.getAttribute('href') || '';
        if (!href.startsWith('http') || href.includes('google.') || seen.has(href)) continue;
        seen.add(href);
        const container = a.closest('.g, [data-sokoban-container], article');
        const title = container?.querySelector('h3')?.textContent?.trim() || a.textContent?.trim() || '';
        out.push({ href, title: title.slice(0, 80) });
      }
      return out;
    });

    let realPos = null;
    let realUrl = null;
    const top5 = [];
    let rank = 0;

    for (const link of links) {
      rank++;
      if (rank <= 5) top5.push({ rank, url: link.href, title: link.title });
      if (link.href.includes('yk-groupe.com') && realPos === null) {
        realPos = rank;
        realUrl = link.href.replace('https://yk-groupe.com', '');
      }
    }

    if (realPos !== null) {
      const medal = realPos === 1 ? '🥇' : realPos === 2 ? '🥈' : realPos === 3 ? '🥉' : '';
      console.log(`pos #${realPos} ${medal}  → ${realUrl}`);
    } else if (rank === 0) {
      console.log(`⚠️  Aucun résultat`);
    } else {
      console.log(`— hors top ${rank}`);
    }

    results.push({ ...q, realPos, realUrl, top5, error: null });

  } catch (err) {
    console.log(`Erreur : ${err.message.slice(0, 50)}`);
    results.push({ ...q, realPos: 'Erreur', realUrl: null, top5: [], error: err.message });
  }

  // Anti-ban : délai aléatoire
  const delay = 2500 + Math.random() * 2000;
  await page.waitForTimeout(delay);
}

await browser.close();

// ── Export JSON ─────────────────────────────────────────────────────────
const output = {
  auditDate: new Date().toISOString().split('T')[0],
  totalQueries: results.length,
  ranked: results.filter(r => typeof r.realPos === 'number').length,
  top3: results.filter(r => typeof r.realPos === 'number' && r.realPos <= 3).length,
  top10: results.filter(r => typeof r.realPos === 'number' && r.realPos <= 10).length,
  results,
};

writeFileSync('scripts/serp-audit-w2-results.json', JSON.stringify(output, null, 2));
console.log('\n✅ Résultats exportés → scripts/serp-audit-w2-results.json');

// ── Tableau récapitulatif console ────────────────────────────────────────
console.log('\n');
console.log('═'.repeat(110));
console.log(' SERP AUDIT W2 — yk-groupe.com — Google.fr');
console.log('═'.repeat(110));
console.log(
  ` ${'Requête'.padEnd(50)} ${'GSC pos'.padEnd(9)} ${'RÉEL pos'.padEnd(10)} ${'Δ'.padEnd(7)} Page classée`
);
console.log('─'.repeat(110));

for (const r of results) {
  const gsc = r.gscPosW2 ? r.gscPosW2.toFixed(1) : '—';
  const real = typeof r.realPos === 'number' ? `#${r.realPos}` : (r.realPos || '—');
  let delta = '—';
  if (typeof r.realPos === 'number' && r.gscPosW2) {
    const d = Math.round(r.gscPosW2 - r.realPos);
    delta = d > 0 ? `↑${d}` : d < 0 ? `↓${Math.abs(d)}` : '=';
  }
  const url = r.realUrl ? r.realUrl.slice(0, 35) : (r.targetUrl || '—').slice(0, 35);
  const medal = typeof r.realPos === 'number' ? (r.realPos === 1 ? '🥇' : r.realPos === 2 ? '🥈' : r.realPos === 3 ? '🥉' : '') : '';
  console.log(
    ` ${r.query.padEnd(50)} ${gsc.padEnd(9)} ${(real + medal).padEnd(10)} ${delta.padEnd(7)} ${url}`
  );
}

console.log('─'.repeat(110));
console.log(`\n  Classées : ${output.ranked}/${output.totalQueries} requêtes · Top 3 : ${output.top3} · Top 10 : ${output.top10}`);
console.log('\nTop 5 concurrents par requête clé :');
for (const r of results.filter(r => r.gscImpW2 && r.gscImpW2 >= 10)) {
  if (r.top5?.length > 0) {
    console.log(`\n  📌 "${r.query}" :`);
    r.top5.forEach((t) => {
      const isYK = t.url.includes('yk-groupe.com');
      console.log(`    #${t.rank} ${isYK ? '★ YK' : '  '} → ${t.url.slice(0, 80)}`);
    });
  }
}
