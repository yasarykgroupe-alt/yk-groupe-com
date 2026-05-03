/**
 * Usage : ADMIN_TOKEN=<token> node scripts/apply-blog-seo-fix.mjs
 * Appelle POST /api/admin/blog-seo-fix sur v2.yk-groupe.com
 */
import { createHash } from 'node:crypto';

const token = process.env.ADMIN_TOKEN;
if (!token) {
  console.error('❌  ADMIN_TOKEN manquant. Usage : ADMIN_TOKEN=xxx node scripts/apply-blog-seo-fix.mjs');
  process.exit(1);
}

// L'API vérifie que le cookie yk_admin === SHA-256(ADMIN_TOKEN)
const cookieHash = createHash('sha256').update(token).digest('hex');

const res = await fetch('https://v2.yk-groupe.com/api/admin/blog-seo-fix', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Origin': 'https://v2.yk-groupe.com',
    'Cookie': `yk_admin=${cookieHash}`,
  },
});

const data = await res.json();
if (!res.ok) {
  console.error('❌  Erreur HTTP', res.status, JSON.stringify(data));
  process.exit(1);
}

console.log('✅  Résultat :');
for (const r of data.results ?? []) {
  const icon = r.status === 'updated' ? '✓' : '✗';
  console.log(`  ${icon}  ${r.slug} → ${r.status}`);
}
console.log(`\n${data.results?.filter(r => r.status === 'updated').length ?? 0} article(s) mis à jour.`);
