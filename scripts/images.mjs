// Image pipeline: turns originals into responsive WebP files.
//
//   1. Put original photos in /src-images, named after the slot they fill,
//      e.g. src-images/hero.jpg, src-images/coach-abbe.jpg (jpg, jpeg, png, webp, avif).
//   2. Run `npm run images`.
//   3. Output: public/images/<name>-480.webp, -960.webp, -1600.webp (max 1600px wide).
//
// `npm run images -- --fetch` first downloads the photos currently on the old
// Squarespace site into /src-images (only for slots that don't have a file yet).
//
// All slot names used by the site are listed in SLOTS below.
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const SRC = path.join(ROOT, 'src-images');
const OUT = path.join(ROOT, 'public', 'images');
const WIDTHS = [480, 960, 1600];
const QUALITY = 72;

const SQ = 'https://images.squarespace-cdn.com/content/v1/6431b641d7c6bb38963d5510';
// Photos found on the old site. TODO: ask the owner for originals and for distinct
// photos per slot; several slots reuse the same photo for now.
const OLD_SITE = {
  hero: `${SQ}/c290d6e7-b4ff-43dd-8c17-438b34a1354a/DSC00102.jpg`,
  og: `${SQ}/c290d6e7-b4ff-43dd-8c17-438b34a1354a/DSC00102.jpg`,
  youth: `${SQ}/29a642e8-a15d-487e-a777-3a413473a9c6/20251015-DSC07799.jpg`,
  'women-boxing': `${SQ}/40ca5913-8f94-42d4-802a-bb4cbe15e97b/DSC09033.jpg`,
  'personal-training': `${SQ}/40ca5913-8f94-42d4-802a-bb4cbe15e97b/DSC09033.jpg`,
  'class-hiit': `${SQ}/509c10a1-f7ea-4909-a6c4-428eb2b84c6f/20251009-DSC07569.jpg`,
  'small-group': `${SQ}/509c10a1-f7ea-4909-a6c4-428eb2b84c6f/20251009-DSC07569.jpg`,
  'class-beginner': `${SQ}/4deeb5f2-09c9-4bc3-b891-05aab8f1d6b7/20251001-DSC06953.jpg`,
};

export const SLOTS = [
  'hero', 'og', 'entrance', 'about-founders', 'bootcamp', 'personal-training', 'small-group',
  'class-beginner', 'class-hiit', 'class-intermediate', 'class-strength', 'class-sparring-intro', 'class-academy',
  'coach-abbe', 'coach-daniel', 'coach-will', 'coach-adolfo', 'coach-andres', 'coach-jalen', 'coach-kat',
  'sauna', 'massage', 'youth', 'women-boxing', 'rental',
];

const EXT = ['.jpg', '.jpeg', '.png', '.webp', '.avif'];

async function fetchOld() {
  await fs.mkdir(SRC, { recursive: true });
  const existing = new Set((await fs.readdir(SRC)).map((f) => path.parse(f).name));
  for (const [slot, url] of Object.entries(OLD_SITE)) {
    if (existing.has(slot)) continue;
    const res = await fetch(`${url}?format=2500w`);
    if (!res.ok) { console.warn(`! ${slot}: HTTP ${res.status}`); continue; }
    await fs.writeFile(path.join(SRC, `${slot}.jpg`), Buffer.from(await res.arrayBuffer()));
    console.log(`↓ ${slot}`);
  }
}

async function build() {
  await fs.mkdir(OUT, { recursive: true });
  const files = (await fs.readdir(SRC).catch(() => [])).filter((f) => EXT.includes(path.extname(f).toLowerCase()));
  if (!files.length) { console.log('No originals in /src-images. Placeholders stay in place.'); return; }
  for (const file of files) {
    const name = path.parse(file).name;
    if (!SLOTS.includes(name)) console.warn(`  (note: "${name}" is not a slot the site uses)`);
    const input = sharp(path.join(SRC, file)).rotate();
    for (const w of WIDTHS) {
      // Coach headshots are cropped to 4:5, everything else to 3:2.
      const ratio = name.startsWith('coach-') ? 5 / 4 : 2 / 3;
      await input.clone()
        .resize({ width: w, height: Math.round(w * ratio), fit: 'cover', position: 'attention', withoutEnlargement: false })
        .webp({ quality: QUALITY, effort: 5 })
        .toFile(path.join(OUT, `${name}-${w}.webp`));
    }
    console.log(`✓ ${name}`);
  }
  const missing = SLOTS.filter((s) => !files.some((f) => path.parse(f).name === s));
  if (missing.length) console.log(`\nStill using placeholders for: ${missing.join(', ')}`);
}

if (process.argv.includes('--fetch')) await fetchOld();
await build();
