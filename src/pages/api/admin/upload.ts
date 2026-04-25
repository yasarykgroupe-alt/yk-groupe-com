export const prerender = false;

import type { APIRoute } from 'astro';
import { isAdmin } from '@lib/admin-auth';

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });

const MAX_SIZE = 5 * 1024 * 1024; // 5 MB
const ALLOWED = ['image/jpeg', 'image/png', 'image/webp', 'image/avif'];
const EXT: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/avif': 'avif',
};

export const POST: APIRoute = async ({ request, locals, cookies }) => {
  if (!isAdmin(cookies, locals.runtime?.env)) return json({ error: 'Non autorisé' }, 401);

  const bucket = locals.runtime?.env?.IMAGES;
  if (!bucket) return json({ error: 'R2 non configuré — ajoutez le binding IMAGES dans Cloudflare Pages.' }, 503);

  const publicUrl = locals.runtime?.env?.R2_PUBLIC_URL;
  if (!publicUrl) return json({ error: 'R2_PUBLIC_URL non configurée — ajoutez la variable dans Cloudflare Pages.' }, 503);

  let formData: FormData;
  try { formData = await request.formData(); }
  catch { return json({ error: 'Requête invalide' }, 400); }

  const file = formData.get('image');
  if (!file || !(file instanceof File)) return json({ error: 'Champ "image" manquant' }, 400);

  if (!ALLOWED.includes(file.type)) {
    return json({ error: 'Format non supporté — JPEG, PNG, WebP ou AVIF uniquement' }, 400);
  }

  if (file.size > MAX_SIZE) {
    return json({ error: 'Fichier trop lourd — 5 MB maximum' }, 400);
  }

  const ext = EXT[file.type] ?? 'jpg';
  const key = `realisations/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

  try {
    const buffer = await file.arrayBuffer();
    await bucket.put(key, buffer, { httpMetadata: { contentType: file.type } });
    const url = `${publicUrl.replace(/\/$/, '')}/${key}`;
    return json({ success: true, url });
  } catch (e) {
    return json({ error: String(e) }, 500);
  }
};
