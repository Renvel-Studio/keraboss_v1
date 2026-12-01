import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = new URL('../', import.meta.url);
await mkdir(new URL('src/assets-compressed/images/', root), { recursive: true });
await sharp(fileURLToPath(new URL('src/assets/images/keraboss-super-k-varkiza.jpg', root)))
  .webp({ quality: 85 })
  .toFile(
    fileURLToPath(new URL('src/assets-compressed/images/keraboss-super-k-varkiza.webp', root)),
  );
console.log('Prepared the official Super K photograph for responsive image generation.');
await mkdir(new URL('public/social/', root), { recursive: true });
await sharp(fileURLToPath(new URL('src/assets/images/keraboss-super-k-varkiza.jpg', root)))
  .resize(1200, 675)
  .jpeg({ quality: 84 })
  .toFile(fileURLToPath(new URL('public/social/super-k.jpg', root)));
