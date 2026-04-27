#!/usr/bin/env node
/**
 * Upload tous les fichiers de public/images/ vers R2 sous le préfixe "site/".
 *
 * Usage :
 *   R2_ACCESS_KEY_ID=xxx R2_SECRET_ACCESS_KEY=yyy node scripts/upload-to-r2.mjs
 *
 * Les identifiants R2 sont ceux créés dans Cloudflare Dashboard :
 *   R2 → Manage R2 API Tokens → Account API Token (Object Read & Write sur yk-images)
 */

import { readFileSync, readdirSync } from 'fs';
import { join, extname, dirname } from 'path';
import { createHmac, createHash } from 'crypto';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

// ─── Config R2 ────────────────────────────────────────────────────────────────

const CF_ACCOUNT_ID = process.env.CF_ACCOUNT_ID;
const R2_BUCKET     = 'yk-images';
const R2_PUBLIC_URL = 'https://pub-ea0b0db2b9ec4efda66f8d5962932176.r2.dev';
const R2_PREFIX     = 'site';

const ACCESS_KEY_ID = process.env.R2_ACCESS_KEY_ID;
const SECRET_KEY    = process.env.R2_SECRET_ACCESS_KEY;

const missing = [];
if (!CF_ACCOUNT_ID) missing.push('CF_ACCOUNT_ID');
if (!ACCESS_KEY_ID) missing.push('R2_ACCESS_KEY_ID');
if (!SECRET_KEY)    missing.push('R2_SECRET_ACCESS_KEY');

if (missing.length > 0) {
  console.log(`\n⏭️   Upload R2 ignoré — vars manquantes : ${missing.join(', ')}\n   (configurer dans Cloudflare Pages → Settings → Environment Variables pour activer la sync auto des images)\n`);
  process.exit(0);
}

// ─── Types MIME ───────────────────────────────────────────────────────────────

const MIME = {
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.png': 'image/png',  '.webp': 'image/webp',
  '.avif': 'image/avif', '.svg': 'image/svg+xml',
  '.gif': 'image/gif',
};

// ─── AWS Signature V4 (Node.js natif) ────────────────────────────────────────

const toHex = (buf) => Buffer.from(buf).toString('hex');
const sha256 = (data) => createHash('sha256').update(data).digest();
const hmac   = (key, msg) => createHmac('sha256', key).update(msg).digest();

function signingKey(secret, date) {
  let k = hmac(Buffer.from('AWS4' + secret), date);
  k = hmac(k, 'auto');
  k = hmac(k, 's3');
  k = hmac(k, 'aws4_request');
  return k;
}

async function uploadFile(body, key, contentType) {
  const now       = new Date();
  const amzDate   = now.toISOString().replace(/[-:.]/g, '').slice(0, 15) + 'Z';
  const dateShort = amzDate.slice(0, 8);
  const host      = `${CF_ACCOUNT_ID}.r2.cloudflarestorage.com`;
  const hash      = toHex(sha256(body));
  const encKey    = key.split('/').map(encodeURIComponent).join('/');

  const canonical = [
    'PUT',
    `/${R2_BUCKET}/${encKey}`,
    '',
    `content-type:${contentType}\nhost:${host}\nx-amz-content-sha256:${hash}\nx-amz-date:${amzDate}\n`,
    'content-type;host;x-amz-content-sha256;x-amz-date',
    hash,
  ].join('\n');

  const credScope  = `${dateShort}/auto/s3/aws4_request`;
  const strToSign  = `AWS4-HMAC-SHA256\n${amzDate}\n${credScope}\n${toHex(sha256(Buffer.from(canonical)))}`;
  const sig        = toHex(hmac(signingKey(SECRET_KEY, dateShort), strToSign));

  const res = await fetch(`https://${host}/${R2_BUCKET}/${encKey}`, {
    method: 'PUT',
    headers: {
      'Content-Type': contentType,
      'x-amz-content-sha256': hash,
      'x-amz-date': amzDate,
      'Authorization': `AWS4-HMAC-SHA256 Credential=${ACCESS_KEY_ID}/${credScope}, SignedHeaders=content-type;host;x-amz-content-sha256;x-amz-date, Signature=${sig}`,
    },
    body,
  });

  return { ok: res.ok, status: res.status, body: res.ok ? '' : await res.text() };
}

// ─── Scan public/images/ ─────────────────────────────────────────────────────

const IMAGES_DIR = join(__dirname, '..', 'public', 'images');
const files = readdirSync(IMAGES_DIR).filter((f) => {
  const ext = extname(f).toLowerCase();
  return Object.prototype.hasOwnProperty.call(MIME, ext);
});

console.log(`\n📦  Upload vers R2 — ${files.length} fichiers → ${R2_PUBLIC_URL}/${R2_PREFIX}/\n`);

let ok = 0, fail = 0;

for (const file of files) {
  const localPath   = join(IMAGES_DIR, file);
  const contentType = MIME[extname(file).toLowerCase()] ?? 'application/octet-stream';
  const key         = `${R2_PREFIX}/${file}`;

  process.stdout.write(`  ↑ ${file.padEnd(48)}`);

  try {
    const body   = readFileSync(localPath);
    const result = await uploadFile(body, key, contentType);
    if (result.ok) {
      console.log('✅');
      ok++;
    } else {
      console.log(`❌  HTTP ${result.status} — ${result.body.slice(0, 120)}`);
      fail++;
    }
  } catch (err) {
    console.log(`❌  ${err.message}`);
    fail++;
  }
}

console.log(`\n${ok} uploadés ✅   ${fail} échoués ❌`);
if (ok > 0) {
  console.log(`\n🌐  Images disponibles sur : ${R2_PUBLIC_URL}/${R2_PREFIX}/\n`);
}
