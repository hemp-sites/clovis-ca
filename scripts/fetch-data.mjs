// Завантажує дані з центральної бази (hemp-sites/data) при зборці.
// Змінні середовища:
//   GH_TOKEN   — fine-grained PAT з доступом на читання до бази (обов'язковий у CI)
//   SITE_ID    — yaml сайту в базі: sites/<SITE_ID>.yaml (за замовчуванням us;
//                національний hemptherapies = "us", міста = "wichita-ks", ...)
//   DATA_REPO  — репозиторій бази (за замовчуванням hemp-sites/data)
// Локально, якщо src/data вже заповнена даними ЦЬОГО сайту, скрипт пропускає
// завантаження. Який сайт у папці, фіксує штамп src/data/.site-id: якщо він не
// збігається з SITE_ID (або штампа немає), дані перетягуються. FORCE_FETCH=1
// завжди тягне заново.

import fs from 'node:fs';
import path from 'node:path';

const REPO = process.env.DATA_REPO || 'hemp-sites/data';
const BRANCH = process.env.DATA_BRANCH || 'main';
const SITE = process.env.SITE_ID || process.env.SITE_GEO || 'us';
const TOKEN = process.env.GH_TOKEN;
const DEST = path.resolve('src/data');
const PUBLIC_PRODUCTS = path.resolve('public/products');

const localData = path.join(DEST, 'products.yaml');
const stampFile = path.join(DEST, '.site-id');
// Штамп пишеться після успішного завантаження; без нього не знаємо, чиї дані
// лежать у src/data, тому перетягуємо (один раз, далі штамп є).
const savedSite = fs.existsSync(stampFile) ? fs.readFileSync(stampFile, 'utf8').trim() : '';
if (
  !process.env.FORCE_FETCH &&
  fs.existsSync(localData) &&
  fs.existsSync(path.join(DEST, 'site.yaml')) &&
  savedSite === SITE
) {
  console.log(`[fetch-data] src/data вже для ${SITE} — пропускаю (FORCE_FETCH=1 щоб перекачати)`);
  process.exit(0);
}

if (!TOKEN) {
  console.error('[fetch-data] GH_TOKEN не задано. Для локальної розробки: GH_TOKEN=<токен> npm run build');
  process.exit(1);
}

async function ghFile(relPath) {
  const url = `https://api.github.com/repos/${REPO}/contents/${relPath}?ref=${BRANCH}`;
  const res = await fetch(url, {
    headers: {
      Accept: 'application/vnd.github.raw',
      Authorization: `Bearer ${TOKEN}`,
      'User-Agent': 'site-build',
    },
  });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}: ${relPath}`);
  return Buffer.from(await res.arrayBuffer());
}

async function ghJson(relPath) {
  const url = `https://api.github.com/repos/${REPO}/contents/${relPath}?ref=${BRANCH}`;
  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${TOKEN}`, 'User-Agent': 'site-build' },
  });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}: ${relPath}`);
  return res.json();
}

fs.mkdirSync(DEST, { recursive: true });
fs.mkdirSync(PUBLIC_PRODUCTS, { recursive: true });

// 1. Тексти сайту
fs.writeFileSync(path.join(DEST, 'site.yaml'), await ghFile(`sites/${SITE}.yaml`));
console.log(`[fetch-data] sites/${SITE}.yaml`);

// 2. Каталог продуктів
const productsYaml = (await ghFile('products.yaml')).toString();
fs.writeFileSync(path.join(DEST, 'products.yaml'), productsYaml);

// 3. Продукти: повні описи + зображення
const ids = [...productsYaml.matchAll(/^\s{2}- id:\s*(\S+)\s*$/gm)].map((m) => m[1]);
const images = [...productsYaml.matchAll(/^\s{4}image:\s*"?([^"\n]*)"?\s*$/gm)]
  .map((m) => m[1])
  .filter((p) => p && p !== '-');

for (const id of ids) {
  fs.writeFileSync(path.join(DEST, `${id}.md`), await ghFile(`products/${id}.md`));
}
console.log(`[fetch-data] ${ids.length} описів продуктів`);

for (const rel of images) {
  const fname = path.basename(rel);
  fs.writeFileSync(path.join(PUBLIC_PRODUCTS, fname), await ghFile(rel));
}
console.log(`[fetch-data] ${images.length} зображень`);
// Штамп сайту: наступний запуск пропустить завантаження лише для цих самих даних.
fs.writeFileSync(stampFile, `${SITE}\n`);
console.log('[fetch-data] готово');
