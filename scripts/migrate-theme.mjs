#!/usr/bin/env node
/**
 * Migration thème : remplace les couleurs hardcodées Tailwind par les tokens sémantiques.
 * Cible : tous les .astro dans src/pages/ et src/components/ SAUF v9ex67b/ (admin).
 * Run : node scripts/migrate-theme.mjs
 */

import { readFileSync, writeFileSync, readdirSync, statSync } from 'fs';
import { join, extname, relative } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const SRC  = join(ROOT, 'src');

// ─── Table de remplacement : [pattern, remplacement] ─────────────────────────
// Ordre important : du plus spécifique au plus général

const REPLACEMENTS = [
  // ── Backgrounds ──────────────────────────────────────────────────────
  [/bg-\[#07080D\]/g,  'bg-yk-bg'],
  [/bg-\[#0A0B10\]/g,  'bg-yk-bg'],
  [/bg-\[#0A0E1A\]/g,  'bg-yk-bg'],
  [/bg-\[#0D0E18\]/g,  'bg-yk-bg'],
  [/bg-\[#101119\]/g,  'bg-yk-surface'],
  [/bg-\[#181A26\]/g,  'bg-yk-surface-2'],
  [/bg-\[#181B28\]/g,  'bg-yk-surface-2'],
  [/bg-\[#22253A\]/g,  'bg-yk-border'],
  [/bg-\[#1C1F2E\]/g,  'bg-yk-border'],

  // ── Bordures ──────────────────────────────────────────────────────────
  [/border-\[#22253A\]/g, 'border-yk-border'],
  [/border-\[#1C1F2E\]/g, 'border-yk-border'],
  [/border-\[#343855\]/g, 'border-yk-border-2'],
  [/divide-\[#22253A\]/g, 'divide-yk-border'],

  // ── Textes ────────────────────────────────────────────────────────────
  [/text-\[#F4F5FA\]/g,    'text-yk-text'],
  [/text-\[#C9CCE0\]/g,    'text-yk-text-2'],
  [/text-\[#8A8FAA\]/g,    'text-yk-text-muted'],
  [/text-\[#5A5F7A\]/g,    'text-yk-text-dim'],
  [/text-\[#3A3F55\]/g,    'text-yk-text-dim'],
  [/text-\[#343855\]/g,    'text-yk-text-dim'],
  [/text-\[#00E0FF\]/g,    'text-yk-accent'],

  // ── Ring / outline ────────────────────────────────────────────────────
  [/ring-\[#22253A\]/g,    'ring-yk-border'],
  [/ring-\[#00E0FF\]/g,    'ring-yk-accent'],

  // ── Placeholder ───────────────────────────────────────────────────────
  [/placeholder-\[#8A8FAA\]/g, 'placeholder-yk-text-muted'],

  // ── From/via/to (gradient Tailwind) ───────────────────────────────────
  [/from-\[#07080D\]/g,   'from-yk-bg'],
  [/from-\[#101119\]/g,   'from-yk-surface'],
  [/to-\[#101119\]/g,     'to-yk-surface'],
  [/via-\[#101119\]/g,    'via-yk-surface'],

  // ── Inline style — hex hardcodés ──────────────────────────────────────
  // background
  [/background(?:-color)?:\s*#07080D/g, 'background-color: var(--yk-bg)'],
  [/background(?:-color)?:\s*#101119/g, 'background-color: var(--yk-surface)'],
  [/background(?:-color)?:\s*#181A26/g, 'background-color: var(--yk-surface-2)'],
  [/background(?:-color)?:\s*#22253A/g, 'background-color: var(--yk-border)'],
  // color
  [/(?<![a-z-])color:\s*#F4F5FA/g,  'color: var(--yk-text)'],
  [/(?<![a-z-])color:\s*#C9CCE0/g,  'color: var(--yk-text-2)'],
  [/(?<![a-z-])color:\s*#8A8FAA/g,  'color: var(--yk-text-muted)'],
  [/(?<![a-z-])color:\s*#5A5F7A/g,  'color: var(--yk-text-dim)'],
  [/(?<![a-z-])color:\s*#00E0FF/g,  'color: var(--yk-accent)'],
  // border-color
  [/border-color:\s*#22253A/g,  'border-color: var(--yk-border)'],
  [/border-color:\s*#343855/g,  'border-color: var(--yk-border-2)'],
];

// ─── Fichiers exclus ──────────────────────────────────────────────────────────
const EXCLUDED_DIRS  = ['v9ex67b'];
const EXCLUDED_FILES = ['ClientsMap.astro', 'BookingCalendar.astro'];

// ─── Parcours récursif ────────────────────────────────────────────────────────

function walk(dir) {
  const entries = readdirSync(dir);
  const results = [];
  for (const entry of entries) {
    const fullPath = join(dir, entry);
    const stat = statSync(fullPath);
    if (stat.isDirectory()) {
      if (!EXCLUDED_DIRS.includes(entry)) results.push(...walk(fullPath));
    } else if (extname(entry) === '.astro' && !EXCLUDED_FILES.includes(entry)) {
      results.push(fullPath);
    }
  }
  return results;
}

const files = [
  ...walk(join(SRC, 'pages')),
  ...walk(join(SRC, 'components')),
  ...walk(join(SRC, 'layouts')),
];

let totalChanges = 0;

for (const file of files) {
  let content = readFileSync(file, 'utf8');
  const original = content;
  let fileChanges = 0;

  for (const [pattern, replacement] of REPLACEMENTS) {
    const before = content;
    content = content.replace(pattern, replacement);
    if (content !== before) fileChanges++;
  }

  if (content !== original) {
    writeFileSync(file, content, 'utf8');
    console.log(`  ✅ ${relative(ROOT, file)} (${fileChanges} remplacements)`);
    totalChanges += fileChanges;
  }
}

console.log(`\n🎨 Migration terminée — ${totalChanges} remplacements dans ${files.length} fichiers analysés\n`);
