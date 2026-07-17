// One-time asset pipeline: raw phone/telegram JPGs -> optimized WebP catalog.
// Slugs: batch letter + index (a=06-24-13, b=06-30-04, c=06-30-05, d=06-30-23, x=loose).
import { readdir, mkdir, copyFile, rename } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const OUT = path.join(ROOT, "public", "catalog");
const THUMB = path.join(OUT, "t");
const BRAND = path.join(ROOT, "public", "brand");
const MEDIA = path.join(ROOT, "public", "media");

const LOOSE = {
  "photo_2026-07-17_06-20-30.jpg": "x1",
  "photo_2026-07-17_06-21-42.jpg": "x2",
  "photo_2026-07-17_06-22-51.jpg": "x3",
  "photo_2026-07-17_06-22-56.jpg": "x4",
  "photo_2026-07-17_06-23-36.jpg": "x5",
};
const BATCH = { "06-24-13": "a", "06-30-04": "b", "06-30-05": "c", "06-30-23": "d" };

function slugFor(file) {
  if (LOOSE[file]) return LOOSE[file];
  const m = file.match(/^photo_(\d+)_2026-07-17_(\d{2}-\d{2}-\d{2})\.jpg$/);
  if (m && BATCH[m[2]]) return BATCH[m[2]] + m[1];
  return null;
}

await mkdir(THUMB, { recursive: true });
await mkdir(BRAND, { recursive: true });
await mkdir(MEDIA, { recursive: true });

const files = await readdir(ROOT);
let done = 0;
const jobs = [];
for (const f of files) {
  const slug = slugFor(f);
  if (!slug) continue;
  const src = path.join(ROOT, f);
  jobs.push(
    (async () => {
      await sharp(src).rotate().resize({ width: 1400, withoutEnlargement: true }).webp({ quality: 78 }).toFile(path.join(OUT, `${slug}.webp`));
      await sharp(src).rotate().resize({ width: 560, withoutEnlargement: true }).webp({ quality: 72 }).toFile(path.join(THUMB, `${slug}.webp`));
      done++;
    })()
  );
}
await Promise.all(jobs);

// Brand + media assets
if (existsSync(path.join(ROOT, "image (1).png"))) {
  await copyFile(path.join(ROOT, "image (1).png"), path.join(BRAND, "logo.png"));
  await sharp(path.join(ROOT, "image (1).png")).resize(64, 64, { fit: "cover" }).png().toFile(path.join(BRAND, "favicon.png"));
}
if (existsSync(path.join(ROOT, "hero video.mp4")) && !existsSync(path.join(MEDIA, "hero.mp4"))) {
  await copyFile(path.join(ROOT, "hero video.mp4"), path.join(MEDIA, "hero.mp4"));
}

console.log(`Converted ${done} images -> public/catalog (+thumbs), brand + media ready.`);
