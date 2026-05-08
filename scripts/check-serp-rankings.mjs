/**
 * Vérifie les positions SERP sur Google.fr pour les mots-clés YK Groupe
 * — Navigateur Chrome visible (non-headless) pour contourner la détection bot
 * — Google.fr uniquement, locale fr-FR, timezone Europe/Paris
 *
 * Usage : node scripts/check-serp-rankings.mjs
 */

import { chromium } from 'playwright';
import os from 'os';
import path from 'path';
import fs from 'fs';

const SCREENSHOT_DIR = path.join('scripts', 'serp-screenshots');
if (!fs.existsSync(SCREENSHOT_DIR)) fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });

const KEYWORDS = [
  // ── Pages principales ─────────────────────────────────────────
  { kw: 'agence web Clermont-Ferrand',                    page: '/' },
  { kw: 'agence digitale Auvergne',                       page: '/' },
  { kw: 'création site internet Clermont-Ferrand',        page: '/creation-de-site-internet/' },
  { kw: 'site vitrine Clermont-Ferrand',                  page: '/creation-de-site-internet/site-vitrine/' },
  { kw: 'site vitrine clermont',                          page: '/creation-de-site-internet/site-vitrine/' },
  { kw: 'site e-commerce Clermont-Ferrand',               page: '/creation-de-site-internet/site-e-commerce/' },
  { kw: 'hébergement web Auvergne',                       page: '/creation-de-site-internet/hebergement-web/' },
  { kw: 'stratégie digitale Clermont-Ferrand',            page: '/strategie-digitale/' },
  { kw: 'agence SEO Clermont-Ferrand',                    page: '/strategie-digitale/referencement-seo/' },
  { kw: 'référencement SEO Clermont-Ferrand',             page: '/strategie-digitale/referencement-seo/' },
  { kw: 'tarif SEO Clermont-Ferrand',                     page: '/tarifs/' },
  { kw: 'tarif seo clermont',                             page: '/tarifs/' },
  { kw: 'agence SEA Clermont-Ferrand',                    page: '/strategie-digitale/google-ads/' },
  { kw: 'agence Google Ads Clermont-Ferrand',             page: '/strategie-digitale/google-ads/' },
  { kw: 'gestion réseaux sociaux Auvergne',               page: '/strategie-digitale/reseaux-sociaux/' },
  { kw: 'agence réseaux sociaux Clermont-Ferrand',        page: '/strategie-digitale/reseaux-sociaux/' },
  { kw: 'tarif agence web Clermont-Ferrand',              page: '/tarifs/' },
  { kw: 'FAQ agence web Clermont-Ferrand',                page: '/faq/' },
  { kw: 'réalisations agence web Auvergne',               page: '/nos-realisations/' },
  { kw: 'estimer prix site internet',                     page: '/estimer-mon-projet/' },
  // ── Pages niche (nouvelles, créées 2026-05-08) ────────────────
  { kw: 'création site internet restaurant Clermont-Ferrand', page: '/creation-de-site-internet/site-restaurant/' },
  { kw: 'site internet artisan Clermont-Ferrand',             page: '/creation-de-site-internet/site-artisan/' },
  { kw: 'création site médecin Clermont-Ferrand',             page: '/creation-de-site-internet/site-professionnel-sante/' },
  // ── Villes PILIER ─────────────────────────────────────────────
  { kw: 'agence web Gerzat',             page: '/agence-web-gerzat/' },
  { kw: 'agence web Riom',               page: '/agence-web-riom/' },
  { kw: 'agence web Issoire',            page: '/agence-web-issoire/' },
  { kw: 'agence web Chamalières',        page: '/agence-web-chamalieres/' },
  { kw: 'agence web Vichy',              page: '/agence-web-vichy/' },
  { kw: 'agence web Aubière',            page: '/agence-web-aubiere/' },
  { kw: 'agence web Thiers',             page: '/agence-web-thiers/' },
  { kw: 'agence web Clermont-Ferrand',   page: '/agence-web-clermont-ferrand/' },
  // ── Villes secondaires ────────────────────────────────────────
  { kw: 'agence web Mozac',                  page: '/agence-web-mozac/' },
  { kw: 'agence web Cébazat',                page: '/agence-web-cebazat/' },
  { kw: 'agence web Aulnat',                 page: '/agence-web-aulnat/' },
  { kw: 'agence web Pont-du-Château',        page: '/agence-web-pont-du-chateau/' },
  { kw: 'agence web Lempdes',                page: '/agence-web-lempdes/' },
  { kw: "agence web Cournon-d'Auvergne",     page: '/agence-web-cournon-dauvergne/' },
  { kw: 'agence web Beaumont',               page: '/agence-web-beaumont/' },
  { kw: 'agence web Ceyrat',                 page: '/agence-web-ceyrat/' },
  { kw: 'agence web Royat',                  page: '/agence-web-royat/' },
  { kw: 'agence web Ambert',                 page: '/agence-web-ambert/' },
  { kw: 'agence web Brioude',                page: '/agence-web-brioude/' },
  { kw: 'agence web La Bourboule',           page: '/agence-web-la-bourboule/' },
  { kw: 'agence web Saint-Flour',            page: '/agence-web-saint-flour/' },
  { kw: 'agence web Billom',                 page: '/agence-web-billom/' },
];

const DOMAIN = 'yk-groupe.com';

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function rand(min, max) {
  return min + Math.random() * (max - min);
}

/** Simule un mouvement de souris humain vers un élément */
async function humanMove(page, locator) {
  try {
    const box = await locator.boundingBox();
    if (!box) return;
    await page.mouse.move(
      box.x + rand(5, box.width - 5),
      box.y + rand(5, box.height - 5),
      { steps: Math.floor(rand(8, 20)) },
    );
  } catch {}
}

/** Extrait les résultats Google — structure 2025 (local pack + organiques) */
async function extractGoogleResults(page) {
  // Scroll pour charger tous les résultats
  await page.mouse.wheel(0, 600);
  await sleep(800);
  await page.mouse.wheel(0, 600);
  await sleep(600);

  return page.evaluate((domain) => {
    const results = [];
    const seen = new Set();

    // Zone principale — priorité #rso, fallback center_col ou body
    const area = document.querySelector('#rso, #center_col, #main') ?? document.body;

    // Domaines systèmes à ignorer
    const SKIP = ['google', 'youtube.com', 'maps.google', 'play.google',
                  'mappy.com', 'carrefour', 'bonial.fr', 'facebook.com',
                  'instagram.com', 'twitter.com', 'linkedin.com'];

    const links = [...area.querySelectorAll('a[href^="http"], a[href^="https"]')];

    for (const a of links) {
      try {
        const url = new URL(a.href);
        const host = url.hostname.toLowerCase();
        if (SKIP.some((s) => host.includes(s))) continue;
        if (seen.has(host)) continue;
        seen.add(host);

        // Titre : chercher h3 dans le bloc parent
        const container =
          a.closest('[data-sokoban-container], .g, article, li, [jscontroller]')
          ?? a.parentElement?.parentElement;
        const h3 = container?.querySelector('h3') ?? a.querySelector('h3');
        const title = (h3?.textContent ?? a.textContent ?? '').trim().slice(0, 100);

        results.push({
          position: results.length + 1,
          title,
          url: a.href,
          domain: host.replace('www.', ''),
          isYK: host.includes(domain),
        });
      } catch {}
      if (results.length >= 15) break;
    }
    return results;
  }, DOMAIN);
}

async function searchGoogle(page, keyword) {
  const url = `https://www.google.fr/search?q=${encodeURIComponent(keyword)}&hl=fr&gl=fr&num=10&pws=0`;

  await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30_000 });
  await sleep(rand(1800, 3200));

  // Détecter blocage
  const currentUrl = page.url();
  if (currentUrl.includes('/sorry/') || currentUrl.includes('captcha')) {
    return { blocked: true, results: [] };
  }
  const bodyText = await page.textContent('body').catch(() => '');
  if (bodyText.includes('trafic inhabituel') || bodyText.includes('reCAPTCHA')) {
    return { blocked: true, results: [] };
  }

  // Scroll humain
  await page.mouse.wheel(0, rand(200, 400));
  await sleep(rand(400, 800));

  const results = await extractGoogleResults(page);
  return { blocked: false, results };
}

async function main() {
  console.log('\n🚀 Lancement Chrome — vérification SERP Google.fr\n');
  console.log('═'.repeat(60));

  // Profil temporaire pour ne pas bloquer Chrome ouvert
  const tmpProfile = path.join(os.tmpdir(), 'yk-serp-check-' + Date.now());

  // launchPersistentContext avec profil temporaire — obligatoire quand on passe --user-data-dir avec channel chrome
  const context = await chromium.launchPersistentContext(tmpProfile, {
    headless: false,
    channel: 'chrome',
    slowMo: 80,
    locale: 'fr-FR',
    timezoneId: 'Europe/Paris',
    viewport: { width: 1440, height: 900 },
    userAgent:
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
    extraHTTPHeaders: { 'Accept-Language': 'fr-FR,fr;q=0.9,en;q=0.8' },
    args: [
      '--no-first-run',
      '--no-default-browser-check',
      '--disable-blink-features=AutomationControlled',
    ],
  });

  await context.addInitScript(() => {
    Object.defineProperty(navigator, 'webdriver', { get: () => undefined });
    window.chrome = { runtime: {} };
  });

  const page = await context.newPage();

  // Ouvrir Google.fr pour gérer le consentement GDPR une seule fois
  console.log('\n📋 Ouverture Google.fr — gestion consentement GDPR…');
  await page.goto('https://www.google.fr/', { waitUntil: 'domcontentloaded', timeout: 20_000 });
  await sleep(rand(1500, 2500));

  // Gestion consentement — plusieurs tentatives (popup Google varie)
  const consentHandled = await page.evaluate(async () => {
    // Clic direct via JS pour contourner les problèmes de visibilité
    const selectors = ['#L2AGLb', 'button[id="L2AGLb"]', '.tHlp8d'];
    for (const sel of selectors) {
      const el = document.querySelector(sel);
      if (el) { el.click(); return true; }
    }
    return false;
  });

  if (!consentHandled) {
    // Fallback : chercher par texte et forcer le clic
    try {
      await page.locator('button:has-text("Tout accepter")').first().click({ force: true, timeout: 5000 });
      console.log('✅ Consentement GDPR accepté (force)\n');
    } catch {
      try {
        await page.locator('button:has-text("Accepter")').first().click({ force: true, timeout: 3000 });
        console.log('✅ Consentement GDPR accepté (Accepter)\n');
      } catch {
        console.log('ℹ️  Pas de popup consentement ou déjà accepté\n');
      }
    }
  } else {
    console.log('✅ Consentement GDPR accepté (JS direct)\n');
  }
  await sleep(rand(1200, 2000));

  const report = [];
  let blockedCount = 0;

  for (const { kw, page: targetPage } of KEYWORDS) {
    // Pause anti-bot entre les recherches
    await sleep(rand(3000, 6000));

    let attempt = await searchGoogle(page, kw);

    // Screenshot après chaque recherche
    const screenshotFile = path.join(SCREENSHOT_DIR, kw.replace(/[^a-zA-Z0-9]/g, '-').toLowerCase() + '.png');
    await page.screenshot({ path: screenshotFile, fullPage: false }).catch(() => {});

    // 1 retry si bloqué
    if (attempt.blocked) {
      blockedCount++;
      console.log(`⛔ ${kw} — Google bloqué (tentative ${blockedCount}), pause 15s…`);
      await sleep(15_000);
      attempt = await searchGoogle(page, kw);
    }

    if (attempt.blocked) {
      report.push({ kw, position: null, found: false, top10: [], blocked: true });
      console.log(`❌ ${kw.padEnd(45)} — CAPTCHA persistant`);
      continue;
    }

    const { results } = attempt;
    if (results.length === 0) {
      report.push({ kw, position: null, found: false, top10: [] });
      console.log(`❓ ${kw.padEnd(45)} — 0 résultat extrait`);
      continue;
    }

    const ykResult = results.find((r) => r.isYK);
    const position = ykResult?.position ?? null;

    report.push({
      kw,
      position,
      found: !!ykResult,
      top10: results.map((r) => r.domain),
    });

    const posLabel = position ? `#${position}` : `absent top ${results.length}`;
    const emoji = position === 1 ? '🥇' : position === 2 ? '🥈' : position === 3 ? '🥉' : position ? `📍` : '❌';
    console.log(`${emoji} ${kw.padEnd(45)} ${posLabel}`);

    if (!ykResult && results.length > 0) {
      results.slice(0, 3).forEach((r) => {
        console.log(`   ${r.position}. ${r.domain}`);
      });
    }
  }

  // ── Synthèse ──────────────────────────────────────────────────
  console.log('\n' + '═'.repeat(60));
  console.log('\n📊 SYNTHÈSE POSITIONS — Google.fr · fr-FR · Europe/Paris\n');

  const valid = report.filter((r) => r.found);
  const pos1  = valid.filter((r) => r.position === 1);
  const top3  = valid.filter((r) => r.position && r.position <= 3);
  const top10 = valid.filter((r) => r.position && r.position <= 10);
  const absent = report.filter((r) => !r.found && !r.blocked);
  const blocked = report.filter((r) => r.blocked);

  console.log(`🥇 Position #1   : ${pos1.length}`);
  console.log(`🏆 Top 3         : ${top3.length}`);
  console.log(`📈 Top 10        : ${top10.length}`);
  console.log(`❌ Hors top 10   : ${absent.length}`);
  if (blocked.length) console.log(`⛔ CAPTCHA       : ${blocked.length}`);

  if (pos1.length > 0) {
    console.log('\n✅ Pages en position #1 :');
    pos1.forEach((r) => console.log(`   • ${r.kw}`));
  }
  if (absent.length > 0) {
    console.log('\n⚠️  Hors top 10 :');
    absent.forEach((r) => console.log(`   • ${r.kw}`));
  }

  console.log(`\n📅 ${new Date().toLocaleString('fr-FR')}\n`);

  await context.close();
}

main().catch((err) => {
  console.error('\n❌ Erreur fatale :', err.message);
  process.exit(1);
});
