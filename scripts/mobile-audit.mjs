/**
 * mobile-audit.mjs — Screenshots mobile de toutes les pages clés
 * Usage : node scripts/mobile-audit.mjs
 */
import { chromium } from 'playwright';
import { writeFileSync } from 'fs';

const BASE = 'http://localhost:4321';
const VIEWPORT = { width: 390, height: 844 }; // iPhone 14

const PAGES = [
  { path: '/',                              name: 'home' },
  { path: '/creation-de-site-internet/',    name: 'creation-hub' },
  { path: '/creation-de-site-internet/site-vitrine/', name: 'site-vitrine' },
  { path: '/creation-de-site-internet/site-e-commerce/', name: 'ecommerce' },
  { path: '/creation-de-site-internet/hebergement-web/', name: 'hebergement' },
  { path: '/strategie-digitale/',           name: 'strategie-hub' },
  { path: '/strategie-digitale/referencement-seo/', name: 'seo' },
  { path: '/strategie-digitale/google-ads/', name: 'google-ads' },
  { path: '/strategie-digitale/reseaux-sociaux/', name: 'reseaux-sociaux' },
  { path: '/nos-realisations/',             name: 'realisations' },
  { path: '/faq/',                          name: 'faq' },
  { path: '/contact/',                      name: 'contact' },
  { path: '/notre-histoire/',               name: 'notre-histoire' },
];

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: VIEWPORT, deviceScaleFactor: 2 });
const page = await ctx.newPage();

const results = [];

for (const { path, name } of PAGES) {
  try {
    await page.goto(BASE + path, { waitUntil: 'networkidle', timeout: 15000 });
    await page.waitForTimeout(600);

    // Screenshot full page
    const file = `audit-mobile-${name}.png`;
    await page.screenshot({ path: file, fullPage: true });

    // Collect potential issues via DOM analysis
    const issues = await page.evaluate(() => {
      const problems = [];

      // 1. Overflow horizontal
      const bodyW = document.body.scrollWidth;
      const vw = window.innerWidth;
      if (bodyW > vw + 2) problems.push(`⚠️ Overflow horizontal : bodyScrollWidth=${bodyW} > vw=${vw}`);

      // 2. Textes trop grands pour mobile
      document.querySelectorAll('h1,h2,h3,p,span,li,a').forEach(el => {
        const fs = parseFloat(window.getComputedStyle(el).fontSize);
        const text = el.textContent?.trim().slice(0, 40);
        if (fs > 48 && text) problems.push(`⚠️ Font trop grande ${fs}px : "${text}"`);
      });

      // 3. Éléments qui dépassent du viewport
      document.querySelectorAll('*').forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.right > window.innerWidth + 5 && r.width > 20) {
          const tag = el.tagName + (el.className ? '.' + el.className.toString().split(' ')[0] : '');
          problems.push(`⚠️ Débordement droite: ${tag} right=${Math.round(r.right)}`);
        }
      });

      // 4. Images sans width/height (CLS risk)
      document.querySelectorAll('img').forEach(img => {
        if (!img.width && !img.getAttribute('width')) {
          problems.push(`⚠️ Image sans width/height: ${img.src.slice(-40)}`);
        }
      });

      // 5. Boutons trop petits (< 44px touch target)
      document.querySelectorAll('a,button').forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.height > 0 && r.height < 40 && r.width > 20) {
          const text = el.textContent?.trim().slice(0, 30);
          if (text) problems.push(`⚠️ Touch target petit ${Math.round(r.height)}px : "${text}"`);
        }
      });

      return [...new Set(problems)].slice(0, 20);
    });

    results.push({ name, path, file, issues });
    console.log(`✓ ${name} (${issues.length} issues) → ${file}`);
  } catch (e) {
    results.push({ name, path, file: null, issues: [`❌ Erreur: ${e.message}`] });
    console.log(`✗ ${name} : ${e.message}`);
  }
}

await browser.close();

// Rapport texte
const report = results.map(r => [
  `\n=== ${r.name} (${r.path}) ===`,
  r.file ? `📸 ${r.file}` : '📸 échec screenshot',
  r.issues.length ? r.issues.join('\n') : '✅ Aucun problème détecté',
].join('\n')).join('\n');

writeFileSync('audit-mobile-report.txt', report);
console.log('\n📋 Rapport enregistré : audit-mobile-report.txt');
