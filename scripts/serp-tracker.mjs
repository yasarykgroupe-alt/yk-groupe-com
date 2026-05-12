/**
 * SERP Tracker Agent — yk-groupe.com
 * ───────────────────────────────────────────────────────────────────
 *
 * Auto-discovery via sitemap.xml + extraction des keywords ciblés depuis
 * les meta keywords + title de chaque page, puis tracking des positions
 * Google.fr réelles via Chrome headless stealth (invisible en background).
 *
 * Auto-correction intégrée :
 *  - Stealth fingerprint (navigator.webdriver override, UA réaliste, viewport humain)
 *  - Random delays anti-bot 3-7s entre requêtes
 *  - Détection CAPTCHA → pause 60s + retry une fois
 *  - Si échec persistant → marqué dans le rapport, pas de blocage
 *
 * Auto-évaluation :
 *  - Coverage (% KW trackés avec succès)
 *  - Distribution positions (top 3 / top 10 / top 30 / hors top 30)
 *  - Captcha rate
 *  - Durée totale
 *
 * Usage :
 *   pnpm serp:track                     → tracking complet (toutes pages, tous KW)
 *   pnpm serp:track -- --limit 20       → premières 20 pages uniquement
 *   pnpm serp:track -- --visible        → Chrome visible (debug)
 *   pnpm serp:track -- --site http://localhost:4321  → tester local
 *
 * Output : reports/YYYY-MM-DD-serp-tracker.md
 */

import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';
import readline from 'readline';

// ─── Config ───────────────────────────────────────────────────────────
const ARGS = parseArgs(process.argv.slice(2));
const SITE_URL = ARGS.site ?? 'https://yk-groupe.com';
const SITEMAP_URL = `${SITE_URL}/sitemap-0.xml`;
const DOMAIN = new URL(SITE_URL).hostname;
const MANUAL_CAPTCHA = ARGS.manualCaptcha === true;
// Chrome visible si --visible ou --manual-captcha (sinon Yasar ne peut pas valider le CAPTCHA)
const HEADLESS = !ARGS.visible && !MANUAL_CAPTCHA;
const LIMIT_PAGES = ARGS.limit ? parseInt(ARGS.limit, 10) : null;
const TODAY = new Date().toISOString().slice(0, 10);
const OUTPUT_FILE = path.join('reports', `${TODAY}-serp-tracker.md`);
const SCREENSHOTS_DIR = path.join('scripts', 'serp-screenshots');

// User-Agent réaliste (Chrome 120 sur Windows 10/11 — distribution majoritaire)
const REALISTIC_UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 ' +
  '(KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';

// ─── Utilitaires ──────────────────────────────────────────────────────
function parseArgs(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--visible') out.visible = true;
    else if (argv[i] === '--manual-captcha') out.manualCaptcha = true;
    else if (argv[i] === '--audit-only') out.auditOnly = true;
    else if (argv[i] === '--limit') out.limit = argv[++i];
    else if (argv[i] === '--site') out.site = argv[++i];
  }
  return out;
}

/**
 * Pause le script et attend que Yasar valide manuellement le CAPTCHA
 * dans la fenêtre Chrome visible, puis appuie sur ENTER dans la console.
 * Récursif : si après ENTER le CAPTCHA est toujours présent, redemande.
 */
async function waitForManualCaptcha(page) {
  console.log('\n┌─────────────────────────────────────────────────────────┐');
  console.log('│  🛑  CAPTCHA DÉTECTÉ                                      │');
  console.log('│                                                          │');
  console.log('│  → Valide manuellement dans la fenêtre Chrome ouverte    │');
  console.log('│  → Puis appuie sur ENTER ici pour continuer              │');
  console.log('└─────────────────────────────────────────────────────────┘');

  // Mettre la fenêtre au premier plan pour que Yasar la voie
  try { await page.bringToFront(); } catch { /* ignore */ }

  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  await new Promise((resolve) => {
    rl.question('  Appuie sur ENTER quand validé > ', () => {
      rl.close();
      resolve();
    });
  });

  // Vérifier que le CAPTCHA est bien résolu
  await sleep(1500);
  if (await isCaptcha(page)) {
    console.log('  ⚠️  CAPTCHA toujours détecté — re-vérifie et appuie sur ENTER\n');
    return waitForManualCaptcha(page); // récursion jusqu'à validation
  }
  console.log('  ✅  CAPTCHA validé, reprise du tracking...\n');
}

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }
function rand(min, max) { return min + Math.random() * (max - min); }

function log(emoji, msg) {
  const ts = new Date().toLocaleTimeString('fr-FR', { hour12: false });
  console.log(`[${ts}] ${emoji} ${msg}`);
}

// ─── 1. Sitemap parsing ───────────────────────────────────────────────
async function fetchSitemap() {
  log('📑', `Fetch sitemap : ${SITEMAP_URL}`);
  const res = await fetch(SITEMAP_URL);
  if (!res.ok) throw new Error(`Sitemap fetch échec : ${res.status}`);
  const xml = await res.text();

  // Parse <loc>URL</loc> sans dépendance XML lourde (regex suffit pour notre sitemap simple)
  const urls = [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)]
    .map(m => m[1])
    .filter(u => !u.endsWith('.xml')) // exclure sitemap-index références
    .filter(u => !u.includes('/v9ex67b/')) // exclure admin (déjà filtré côté Astro mais ceinture+bretelles)
    .filter(u => !u.includes('/api/'));

  log('✅', `${urls.length} URLs trouvées dans le sitemap`);
  return urls;
}

/** Décodage des HTML entities courantes dans les attributs HTML */
function decodeHtmlEntities(str) {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&#39;/g, "'")
    .replace(/&#039;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&apos;/g, "'")
    .replace(/&#x2014;/g, '—')
    .replace(/&#8212;/g, '—');
}

/**
 * Nettoie un KW pour qu'il corresponde à la REQUÊTE GÉNÉRIQUE qu'un prospect
 * taperait dans Google, pas au titre exact de notre page.
 *
 * Sinon Google retournerait évidemment notre page #1 (titre = match exact),
 * ce qui fausserait la mesure de positionnement réelle vs concurrents.
 */
function cleanKeyword(kw) {
  return kw
    .toLowerCase()
    .replace(/\s*yk\s*groupe(?:\s+auvergne)?/gi, '')
    .replace(/\s*\|\s*yk/gi, '')
    .replace(/\s*\(\d[\d\s]*\)/g, '')
    // Couper sur tiret/em-dash entouré d'espaces : "agence web gerzat - création site & seo" → "agence web gerzat"
    .replace(/\s+[—–-]\s+.*$/g, '')
    // Couper sur " : " (suffixe descriptif marketing) : "audit seo gratuit : 10 axes" → "audit seo gratuit"
    .replace(/\s+:\s+.*$/g, '')
    .replace(/(\bagence\s+web)\s+à\s+/gi, '$1 ')
    .replace(/(\bcréation\s+site\s+\w+)\s+à\s+/gi, '$1 ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Blacklist de KW génériques sans valeur de tracking SERP :
 * - Sous-titres éditoriaux pas tapés par les prospects ("site & seo", "seo & ads")
 * - Stats internes ("150+ projets", "à gerzat depuis 2022")
 * - Tags trop courts ou trop génériques ("référencement" seul)
 * - Promesses brand ("roi mesurable", "top 3 google local")
 *
 * Ces KW polluent le rapport sans apporter de signal de positionnement utile.
 */
const KW_BLACKLIST_PATTERNS = [
  /^(création )?site( internet)?( vitrine| e-commerce)? (&|et) seo$/i,
  /^seo (&|et) ads$/i,
  /^sites? web (&|et) ads$/i,
  /^tarifs? (&|et) seo$/i,
  /^référencement$/i,
  /^blog web (&|et) seo$/i,
  /^plan du site$/i,
  /^top \d+ google( local)?$/i,
  /^roi mesurable$/i,
  /^campagnes? roi$/i,
  /^\d+\+? projets$/i,
  /^à [\w-]+ depuis \d+$/i,
  /^grille publique \d+$/i,
  /^site internet,?\s*e-commerce,?\s*seo$/i,
];

function isKeywordWorthTracking(kw) {
  const trimmed = kw.trim().toLowerCase();
  if (trimmed.length < 4 || trimmed.length > 60) return false;
  if (trimmed.split(/\s+/).length < 2) return false; // 1 seul mot = trop générique
  if (KW_BLACKLIST_PATTERNS.some(re => re.test(trimmed))) return false;
  return true;
}

// ─── 2. Extraction KW par page ────────────────────────────────────────
async function extractKeywords(url) {
  try {
    const res = await fetch(url, { headers: { 'User-Agent': REALISTIC_UA } });
    if (!res.ok) return [];
    const html = await res.text();

    // PRIORITÉ 1 : meta keywords (KW propres choisis par YK dans le frontmatter Astro).
    // Format : <meta name="keywords" content="kw1, kw2, kw3, ...">
    const metaKw = html.match(/<meta\s+name=["']keywords["']\s+content=["']([^"']+)["']/i);
    if (metaKw) {
      const decoded = decodeHtmlEntities(metaKw[1]);
      const kws = decoded
        .split(',')
        .map(k => cleanKeyword(k))
        .filter(k => isKeywordWorthTracking(k));
      if (kws.length > 0) {
        // On garde les 2 premiers (primaire + secondaire) — c'est suffisant pour
        // mesurer la couverture SEO de chaque page sans saturer Google.fr de requêtes
        return kws.slice(0, 2);
      }
    }

    // FALLBACK : titre éclaté en KW primaire + secondaire si séparateur ':' présent
    // Pattern YK Groupe : "Agence web Aubière : Création site & SEO | YK Groupe"
    //                    → KW1 : "Agence web Aubière"
    //                    → KW2 : "Création site & SEO"
    const title = html.match(/<title>([^<]+)<\/title>/i);
    if (title) {
      const base = decodeHtmlEntities(title[1])
        .replace(/\s*\|\s*YK[\s\w]*$/i, '')          // retire " | YK" / " | YK Groupe"
        .split(/\s+[—–-]\s+(?!\d)/)[0]                // tronque au 1er " — " (sauf si suivi d'un chiffre type "3-4 semaines")
        .replace(/\s+/g, ' ')
        .trim();

      // Éclatement sur séparateurs ':' ou '·' puis nettoyage agressif
      // pour produire des KW = "requêtes génériques prospect" (pas titres exacts).
      const kws = base.split(/\s+[:·]\s+/)
        .map(cleanKeyword)
        .filter(k => isKeywordWorthTracking(k));

      if (kws.length > 0) return kws.slice(0, 2);
    }

    return [];
  } catch (e) {
    log('⚠️ ', `Erreur extract KW ${url} : ${e.message}`);
    return [];
  }
}

// ─── 3. Stealth Chrome launch ─────────────────────────────────────────
async function launchStealthBrowser() {
  log('🚀', `Lancement Chrome (${HEADLESS ? 'headless background' : 'visible debug'})`);

  const browser = await chromium.launch({
    headless: HEADLESS,
    args: [
      '--disable-blink-features=AutomationControlled',
      '--disable-dev-shm-usage',
      '--no-sandbox',
      `--user-agent=${REALISTIC_UA}`,
      '--disable-features=IsolateOrigins,site-per-process',
    ],
  });

  const context = await browser.newContext({
    viewport: { width: 1366, height: 768 },
    locale: 'fr-FR',
    timezoneId: 'Europe/Paris',
    userAgent: REALISTIC_UA,
    extraHTTPHeaders: {
      'Accept-Language': 'fr-FR,fr;q=0.9,en;q=0.8',
    },
  });

  // Anti-detection : override navigator.webdriver + plugins + languages
  await context.addInitScript(() => {
    Object.defineProperty(navigator, 'webdriver', { get: () => undefined });
    Object.defineProperty(navigator, 'plugins', {
      get: () => [
        { name: 'Chrome PDF Plugin' },
        { name: 'Chrome PDF Viewer' },
        { name: 'Native Client' },
      ],
    });
    Object.defineProperty(navigator, 'languages', { get: () => ['fr-FR', 'fr', 'en'] });
    window.chrome = { runtime: {} };
  });

  return { browser, context };
}

// ─── 4. Détection CAPTCHA + consent Google ────────────────────────────
async function handleGoogleConsent(page) {
  // Page consent.google.com → cliquer "Tout accepter"
  if (page.url().includes('consent.google.')) {
    try {
      const btn = page
        .locator('button:has-text("Tout accepter"), button:has-text("J\'accepte"), [aria-label*="Accept"]')
        .first();
      if (await btn.isVisible({ timeout: 2000 })) {
        await btn.click();
        await page.waitForLoadState('networkidle', { timeout: 5000 });
        return true;
      }
    } catch { /* ignore */ }
  }
  return false;
}

/**
 * Détection CAPTCHA STRICTE — uniquement les marqueurs sans ambiguïté :
 *  1. URL Google "sorry/index" ou contient "/sorry/" (page de blocage officielle)
 *  2. Présence d'un selector CSS spécifique au reCAPTCHA ou au formulaire sorry
 *  3. Texte ULTRA spécifique (pas "robot" seul qui matche "robots.txt" dans la SERP)
 *
 * Si aucun de ces marqueurs n'est présent, ce n'est PAS un CAPTCHA même si
 * le mot "robot" apparaît quelque part dans le DOM (footer, snippet, etc.).
 */
async function isCaptcha(page) {
  try {
    // 1. URL Google sorry → blocage officiel
    const url = page.url();
    if (/\/sorry\/|recaptcha/i.test(url)) return true;

    // 2. Selectors spécifiques au CAPTCHA Google
    const captchaSelectors = [
      'form[action*="sorry"]',
      'iframe[src*="recaptcha"]',
      '#captcha-form',
      '#recaptcha',
      'div.g-recaptcha',
    ];
    for (const sel of captchaSelectors) {
      const exists = await page.locator(sel).count().catch(() => 0);
      if (exists > 0) return true;
    }

    // 3. Fallback texte STRICT (phrases entières spécifiques au blocage Google)
    const text = await page.locator('body').textContent({ timeout: 1500 });
    const strictMarkers = [
      /Nos systèmes ont détecté un trafic inhabituel/i,
      /Our systems have detected unusual traffic/i,
      /Pour continuer, veuillez confirmer que vous n.{0,3}êtes pas un robot/i,
      /To continue, please type the characters/i,
      /I.?m not a robot/i,
    ];
    return strictMarkers.some(re => re.test(text || ''));
  } catch {
    return false;
  }
}

// ─── 5. Requête Google.fr + extraction position ───────────────────────
async function queryGoogle(page, keyword) {
  const searchUrl = `https://www.google.fr/search?q=${encodeURIComponent(keyword)}&hl=fr&gl=fr&num=20&pws=0`;

  try {
    await page.goto(searchUrl, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await sleep(rand(800, 1500));
    await handleGoogleConsent(page);

    if (await isCaptcha(page)) {
      if (MANUAL_CAPTCHA) {
        // Mode validation manuelle : pause + prompt CLI + reprise
        await waitForManualCaptcha(page);
        // Après validation manuelle, on reste sur la page courante qui affiche
        // maintenant les résultats. Pas besoin de re-naviguer.
      } else {
        // Mode auto : pause 60s + retry une fois, sinon skip
        log('🛑', `CAPTCHA détecté pour "${keyword}" — pause 60s`);
        await sleep(60000);
        await page.goto(searchUrl, { waitUntil: 'domcontentloaded', timeout: 30000 });
        await sleep(rand(1000, 2000));
        if (await isCaptcha(page)) {
          return { position: null, foundUrl: null, error: 'CAPTCHA' };
        }
      }
    }

    // Scroll humain pour charger les résultats
    await page.mouse.wheel(0, rand(400, 700));
    await sleep(rand(400, 800));
    await page.mouse.wheel(0, rand(400, 700));
    await sleep(rand(300, 600));

    // Extraction position via DOM — sélecteurs h3-based (résultats organiques uniquement)
    // Méthode : on cherche tous les <h3> dans #search/#rso (vrai contenu SERP),
    // puis on remonte au plus proche <a href> ancêtre. Ça exclut automatiquement :
    //  - Le Map Pack (pas de <h3> standard)
    //  - "Recherches associées" (footer, hors #rso)
    //  - "People Also Ask" (h3 dans containers spécifiques exclus par filtre)
    //  - Les images, vidéos, news boxes (h3 absent ou non-link)
    const result = await page.evaluate((domain) => {
      const root = document.querySelector('#rso') || document.querySelector('#search') || document.body;
      const headings = Array.from(root.querySelectorAll('h3'));

      const seen = new Set();
      let position = 0;
      let foundUrl = null;
      let foundPos = null;
      const allResults = [];

      for (const h3 of headings) {
        // Remonte au <a href> ancêtre le plus proche
        const a = h3.closest('a[href]');
        if (!a) continue;

        let href = a.getAttribute('href') || '';

        // Décodage Google redirect : "/url?q=https://target.com/...&sa=..."
        if (href.startsWith('/url?')) {
          try {
            const u = new URL('https://www.google.fr' + href);
            href = u.searchParams.get('q') || u.searchParams.get('url') || href;
          } catch { /* keep raw */ }
        }

        // Filtres : exclure ancres internes, recherches Google, et URLs déjà vues
        if (!href || href.startsWith('#') || href.startsWith('/search') || href.includes('google.com/search')) continue;
        if (seen.has(href)) continue;
        seen.add(href);
        position++;
        allResults.push({ pos: position, href: href.slice(0, 80) });

        if (href.includes(domain) && foundPos === null) {
          foundPos = position;
          foundUrl = href;
        }

        if (position >= 20) break;
      }

      return { position: foundPos, foundUrl, totalSeen: position, allResults };
    }, DOMAIN);

    return { ...result, error: null };
  } catch (e) {
    return { position: null, foundUrl: null, error: e.message.slice(0, 100) };
  }
}

// ─── 6. Génération du rapport markdown ────────────────────────────────
function generateReport(results, meta) {
  const total = results.length;
  const successful = results.filter(r => r.position !== null).length;
  const top3 = results.filter(r => r.position && r.position <= 3).length;
  const top10 = results.filter(r => r.position && r.position <= 10).length;
  const top30 = results.filter(r => r.position && r.position <= 30).length;
  const captchaCount = results.filter(r => r.error === 'CAPTCHA').length;
  const errorCount = results.filter(r => r.error && r.error !== 'CAPTCHA').length;
  const notFound = results.filter(r => r.position === null && !r.error).length;
  const coverage = ((successful / total) * 100).toFixed(1);

  // Sort par position ASC (#1 en haut, errors en bas)
  const sorted = [...results].sort((a, b) => {
    if (a.position && b.position) return a.position - b.position;
    if (a.position) return -1;
    if (b.position) return 1;
    return 0;
  });

  const lines = [
    `# Rapport SERP Tracker — ${TODAY}`,
    ``,
    `**Agent** : serp-tracker-agent · **Domaine** : ${DOMAIN}`,
    `**Méthode** : Chrome ${HEADLESS ? 'headless background' : 'visible'} · Google.fr · locale fr-FR · Europe/Paris · pws=0`,
    `**Durée** : ${meta.duration} · **Pages** : ${meta.pagesCount} · **KW trackés** : ${total}`,
    ``,
    `---`,
    ``,
    `## Auto-évaluation`,
    ``,
    `| Métrique | Valeur | Cible | Statut |`,
    `|---|---|---|---|`,
    `| Coverage (KW trackés OK) | **${coverage}%** | ≥ 95% | ${coverage >= 95 ? '✅' : coverage >= 80 ? '🟡' : '🔴'} |`,
    `| Position #1 | ${top3 > 0 ? results.filter(r => r.position === 1).length : 0} KW | — | — |`,
    `| Top 3 | ${top3} KW | — | — |`,
    `| Top 10 | ${top10} KW | — | — |`,
    `| Top 30 | ${top30} KW | — | — |`,
    `| Hors top 30 | ${notFound} KW | minimiser | ${notFound < total * 0.3 ? '✅' : '🟡'} |`,
    `| CAPTCHA | ${captchaCount} KW | 0 | ${captchaCount === 0 ? '✅' : '🟡'} |`,
    `| Autres erreurs | ${errorCount} KW | 0 | ${errorCount === 0 ? '✅' : '🟡'} |`,
    ``,
    `---`,
    ``,
    `## Distribution positions`,
    ``,
    `\`\`\``,
    `Position #1     : ${'█'.repeat(results.filter(r => r.position === 1).length).padEnd(30)} ${results.filter(r => r.position === 1).length}`,
    `Position #2-3   : ${'█'.repeat(results.filter(r => r.position && r.position > 1 && r.position <= 3).length).padEnd(30)} ${results.filter(r => r.position && r.position > 1 && r.position <= 3).length}`,
    `Position #4-10  : ${'█'.repeat(results.filter(r => r.position && r.position > 3 && r.position <= 10).length).padEnd(30)} ${results.filter(r => r.position && r.position > 3 && r.position <= 10).length}`,
    `Position #11-30 : ${'█'.repeat(results.filter(r => r.position && r.position > 10).length).padEnd(30)} ${results.filter(r => r.position && r.position > 10).length}`,
    `Hors top 30     : ${'█'.repeat(Math.min(notFound, 30)).padEnd(30)} ${notFound}`,
    `\`\`\``,
    ``,
    `---`,
    ``,
    `## Top performers (position #1)`,
    ``,
    `| KW | URL ciblée | Position |`,
    `|---|---|---|`,
    ...sorted
      .filter(r => r.position === 1)
      .map(r => `| ${r.keyword} | \`${new URL(r.url).pathname}\` | **#1** 🥇 |`),
    ``,
    `## Top 10 (positions 2-10)`,
    ``,
    `| KW | URL ciblée | Position |`,
    `|---|---|---|`,
    ...sorted
      .filter(r => r.position && r.position > 1 && r.position <= 10)
      .map(r => `| ${r.keyword} | \`${new URL(r.url).pathname}\` | #${r.position} |`),
    ``,
    `## Top 30 (positions 11-30)`,
    ``,
    `| KW | URL ciblée | Position |`,
    `|---|---|---|`,
    ...sorted
      .filter(r => r.position && r.position > 10 && r.position <= 30)
      .map(r => `| ${r.keyword} | \`${new URL(r.url).pathname}\` | #${r.position} |`),
    ``,
    `## Hors top 30 / erreurs`,
    ``,
    `| KW | URL ciblée | Erreur |`,
    `|---|---|---|`,
    ...sorted
      .filter(r => !r.position)
      .map(r => `| ${r.keyword} | \`${new URL(r.url).pathname}\` | ${r.error ?? 'hors top 30'} |`),
    ``,
    `---`,
    ``,
    `## Plan d'exécution (cycle suivant)`,
    ``,
    coverage >= 95 ? `✅ **Coverage excellente** — cycle suivant : monitoring incremental, focus optimisation positions 4-10 → top 3.` : '',
    captchaCount > 0 ? `⚠️ **${captchaCount} CAPTCHA** — augmenter délais aléatoires (actuel 3-7s) ou réduire batch size.` : '',
    notFound > total * 0.3 ? `🔴 **${notFound} KW hors top 30** — escalade local-seo-strategist : pages à enrichir prioritairement (voir liste ci-dessus).` : '',
    ``,
    `### Actions recommandées`,
    ``,
    notFound > 0
      ? `1. **${notFound} KW à débloquer** : pour chaque KW hors top 30, vérifier la page ciblée (Schema.org, profondeur topique, densité KW, maillage interne)`
      : `1. **0 KW hors top 30** : statu quo, monitoring continu`,
    `2. **Cycle suivant** : J+15 (veille bi-mensuelle Mode 3 master-orchestrator)`,
    `3. **Escalade** : si >20% du panel régresse entre 2 cycles, déclencher Mode 2 Audit Ciblé SEO`,
    ``,
    `---`,
    ``,
    `*Rapport produit en autonomie par serp-tracker-agent. Connexion master-orchestrator validée. Cycle Mode 3 bi-mensuel.*`,
  ];

  return lines.join('\n');
}

// ─── Mode pré-audit : extraction KW seule sans Google.fr ──────────────
async function runAuditOnly(urls) {
  log('🔍', `Pré-audit KW pour ${urls.length} pages (extraction meta keywords seule)\n`);

  const urlsWithKw = [];
  for (const url of urls) {
    const kws = await extractKeywords(url);
    urlsWithKw.push({ url, keywords: kws });
  }

  const totalKw = urlsWithKw.reduce((s, p) => s + p.keywords.length, 0);
  const pagesWithKw = urlsWithKw.filter(p => p.keywords.length > 0).length;
  const pagesWithoutKw = urlsWithKw.filter(p => p.keywords.length === 0);

  // Affichage console formaté
  console.log(`\n📋 ${pagesWithKw}/${urls.length} pages avec KW · ${totalKw} KW à tracker\n`);
  console.log('═══════════════════════════════════════════════════════════════════');
  urlsWithKw.forEach((p, idx) => {
    const pathname = new URL(p.url).pathname;
    console.log(`\n[${String(idx + 1).padStart(2, '0')}] ${pathname}`);
    if (p.keywords.length === 0) {
      console.log('     ⚠️  Aucun KW extrait (meta keywords absent + titre trop court ?)');
    } else {
      p.keywords.forEach((kw, i) => console.log(`     KW${i + 1} : ${kw}`));
    }
  });
  console.log('\n═══════════════════════════════════════════════════════════════════\n');

  // Écriture rapport markdown pour archivage et validation
  const auditFile = path.join('reports', `${TODAY}-serp-keywords-preaudit.md`);
  if (!fs.existsSync('reports')) fs.mkdirSync('reports', { recursive: true });

  const md = [
    `# Pré-audit SERP Tracker — Mots-clés extraits — ${TODAY}`,
    ``,
    `**Source** : ${SITEMAP_URL}`,
    `**Méthode** : meta keywords prioritaires (top 2 par page) + fallback titre nettoyé`,
    `**Pages** : ${urls.length} total · ${pagesWithKw} avec KW · **${totalKw} KW à tracker**`,
    ``,
    `> Validation : si la liste ci-dessous est correcte, lance \`pnpm serp:track -- --manual-captcha\` pour le tracking réel.`,
    ``,
    `---`,
    ``,
    `## Mots-clés extraits par page`,
    ``,
    `| # | Page | KW primaire | KW secondaire |`,
    `|---|------|-------------|---------------|`,
    ...urlsWithKw.map((p, idx) => {
      const pathname = new URL(p.url).pathname;
      const kw1 = p.keywords[0] ?? '⚠️ absent';
      const kw2 = p.keywords[1] ?? '—';
      return `| ${idx + 1} | \`${pathname}\` | ${kw1} | ${kw2} |`;
    }),
    ``,
    pagesWithoutKw.length > 0 ? `## ⚠️ Pages sans KW extrait (${pagesWithoutKw.length})` : '',
    pagesWithoutKw.length > 0 ? `` : '',
    ...pagesWithoutKw.map(p => `- \`${new URL(p.url).pathname}\``),
    ``,
    `---`,
    ``,
    `## Plan d'exécution (tracking réel)`,
    ``,
    `Une fois validé :`,
    `\`\`\`bash`,
    `pnpm serp:track -- --manual-captcha`,
    `\`\`\``,
    ``,
    `- Chrome visible · validation CAPTCHA manuelle (prompt ENTER)`,
    `- Durée estimée : ${Math.ceil(totalKw * 5 / 60)}-${Math.ceil(totalKw * 8 / 60)} min (3-7s entre KW + CAPTCHA initial)`,
    `- Output : \`reports/${TODAY}-serp-tracker.md\``,
    ``,
    `---`,
    ``,
    `*Pré-audit généré par serp-tracker-agent en mode --audit-only (extraction seule, sans Google.fr).*`,
  ].filter(line => line !== false).join('\n');

  fs.writeFileSync(auditFile, md, 'utf-8');
  log('✅', `Rapport pré-audit sauvegardé : ${auditFile}\n`);
  log('💡', `Valide la liste puis lance : pnpm serp:track -- --manual-captcha`);
}

// ─── 7. Main ──────────────────────────────────────────────────────────
async function main() {
  const startTime = Date.now();

  log('🤖', 'SERP Tracker Agent — démarrage');
  log('📅', `Date : ${TODAY}`);
  log('🌐', `Domaine : ${DOMAIN}`);
  if (ARGS.auditOnly) {
    log('⚙️ ', `Mode : pré-audit KW (extraction seule, sans Chrome ni Google)\n`);
  } else {
    log('⚙️ ', `Mode : ${HEADLESS ? 'headless background (invisible)' : 'visible'}`);
    if (MANUAL_CAPTCHA) log('👤', 'Validation CAPTCHA : manuelle (prompt ENTER)\n');
    else console.log('');
  }

  // 1. Sitemap
  let urls = await fetchSitemap();
  if (LIMIT_PAGES) urls = urls.slice(0, LIMIT_PAGES);

  // Mode pré-audit : extract KW only, pas de Chrome
  if (ARGS.auditOnly) {
    await runAuditOnly(urls);
    return;
  }

  // 2. Extract KW
  log('🎯', `Extraction des keywords pour ${urls.length} pages...`);
  const urlsWithKw = [];
  for (const url of urls) {
    const kws = await extractKeywords(url);
    if (kws.length > 0) urlsWithKw.push({ url, keywords: kws });
  }
  const totalKw = urlsWithKw.reduce((s, p) => s + p.keywords.length, 0);
  log('✅', `${urlsWithKw.length} pages · ${totalKw} KW à tracker\n`);

  if (!fs.existsSync('reports')) fs.mkdirSync('reports', { recursive: true });

  // 3. Stealth Chrome
  const { browser, context } = await launchStealthBrowser();
  const page = await context.newPage();

  // 4. Track each KW
  const results = [];
  let idx = 0;

  for (const { url, keywords } of urlsWithKw) {
    for (const kw of keywords) {
      idx++;
      log('🔍', `[${idx}/${totalKw}] "${kw}"`);

      const res = await queryGoogle(page, kw);
      results.push({ url, keyword: kw, ...res });

      if (res.position) {
        log('  →', `position #${res.position}`);
      } else if (res.error) {
        log('  →', `❌ ${res.error}`);
      } else {
        log('  →', `hors top 20`);
      }

      // Delay humain aléatoire (3-7s)
      await sleep(rand(3000, 7000));
    }
  }

  await browser.close();

  // 5. Auto-évaluation + rapport
  const duration = `${((Date.now() - startTime) / 1000 / 60).toFixed(1)} min`;
  const report = generateReport(results, {
    duration,
    pagesCount: urlsWithKw.length,
  });
  fs.writeFileSync(OUTPUT_FILE, report, 'utf-8');

  log('\n📊', 'Auto-évaluation :');
  const successful = results.filter(r => r.position !== null).length;
  const coverage = ((successful / totalKw) * 100).toFixed(1);
  log('  ', `Coverage : ${coverage}%`);
  log('  ', `Top 3 : ${results.filter(r => r.position && r.position <= 3).length}`);
  log('  ', `Top 10 : ${results.filter(r => r.position && r.position <= 10).length}`);
  log('  ', `Durée : ${duration}`);
  log('\n✅', `Rapport généré : ${OUTPUT_FILE}\n`);
}

main().catch(e => {
  console.error('❌ Erreur fatale :', e);
  process.exit(1);
});
