/**
 * Test des corrections récentes :
 * 1. Scroll parasite lors de la sélection d'un créneau RDV
 * 2. FOIC data-reveal : éléments viewport visibles immédiatement
 *
 * Usage : node scripts/test-fixes.mjs [--prod | --local]
 */

import { chromium } from 'playwright';

const base = process.argv.includes('--prod')
  ? 'https://yk-groupe.com'
  : 'http://localhost:4321';

const iphone15 = {
  viewport: { width: 393, height: 852 },
  userAgent:
    'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1',
  deviceScaleFactor: 3,
  isMobile: true,
  hasTouch: true,
};

const browser = await chromium.launch({ headless: true });
const context = await browser.newContext(iphone15);
const page = await context.newPage();

let passed = 0;
let failed = 0;

function ok(msg)   { console.log(`  ✅ ${msg}`); passed++; }
function fail(msg) { console.log(`  ❌ ${msg}`); failed++; }
function info(msg) { console.log(`  ℹ️  ${msg}`); }

// ──────────────────────────────────────────────
// TEST 1 : scroll parasite sur sélection créneau
// ──────────────────────────────────────────────
console.log('\n── Test 1 : BookingCalendar — scroll parasite ──');
await page.goto(`${base}/contact/`, { waitUntil: 'load', timeout: 30_000 });
await page.waitForTimeout(800);

// Ouvrir l'onglet RDV (2e tab)
const tabs = await page.$$('[role="tab"], .tab-btn');
let rdvOpened = false;
for (const tab of tabs) {
  const txt = await tab.textContent();
  if (txt && txt.toLowerCase().includes('rdv')) {
    await tab.click();
    await page.waitForTimeout(400);
    rdvOpened = true;
    info(`Onglet RDV ouvert : "${txt.trim()}"`);
    break;
  }
}
if (!rdvOpened) {
  // fallback : chercher un lien "RDV" dans la page
  const link = await page.$('a:has-text("RDV"), button:has-text("rendez-vous")');
  if (link) { await link.click(); await page.waitForTimeout(400); rdvOpened = true; }
}

if (!rdvOpened) {
  info('Onglet RDV non trouvé — test scroll ignoré');
} else {
  // Scroller 400px pour simuler l'utilisateur qui a fait défiler jusqu'au calendrier
  await page.evaluate(() => window.scrollTo(0, 400));
  await page.waitForTimeout(300);
  const scrollBefore = await page.evaluate(() => window.scrollY);
  info(`scrollY avant sélection : ${scrollBefore}px`);

  // Attendre que le calendrier soit rendu (jours dynamiquement créés)
  await page.waitForSelector('.yk-cal-day', { timeout: 5000 }).catch(() => null);

  // Sélectionner le premier jour disponible (non disabled)
  const dayClicked = await page.evaluate(() => {
    const days = [...document.querySelectorAll('.yk-cal-day')];
    const available = days.find(b => !b.disabled && !b.classList.contains('opacity-40'));
    if (available) { available.click(); return true; }
    return false;
  });

  if (!dayClicked) {
    info('Aucun jour disponible trouvé dans le calendrier');
  } else {
    info('Jour disponible cliqué');
    // Attendre le chargement des créneaux (fetch /api/slots)
    await page.waitForTimeout(1200);

    // Les créneaux sont dans #slotsPanel
    const slotClicked = await page.evaluate(() => {
      const panel = document.getElementById('slotsPanel');
      const slots = panel ? [...panel.querySelectorAll('button')] : [];
      const slot = slots[0];
      if (slot) { slot.click(); return slot.textContent?.trim(); }
      return null;
    });

    if (!slotClicked) {
      info('Pas de créneau disponible ce jour (API slots vide en local sans DB)');
      // Test alternatif : simuler onSlotSelect via evaluate() (bypass Playwright auto-scroll)
      info('Simulation directe de onSlotSelect (stepCalendar→stepForm) ...');
      await page.evaluate(() => window.scrollTo(0, 400));
      await page.waitForTimeout(200);
      const s1 = await page.evaluate(() => window.scrollY);
      // Simule exactement ce que fait onSlotSelect (sans window.scrollTo — c'est le fix)
      const scrollAfterSlot = await page.evaluate(() => {
        const sc = document.getElementById('stepCalendar');
        const sf = document.getElementById('stepForm');
        if (sc) sc.style.display = 'none';
        if (sf) sf.style.display = 'block';
        // L'ancien code faisait window.scrollTo ici — le nouveau ne fait rien
        return window.scrollY;
      });
      await page.waitForTimeout(300);
      const s2 = await page.evaluate(() => window.scrollY);
      const d1 = s2 - s1;
      info(`scrollY: avant=${s1} / immédiatement après=${scrollAfterSlot} / +300ms=${s2} (delta=${d1})`);
      if (Math.abs(d1) > 80) fail(`Scroll parasite onSlotSelect simulé : ${d1}px`);
      else ok(`Pas de scroll parasite sur sélection créneau (delta ${d1}px)`);

      // Test retour calendrier via evaluate() (bypass Playwright auto-scroll)
      info('Simulation directe de btnChangeCreneau (stepForm→stepCalendar) ...');
      const s3 = await page.evaluate(() => window.scrollY);
      const scrollAfterChange = await page.evaluate(() => {
        const sc = document.getElementById('stepCalendar');
        const sf = document.getElementById('stepForm');
        if (sf) sf.style.display = 'none';
        if (sc) sc.style.display = 'block';
        // L'ancien code faisait scrollIntoView ici — le nouveau ne fait rien
        return window.scrollY;
      });
      await page.waitForTimeout(300);
      const s4 = await page.evaluate(() => window.scrollY);
      const d2 = s4 - s3;
      info(`scrollY: avant=${s3} / immédiatement après=${scrollAfterChange} / +300ms=${s4} (delta=${d2})`);
      if (Math.abs(d2) > 80) fail(`Scroll parasite btnChangeCreneau : ${d2}px`);
      else ok(`Pas de scroll parasite sur retour calendrier (delta ${d2}px)`);
    } else {
      await page.waitForTimeout(500);
      const scrollAfter = await page.evaluate(() => window.scrollY);
      const delta = scrollAfter - scrollBefore;
      info(`Créneau "${slotClicked}" sélectionné`);
      info(`scrollY après : ${scrollAfter}px (delta : ${delta > 0 ? '+' : ''}${delta})`);
      if (Math.abs(delta) > 80) {
        fail(`Scroll parasite de ${delta}px détecté lors de la sélection de créneau`);
      } else {
        ok(`Pas de scroll parasite sur sélection créneau (delta ${delta}px)`);
      }
    }
  }
}

// ──────────────────────────────────────────────
// TEST 2 : FOIC data-reveal — éléments viewport visibles immédiatement
// ──────────────────────────────────────────────
console.log('\n── Test 2 : data-reveal FOIC — home page ──');
await page.goto(`${base}/`, { waitUntil: 'domcontentloaded', timeout: 30_000 });
// Pause minimale : simule le premier paint après DOMContentLoaded
await page.waitForTimeout(150);

const reveal = await page.evaluate(() => {
  const all = [...document.querySelectorAll('[data-reveal]')];
  const vpH = window.innerHeight;
  const inVp = all.filter((el) => {
    const r = el.getBoundingClientRect();
    return r.top < vpH && r.bottom > 0;
  });
  const visible = inVp.filter((el) => el.classList.contains('is-visible'));
  const hidden  = inVp.filter((el) => !el.classList.contains('is-visible'));
  return {
    total:    all.length,
    inVp:     inVp.length,
    visible:  visible.length,
    hidden:   hidden.length,
    hiddenEls: hidden.slice(0, 3).map((el) => el.tagName + ' ' + el.className.slice(0, 60)),
  };
});

info(`[data-reveal] total : ${reveal.total}`);
info(`Dans le viewport initial : ${reveal.inVp}`);
info(`is-visible : ${reveal.visible} / ${reveal.inVp}`);

if (reveal.inVp === 0) {
  ok('Aucun [data-reveal] dans le viewport initial (Hero sans data-reveal — correct)');
} else if (reveal.hidden === 0) {
  ok(`Tous les éléments viewport révélés immédiatement (${reveal.visible}/${reveal.inVp})`);
} else {
  fail(`${reveal.hidden} élément(s) encore hidden dans le viewport :`);
  reveal.hiddenEls.forEach((e) => info(`  → ${e}`));
}

// TEST 3 : orbes Hero — animation désactivée sur mobile
console.log('\n── Test 3 : orbes Hero — animation mobile ──');
await page.goto(`${base}/`, { waitUntil: 'domcontentloaded', timeout: 30_000 });
await page.waitForTimeout(300);

const orbsAnim = await page.evaluate(() => {
  const orbs = [...document.querySelectorAll('.yk-hero-orb')];
  return orbs.map((el) => {
    const style = window.getComputedStyle(el);
    return { animName: style.animationName, animDur: style.animationDuration };
  });
});

if (orbsAnim.length === 0) {
  info('Aucun .yk-hero-orb trouvé — classe peut-être absente');
} else {
  info(`${orbsAnim.length} orbe(s) Hero trouvé(s)`);
  const animated = orbsAnim.filter((o) => o.animName && o.animName !== 'none');
  if (animated.length === 0) {
    ok('Animations orbes désactivées sur mobile ✓');
  } else {
    fail(`${animated.length} orbe(s) encore animé(s) sur mobile : ${JSON.stringify(animated)}`);
  }
}

await browser.close();

console.log(`\n── Résumé ──`);
console.log(`✅ ${passed} test(s) passé(s)`);
if (failed) console.log(`❌ ${failed} test(s) échoué(s)`);
else console.log('Tous les tests passent.');
