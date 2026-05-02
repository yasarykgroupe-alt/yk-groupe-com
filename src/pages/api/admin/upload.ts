export const prerender = false;

import type { APIRoute } from 'astro';
import { isAdmin } from '@lib/admin-auth';
import { checkOrigin } from '@lib/security';
import { logger } from '@lib/logger';

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });

const MAX_SIZE = 5 * 1024 * 1024;
const ALLOWED = ['image/jpeg', 'image/png', 'image/webp', 'image/avif'];
const EXT: Record<string, string> = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/avif': 'avif' };

// ─── Magic bytes validation (défense contre spoofing Content-Type) ────────────
// `file.type` est fourni par le client et peut être falsifié. On vérifie les
// premiers octets du fichier contre les signatures connues avant tout traitement.

function detectMimeFromBytes(buf: ArrayBuffer): string | null {
  const b = new Uint8Array(buf, 0, Math.min(16, buf.byteLength));
  // JPEG: FF D8 FF
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return 'image/jpeg';
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47 &&
      b[4] === 0x0d && b[5] === 0x0a && b[6] === 0x1a && b[7] === 0x0a) return 'image/png';
  // WebP: RIFF????WEBP
  if (b[0] === 0x52 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x46 &&
      b[8] === 0x57 && b[9] === 0x45 && b[10] === 0x42 && b[11] === 0x50) return 'image/webp';
  // AVIF / AVIS: ????ftyp(avif|avis)
  if (b[4] === 0x66 && b[5] === 0x74 && b[6] === 0x79 && b[7] === 0x70) {
    const brand = String.fromCharCode(b[8], b[9], b[10], b[11]);
    if (brand === 'avif' || brand === 'avis') return 'image/avif';
  }
  return null;
}

const R2_BUCKET = 'yk-images';
const R2_PUBLIC_URL_DEFAULT = 'https://pub-ea0b0db2b9ec4efda66f8d5962932176.r2.dev';

// ─── AWS Signature V4 pour l'API S3 de Cloudflare R2 ─────────────────────────

const toHex = (buf: ArrayBuffer) =>
  Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');

async function sha256(data: ArrayBuffer): Promise<ArrayBuffer> {
  return crypto.subtle.digest('SHA-256', data);
}

async function hmacSha256(key: ArrayBuffer, msg: string): Promise<ArrayBuffer> {
  const k = await crypto.subtle.importKey('raw', key, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return crypto.subtle.sign('HMAC', k, new TextEncoder().encode(msg).buffer as ArrayBuffer);
}

async function signingKey(secret: string, date: string): Promise<ArrayBuffer> {
  let k = await hmacSha256(new TextEncoder().encode('AWS4' + secret).buffer as ArrayBuffer, date);
  k = await hmacSha256(k, 'auto');
  k = await hmacSha256(k, 's3');
  k = await hmacSha256(k, 'aws4_request');
  return k;
}

async function putR2(
  key: string,
  body: ArrayBuffer,
  contentType: string,
  accessKeyId: string,
  secretKey: string,
  accountId: string,
): Promise<Response> {
  const now = new Date();
  // Note: caractères supprimés un par un (tiret, deux-points, point) pour éviter
  // que Tailwind JIT n'interprète une character-class regex comme une classe CSS
  // arbitraire (warning esbuild css-syntax-error sur `<stdin>:NNNN`).
  const amzDate = now.toISOString().replace(/-/g, '').replace(/:/g, '').replace(/\./g, '').slice(0, 15) + 'Z';
  const dateShort = amzDate.slice(0, 8);
  const host = `${accountId}.r2.cloudflarestorage.com`;
  const payloadHash = toHex(await sha256(body));
  const encodedKey = key.split('/').map(encodeURIComponent).join('/');

  const canonicalReq = [
    'PUT',
    `/${R2_BUCKET}/${encodedKey}`,
    '',
    `content-type:${contentType}\nhost:${host}\nx-amz-content-sha256:${payloadHash}\nx-amz-date:${amzDate}\n`,
    'content-type;host;x-amz-content-sha256;x-amz-date',
    payloadHash,
  ].join('\n');

  const credScope = `${dateShort}/auto/s3/aws4_request`;
  const strToSign = `AWS4-HMAC-SHA256\n${amzDate}\n${credScope}\n${toHex(await sha256(new TextEncoder().encode(canonicalReq).buffer as ArrayBuffer))}`;
  const sig = toHex(await hmacSha256(await signingKey(secretKey, dateShort), strToSign));

  return fetch(`https://${host}/${R2_BUCKET}/${encodedKey}`, {
    method: 'PUT',
    headers: {
      'Content-Type': contentType,
      'x-amz-content-sha256': payloadHash,
      'x-amz-date': amzDate,
      'Authorization': `AWS4-HMAC-SHA256 Credential=${accessKeyId}/${credScope}, SignedHeaders=content-type;host;x-amz-content-sha256;x-amz-date, Signature=${sig}`,
    },
    body,
  });
}

// ─── Route POST ───────────────────────────────────────────────────────────────

export const POST: APIRoute = async ({ request, locals, cookies }) => {
  if (!checkOrigin(request, locals.runtime?.env?.ALLOWED_ORIGINS))
    return json({ error: 'Origine non autorisée' }, 403);
  if (!await isAdmin(cookies, locals.runtime?.env)) return json({ error: 'Non autorisé' }, 401);

  const accessKeyId = locals.runtime?.env?.R2_ACCESS_KEY_ID ?? import.meta.env.R2_ACCESS_KEY_ID;
  const secretKey = locals.runtime?.env?.R2_SECRET_ACCESS_KEY ?? import.meta.env.R2_SECRET_ACCESS_KEY;
  const accountId = locals.runtime?.env?.CF_ACCOUNT_ID ?? import.meta.env.CF_ACCOUNT_ID ?? '';
  const r2PublicUrl = locals.runtime?.env?.R2_PUBLIC_URL ?? import.meta.env.R2_PUBLIC_URL ?? R2_PUBLIC_URL_DEFAULT;

  if (!accessKeyId || !secretKey) {
    return json({ error: 'R2_ACCESS_KEY_ID ou R2_SECRET_ACCESS_KEY non configurés dans Cloudflare Pages.' }, 503);
  }
  if (!accountId) {
    return json({ error: 'CF_ACCOUNT_ID non configuré dans Cloudflare Pages.' }, 503);
  }

  let formData: FormData;
  try { formData = await request.formData(); }
  catch { return json({ error: 'Requête invalide' }, 400); }

  const file = formData.get('image');
  if (!file || !(file instanceof File)) return json({ error: 'Champ "image" manquant' }, 400);

  if (!ALLOWED.includes(file.type)) return json({ error: 'Format non supporté — JPEG, PNG, WebP ou AVIF' }, 400);
  if (file.size > MAX_SIZE) return json({ error: 'Fichier trop lourd — 5 MB maximum' }, 400);

  const buffer = await file.arrayBuffer();

  // Vérification des magic bytes (le client peut mentir sur file.type)
  const detectedMime = detectMimeFromBytes(buffer);
  if (!detectedMime || !ALLOWED.includes(detectedMime)) {
    return json({ error: 'Fichier invalide — le contenu ne correspond pas au format déclaré' }, 400);
  }

  const ext = EXT[detectedMime] ?? 'jpg';
  const rawPrefix = (formData.get('prefix') as string | null)?.trim() ?? 'realisations';
  const prefix = rawPrefix === 'blog' ? 'blog' : 'realisations';
  const key = `${prefix}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

  try {
    const res = await putR2(key, buffer, detectedMime, accessKeyId, secretKey, accountId);
    if (!res.ok) {
      const text = await res.text();
      logger.error('admin_upload_r2_error', { status: res.status, body: text.slice(0, 200) });
      return json({ error: 'Une erreur technique est survenue' }, 500);
    }
    return json({ success: true, url: `${r2PublicUrl}/${key}` });
  } catch (e) {
    logger.error('admin_upload_error', { error: e instanceof Error ? e.message : String(e) });
    return json({ error: 'Une erreur technique est survenue' }, 500);
  }
};

// ─── Route DELETE ─────────────────────────────────────────────────────────────
// Suppression d'un objet du bucket R2 via le binding natif (plus simple que S3 V4).
// Le client passe la `key` (ex: realisations/1234-abc.webp). On valide qu'elle reste
// dans le préfixe `realisations/` pour empêcher la suppression d'assets statiques
// (logos, OG images) résidant dans `site/`.

export const DELETE: APIRoute = async ({ request, locals, cookies }) => {
  if (!checkOrigin(request, locals.runtime?.env?.ALLOWED_ORIGINS))
    return json({ error: 'Origine non autorisée' }, 403);
  if (!await isAdmin(cookies, locals.runtime?.env)) return json({ error: 'Non autorisé' }, 401);

  const bucket = locals.runtime?.env?.ASSETS_BUCKET;
  if (!bucket) return json({ error: 'Binding R2 ASSETS_BUCKET non configuré' }, 503);

  let raw: unknown;
  try { raw = await request.json(); }
  catch { return json({ error: 'JSON invalide' }, 400); }

  const body = raw as { key?: unknown };
  const key = typeof body.key === 'string' ? body.key.trim() : '';
  // Validation : non vide, pas d'échappement, scoped au préfixe autorisé
  const validPrefixes = ['realisations/', 'blog/'];
  if (!key || key.includes('..') || !validPrefixes.some((p) => key.startsWith(p))) {
    return json({ error: 'key invalide (doit cibler realisations/… ou blog/…)' }, 400);
  }

  try {
    await bucket.delete(key);
    return json({ success: true });
  } catch (e) {
    logger.error('admin_upload_delete_error', { error: e instanceof Error ? e.message : String(e) });
    return json({ error: 'Une erreur technique est survenue' }, 500);
  }
};
