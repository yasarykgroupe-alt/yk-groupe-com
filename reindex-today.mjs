/**
 * reindex-today.mjs
 * 1. Inspecte toutes les pages modifiées aujourd'hui via GSC URL Inspection API
 * 2. Soumet les pages non-indexées / modifiées via Google Indexing API (service account)
 *
 * Usage : node reindex-today.mjs
 */

import { createSign } from 'crypto';
import { readFileSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

// ─── Config ──────────────────────────────────────────────────────────────────

const SITE_URL = 'https://yk-groupe.com/';
const SA_PATH = resolve(__dirname, 'secrets/gsc-service-account.json');
const OAUTH_PATH = resolve(__dirname, 'secrets/gsc-oauth-client.json');
const TOKEN_PATH = resolve(__dirname, 'secrets/gsc-tokens.json');

const PAGES_TODAY = [
  // Pages modifiées aujourd'hui (code + cannibalization fixes)
  'https://yk-groupe.com/strategie-digitale/reseaux-sociaux/',
  'https://yk-groupe.com/strategie-digitale/referencement-seo/',
  // Nouveaux articles blog insérés en D1 aujourd'hui
  'https://yk-groupe.com/blog/pic-cataroux-michelin-clermont-ferrand-digital/',
  'https://yk-groupe.com/blog/clermont-feira-2026-site-web-exposants/',
  'https://yk-groupe.com/blog/atouts-numeriques-2026-subvention-site-web-auvergne/',
  'https://yk-groupe.com/blog/ete-2026-clermont-ferrand-restaurants-commerces-google/',
  // Blog index (affiche les nouveaux articles)
  'https://yk-groupe.com/blog/',
];

// ─── OAuth refresh (pour URL Inspection API — webmasters.readonly) ────────────

async function refreshOAuthToken() {
  const tokens = JSON.parse(readFileSync(TOKEN_PATH, 'utf8'));
  if (tokens.expiry_date && Date.now() < tokens.expiry_date - 60000) {
    return tokens.access_token;
  }
  const oauth = JSON.parse(readFileSync(OAUTH_PATH, 'utf8'));
  const creds = oauth.installed || oauth.web || oauth;
  const body = new URLSearchParams({
    client_id: creds.client_id,
    client_secret: creds.client_secret,
    refresh_token: tokens.refresh_token,
    grant_type: 'refresh_token',
  });
  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: body.toString(),
  });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(`OAuth refresh failed: ${err}`);
  }
  const data = await res.json();
  return data.access_token;
}

// ─── Service account JWT (pour Indexing API — indexing scope) ─────────────────

function buildJwt(sa, scope) {
  const now = Math.floor(Date.now() / 1000);
  const header = Buffer.from(JSON.stringify({ alg: 'RS256', typ: 'JWT' })).toString('base64url');
  const payload = Buffer.from(
    JSON.stringify({
      iss: sa.client_email,
      scope,
      aud: 'https://oauth2.googleapis.com/token',
      iat: now,
      exp: now + 3600,
    }),
  ).toString('base64url');
  const signing = `${header}.${payload}`;
  const sign = createSign('RSA-SHA256');
  sign.update(signing);
  const sig = sign.sign(sa.private_key, 'base64url');
  return `${signing}.${sig}`;
}

async function getServiceAccountToken(scope) {
  const sa = JSON.parse(readFileSync(SA_PATH, 'utf8'));
  const jwt = buildJwt(sa, scope);
  const body = new URLSearchParams({
    grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
    assertion: jwt,
  });
  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: body.toString(),
  });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(`SA token error: ${err}`);
  }
  const data = await res.json();
  return data.access_token;
}

// ─── URL Inspection ───────────────────────────────────────────────────────────

async function inspectUrl(url, oauthToken) {
  const res = await fetch('https://searchconsole.googleapis.com/v1/urlInspection/index:inspect', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${oauthToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ inspectionUrl: url, siteUrl: SITE_URL }),
  });
  if (!res.ok) {
    const err = await res.text();
    return { error: err };
  }
  const data = await res.json();
  const r = data.inspectionResult?.indexStatusResult;
  return {
    verdict: r?.verdict ?? 'UNKNOWN',
    coverageState: r?.coverageState ?? '—',
    lastCrawlTime: r?.lastCrawlTime ?? null,
    robotsTxtState: r?.robotsTxtState ?? '—',
  };
}

// ─── Indexing API submit ──────────────────────────────────────────────────────

async function submitUrl(url, indexingToken) {
  const res = await fetch('https://indexing.googleapis.com/v3/urlNotifications:publish', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${indexingToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ url, type: 'URL_UPDATED' }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: { message: res.statusText } }));
    return { ok: false, error: err?.error?.message ?? res.statusText };
  }
  const data = await res.json();
  return { ok: true, notifyTime: data.urlNotificationMetadata?.latestUpdate?.notifyTime };
}

// ─── Main ─────────────────────────────────────────────────────────────────────

async function main() {
  console.log('🔐 Authentification GSC...');
  const [oauthToken, indexingToken] = await Promise.all([
    refreshOAuthToken().catch((e) => { console.warn('  ⚠️  OAuth:', e.message); return null; }),
    getServiceAccountToken('https://www.googleapis.com/auth/indexing').catch((e) => {
      console.warn('  ⚠️  Indexing SA:', e.message); return null;
    }),
  ]);

  console.log(`\n📋 ${PAGES_TODAY.length} pages à traiter — modifiées aujourd'hui\n`);
  console.log('─'.repeat(80));

  const results = [];
  for (const url of PAGES_TODAY) {
    const slug = url.replace('https://yk-groupe.com', '');
    process.stdout.write(`\n⏳ ${slug}\n`);

    // 1. Inspection
    let inspection = null;
    if (oauthToken) {
      inspection = await inspectUrl(url, oauthToken);
      const icon = inspection.verdict === 'PASS' ? '✅' : inspection.verdict === 'FAIL' ? '❌' : '⚠️ ';
      console.log(`   Indexation : ${icon} ${inspection.verdict} — ${inspection.coverageState}`);
      if (inspection.lastCrawlTime) {
        console.log(`   Dernier crawl : ${inspection.lastCrawlTime.slice(0, 10)}`);
      } else {
        console.log(`   Dernier crawl : jamais`);
      }
      if (inspection.error) {
        console.log(`   Erreur inspection : ${inspection.error}`);
      }
    } else {
      console.log(`   Inspection : skippée (token OAuth non disponible)`);
    }

    // 2. Soumission Indexing API
    let submission = null;
    if (indexingToken) {
      submission = await submitUrl(url, indexingToken);
      if (submission.ok) {
        console.log(`   Soumission : ✅ acceptée (${submission.notifyTime ?? 'ok'})`);
      } else {
        console.log(`   Soumission : ❌ ${submission.error}`);
      }
    } else {
      console.log(`   Soumission : skippée (token SA non disponible)`);
    }

    results.push({ url, inspection, submission });

    // Rate limit : 1 req/s minimum sur l'API GSC
    await new Promise((r) => setTimeout(r, 1100));
  }

  console.log('\n' + '─'.repeat(80));
  console.log('\n📊 RÉCAPITULATIF\n');

  const indexed = results.filter((r) => r.inspection?.verdict === 'PASS').length;
  const unknown = results.filter((r) => !r.inspection?.verdict || r.inspection?.verdict === 'NEUTRAL').length;
  const submitted = results.filter((r) => r.submission?.ok).length;
  const failedSubmit = results.filter((r) => r.submission && !r.submission.ok).length;

  console.log(`  Pages inspectées  : ${results.length}`);
  console.log(`  Déjà indexées     : ${indexed} ✅`);
  console.log(`  Inconnues/neutres : ${unknown} ⚠️`);
  console.log(`  Soumises OK       : ${submitted} ✅`);
  if (failedSubmit > 0) {
    console.log(`  Soumissions KO    : ${failedSubmit} ❌`);
    console.log('\n  Pages KO (à soumettre manuellement via GSC) :');
    results
      .filter((r) => r.submission && !r.submission.ok)
      .forEach((r) => console.log(`    → ${r.url}`));
  }

  if (indexed + submitted === results.length) {
    console.log('\n  🎉 Toutes les pages sont indexées ou en cours de re-crawl.');
  } else {
    console.log('\n  ℹ️  Google rampera ces URLs dans les 24-48h via /blog/sitemap.xml et le blog index.');
  }
}

main().catch(console.error);
