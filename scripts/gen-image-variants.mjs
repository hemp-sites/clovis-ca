// Генерує 400w/800w webp-варіанти товарних зображень для srcset.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const DIR = path.resolve('public/products');
if (!fs.existsSync(DIR)) {
  console.log('[img-variants] public/products відсутня — пропуск');
  process.exit(0);
}
const files = fs.readdirSync(DIR).filter((f) => /\.(webp|jpe?g|png)$/i.test(f) && !/-[48]00w\.webp$/.test(f));
for (const f of files) {
  const base = path.join(DIR, f.replace(/\.[^.]+$/, ''));
  for (const w of [400, 800]) {
    const out = `${base}-${w}w.webp`;
    if (fs.existsSync(out)) continue;
    await sharp(path.join(DIR, f)).resize({ width: w, withoutEnlargement: true }).webp({ quality: 82 }).toFile(out);
  }
}
console.log(`[img-variants] готово: ${files.length} джерел -> 400w/800w webp`);
