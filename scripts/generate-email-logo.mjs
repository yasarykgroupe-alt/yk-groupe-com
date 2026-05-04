/**
 * Génère un PNG du logo YK Groupe avec un fond blanc intégré dans l'image.
 *
 * Pourquoi : Gmail dark mode utilise un algorithme propriétaire qui inverse
 * les couleurs de fond claires. Aucun trick CSS (bgcolor, !important, nested
 * tables) ne fonctionne de façon garantie. La SEULE solution robuste est
 * d'embarquer le rectangle blanc dans les pixels d'une image bitmap : Gmail
 * peut inverser les couleurs CSS, mais ne peut pas modifier les pixels d'une
 * image. Le logo reste donc lisible peu importe le thème système.
 *
 * Output : public/email/logo-yk-on-white.png (~480x140, ~3-5 KB)
 *
 * Usage : node scripts/generate-email-logo.mjs
 */

import sharp from 'sharp';
import { readFile, mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';

const SVG_PATH = resolve('public/images/logo-yk-groupe-black.svg');
const OUT_DIR = resolve('public/email');
const OUT_PATH = resolve(OUT_DIR, 'logo-yk-on-white.png');

// Dimensions cibles (le PNG sera responsive via width="..." dans le HTML email)
const LOGO_WIDTH = 360;        // largeur du logo dans le PNG
const PADDING_X = 60;          // halo blanc à gauche/droite — empêche Gmail
const PADDING_Y = 40;          // halo blanc en haut/bas

await mkdir(OUT_DIR, { recursive: true });

console.log('→ Conversion SVG → PNG via sharp');
const svgContent = await readFile(SVG_PATH);
const logoBuffer = await sharp(svgContent, { density: 300 })
  .resize({ width: LOGO_WIDTH })
  .png({ compressionLevel: 9 })
  .toBuffer();

const logoMeta = await sharp(logoBuffer).metadata();
console.log(`  Logo dimensions : ${logoMeta.width}x${logoMeta.height}`);

const finalWidth = LOGO_WIDTH + 2 * PADDING_X;
const finalHeight = (logoMeta.height ?? 0) + 2 * PADDING_Y;

console.log(`→ Composite logo + halo blanc (${finalWidth}x${finalHeight})`);
await sharp({
  create: {
    width: finalWidth,
    height: finalHeight,
    channels: 4,
    background: { r: 255, g: 255, b: 255, alpha: 1 },
  },
})
  .composite([
    {
      input: logoBuffer,
      top: PADDING_Y,
      left: PADDING_X,
    },
  ])
  .png({ compressionLevel: 9 })
  .toFile(OUT_PATH);

const stats = await sharp(OUT_PATH).metadata();
console.log(`✓ Généré : ${OUT_PATH}`);
console.log(`  ${stats.width}x${stats.height}`);
