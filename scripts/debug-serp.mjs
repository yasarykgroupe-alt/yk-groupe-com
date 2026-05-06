/**
 * Debug — capture le HTML d'une page Google.fr pour corriger les sélecteurs
 * Usage : node scripts/debug-serp.mjs
 */
import { chromium } from 'playwright';
import os from 'os';
import path from 'path';
import fs from 'fs';

const tmpProfile = path.join(os.tmpdir(), 'yk-serp-debug-' + Date.now());

const context = await chromium.launchPersistentContext(tmpProfile, {
  headless: false,
  channel: 'chrome',
  slowMo: 60,
  locale: 'fr-FR',
  timezoneId: 'Europe/Paris',
  viewport: { width: 1440, height: 900 },
  userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
  extraHTTPHeaders: { 'Accept-Language': 'fr-FR,fr;q=0.9' },
  args: ['--no-first-run', '--disable-blink-features=AutomationControlled'],
});

await context.addInitScript(() => {
  Object.defineProperty(navigator, 'webdriver', { get: () => undefined });
});

const page = await context.newPage();

// Aller sur Google.fr
await page.goto('https://www.google.fr/', { waitUntil: 'domcontentloaded', timeout: 20_000 });
await new Promise(r => setTimeout(r, 2000));

// Consentement JS direct
await page.evaluate(() => {
  const el = document.querySelector('#L2AGLb, .tHlp8d');
  if (el) el.click();
});
await new Promise(r => setTimeout(r, 1500));

// Recherche
await page.goto('https://www.google.fr/search?q=agence+web+Gerzat&hl=fr&gl=fr&num=10&pws=0', {
  waitUntil: 'domcontentloaded',
  timeout: 30_000,
});
await new Promise(r => setTimeout(r, 3000));

// Screenshot
await page.screenshot({ path: 'scripts/debug-serp.png', fullPage: false });

// Dump HTML + analyse des liens
const analysis = await page.evaluate(() => {
  const allLinks = [...document.querySelectorAll('a[href]')]
    .filter(a => {
      try {
        const u = new URL(a.href);
        return !u.hostname.includes('google') && u.protocol.startsWith('http');
      } catch { return false; }
    })
    .slice(0, 20)
    .map((a, i) => ({
      idx: i,
      href: a.href,
      text: a.textContent?.trim().slice(0, 60),
      parentClass: a.parentElement?.className?.slice(0, 80),
      grandParentClass: a.parentElement?.parentElement?.className?.slice(0, 80),
    }));

  // IDs pertinents sur la page
  const containers = ['rso', 'search', 'center_col', 'rcnt', 'main'].map(id => ({
    id,
    exists: !!document.getElementById(id),
    childCount: document.getElementById(id)?.children.length ?? 0,
  }));

  // Tous les éléments avec data-attribs notables
  const dataEls = [...document.querySelectorAll('[data-sokoban-container], [data-hveid], [jscontroller]')]
    .slice(0, 5)
    .map(el => ({
      tag: el.tagName,
      classes: el.className?.slice(0, 80),
      dataAttrs: Object.keys(el.dataset).slice(0, 5),
    }));

  return { allLinks, containers, dataEls, title: document.title, url: location.href };
});

console.log('\n📋 URL actuelle:', analysis.url);
console.log('📋 Titre page:', analysis.title);
console.log('\n📦 Containers:');
analysis.containers.forEach(c => console.log(`  #${c.id}: ${c.exists ? `✅ (${c.childCount} enfants)` : '❌'}`));
console.log('\n🔗 Liens externes trouvés (top 20):');
analysis.allLinks.forEach(l => console.log(`  ${l.idx + 1}. ${new URL(l.href).hostname} — "${l.text}"`));
console.log('\n🏷️  Éléments data-attrs:');
analysis.dataEls.forEach(el => console.log(`  <${el.tag} class="${el.classes}" data=${JSON.stringify(el.dataAttrs)}>`));

console.log('\n📸 Screenshot sauvegardé : scripts/debug-serp.png');

await context.close();
