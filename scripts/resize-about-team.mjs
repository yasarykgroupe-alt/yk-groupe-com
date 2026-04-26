import sharp from 'sharp';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const src = join(__dirname, '../public/images/about-team.webp');

await sharp(src).resize(800, 800, { fit: 'cover', position: 'center' }).webp({ quality: 82 }).toFile(join(__dirname, '../public/images/about-team@800.webp'));
await sharp(src).resize(400, 400, { fit: 'cover', position: 'center' }).webp({ quality: 80 }).toFile(join(__dirname, '../public/images/about-team@400.webp'));

console.log('Done — about-team@800.webp + about-team@400.webp generated');
