// Центральний шар даних: читає src/data (зібрану fetch-data.mjs),
// рахує категорії, ціни й зображення. Використовується всіма сторінками.
import fs from 'node:fs';
import YAML from 'yaml';

const read = (p) => fs.readFileSync(`src/data/${p}`, 'utf-8');

export const site = YAML.parse(read('site.yaml'));
export const catalog = YAML.parse(read('products.yaml'));
export const geo = (site.geo || 'us').toLowerCase();
export const catalogEnabled = site.catalog !== false;
export const locations = site.locations || [];
// Локальний сайт (1 сайт = 1 місто): site.city заданий у sites/<id>.yaml
export const city = site.city || null;
export const state = site.state || null;
export const stateAbbr = site.state_abbr || null;
export const nearbyCities = site.nearby_cities || [];
export const isCitySite = Boolean(city);
export const citySuffix = isCitySite ? (stateAbbr ? `${city}, ${stateAbbr}` : city) : null;

export const currencySymbol = catalog.currency?.[geo] === 'AUD' ? 'A$' : '$';
export const products = (catalog.products || []).filter((p) => p.price_us || p.price_au);
export const priceOf = (p) => p[`price_${geo}`] ?? p.price_us;
export const fmt = (v) => (v ? `${currencySymbol}${v}` : null);
export const imgOf = (p) => (p.image ? `/products/${p.image.split('/').pop()}` : null);

// SEO-зрозумілі слаги категорій замість сирих назв із бази ("Buy Full Spectrum CBD Oil")
const CATEGORY_SLUGS = {
  'Buy Full Spectrum CBD Oil': 'full-spectrum-cbd-oil',
  'Buy Broad Spectrum CBD Oil': 'broad-spectrum-cbd-oil',
  'Buy CBG Oil': 'cbg-oil',
  'Buy CBN Oil': 'cbn-oil',
  'Liquid Supplements': 'liquid-supplements',
};

const CATEGORY_META = {
  'full-spectrum-cbd-oil': {
    title: 'Full Spectrum CBD Oil',
    blurb: 'Whole-plant hemp extract with the full range of cannabinoids, terpenes and flavonoids — everything the plant has to offer, with less than 0.3% THC.',
  },
  'broad-spectrum-cbd-oil': {
    title: 'Broad Spectrum CBD Oil',
    blurb: 'The breadth of the full hemp plant profile with THC removed — ideal if you want to avoid THC entirely while keeping the supporting cannabinoids.',
  },
  'cbg-oil': {
    title: 'CBG Oil',
    blurb: 'Cannabigerol, the "mother cannabinoid" from which other cannabinoids are formed. Sourced from select CBG-rich hemp cultivars.',
  },
  'cbn-oil': {
    title: 'CBN Oil',
    blurb: 'Cannabinol, valued for its calming properties and often taken in the evening as part of a wind-down routine.',
  },
  'liquid-supplements': {
    title: 'Liquid Supplements',
    blurb: 'Organic liposomal vitamins and nutrients in a liquid delivery system — vegan, non-GMO, made in a GMP-certified facility.',
  },
};

export function slugOf(category) {
  return CATEGORY_SLUGS[category] || category.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

// Категорії, в яких є товари; порядок фіксований — олії першими
export function categories() {
  const seen = new Map();
  for (const p of products) {
    if (!p.category) continue;
    if (!seen.has(p.category)) seen.set(p.category, []);
    seen.get(p.category).push(p);
  }
  const order = Object.keys(CATEGORY_SLUGS);
  return [...seen.keys()]
    .sort((a, b) => (order.indexOf(a) + 99) * 1000 - (order.indexOf(b) + 99) * 1000)
    .map((name) => {
      const slug = slugOf(name);
      return { name, slug, products: seen.get(name), ...CATEGORY_META[slug] };
    });
}

export function productMd(id) {
  const p = `src/data/${id}.md`;
  if (!fs.existsSync(p)) return '';
  const md = fs.readFileSync(p, 'utf-8');
  // Прибираємо перший заголовок "# ..." — H1 малює сама сторінка
  return md.replace(/^#\s+.*\n+/, '');
}
