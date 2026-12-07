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

// Канонічний базовий URL сайту: site.url з yaml, інакше *.pages.dev за SITE_ID
export const siteUrl = (site.url || (process.env.SITE_ID ? `https://${process.env.SITE_ID}.pages.dev` : '')).replace(/\/+$/, '');

// --- Власні назви товарів -------------------------------------------------
// Беремо тільки технічну частину з назви джерела (без бренду постачальника),
// а формулювання збираємо самі. Варіант обирається детерміновано за хешем
// SITE_ID+id, тому сусідні міста мають різні назви, але збірка стабільна.
const strHash = (s) => {
  let h = 0;
  for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0;
  return Math.abs(h);
};

export function productName(p) {
  let base = (p.name || '').replace(/^Hemp Therapies\s+/i, '').trim();
  let size = null;
  const sizeMatch = base.match(/,\s*(\d+\s*oz[^\d,][^,]*)\s*$/i);
  if (sizeMatch) {
    size = sizeMatch[1].trim();
    base = base.slice(0, sizeMatch.index).trim();
  }
  const variant = strHash(`${process.env.SITE_ID || 'us'}:${p.id}`) % 4;
  if (!size) {
    // рідинні добавки: варіюємо порядок, прибираючи надлишковий хвіст "| Liquid Supplement"
    const clean = base.replace(/\s*\|\s*Liquid Supplement\s*$/i, '');
    return variant % 2 === 0 ? `${clean} — Liquid Supplement` : `${clean} (Liquid)`;
  }
  switch (variant) {
    case 0: return `${base} — ${size}`;
    case 1: return `${base} (${size})`;
    case 2: return `${base} | ${size}`;
    default: return `${site.brand} ${base}, ${size}`;
  }
}

// Технічний FAQ на рівні шаблону — однаковий для всіх сайтів.
// Питання з site.yaml (локація, закон штату) додаються перед ним без дублікатів.
export const defaultFaq = [
  {
    q: 'What does a Certificate of Analysis (COA) actually show?',
    a: 'A COA is the lab report for one specific production batch. The potency panel (HPLC) lists measured cannabinoids — CBD, CBG, CBN and THC — in mg per serving or per container. Quality reports also include screens for heavy metals (lead, arsenic, cadmium, mercury), mycotoxins, pesticides and residual solvents. The batch number on the COA should match the batch printed on your bottle.',
  },
  {
    q: 'Why does the 0.3% THC figure matter?',
    a: 'Under the 2018 Farm Bill (Section 12619), hemp was removed from the Controlled Substances Act definition of marijuana. Cannabis with no more than 0.3% delta-9 THC by dry weight is federally legal hemp. Every full-spectrum product in this catalog lists its measured THC value on the COA so you can verify it is within that limit. Individual state rules can be stricter, so check your local law.',
  },
  {
    q: 'Full spectrum vs broad spectrum vs isolate — what is the exact difference?',
    a: 'Full spectrum keeps the plant\'s native cannabinoid and terpene profile, including trace THC within the legal limit. Broad spectrum keeps that profile but goes through an additional refinement step that reduces THC to a non-detect level on the COA. An isolate is a single purified cannabinoid with everything else removed. The COA for each product shows which one you are holding.',
  },
  {
    q: 'What does CO2 extraction mean, and why does it matter?',
    a: 'Supercritical CO2 extraction uses pressurized carbon dioxide as the solvent to pull cannabinoids and terpenes from hemp biomass. When pressure is released, the CO2 evaporates completely, leaving no residual solvent to test for. Ethanol extraction is cheaper but requires careful post-processing to remove solvent traces. Our COAs include a residual solvents panel regardless of method.',
  },
  {
    q: 'What is a liposomal delivery system?',
    a: 'A liposome is a tiny vesicle built from phospholipids — the same structural material as cell membranes. Cannabinoids are fat-soluble, so encapsulating them in a liposomal bilayer changes how the compound disperses compared with a plain oil. This is a formulation and delivery characteristic, not a medical claim; third-party COAs still verify the cannabinoid content of every batch.',
  },
  {
    q: 'What do GMP-certified and FDA-registered facility actually mean?',
    a: 'GMP (Good Manufacturing Practice) is a quality system covering documented procedures, batch records, equipment sanitation and personnel training. An FDA-registered facility is one that has registered its premises with the U.S. Food and Drug Administration, which allows FDA inspection. Registration itself is not an endorsement — the combination with third-party batch testing is what you rely on.',
  },
  {
    q: 'How should I store CBD oil?',
    a: 'Store the bottle upright, tightly closed, away from direct sunlight and heat — a cupboard or refrigerator both work. Refrigeration can make the oil turn cloudy or thicken; that is normal and reverses at room temperature. Properly stored, hemp oils typically keep their labeled potency for 12 to 24 months from the manufacturing date on the label.',
  },
  {
    q: 'Will hemp oil show up on a drug test?',
    a: 'Standard drug screens look for THC metabolites, not CBD. Full-spectrum products contain trace THC within the 0.3% legal limit, and regular use can accumulate in the body. Broad-spectrum and isolate products show non-detect THC on their COAs. We cannot guarantee any outcome on a drug test — if testing is a concern, review the COA and consult the testing organization.',
  },
  {
    q: 'How do I read the serving size and strength on the label?',
    a: 'Check two numbers: total cannabinoid content (for example, 9000 mg per bottle) and mg per serving, which depends on the dropper volume. Start with the smallest serving printed on the label, keep it consistent for a couple of weeks, and adjust from there. If you take prescription medication, talk with your physician first — this is general label information, not medical advice.',
  },
  {
    q: 'What are CBG and CBN?',
    a: 'CBGA (cannabigerolic acid) is the precursor molecule the hemp plant builds first — enzymes convert it into THCA, CBDA and CBCA, which is why CBG is often called the mother cannabinoid and appears in young plants at low levels. CBN forms as THC oxidizes and degrades over time. Both are non-intoxicating, and our CBG and CBN oils list their exact assay values on the COA.',
  },
  {
    q: 'How fast do you ship, and what is the return policy?',
    a: 'Orders are packed and dispatched within 24 hours; free US shipping typically takes 3-5 business days with tracking. If a product is not right for you, return it within 30 days of delivery for a refund — see Shipping & Returns for the details.',
  },
];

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
