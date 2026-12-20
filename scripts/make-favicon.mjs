/*
 * Dev-only. Derives the site icon from the two feathers in the client's own
 * logo artwork (CLAUDE.md D6, D28: the live site has no favicon, and icons are
 * never hand-drawn). Raster sizes only, because the source is raster.
 *
 * Run: npm run make-favicon
 */
import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const src = path.join(root, 'src/assets/images/Abi-logo-arrows_only-512px.gif');
const out = path.join(root, 'public');
await mkdir(out, { recursive: true });

// The feathers fill the left of the artwork; the arrow shafts and heads are to
// the right of this column.
const FEATHERS_WIDTH = 205;
const art = await sharp(src).metadata();
const cropped = await sharp(src)
  .extract({ left: 0, top: 0, width: FEATHERS_WIDTH, height: art.height })
  .png()
  .toBuffer();
const { data, info } = await sharp(cropped)
  .trim({ threshold: 1 })
  .png()
  .toBuffer({ resolveWithObject: true });
console.log('trimmed feathers:', info.width, 'x', info.height);

// Square it on a transparent canvas with a small breathing margin.
const side = Math.max(info.width, info.height);
const pad = Math.round(side * 0.04);
const canvas = side + pad * 2;

const squared = await sharp({
  create: {
    width: canvas,
    height: canvas,
    channels: 4,
    background: { r: 0, g: 0, b: 0, alpha: 0 },
  },
})
  .composite([
    {
      input: data,
      left: Math.round((canvas - info.width) / 2),
      top: Math.round((canvas - info.height) / 2),
    },
  ])
  .png()
  .toBuffer();

// Transparent PNGs for the browser tab; opaque white for apple-touch-icon,
// which is composited on an unknown background by iOS.
for (const size of [16, 32, 48, 192, 512]) {
  await sharp(squared)
    .resize(size, size, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toFile(path.join(out, `favicon-${size}.png`));
}

await sharp(squared)
  .resize(160, 160, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .extend({
    top: 16, bottom: 16, left: 16, right: 16,
    background: { r: 255, g: 255, b: 255, alpha: 1 },
  })
  .flatten({ background: { r: 255, g: 255, b: 255 } })
  .png()
  .toFile(path.join(out, 'apple-touch-icon.png'));

await writeFile(
  path.join(out, 'site.webmanifest'),
  JSON.stringify(
    {
      name: 'Abi Boughton-Thomas',
      short_name: 'Abi Boughton-Thomas',
      icons: [
        { src: '/favicon-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/favicon-512.png', sizes: '512x512', type: 'image/png' },
      ],
      display: 'browser',
    },
    null,
    2,
  ) + '\n',
);

console.log('wrote favicon-{16,32,48,192,512}.png, apple-touch-icon.png, site.webmanifest');
