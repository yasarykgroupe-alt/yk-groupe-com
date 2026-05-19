#!/usr/bin/env node
/**
 * gsc-fetch.mjs — Google Search Console automatic data fetcher
 *
 * Usage:
 *   pnpm gsc                  → weekly + monthly + URL inspection (tout)
 *   pnpm gsc --weekly         → données 7 jours uniquement
 *   pnpm gsc --monthly        → données 28 jours uniquement
 *   pnpm gsc --inspect        → inspection d'indexation uniquement
 *   pnpm gsc --inspect --url https://yk-groupe.com/page/  → URL unique
 *
 * Credentials (ordre de priorité) :
 *   1. Fichier JSON : GOOGLE_SERVICE_ACCOUNT_PATH (ou ./secrets/gsc-service-account.json)
 *   2. Variable JSON : GOOGLE_SERVICE_ACCOUNT_JSON
 *
 * Sortie :
 *   GSC Data/AUTO-YYYY-MM-DD/weekly/  → Requêtes.csv, Pages.csv, Graphique.csv, Appareils.csv, Filtres.csv
 *   GSC Data/AUTO-YYYY-MM-DD/monthly/ → idem
 *   reports/YYYY-MM-DD-gsc-auto.md    → rapport markdown
 */

import { createSign } from 'node:crypto';
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

// ── Config ────────────────────────────────────────────────────────────────────

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');

const SITE_URL = (process.env.GSC_SITE_URL ?? 'https://yk-groupe.com/').replace(/\/?$/, '/');

function loadServiceAccount() {
  // Option 1 : fichier JSON local (recommandé)
  const filePath =
    process.env.GOOGLE_SERVICE_ACCOUNT_PATH ??
    join(ROOT, 'secrets', 'gsc-service-account.json');

  if (existsSync(filePath)) {
    try {
      return JSON.parse(readFileSync(filePath, 'utf-8'));
    } catch {
      console.error(`❌ Impossible de parser : ${filePath}`);
      process.exit(1);
    }
  }

  // Option 2 : variable d'environnement JSON
  if (process.env.GOOGLE_SERVICE_ACCOUNT_JSON) {
    try {
      return JSON.parse(process.env.GOOGLE_SERVICE_ACCOUNT_JSON);
    } catch {
      console.error('❌ GOOGLE_SERVICE_ACCOUNT_JSON n\'est pas un JSON valide.');
      process.exit(1);
    }
  }

  console.error(
    '❌ Credentials Google introuvables.\n' +
    `   → Crée le fichier : secrets/gsc-service-account.json\n` +
    `   → Ou set GOOGLE_SERVICE_ACCOUNT_JSON dans .env\n` +
    '   → Guide : https://console.cloud.google.com/iam-admin/serviceaccounts'
  );
  process.exit(1);
}

// ── JWT + Authentification ────────────────────────────────────────────────────

function createJWT(sa) {
  const header = Buffer.from(JSON.stringify({ alg: 'RS256', typ: 'JWT' })).toString('base64url');
  const now = Math.floor(Date.now() / 1000);
  const payload = Buffer.from(
    JSON.stringify({
      iss: sa.client_email,
      scope: 'https://www.googleapis.com/auth/webmasters.readonly',
      aud: 'https://oauth2.googleapis.com/token',
      iat: now,
      exp: now + 3600,
    })
  ).toString('base64url');

  const sign = createSign('SHA256');
  sign.update(`${header}.${payload}`);
  const sig = sign.sign(sa.private_key, 'base64url');
  return `${header}.${payload}.${sig}`;
}

async function getAccessToken(sa) {
  const jwt = createJWT(sa);
  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth2:grant_type:jwt-bearer',
      assertion: jwt,
    }),
  });
  const data = await res.json();
  if (!data.access_token) {
    console.error('❌ Auth échouée :', JSON.stringify(data, null, 2));
    process.exit(1);
  }
  return data.access_token;
}

// ── Dates (GSC a 3 jours de délai) ───────────────────────────────────────────

function isoDate(daysAgo = 0) {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  return d.toISOString().split('T')[0];
}

const TODAY = isoDate(0);
const END_DATE = isoDate(3);      // données dispo jusqu'à J-3
const WEEKLY_START = isoDate(10); // 7 jours : J-10 → J-3
const MONTHLY_START = isoDate(31); // 28 jours : J-31 → J-3

// ── Search Analytics API ──────────────────────────────────────────────────────

async function searchAnalytics(token, body) {
  const url = `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(SITE_URL)}/searchAnalytics/query`;
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Search Analytics ${res.status}: ${err}`);
  }
  return res.json();
}

// ── URL Inspection API ────────────────────────────────────────────────────────

async function inspectUrl(token, inspectionUrl) {
  const res = await fetch('https://searchconsole.googleapis.com/v1/urlInspection/index:inspect', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ inspectionUrl, siteUrl: SITE_URL }),
  });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(`URL Inspection ${res.status}: ${err}`);
  }
  return res.json();
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

// ── Formatters CSV ────────────────────────────────────────────────────────────

function fmtCtr(ctr) {
  return `${(ctr * 100).toFixed(2)}%`;
}

function fmtPos(pos) {
  return Number(pos.toFixed(2));
}

function rowsToCsv(header, rows, keyMapper, fieldMapper) {
  const lines = [header];
  for (const row of rows) {
    const key = keyMapper(row.keys);
    const { clicks, impressions, ctr, position } = row;
    lines.push(`${key},${clicks},${impressions},${fmtCtr(ctr)},${fmtPos(position)}`);
  }
  return lines.join('\n');
}

function toQueriesCsv(rows) {
  return rowsToCsv(
    'Requêtes les plus fréquentes,Clics,Impressions,CTR,Position',
    rows,
    (keys) => `"${keys[0].replace(/"/g, '""')}"`,
  );
}

function toPagesCsv(rows) {
  return rowsToCsv(
    'Pages les plus populaires,Clics,Impressions,CTR,Position',
    rows,
    (keys) => `"${keys[0]}"`,
  );
}

function toGraphCsv(rows) {
  return rowsToCsv(
    'Date,Clics,Impressions,CTR,Position',
    rows,
    (keys) => keys[0],
  );
}

function toDevicesCsv(rows) {
  return rowsToCsv(
    'Appareils,Clics,Impressions,CTR,Position',
    rows,
    (keys) => keys[0],
  );
}

function toFiltersCsv(startDate, endDate, label) {
  return `Filtre,Valeur\nType de recherche,Web\nDate,${label} (${startDate} → ${endDate})`;
}

// ── Fetch + Save dataset ──────────────────────────────────────────────────────

async function fetchAndSave(token, { label, startDate, endDate, dirSuffix }) {
  console.log(`\n📊 ${label} (${startDate} → ${endDate})...`);

  const dir = join(ROOT, 'GSC Data', `AUTO-${TODAY}`, dirSuffix);
  mkdirSync(dir, { recursive: true });

  // Requêtes
  const qData = await searchAnalytics(token, {
    startDate, endDate,
    dimensions: ['query'],
    rowLimit: 1000,
    searchType: 'web',
  });
  writeFileSync(join(dir, 'Requêtes.csv'), toQueriesCsv(qData.rows ?? []), 'utf-8');
  console.log(`  ✅ Requêtes.csv — ${(qData.rows ?? []).length} lignes`);

  // Pages
  const pData = await searchAnalytics(token, {
    startDate, endDate,
    dimensions: ['page'],
    rowLimit: 500,
    searchType: 'web',
  });
  writeFileSync(join(dir, 'Pages.csv'), toPagesCsv(pData.rows ?? []), 'utf-8');
  console.log(`  ✅ Pages.csv — ${(pData.rows ?? []).length} lignes`);

  // Graphique quotidien
  const gData = await searchAnalytics(token, {
    startDate, endDate,
    dimensions: ['date'],
    rowLimit: 90,
    searchType: 'web',
  });
  writeFileSync(join(dir, 'Graphique.csv'), toGraphCsv(gData.rows ?? []), 'utf-8');
  console.log(`  ✅ Graphique.csv — ${(gData.rows ?? []).length} jours`);

  // Appareils
  const dData = await searchAnalytics(token, {
    startDate, endDate,
    dimensions: ['device'],
    rowLimit: 10,
    searchType: 'web',
  });
  writeFileSync(join(dir, 'Appareils.csv'), toDevicesCsv(dData.rows ?? []), 'utf-8');
  console.log(`  ✅ Appareils.csv`);

  // Filtres (métadonnées)
  writeFileSync(join(dir, 'Filtres.csv'), toFiltersCsv(startDate, endDate, label), 'utf-8');

  return {
    queries: qData.rows ?? [],
    pages: pData.rows ?? [],
    graph: gData.rows ?? [],
    devices: dData.rows ?? [],
  };
}

// ── URL Inspection batch ──────────────────────────────────────────────────────

const KEY_URLS = [
  SITE_URL,
  `${SITE_URL}agence-web-clermont-ferrand/`,
  `${SITE_URL}strategie-digitale/referencement-seo/`,
  `${SITE_URL}strategie-digitale/`,
  `${SITE_URL}strategie-digitale/google-ads/`,
  `${SITE_URL}strategie-digitale/reseaux-sociaux/`,
  `${SITE_URL}strategie-digitale/instagram-ads-clermont-ferrand/`,
  `${SITE_URL}strategie-digitale/facebook-ads-clermont-ferrand/`,
  `${SITE_URL}creation-de-site-internet/`,
  `${SITE_URL}creation-de-site-internet/site-vitrine/`,
  `${SITE_URL}creation-de-site-internet/site-e-commerce/`,
  `${SITE_URL}creation-de-site-internet/hebergement-web/`,
  `${SITE_URL}agence-web-gerzat/`,
  `${SITE_URL}agence-web-aubiere/`,
  `${SITE_URL}agence-web-cournon-dauvergne/`,
  `${SITE_URL}notre-histoire/`,
  `${SITE_URL}nos-realisations/`,
  `${SITE_URL}contact/`,
  `${SITE_URL}audit-seo-gratuit/`,
  `${SITE_URL}faq/`,
];

async function runInspection(token, urls) {
  console.log(`\n🔍 Inspection de ${urls.length} URLs...`);
  const results = [];

  for (const url of urls) {
    try {
      const data = await inspectUrl(token, url);
      const idx = data.inspectionResult?.indexStatusResult ?? {};
      const mobile = data.inspectionResult?.mobileUsabilityResult?.verdict;
      const result = {
        url,
        verdict: idx.verdict ?? 'UNKNOWN',
        coverageState: idx.coverageState ?? '—',
        lastCrawl: idx.lastCrawlTime ? idx.lastCrawlTime.split('T')[0] : '—',
        mobileOk: mobile === 'PASS',
        canonical: idx.googleCanonical ?? '—',
      };
      results.push(result);

      const icon =
        result.verdict === 'PASS' ? '✅' :
        result.verdict === 'NEUTRAL' ? '⚠️' : '❌';
      const short = url.replace(SITE_URL, '/') || '/';
      console.log(`  ${icon} ${short.padEnd(52)} ${result.coverageState} · crawl: ${result.lastCrawl}`);

      await sleep(400); // éviter rate limiting
    } catch (e) {
      results.push({
        url,
        verdict: 'ERROR',
        coverageState: String(e.message).slice(0, 80),
        lastCrawl: '—',
        mobileOk: false,
        canonical: '—',
      });
      console.log(`  💥 ${url} → ${e.message}`);
    }
  }

  return results;
}

// ── Rapport Markdown ──────────────────────────────────────────────────────────

function generateReport({ weekly, monthly, inspection }) {
  const lines = [];

  lines.push(`# Rapport GSC automatique — ${TODAY}`);
  lines.push('');
  lines.push(`> Généré par \`pnpm gsc\` · Site : ${SITE_URL}`);
  lines.push('');

  // ── Résumé hebdo
  if (weekly) {
    const clicks = weekly.graph.reduce((s, r) => s + r.clicks, 0);
    const imp = weekly.graph.reduce((s, r) => s + r.impressions, 0);
    const ctr = imp > 0 ? ((clicks / imp) * 100).toFixed(2) : '0.00';
    const positions = weekly.graph.filter((r) => r.position > 0);
    const avgPos =
      positions.length > 0
        ? (positions.reduce((s, r) => s + r.position, 0) / positions.length).toFixed(1)
        : '—';

    lines.push('## 7 derniers jours');
    lines.push('');
    lines.push('| Métrique | Valeur |');
    lines.push('|---|---|');
    lines.push(`| Clics | **${clicks}** |`);
    lines.push(`| Impressions | **${imp}** |`);
    lines.push(`| CTR moyen | **${ctr}%** |`);
    lines.push(`| Position moyenne | **${avgPos}** |`);
    lines.push('');

    if (weekly.queries.length > 0) {
      lines.push('### Top 15 requêtes (7j)');
      lines.push('| Requête | Clics | Imp | CTR | Pos |');
      lines.push('|---|---|---|---|---|');
      weekly.queries.slice(0, 15).forEach((r) => {
        lines.push(`| ${r.keys[0]} | ${r.clicks} | ${r.impressions} | ${fmtCtr(r.ctr)} | ${fmtPos(r.position)} |`);
      });
      lines.push('');
    }

    if (weekly.pages.length > 0) {
      lines.push('### Top 15 pages (7j)');
      lines.push('| Page | Clics | Imp | CTR | Pos |');
      lines.push('|---|---|---|---|---|');
      weekly.pages.slice(0, 15).forEach((r) => {
        const p = r.keys[0].replace(SITE_URL, '/') || '/';
        lines.push(`| ${p} | ${r.clicks} | ${r.impressions} | ${fmtCtr(r.ctr)} | ${fmtPos(r.position)} |`);
      });
      lines.push('');
    }
  }

  // ── Résumé mensuel
  if (monthly) {
    const clicks = monthly.graph.reduce((s, r) => s + r.clicks, 0);
    const imp = monthly.graph.reduce((s, r) => s + r.impressions, 0);
    const ctr = imp > 0 ? ((clicks / imp) * 100).toFixed(2) : '0.00';

    lines.push('## 28 derniers jours');
    lines.push('');
    lines.push('| Métrique | Valeur |');
    lines.push('|---|---|');
    lines.push(`| Clics | **${clicks}** |`);
    lines.push(`| Impressions | **${imp}** |`);
    lines.push(`| CTR moyen | **${ctr}%** |`);
    lines.push('');

    if (monthly.queries.length > 0) {
      lines.push('### Top 20 requêtes (28j)');
      lines.push('| Requête | Clics | Imp | CTR | Pos |');
      lines.push('|---|---|---|---|---|');
      monthly.queries.slice(0, 20).forEach((r) => {
        lines.push(`| ${r.keys[0]} | ${r.clicks} | ${r.impressions} | ${fmtCtr(r.ctr)} | ${fmtPos(r.position)} |`);
      });
      lines.push('');
    }
  }

  // ── Indexation
  if (inspection) {
    lines.push('## Statut d\'indexation');
    lines.push('');
    lines.push('| Page | Indexée | Couverture | Dernier crawl | Mobile |');
    lines.push('|---|---|---|---|---|');
    inspection.forEach((r) => {
      const icon =
        r.verdict === 'PASS' ? '✅' :
        r.verdict === 'NEUTRAL' ? '⚠️' : '❌';
      const p = (r.url.replace(SITE_URL, '/') || '/').padEnd(1);
      const mobile = r.mobileOk ? '✅' : '❌';
      lines.push(`| \`${p}\` | ${icon} | ${r.coverageState} | ${r.lastCrawl} | ${mobile} |`);
    });
    lines.push('');

    const issues = inspection.filter((r) => r.verdict !== 'PASS');
    if (issues.length > 0) {
      lines.push('### ⚠️ Pages à vérifier manuellement dans GSC');
      issues.forEach((r) => {
        const p = r.url.replace(SITE_URL, '/') || '/';
        lines.push(`- \`${p}\` — ${r.coverageState}`);
      });
      lines.push('');
      lines.push('> Rappel : "Demander l\'indexation" n\'est pas disponible via API — à faire manuellement dans GSC > Inspection d\'URL.');
      lines.push('');
    }
  }

  lines.push('---');
  lines.push(`*Généré automatiquement le ${TODAY} — \`pnpm gsc\`*`);

  return lines.join('\n');
}

// ── Main ──────────────────────────────────────────────────────────────────────

const args = process.argv.slice(2);
const hasWeekly = args.includes('--weekly');
const hasMonthly = args.includes('--monthly');
const hasInspect = args.includes('--inspect');
const urlIdx = args.indexOf('--url');
const singleUrl = urlIdx !== -1 ? args[urlIdx + 1] : null;

// Par défaut (aucun flag) : tout faire
const doWeekly = hasWeekly || (!hasMonthly && !hasInspect);
const doMonthly = hasMonthly || (!hasWeekly && !hasInspect);
const doInspect = hasInspect || (!hasWeekly && !hasMonthly);

console.log('');
console.log('╔═══════════════════════════════════════╗');
console.log('║  GSC Fetch — YK Groupe Search Console ║');
console.log('╚═══════════════════════════════════════╝');
console.log(`📅 Date : ${TODAY}  |  Site : ${SITE_URL}`);
console.log(`🎯 Mode : ${[doWeekly && 'weekly', doMonthly && 'monthly', doInspect && 'inspect'].filter(Boolean).join(' + ')}`);
console.log('');

console.log('🔑 Chargement des credentials...');
const sa = loadServiceAccount();
console.log(`✅ Service account : ${sa.client_email}`);

console.log('🔐 Obtention du token Google...');
const token = await getAccessToken(sa);
console.log('✅ Token obtenu.\n');

let weekly = null;
let monthly = null;
let inspection = null;

if (doWeekly) {
  weekly = await fetchAndSave(token, {
    label: 'Les 7 derniers jours',
    startDate: WEEKLY_START,
    endDate: END_DATE,
    dirSuffix: 'weekly',
  });
}

if (doMonthly) {
  monthly = await fetchAndSave(token, {
    label: 'Les 28 derniers jours',
    startDate: MONTHLY_START,
    endDate: END_DATE,
    dirSuffix: 'monthly',
  });
}

if (doInspect) {
  const urlsToCheck = singleUrl ? [singleUrl] : KEY_URLS;
  inspection = await runInspection(token, urlsToCheck);
}

// ── Sauvegarder le rapport
const reportsDir = join(ROOT, 'reports');
mkdirSync(reportsDir, { recursive: true });
const reportPath = join(reportsDir, `${TODAY}-gsc-auto.md`);
writeFileSync(reportPath, generateReport({ weekly, monthly, inspection }), 'utf-8');

console.log('');
console.log(`📄 Rapport : reports/${TODAY}-gsc-auto.md`);
console.log(`📁 Données : GSC Data/AUTO-${TODAY}/`);
console.log('');
console.log('✅ Terminé !');
console.log('');
