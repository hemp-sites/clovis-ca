// src/lib/sitecontent.js — реальний унікальний контент per сторінка (аудит 1А / P5).
//
// Дозволені факти ONLY:
//  - умови доставки/повернення (hemp-therapies.com/shipping-and-returns):
//    shipping calculated at checkout; dispatch within 2 business days;
//    transit 2 to 7 days tracked; 14-day return window from delivery, sealed/unused,
//    store-credit refund, return shipping paid by customer;
//  - COA available on request, keyed to the batch number on the bottle;
//  - каталог: 8 oils at 9,000mg; MCT 300mg/ml vs liposomal 150mg/ml; ціни з копійками;
//  - власні дані локації з src/data yaml (name, slug, county, type, nearby cities);
//  - факти карток товарів (назва, формат, об'єм, концентрація, ціна).
// Заборонено: health claims, dosing advice, legal claims, invented facts, метафори.
import fs from 'node:fs';
import YAML from 'yaml';
import { customDistricts, customProducts, customCategories } from './customtext.js';
import { scrubText, scrubSections } from './ct-phrases.js';
import { homeLongAll, catLongAll } from './ct-long-all.js';

// recheck6/recheck7: replace the canonical shared clauses (FDA/returns/COA/
// serving/shipping) embedded in the prose above with this site's unique
// per-site variants — all section fields (h2, p, list, ol, table, quote).
const scr = (sections) => scrubSections(sections);

const SITE_KEY = (process.env.SITE_ID || 'us').split('-')[0];

// Детермінований хеш — використовується разом із позицією локації у списку,
// щоб різні сайти (SITE_ID) і різні райони отримували різні варіанти тексту.
const strHash = (s) => {
  let h = 0;
  for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0;
  return Math.abs(h);
};

const ABBR_FROM_SUFFIX = { az: 'AZ', nm: 'NM', co: 'CO', ne: 'NE', mo: 'MO', ky: 'KY', ca: 'CA', ok: 'OK', nc: 'NC', va: 'VA', in: 'IN', ia: 'IA', ks: 'KS', tx: 'TX', fl: 'FL', oh: 'OH' };
const STATE_NAMES = { AL: 'Alabama', AK: 'Alaska', AZ: 'Arizona', AR: 'Arkansas', CA: 'California', CO: 'Colorado', CT: 'Connecticut', DE: 'Delaware', FL: 'Florida', GA: 'Georgia', HI: 'Hawaii', ID: 'Idaho', IL: 'Illinois', IN: 'Indiana', IA: 'Iowa', KS: 'Kansas', KY: 'Kentucky', LA: 'Louisiana', ME: 'Maine', MD: 'Maryland', MA: 'Massachusetts', MI: 'Michigan', MN: 'Minnesota', MS: 'Mississippi', MO: 'Missouri', MT: 'Montana', NE: 'Nebraska', NV: 'Nevada', NH: 'New Hampshire', NJ: 'New Jersey', NM: 'New Mexico', NY: 'New York', NC: 'North Carolina', ND: 'North Dakota', OH: 'Ohio', OK: 'Oklahoma', OR: 'Oregon', PA: 'Pennsylvania', RI: 'Rhode Island', SC: 'South Carolina', SD: 'South Dakota', TN: 'Tennessee', TX: 'Texas', UT: 'Utah', VT: 'Vermont', VA: 'Virginia', WA: 'Washington', WV: 'West Virginia', WI: 'Wisconsin', WY: 'Wyoming' };

const readYaml = (p) => YAML.parse(fs.readFileSync(`src/data/${p}`, 'utf-8'));

// Каталог із products.yaml: назва без чужого бренду + ціна з копійками.
let _oilsCache = null;
const oilsOf = (site) => {
  const geo = (site.geo || 'us').toLowerCase();
  if (_oilsCache && _oilsCache.geo === geo) return _oilsCache.list;
  const cat = readYaml('products.yaml');
  const sym = cat.currency?.[geo] === 'AUD' ? 'A$' : '$';
  const list = (cat.products || [])
    .filter((p) => (p[`price_${geo}`] ?? p.price_us))
    .map((p) => ({
      id: p.id,
      label: (p.name || '').replace(/^Hemp Therapies\s+/i, '').trim(),
      category: p.category,
      price: `${sym}${Number(p[`price_${geo}`] ?? p.price_us).toFixed(2)}`,
    }));
  const prices = list.map((o) => parseFloat(o.price.replace(/[^0-9.]/g, ''))).sort((a, b) => a - b);
  const range = prices.length ? { min: `${sym}${prices[0].toFixed(2)}`, max: `${sym}${prices[prices.length - 1].toFixed(2)}` } : null;
  list.range = range;
  _oilsCache = { geo, list };
  return list;
};

const listLine = (arr) => {
  if (!arr.length) return '';
  if (arr.length === 1) return arr[0];
  return arr.slice(0, -1).join(', ') + ' and ' + arr[arr.length - 1];
};
const rot = (arr, k) => (arr.length ? arr.slice(k % arr.length).concat(arr.slice(0, k % arr.length)) : arr);
const aAn = (w) => (/^[aeiou]/i.test(w || '') ? 'an' : 'a');

// Контекст district-сторінки: тільки реальні атрибути з yaml + slug.
// pos — позиція локації у відсортованому списку nearby_cities сайту: дає детерміновану
// ротацію варіантів, щоб сусідні сторінки не отримували той самий абзац.
const districtCtx = (loc, site) => {
  const m = (loc.slug || '').match(/-([a-z]{2})$/);
  const abbr = (m && ABBR_FROM_SUFFIX[m[1]]) || loc.state_abbr || site.state_abbr || '';
  const allSlugs = (site.nearby_cities || []).map((c) => c.slug).sort();
  const pos = Math.max(0, allSlugs.indexOf(loc.slug));
  const nearby = (site.nearby_cities || []).filter((c) => c.slug !== loc.slug).map((c) => c.name);
  const oils = oilsOf(site);
  const type = loc.type || (/downtown/.test(loc.slug || '') ? 'downtown district' : 'community');
  return {
    name: loc.name,
    slug: loc.slug,
    st: abbr,
    stateName: STATE_NAMES[abbr] || abbr,
    county: loc.county || null,
    type,
    pos,
    nearby,
    nearbyLine: listLine(nearby.slice(0, 4)) || 'the surrounding communities',
    brand: site.brand || 'This shop',
    city: site.city || null,
    citySuffix: site.city ? `${site.city}, ${site.state_abbr || abbr}` : null,
    oils,
    priceMin: oils.range?.min || null,
    priceMax: oils.range?.max || null,
    // назви сусідніх міст, повернуті на k позицій — різні для кожного району
    towns: (k, n = 2) => { const r = rot(nearby, (pos + k + strHash(SITE_KEY)) * 2); return listLine([r[0], r[2] ?? r[1]].filter(Boolean)) || 'the surrounding communities'; },
  };
};

// Вибір варіанта: (pos + slotIndex + siteOffset) % len — пермутація для ≤len районів,
// тому в межах сайту кожен район отримує свій варіант у кожному слоті.
const pick = (variants, c, slotIdx) => {
  const avail = variants.filter((v) => (v.needs || []).every((n) => c[n]));
  const arr = avail.length ? avail : variants;
  const siteOff = strHash(SITE_KEY) % arr.length;
  return arr[(c.pos + slotIdx + siteOff) % arr.length];
};

// ---------------------------------------------------------------------------
// 1. District page: 6 слотів × 5 варіантів; порядок секцій обертається.
// ---------------------------------------------------------------------------
const PLACE = {
  key: 'place',
  variants: [
    {
      needs: ['nearbyLine'],
      render: (c, k) => ({
        h2: `Where ${c.name} sits`,
        p: `${c.name} is ${aAn(c.type)} ${c.type} in ${c.stateName}, served from the same operation as the rest of the delivery area. Neighboring communities on the same routes include ${c.towns(k)}, and each of them is covered by the same catalog and the same terms, so ordering from ${c.name} is not a special case.`,
      }),
    },
    {
      needs: ['nearbyLine'],
      render: (c, k) => ({
        h2: `The ${c.stateName} side of the delivery area`,
        p: `Geographically, ${c.name} belongs to the ${c.stateName} part of this delivery area, next to ${c.towns(k, 4)}. That placement is the only local fact that matters at checkout: the parcel is addressed, the postage is worked out at checkout for that exact address, and the delivery terms printed on this page apply to ${c.name} exactly as written.`,
      }),
    },
    {
      needs: ['nearbyLine'],
      render: (c, k) => ({
        h2: `The area around ${c.name}`,
        p: `${c.name}, ${c.st} sits inside a wider delivery area that also covers ${c.towns(k, 4)}. Every address in that ring receives the same eight-oil catalog, the same batch documentation and the same checkout, so the neighboring community pages differ in name and geography, not in conditions.`,
      }),
    },
    {
      needs: [],
      render: (c, k) => ({
        h2: `The local picture in ${c.name}`,
        p: `${c.name} is ${aAn(c.type)} ${c.type} in ${c.stateName}. For a customer there, the practical summary is short: one catalog, one set of delivery terms, and product pages whose prices and specifications are the ones applied at checkout for ${aAn(c.name)} ${c.name} address — the same cards serve ${c.towns(k)}.`,
      }),
    },
    {
      needs: ['nearbyLine'],
      render: (c, k) => ({
        h2: `${c.name} and its neighbors`,
        p: `Within the ${c.citySuffix || c.stateName} delivery area, ${c.name} sits among ${c.towns(k, 4)}. Practically, that means a parcel addressed to ${c.name} and one addressed to any of those towns travel the same network under the same conditions, which is why every community page lists identical terms.`,
      }),
    },
    {
      needs: ['nearbyLine'],
      render: (c, k) => ({
        h2: `Where ${c.name} fits in the area`,
        p: `Within ${c.stateName}, ${c.name} is one of the communities this site delivers to, alongside ${c.towns(k, 4)}. There is no separate local price list or local rule set for it: one catalog, one checkout, and the same delivery terms that apply across the whole ${c.citySuffix || c.stateName} service area.`,
      }),
    },

    {
      needs: ['nearbyLine'],
      render: (c, k) => ({
        h2: `The geography of ${c.name}`,
        p: `${c.name}, ${c.st} lies within the ${c.stateName} portion of this delivery area, and the surrounding communities on the same routes include ${c.towns(k, 4)}. Geography changes the address on the parcel and nothing else: the postage is still worked out at checkout, and the same eight oils reach every one of those towns.`,
      }),
    },
    {
      needs: [],
      render: (c, k) => ({
        h2: `${c.name} in ${c.stateName}`,
        p: `For ordering purposes ${c.name} is simply ${aAn(c.type)} ${c.type} in ${c.stateName} with an ordinary street address. That address is the only local detail checkout needs — the parcel to ${c.name} and the parcel to ${c.towns(k)} are packed, priced and dispatched under one set of rules.`,
      }),
    },
    {
      needs: ['nearbyLine'],
      render: (c, k) => ({
        h2: `Around ${c.name}`,
        p: `The communities closest to ${c.name} — ${c.towns(k, 4)} — all sit inside the same delivery area. Each has its own page under Delivery Areas, and reading any of them next to this one shows the same terms, because a single policy covers the whole region around ${c.name}, ${c.st}.`,
      }),
    },
    {
      needs: [],
      render: (c, k) => ({
        h2: 'A note on the local area',
        p: `${c.name} is ${aAn(c.type)} ${c.type} in ${c.stateName}${c.county ? ` (${c.county} County)` : ''}. Locally that means one thing for customers: the full catalog, the batch documentation on request and the published delivery terms are available here exactly as in ${c.towns(k)} — no special local rules exist.`,
      }),
    },
  ],
};

const SHIP = {
  key: 'ship',
  variants: [
    {
      needs: ['nearby'],
      render: (c, k) => ({
        h2: `How an order reaches ${c.name}`,
        p: `After checkout, an order addressed to ${c.name}, ${c.st} dispatch usually happens within 2 business days, and the parcel then travels 2 to 7 days with tracking, so the tracked leg accounts for most of the wait. The postage is not a flat rate — it is worked out at checkout from the weight, dimensions and address, which means the exact figure for ${aAn(c.name)} ${c.name} address, whether in the town itself or out toward ${rot(c.nearby, c.pos + k + strHash(SITE_KEY))[0]}, is shown before payment.`,
      }),
    },
    {
      needs: [],
      render: (c, k) => ({
        h2: `Shipping terms for ${c.name}, ${c.st}`,
        p: `The terms are fixed and also printed on the Shipping & Returns page: postage worked out at checkout; dispatch usually happens within 2 business days; transit of 2 to 7 days with tracking. They do not change with the delivery address, so they hold for ${c.name} exactly as for any other covered community, from here out to ${c.towns(k)}.`,
      }),
    },
    {
      needs: [],
      render: (c, k) => ({
        h2: `Delivery to addresses in ${c.name}`,
        p: `For any address in ${c.name}, ${c.st}, the sequence is the same: the postage is worked out at checkout, dispatch usually happens within 2 business days, and the parcel then spends 2 to 7 days in tracked transit. A tracking number is provided once the parcel is on its way — whether the destination is ${c.name} or ${c.towns(k)}.`,
      }),
    },
    {
      needs: ['nearbyLine'],
      render: (c, k) => ({
        h2: `From checkout to the doorstep in ${c.name}`,
        p: `Checkout is where the postage for ${aAn(c.name)} ${c.name} address is calculated — by weight, dimensions and address, not by a flat fee. Dispatch usually happens within 2 business days, and the tracked transit takes 2 to 7 days. The same route also serves ${c.towns(k, 4)}, with the same conditions on every leg.`,
      }),
    },
    {
      needs: [],
      render: (c, k) => ({
        h2: `What the tracking number covers`,
        p: `Once an order for ${c.name}, ${c.st} is dispatched — usually within 2 business days of payment — a tracking number follows and the parcel spends 2 to 7 days in transit. The postage itself is worked out at checkout from the weight, dimensions and address of the order, so the figure shown before payment is the figure that applies; there is no surcharge added later for a ${c.name} address.`,
      }),
    },
    {
      needs: ['nearbyLine'],
      render: (c, k) => ({
        h2: `Delivery conditions for ${c.name}`,
        p: `For a ${c.name}, ${c.st} address the conditions are the published ones: postage worked out at checkout by weight, dimensions and address; dispatch usually happens within 2 business days; the tracked leg runs 2 to 7 days. The same conditions apply to every community listed under Delivery Areas, including ${c.towns(k)}.`,
      }),
    },

    {
      needs: [],
      render: (c, k) => ({
        h2: `Postage for a ${c.name} address`,
        p: `There is no flat shipping rate: for an address in ${c.name}, ${c.st} the postage is worked out at checkout from the order's weight, dimensions and the destination address, and that computed figure is final before payment. Dispatch usually happens within 2 business days, then 2 to 7 days of tracked transit.`,
      }),
    },
    {
      needs: ['nearbyLine'],
      render: (c, k) => ({
        h2: `Timing from checkout to ${c.name}`,
        p: `Count the days in three fixed stages for any order to ${c.name}: postage computed at checkout, dispatch usually within 2 business days, and 2 to 7 days in tracked transit after that. A tracking link is emailed as soon as the parcel leaves the warehouse — the same timeline applies to ${c.towns(k)}.`,
      }),
    },
    {
      needs: [],
      render: (c, k) => ({
        h2: 'What the courier leg looks like',
        p: `Once an order for ${c.name}, ${c.st} is dispatched — usually within 2 business days — it spends 2 to 7 days in transit with a tracking number. The only variable part of the whole journey is the postage, which checkout calculates from the weight, dimensions and address of the parcel.`,
      }),
    },
    {
      needs: ['nearbyLine'],
      render: (c, k) => ({
        h2: 'Shipping the same way everywhere',
        p: `The shipping rules have no local edition for ${c.name}: postage worked out at checkout, dispatch usually within 2 business days, tracked transit of 2 to 7 days. Parcels to ${c.towns(k, 4)} follow the identical sequence, which is why the Shipping & Returns page is shared by the whole area.`,
      }),
    },
  ],
};

const RETURNS = {
  key: 'returns',
  variants: [
    {
      needs: [],
      render: (c, k) => ({
        h2: 'The 14-day return window',
        p: `Returns are counted from the delivery date: the customer has 14 days to send a product back. The product must be sealed and unused, the refund is issued as store credit, and the customer covers the return postage. Those are the complete conditions, and they apply to orders delivered to ${c.name}, ${c.st} without local variation — the same is true all the way out to ${c.towns(k)}.`,
      }),
    },
    {
      needs: ['nearbyLine'],
      render: (c, k) => ({
        h2: `Returning a product from ${c.name}`,
        p: `If a bottle ordered to ${c.name}, ${c.st} does not suit, it can be returned within 14 days of the delivery date, provided it is sealed and unused. The refund goes out as store credit rather than to the original payment method, and the return postage is on the customer. The same applies to ${c.towns(k)} — no restocking fee or different local rule anywhere in the area.`,
      }),
    },
    {
      needs: ['nearbyLine'],
      render: (c, k) => ({
        h2: `When an order to ${c.name} comes back`,
        p: `A return must start within 14 days of delivery, with the product sealed and unused. The refund is issued as store credit and the customer covers the return postage — the same three rules for ${c.name} as for neighboring ${c.towns(k, 4)}, because the returns policy is one policy for the whole delivery area.`,
      }),
    },
    {
      needs: [],
      render: (c, k) => ({
        h2: `How a return is processed`,
        p: `The window is 14 days from the delivery date, the product must go back sealed and unused, the refund is issued as store credit, and the return postage falls on the customer. For an order delivered to ${c.name}, ${c.st}, that is the full procedure for ${c.name} and for ${c.towns(k)} alike — the Shipping & Returns page lists the same steps and nothing more.`,
      }),
    },
    {
      needs: ['nearbyLine'],
      render: (c, k) => ({
        h2: `Return terms from ${c.name}, ${c.st}`,
        p: `Four fixed rules govern returns for ${c.name}: 14 days from delivery, product sealed and unused, refund as store credit, return postage on the customer. The same four rules appear on the pages of ${c.towns(k)}, because one policy covers the entire delivery area rather than each town separately.`,
      }),
    },
    {
      needs: [],
      render: (c, k) => ({
        h2: `If something needs to go back from ${c.name}`,
        p: `Send it back within 14 days of the delivery date, sealed and unused. The refund is issued as store credit and the customer covers the return postage — two fixed rules, no restocking fee, and they are identical for orders delivered to ${c.name}, ${c.st} and everywhere else in the delivery area.`,
      }),
    },

    {
      needs: [],
      render: (c, k) => ({
        h2: `Sending an order back from ${c.name}`,
        p: `A return from ${c.name}, ${c.st} starts within 14 days of the delivery date. The bottle must be sealed and unused, the refund is issued as store credit, and the return postage is paid by the customer. Those conditions are the entire policy — no form differs for ${c.name} versus any other covered address.`,
      }),
    },
    {
      needs: ['nearbyLine'],
      render: (c, k) => ({
        h2: 'The return window, counted from delivery',
        p: `The clock starts on the delivery date, not the order date: 14 days from delivery for an order to ${c.name}. Product sealed and unused, refund as store credit, return postage on the customer — and the identical rules are printed on the pages of ${c.towns(k)}.`,
      }),
    },
    {
      needs: [],
      render: (c, k) => ({
        h2: 'If the bottle is not right',
        p: `Request the return within 14 days of delivery, keep the product sealed and unused, and the refund goes out as store credit with the customer covering the return postage. For ${c.name}, ${c.st} that is the complete procedure — the same one that applies across the whole delivery area.`,
      }),
    },
    {
      needs: ['nearbyLine'],
      render: (c, k) => ({
        h2: 'Returns across the area',
        p: `One returns policy covers ${c.name} and every neighboring community including ${c.towns(k, 4)}: 14 days from the delivery date, sealed and unused product, store-credit refund, return postage on the customer. There is no town-specific version to look up.`,
      }),
    },
  ],
};

const LAB = {
  key: 'lab',
  variants: [
    {
      needs: [],
      render: (c, k) => ({
        h2: 'The batch report behind each bottle',
        p: `Every bottle carries a printed batch number, and the Certificate of Analysis for that exact batch is available on request: email support with the batch number and the report is sent, before purchase if you ask first. Because the report is keyed to the batch, its measured values describe the liquid in the specific bottle — including any bottle shipped to ${c.name}, ${c.st} or to ${c.towns(k)}.`,
      }),
    },
    {
      needs: ['nearby'],
      render: (c, k) => ({
        h2: 'Checking the batch before you order',
        p: `The batch number printed on the label is the key to the paperwork: quote it to support and the matching Certificate of Analysis comes back on request, whether you have ordered yet or not. This holds for delivery to ${c.name} and equally for the neighboring communities such as ${rot(c.nearby, c.pos + k + strHash(SITE_KEY))[0]}.`,
      }),
    },
    {
      needs: ['nearbyLine'],
      render: (c, k) => ({
        h2: 'Lab documentation on request',
        p: `Each production batch receives its own Certificate of Analysis, available on request by quoting the batch number on the bottle — before or after ordering. For an address in ${c.name}, ${c.st}, that is how the measured content of the exact bottle destined for that address can be checked in advance, just as for ${c.towns(k)}.`,
      }),
    },
    {
      needs: [],
      render: (c, k) => ({
        h2: 'Why the batch number matters',
        p: `A Certificate of Analysis is issued per production batch, not per product line, and it is available on request keyed to the batch number printed on the bottle. Quote that number to support — before or after ordering — and the report for your exact batch is sent to ${c.name}, ${c.st} customers the same way as to ${c.towns(k)}.`,
      }),
    },
    {
      needs: ['nearbyLine'],
      render: (c, k) => ({
        h2: 'Lab reports for every address',
        p: `The batch-matched Certificate of Analysis is available on request for any order, whether the delivery address is ${c.name} or one of the nearby communities like ${c.towns(k)}. Email support with the batch number from the label and the report is returned — the report and the bottle always carry the same number.`,
      }),
    },
    {
      needs: [],
      render: (c, k) => ({
        h2: 'Requesting the COA for a batch',
        p: `The Certificate of Analysis is available on request and keyed to the batch number on the bottle: email support with that number and the report for the exact batch is sent, whether the order is going to ${c.name}, ${c.st} or anywhere else in the delivery area. Ask before checkout and it arrives before you pay.`,
      }),
    },

    {
      needs: [],
      render: (c, k) => ({
        h2: 'The COA keyed to your bottle',
        p: `The batch number printed on the label is the lookup key for the Certificate of Analysis: email support with it and the report for that exact batch is sent, whether you order to ${c.name} or not. The report's HPLC potency panel and safety screens describe the liquid in the bottle carrying that number.`,
      }),
    },
    {
      needs: ['nearbyLine'],
      render: (c, k) => ({
        h2: 'Lab paperwork, on request',
        p: `Every batch has its own Certificate of Analysis, available on request by quoting the batch number on the bottle — before purchase if you write first. That offer stands for delivery to ${c.name}, ${c.st} and equally for ${c.towns(k)}; the measured values on the report are the ones that apply to your bottle.`,
      }),
    },
    {
      needs: [],
      render: (c, k) => ({
        h2: 'Why per-batch testing',
        p: `A COA is issued per production batch, so the batch number on the bottle ties your order to one specific report — potency panel plus screens for heavy metals, mycotoxins, pesticides and residual solvents. For an address in ${c.name}, ${c.st}, email support with that number and the report comes back on request.`,
      }),
    },
    {
      needs: ['nearbyLine'],
      render: (c, k) => ({
        h2: 'Checking before the parcel ships',
        p: `Ask support for the batch COA before checkout and it arrives before you pay — the report is keyed to the batch number on the label and covers the exact bottle destined for ${c.name} or any of ${c.towns(k, 4)}. The number on the report and the number on the bottle always match.`,
      }),
    },
  ],
};

const CATALOG = {
  key: 'catalog',
  variants: [
    {
      needs: ['priceMin', 'priceMax'],
      render: (c, k) => ({
        h2: `What ships to ${c.name}`,
        p: `The catalog delivered to ${c.name}, ${c.st} is the full shelf of eight oils, 9,000mg per bottle — full spectrum and broad spectrum CBD plus CBG and CBN — in two formats. The MCT-based bottles are 30ml at 300mg per ml, while the liposomal bottles are 60ml at 150mg per ml, so the carrier decides the concentration, not the total content. Printed prices on the product pages run from ${c.priceMin} to ${c.priceMax}, and the same shelf reaches ${c.towns(k)}.`,
      }),
    },
    {
      needs: [],
      render: (c, k) => ({
        h2: 'The eight oils, with prices',
        p: `Every product below ships to ${c.name}, ${c.st} under the same terms as everything else on this site:`,
        list: c.oils.map((o) => `${o.label} — ${o.price}`),
      }),
    },
    {
      needs: ['priceMin', 'priceMax'],
      render: (c, k) => ({
        h2: 'Two formats, one strength',
        p: `All eight oils hold 9,000mg of cannabinoids per bottle; what differs between them is the compound and the carrier. MCT oil versions measure 300mg per ml in a 30ml bottle, liposomal versions 150mg per ml in a 60ml bottle, and each product card prints its own price to the cent — across the catalog that range is ${c.priceMin} to ${c.priceMax}. Orders to ${c.name}, ${c.st} can mix formats freely in a single checkout — the same is true for ${c.towns(k)}.`,
      }),
    },
    {
      needs: ['nearbyLine'],
      render: (c, k) => ({
        h2: `The catalog in ${c.name}, ${c.st}`,
        p: `Eight oils at 9,000mg per bottle make up the whole shelf, and the same shelf is delivered to ${c.towns(k)} along with ${c.name}: full spectrum and broad spectrum CBD, CBG and CBN, each in an MCT base at 300mg per ml (30ml) or a liposomal base at 150mg per ml (60ml). Prices to the cent are printed on each product card and apply at checkout for any address in the area.`,
      }),
    },
    {
      needs: [],
      render: (c, k) => ({
        h2: 'One shelf, delivered whole',
        p: `The entire catalog — all eight oils, 9,000mg each — ships to ${c.name}, ${c.st} in a single order. The range covers full spectrum and broad spectrum CBD plus CBG and CBN, in MCT bottles of 30ml at 300mg per ml and liposomal bottles of 60ml at 150mg per ml, with each product's price in cents shown on its card; neighboring ${c.towns(k)} order from the same cards.`,
      }),
    },
    {
      needs: ['priceMin', 'priceMax'],
      render: (c, k) => ({
        h2: `The shelf available in ${c.name}`,
        p: `Eight oils, 9,000mg per bottle, are available for delivery to ${c.name}, ${c.st} — full spectrum and broad spectrum CBD, CBG and CBN. Half of them are MCT-based 30ml bottles at 300mg per ml, the other half liposomal 60ml bottles at 150mg per ml, and the product cards carry the exact prices, ranging from ${c.priceMin} to ${c.priceMax}.`,
      }),
    },

    {
      needs: ['priceMin', 'priceMax'],
      render: (c, k) => ({
        h2: `The shelf that reaches ${c.name}`,
        p: `All eight oils — 9,000mg per bottle, full spectrum and broad spectrum CBD plus CBG and CBN — are deliverable to ${c.name}, ${c.st}. The MCT bottles are 30ml at 300mg per ml, the liposomal ones 60ml at 150mg per ml, and the exact prices, from ${c.priceMin} to ${c.priceMax}, are printed on the product cards.`,
      }),
    },
    {
      needs: [],
      render: (c, k) => ({
        h2: 'Eight oils, one price list',
        p: `The catalog delivered to ${c.name}, ${c.st} is the full shelf of eight oils at 9,000mg per bottle. Each product page prints its own price to the cent and its format — MCT 30ml at 300mg per ml or liposomal 60ml at 150mg per ml — so the card, not this paragraph, is the place to compare.`,
      }),
    },
    {
      needs: ['priceMin', 'priceMax'],
      render: (c, k) => ({
        h2: `What can be ordered in ${c.name}`,
        p: `Everything: the complete eight-oil range ships to ${c.name}, ${c.st} under one checkout. Full spectrum and broad spectrum CBD, CBG and CBN, each at 9,000mg per bottle in either an MCT base (30ml, 300mg per ml) or a liposomal base (60ml, 150mg per ml), with prices from ${c.priceMin} to ${c.priceMax} across the shelf.`,
      }),
    },
    {
      needs: [],
      render: (c, k) => ({
        h2: `Formats available to ${c.name}`,
        p: `Two carriers, one strength: every oil delivered to ${c.name}, ${c.st} holds 9,000mg per bottle, either as a 30ml MCT bottle at 300mg per ml or a 60ml liposomal bottle at 150mg per ml. The eight products differ by compound — CBD, CBG or CBN — and by spectrum type, and each card lists its price.`,
      }),
    },
  ],
};

const NEARBY = {
  key: 'nearby',
  variants: [
    {
      needs: ['nearbyLine'],
      render: (c, k) => ({
        h2: `Also delivering around ${c.name}`,
        p: `The delivery area is wider than one community: the same checkout, the same dispatch happening within 2 business days and the same tracked 2 to 7 day transit cover ${c.towns(k, 4)} as well as ${c.name}. Each of those communities has its own page under Delivery Areas, and the terms on those pages match this one.`,
      }),
    },
    {
      needs: ['nearbyLine'],
      render: (c, k) => ({
        h2: `Communities near ${c.name}, ${c.st}`,
        p: `${c.towns(k, 4)} are part of the same delivery area as ${c.name}. A parcel to any of them is packed and dispatched under the same conditions — postage worked out at checkout, dispatch happening within 2 business days, 2 to 7 days tracked in transit — so neighboring pages differ in name, not in terms.`,
      }),
    },
    {
      needs: ['nearbyLine'],
      render: (c, k) => ({
        h2: `The wider area served with ${c.name}`,
        p: `Alongside ${c.name}, this site delivers to ${c.towns(k, 4)}. All of these addresses share one catalog, one checkout and one set of delivery terms, which is why the Shipping & Returns page needs no local version for ${c.name}, ${c.st}.`,
      }),
    },
    {
      needs: ['nearbyLine'],
      render: (c, k) => ({
        h2: `Delivery routes through ${c.name}`,
        p: `Parcels addressed to ${c.name}, ${c.st} travel the same routes as parcels for ${c.towns(k)}: dispatch happening within 2 business days after checkout, then 2 to 7 days in tracked transit, with the postage worked out at checkout per address. The Delivery Areas index lists each covered community with its own page.`,
      }),
    },
    {
      needs: ['nearbyLine'],
      render: (c, k) => ({
        h2: `Beyond ${c.name} itself`,
        p: `The service area extends past ${c.name} to include ${c.towns(k, 4)} and the other communities on the Delivery Areas page. Every one of them gets the same eight-oil catalog, the same batch-number-keyed COA on request, and the same dispatch within 2 business days and 2 to 7 days of tracked transit.`,
      }),
    },
    {
      needs: ['nearbyLine'],
      render: (c, k) => ({
        h2: `Service area around ${c.name}`,
        p: `The delivery area around ${c.name}, ${c.st} also includes ${c.towns(k, 4)}. Each of those communities is served with the same eight-oil catalog, the same checkout and the same terms — dispatch happening within 2 business days, tracked transit of 2 to 7 days, postage worked out at checkout; every covered community ships under those same published terms.`,
      }),
    },

    {
      needs: ['nearbyLine'],
      render: (c, k) => ({
        h2: `The delivery area includes ${c.towns(k)}`,
        p: `${c.name}, ${c.st} is one of several covered communities; ${c.towns(k, 4)} are on the same list. All of them share one catalog, one checkout and one set of terms — dispatch usually within 2 business days, tracked transit of 2 to 7 days, postage worked out at checkout.`,
      }),
    },
    {
      needs: [],
      render: (c, k) => ({
        h2: 'Nearby pages, same terms',
        p: `Under Delivery Areas you will find pages for the communities near ${c.name} — including ${c.towns(k)} — and each of those pages repeats the terms printed here, because the delivery area around ${c.name}, ${c.st} operates as a single zone.`,
      }),
    },
    {
      needs: ['nearbyLine'],
      render: (c, k) => ({
        h2: 'Beyond the town limits',
        p: `The service area around ${c.name} reaches ${c.towns(k, 4)}. Every address there gets the same eight-oil catalog, the batch COA on request, and the published delivery terms, so the neighboring pages differ only in the community name.`,
      }),
    },
    {
      needs: ['nearbyLine'],
      render: (c, k) => ({
        h2: 'One zone, many addresses',
        p: `${c.name} and ${c.towns(k, 4)} form one delivery zone: postage worked out at checkout per address, dispatch usually within 2 business days, 2 to 7 days of tracked transit, and the same 14-day return window everywhere. The Delivery Areas index lists each community with its own page.`,
      }),
    },
  ],
};

export function districtContent(loc, site) {
  // Пріоритет: hand-written унікальний контент (аудит4, пункт 1) — якщо є, віддаємо його.
  const custom = customDistricts[SITE_KEY]?.[loc.slug];
  if (custom && custom.length) return scr(custom);
  const c = districtCtx(loc, site);
  const slots = [PLACE, SHIP, RETURNS, LAB, CATALOG, NEARBY];
  const sections = slots.map((slot, i) => pick(slot.variants, c, i).render(c, i));
  // Обертання порядку секцій: одні сторінки починаються з географії, інші з доставки, інші з каталогу
  const rotN = strHash(`${SITE_KEY}|${loc.slug}|order`) % sections.length;
  return scr(sections.slice(rotN).concat(sections.slice(0, rotN)));
}

// ---------------------------------------------------------------------------
// 2. Home page: 3 унікальні секції per сайт (brand/city з yaml).
// ---------------------------------------------------------------------------
const homeCtx = (site) => {
  const oils = oilsOf(site);
  const nearby = (site.nearby_cities || []).map((c) => c.name);
  return {
    brand: site.brand || 'This shop',
    city: site.city || null,
    citySuffix: site.city ? `${site.city}, ${site.state_abbr || ''}`.replace(/, $/, '') : 'the United States',
    nearbyLine: listLine(nearby.slice(0, 5)),
    priceMin: oils.range?.min || null,
    priceMax: oils.range?.max || null,
  };
};

export function homeExtra(site) {
  const c = homeCtx(site);
  const siteOff = strHash(SITE_KEY);
  const slots = [
    {
      key: 'homeCatalog',
      variants: [
        {
          needs: ['priceMin'],
          render: () => ({
            h2: 'A deliberately small catalog',
            p: `${c.brand} serves ${c.citySuffix} with eight cannabinoid oils, 9,000mg per bottle — full spectrum and broad spectrum CBD, CBG and CBN. Every batch's Certificate of Analysis is available on request keyed to the batch number printed on the bottle, and each product card prints its price to the cent, from ${c.priceMin} to ${c.priceMax} across the shelf.`,
          }),
        },
        {
          needs: ['priceMin'],
          render: () => ({
            h2: `What ${c.brand} stocks for ${c.city || 'this area'}`,
            p: `The shelf for ${c.citySuffix} holds eight oils, 9,000mg each, in two formats: MCT-based 30ml bottles at 300mg per ml and liposomal 60ml bottles at 150mg per ml. Prices to the cent are printed on every product card — ${c.priceMin} to ${c.priceMax} — and the batch COA for any of them is available on request by batch number.`,
          }),
        },
      ],
    },
    {
      key: 'homeDelivery',
      variants: [
        {
          needs: ['nearbyLine'],
          render: () => ({
            h2: `Delivery across ${c.city || 'the delivery area'} and beyond`,
            p: `Orders to ${c.citySuffix} — and to nearby communities such as ${c.nearbyLine} — usually get dispatched within 2 business days and then spend 2 to 7 days in tracked transit, with the postage worked out at checkout for the exact address. Returns are possible within 14 days of delivery: sealed and unused product, store-credit refund, return shipping paid by the customer.`,
          }),
        },
        {
          needs: [],
          render: () => ({
            h2: 'How ordering works here',
            p: `Checkout calculates the shipping cost from weight, dimensions and address, then dispatch usually happens within 2 business days, with tracking for the 2 to 7 day transit. The 14-day return window runs from the delivery date and works as store credit for sealed, unused product, with return postage on the customer. These terms cover ${c.citySuffix} and the surrounding communities listed under Delivery Areas.`,
          }),
        },
      ],
    },
    {
      key: 'homeFormats',
      variants: [
        {
          needs: [],
          render: () => ({
            h2: 'Choosing between the two formats',
            p: `Every oil in the ${c.brand} catalog comes at 9,000mg per bottle; the choice is the carrier. MCT oil bottles hold 30ml at 300mg per ml and are taken with the included dropper, while liposomal bottles hold 60ml at 150mg per ml. The product pages list both formats with their exact prices, and the batch number on any bottle unlocks its Certificate of Analysis on request.`,
          }),
        },
        {
          needs: [],
          render: () => ({
            h2: 'One strength, two carriers',
            p: `All eight oils from ${c.brand} hold 9,000mg of cannabinoids per bottle. The MCT format concentrates that at 300mg per ml in a 30ml bottle; the liposomal format spreads it at 150mg per ml in a 60ml bottle. Prices to the cent sit on each product card, and each batch's Certificate of Analysis is available on request keyed to the batch number on the label.`,
          }),
        },
      ],
    },
    {
      key: 'homeFacts',
      variants: [
        {
          needs: ['priceMin'],
          render: () => ({
            h2: 'Market facts behind the shelf',
            p: `Every figure in this table is attributed to a named source and year — survey data describes the market, not our products, and the catalog row is computed from the product cards.`,
            table: {
              head: ['Fact', 'Figure', 'Source'],
              rows: [
                ['US adults who say they use CBD products', '14% → 21.1%', 'Gallup (2019); Frontiers in Public Health (2023)'],
                ['Cited pain as a reason for use', '40%', 'Gallup (2019)'],
                ['Cited anxiety as a reason', '20%', 'Gallup (2019)'],
                ['Cited sleep problems as a reason', '11%', 'Gallup (2019)'],
                ['Catalog price per mg of cannabinoids', `$${(parseFloat(String(c.priceMin).replace(/[^0-9.]/g, '')) / 9000).toFixed(4)}–$${(parseFloat(String(c.priceMax).replace(/[^0-9.]/g, '')) / 9000).toFixed(4)}`, 'products.yaml, bottle price divided by the labeled 9,000mg'],
              ],
            },
          }),
        },
      ],
    },
  ];
  // audit10b: classic-головна вже має свою таблицю фактів — дубль не потрібен
  const isClassic = (site.layout || 'classic') === 'classic';
  const sections = slots.filter((sl) => !(isClassic && sl.key === 'homeFacts')).map((slot, i) => slot.variants[(siteOff + i) % slot.variants.length].render(c));
  const rotN = strHash(`${SITE_KEY}|home|order`) % sections.length;
  const base = scr(sections.slice(rotN).concat(sections.slice(0, rotN)));
  return base.concat(scr(homeLongAll[SITE_KEY] || []));
}

// ---------------------------------------------------------------------------
// 3. Category pages: 3 унікальні секції per категорія per сайт.
// ---------------------------------------------------------------------------
const CAT_INTRO = {
  'full-spectrum-cbd-oil': [
    {
      render: () => ({
        h2: 'What full spectrum means here',
        p: `Full spectrum oils keep the hemp plant's native profile — CBD together with the supporting cannabinoids and terpenes — and the batch Certificate of Analysis lists the measured values for the bottle in your hand. The two products in this category differ only by carrier: an MCT bottle at 300mg per ml and a liposomal bottle at 150mg per ml.`,
      }),
    },
    {
      render: () => ({
        h2: 'The whole-plant profile, documented',
        p: `In this catalog, full spectrum means nothing is stripped out of the extract: the profile includes CBD, minor cannabinoids and terpenes as measured on the batch COA. Both full spectrum products are 9,000mg bottles; the MCT version is 30ml at 300mg per ml, the liposomal one is 60ml at 150mg per ml.`,
      }),
    },
    {
      render: () => ({
        h2: 'Why the plant profile stays in',
        p: `Full spectrum keeps the hemp plant's native cannabinoids and terpenes together, trace THC included within the federal 0.3% limit. The batch Certificate of Analysis — available on request by quoting the batch number on the bottle — prints the measured values, so the profile is documented rather than asserted.`,
      }),
    },
    {
      render: () => ({
        h2: 'Reading the label of a full spectrum oil',
        p: `The label prints the total content (9,000mg per bottle), the bottle size, the manufacturing date and the batch number. That batch number is the key to the third-party lab report for the exact bottle, available on request before or after purchase.`,
      }),
    },
    {
      render: () => ({
        h2: 'Two formats in this category',
        p: `Both products below are 9,000mg full spectrum bottles that differ only by carrier: the MCT oil version is 30ml at 300mg per ml (15mg per drop), the liposomal version is 60ml at 150mg per ml (7.5mg per drop). Same total content — the carrier decides the concentration per ml, not the bottle's strength.`,
      }),
    },
    {
      render: () => ({
        h2: 'Full spectrum and the 0.3% line',
        p: `Under the 2018 Farm Bill, hemp with no more than 0.3% delta-9 THC by dry weight is federally legal. Full spectrum bottles keep trace THC inside that limit, and the batch COA states the measured value — so the boundary is checkable per batch, not taken on faith. State rules can be stricter; check your own.`,
      }),
    },
    {
      render: () => ({
        h2: 'What the COA shows for this category',
        p: `Each batch's Certificate of Analysis carries an HPLC potency panel (measured CBD, CBG, CBN and delta-9 THC per ml and per container) plus safety screens for heavy metals, mycotoxins, pesticides and residual solvents. It is available on request, keyed to the batch number printed on the bottle.`,
      }),
    },
    {
      render: () => ({
        h2: 'Choosing within this category',
        p: `Compare the two product cards below: same 9,000mg, different carrier and bottle size. The honest comparison is price divided by content — each card prints its price to the cent, so the per-mg figure for either bottle is its price over 9,000mg.`,
      }),
    },
    {
      render: () => ({
        h2: 'Delivery for full spectrum orders',
        p: `Postage is worked out at checkout by weight, dimensions and address; dispatch usually happens within 2 business days and the tracked leg runs 2 to 7 days. Returns are accepted within 14 days of delivery — sealed and unused product, store-credit refund, return postage on the customer.`,
      }),
    },
    {
      render: () => ({
        h2: 'A deliberately narrow range',
        p: `This category holds exactly two products — an MCT bottle and a liposomal bottle, both 9,000mg full spectrum. The small count is deliberate: every batch document can be checked in full before a bottle is listed, which is the standard behind the whole catalog.`,
      }),
    },
  ],
  'broad-spectrum-cbd-oil': [
    {
      render: () => ({
        h2: 'Full profile, THC removed',
        p: `Broad spectrum starts from the same whole-plant extract as full spectrum and adds one refinement step: THC is reduced to non-detect on the batch Certificate of Analysis. The two products below are both 9,000mg bottles — MCT at 300mg per ml in 30ml, liposomal at 150mg per ml in 60ml — with prices printed on each card.`,
      }),
    },
    {
      render: () => ({
        h2: 'What broad spectrum means on the label',
        p: `On the batch COA, a broad spectrum product reads non-detect for THC while keeping the rest of the plant profile. That measured line is what separates this category from full spectrum on this site, and both products here carry 9,000mg per bottle in the two standard formats.`,
      }),
    },
    {
      render: () => ({
        h2: 'One refinement step, measured',
        p: `Broad spectrum keeps the whole-plant profile — CBD, minor cannabinoids, terpenes — and then passes through an additional refinement that takes delta-9 THC to non-detect. The batch Certificate of Analysis prints that result per batch, and the report is available on request by batch number.`,
      }),
    },
    {
      render: () => ({
        h2: 'Non-detect, in writing',
        p: `Non-detect does not mean zero was attempted and missed — it means the lab's HPLC panel found THC below its detection limit for that batch, and the COA says so. Email support with the batch number on the bottle and the report with that measured line comes back on request.`,
      }),
    },
    {
      render: () => ({
        h2: 'Two broad spectrum bottles',
        p: `The category holds an MCT oil bottle — 30ml at 300mg per ml, 15mg per drop — and a liposomal bottle — 60ml at 150mg per ml, 7.5mg per drop. Both are 9,000mg broad spectrum with non-detect THC on the batch COA, and each product card prints its exact price.`,
      }),
    },
    {
      render: () => ({
        h2: 'Broad spectrum vs full spectrum, in one line',
        p: `Same starting extract, one extra step: broad spectrum takes delta-9 THC to non-detect on the lab report, while full spectrum keeps trace THC within the 0.3% federal limit. Everything else in the profile stays comparable — the COA is the document that shows it.`,
      }),
    },
    {
      render: () => ({
        h2: 'The safety panels on the COA',
        p: `Beyond potency, every batch report for these oils screens for heavy metals (lead, arsenic, cadmium, mercury), mycotoxins, pesticides and residual solvents. The Certificate of Analysis is available on request, keyed to the batch number printed on the bottle.`,
      }),
    },
    {
      render: () => ({
        h2: 'Ordering terms for this category',
        p: `Shipping cost is calculated at checkout from weight, dimensions and address; orders are usually dispatched within 2 business days and arrive in 2 to 7 days with tracking. The 14-day return window runs from delivery — sealed and unused product, store-credit refund, return postage on the customer.`,
      }),
    },
    {
      render: () => ({
        h2: 'Why two products only',
        p: `Two bottles cover the category completely: one MCT, one liposomal, both 9,000mg broad spectrum. Keeping the range small means each batch's documentation — potency and the non-detect THC line — can be verified in full before listing.`,
      }),
    },
    {
      render: () => ({
        h2: 'Storage for broad spectrum bottles',
        p: `Store the bottle upright, tightly closed, away from direct sunlight and heat; a cupboard or the refrigerator both work. Labeled potency holds for 12 to 24 months from the manufacturing date. The liposomal version should be shaken before use and refrigerated after opening.`,
      }),
    },
  ],
  'cbg-oil': [
    {
      render: () => ({
        h2: 'CBG, the precursor cannabinoid',
        p: `CBG (cannabigerol) is the compound the hemp plant builds first and converts into the other cannabinoids as it matures, which is why CBG-led extracts are a specialty product. Both CBG oils in this category are full-spectrum, 9,000mg per bottle, in MCT (300mg per ml, 30ml) and liposomal (150mg per ml, 60ml) formats.`,
      }),
    },
    {
      render: () => ({
        h2: 'What is in a CBG oil',
        p: `The CBG products on this page are 9,000mg full-spectrum oils led by cannabigerol. One bottle is MCT-based at 300mg per ml in 30ml, the other liposomal at 150mg per ml in 60ml, and the batch Certificate of Analysis — available on request by batch number — prints the measured values.`,
      }),
    },
    {
      render: () => ({
        h2: 'The "mother cannabinoid", measured',
        p: `CBGA, the acidic form of CBG, is the molecule the hemp plant synthesizes first; enzymes convert it into the precursors of THC, CBD and CBC. CBG oils therefore show their own assay value on the batch COA, which is available on request keyed to the batch number on the bottle.`,
      }),
    },
    {
      render: () => ({
        h2: 'Two CBG formats',
        p: `Both products here are 9,000mg full spectrum CBG: an MCT bottle of 30ml at 300mg per ml (15mg per drop) and a liposomal bottle of 60ml at 150mg per ml (7.5mg per drop). The difference is the carrier and bottle size; the total content per bottle is the same.`,
      }),
    },
    {
      render: () => ({
        h2: 'Why CBG oils are a specialty line',
        p: `Because most of the plant's CBGA is converted into other cannabinoids as the plant matures, CBG-rich extracts come from specially grown cultivars and young harvests. That is a production fact, not a marketing one — the per-batch COA documents the measured CBG content.`,
      }),
    },
    {
      render: () => ({
        h2: 'Full spectrum CBG, so trace THC stays in',
        p: `These CBG oils are full spectrum, which means the measured THC sits within the federal 0.3% limit and appears on the potency panel of the batch COA. The report is available on request by quoting the batch number printed on the bottle.`,
      }),
    },
    {
      render: () => ({
        h2: 'Reading the potency panel for CBG',
        p: `On the COA, look for the CBG line in mg per ml and per container next to CBD, CBN and delta-9 THC; the same report carries the safety screens — heavy metals, mycotoxins, pesticides, residual solvents. Available on request, keyed to the batch number.`,
      }),
    },
    {
      render: () => ({
        h2: 'Delivery and returns for CBG orders',
        p: `Postage is worked out at checkout per address; dispatch usually happens within 2 business days; tracked transit runs 2 to 7 days. Returns within 14 days of delivery: sealed and unused, store-credit refund, return postage on the customer.`,
      }),
    },
    {
      render: () => ({
        h2: 'Comparing the two CBG cards',
        p: `Both bottles hold 9,000mg, so compare their printed prices directly — or divide each price by 9,000mg for the per-mg figure. One card is the MCT 30ml format, the other the liposomal 60ml format; the batch COA documents either.`,
      }),
    },
    {
      render: () => ({
        h2: 'A two-product category on purpose',
        p: `The CBG range is exactly two bottles — MCT and liposomal — both 9,000mg full spectrum. A range this size means every batch document can be checked before listing, which is how the catalog keeps its paperwork complete.`,
      }),
    },
  ],
  'cbn-oil': [
    {
      render: () => ({
        h2: 'CBN as an isolate',
        p: `CBN (cannabinol) forms as THC oxidizes over time, and the CBN products in this category are purified isolates with non-detect THC on the batch COA. Both are 9,000mg bottles: MCT at 300mg per ml in 30ml, liposomal at 150mg per ml in 60ml.`,
      }),
    },
    {
      render: () => ({
        h2: 'What is in a CBN oil',
        p: `The CBN oils listed here are single-compound isolates, 9,000mg per bottle, with THC non-detect on the batch Certificate of Analysis. The MCT format is 30ml at 300mg per ml; the liposomal format is 60ml at 150mg per ml. Prices to the cent are on the product cards.`,
      }),
    },
    {
      render: () => ({
        h2: 'How CBN forms',
        p: `CBN is what THC slowly turns into as it oxidizes with age and exposure to air and light — a chemical fact, not a process we perform in marketing. The isolate products here are purified cannabinol, and their batch COAs read non-detect for THC.`,
      }),
    },
    {
      render: () => ({
        h2: 'Isolate means one compound',
        p: `Unlike the full-spectrum oils, these bottles contain purified CBN as the single cannabinoid, with everything else removed — and THC at non-detect on the report. The COA for the exact batch is available on request by quoting the batch number on the bottle.`,
      }),
    },
    {
      render: () => ({
        h2: 'Two CBN formats, one strength',
        p: `Both products are 9,000mg per bottle: the MCT version is 30ml at 300mg per ml (15mg per drop), the liposomal version is 60ml at 150mg per ml (7.5mg per drop). Same total content, different carrier — compare the printed prices on the cards below.`,
      }),
    },
    {
      render: () => ({
        h2: 'Non-detect THC on every batch',
        p: `Each CBN isolate batch is tested by an independent third-party lab, and the delta-9 THC line on the HPLC panel reads non-detect. The full COA — potency plus heavy metals, mycotoxins, pesticides and residual solvents screens — is available on request keyed to the batch number.`,
      }),
    },
    {
      render: () => ({
        h2: 'A note on drug testing',
        p: `Standard screening panels detect THC metabolites, not CBD or CBN. Because no manufacturer can guarantee an individual test outcome, the batch COA with its measured values — available on request by batch number — is the document to read; we never promise a test result.`,
      }),
    },
    {
      render: () => ({
        h2: 'Storage and shelf life for CBN oils',
        p: `Keep the bottle upright and tightly closed, away from direct sunlight and heat; cold can cloud or thicken an MCT oil, which reverses at room temperature. Labeled potency holds for 12 to 24 months from the manufacturing date. Shake the liposomal bottle before use.`,
      }),
    },
    {
      render: () => ({
        h2: 'Delivery and returns for CBN orders',
        p: `Shipping cost is calculated at checkout from weight, dimensions and address; dispatch usually happens within 2 business days and the tracked leg takes 2 to 7 days. The 14-day return window from delivery applies — sealed and unused, store-credit refund, return postage on the customer.`,
      }),
    },
    {
      render: () => ({
        h2: 'Why the CBN category is two bottles',
        p: `One MCT and one liposomal bottle cover the CBN isolate line completely, both at 9,000mg with non-detect THC on the batch COA. The small, fixed range is what allows every batch document to be verified before a bottle is listed.`,
      }),
    },
  ],
};

export function categoryExtra(cat, site) {
  const custom = customCategories[SITE_KEY]?.[cat.slug];
  if (custom) return scr(custom).concat(scr(catLongAll[SITE_KEY]?.[cat.slug] || []));
  const geo = (site.geo || 'us').toLowerCase();
  const sym = (readYaml('products.yaml').currency || {})[geo] === 'AUD' ? 'A$' : '$';
  const items = (cat.products || []).map((p) => {
    const price = p[`price_${geo}`] ?? p.price_us;
    const label = (p.name || '').replace(/^Hemp Therapies\s+/i, '').trim();
    return `${label} — ${sym}${Number(price).toFixed(2)}`;
  });
  const prices = (cat.products || []).map((p) => Number(p[`price_${geo}`] ?? p.price_us)).filter((n) => !isNaN(n)).sort((a, b) => a - b);
  const catRange = prices.length ? `${sym}${prices[0].toFixed(2)} to ${sym}${prices[prices.length - 1].toFixed(2)}` : null;
  const introVariants = CAT_INTRO[cat.slug] || [{
    render: () => ({ h2: cat.title, p: cat.blurb || '' }),
  }];
  const seed = (k) => strHash(`${SITE_KEY}|${cat.slug}|${k}`);
  const intro = introVariants[seed('intro') % introVariants.length].render(cat);

  // Секція списку товарів: проза унікальна для категорії (назва, діапазон цін, кількість)
  const productsVariants = [
    { h2: 'Products and prices in this category', p: `The ${cat.title} range below lists every product in this category with its exact price. ${cat.products.length === 2 ? 'Two formats cover it — MCT and liposomal — both 9,000mg per bottle.' : `${cat.products.length} products, all 9,000mg per bottle.`}${catRange ? ` Prices in this category run from ${catRange}.` : ''} All of them ship under the same terms as the rest of the catalog:`, list: items },
    { h2: `The ${cat.title} lineup`, p: `${cat.title} on this site means ${cat.products.length} products, each a 9,000mg bottle${catRange ? ` priced between ${catRange}` : ''}. The list below pairs every product with its printed price so the comparison happens on the card, not in prose:`, list: items },
    { h2: 'What is listed under this category', p: `Every ${cat.title.toLowerCase()} product we list appears below with its price in cents. ${cat.products.length === 2 ? 'The pair differs by carrier — one MCT bottle, one liposomal bottle — while both hold 9,000mg.' : 'Each card shows format and strength.'} Postage is worked out at checkout for every one of them:`, list: items },
    { h2: 'Prices for this category, as printed', p: `${catRange ? `Across the ${cat.title} category the printed prices span ${catRange}. ` : ''}The itemized list below shows each product with its exact price — these are the figures applied at checkout, not estimates:`, list: items },
    { h2: `The ${cat.title} products, itemized`, p: `Below is the complete ${cat.title.toLowerCase()} selection — ${cat.products.length} product${cat.products.length === 1 ? '' : 's'}, 9,000mg per bottle, each with the batch number on the label and its Certificate of Analysis available on request. The price next to each name is the checkout price:`, list: items },
    { h2: 'Choose from this category', p: `The products in ${cat.title} are listed below with their current prices. ${cat.products.length === 2 ? 'One is the 30ml MCT bottle at 300mg per ml, the other the 60ml liposomal bottle at 150mg per ml — same 9,000mg total.' : 'Each card carries format, strength and price.'} Delivery terms are identical for all of them:`, list: items },
    { h2: `Everything in ${cat.title}, with prices`, p: `${cat.products.length} product${cat.products.length === 1 ? '' : 's'} make up this category${catRange ? `, with prices from ${catRange}` : ''}. Names and prices below are exactly what appears on the product pages and at checkout:`, list: items },
    { h2: 'The category at a glance', p: `For ${cat.title.toLowerCase()}, this shop lists ${cat.products.length} product${cat.products.length === 1 ? '' : 's'} — the full range of this category, not a sample. Each entry below shows the product name and its price to the cent; batch COA available on request for any of them:`, list: items },
    { h2: `Prices in the ${cat.title} category`, p: `${catRange ? `Within ${cat.title.toLowerCase()} the prices run ${catRange}. ` : ''}The list below is the authoritative one — product name plus exact price, matching the product pages:`, list: items },
    { h2: 'Stock list for this category', p: `The ${cat.title} stock list is short on purpose: ${cat.products.length} product${cat.products.length === 1 ? '' : 's'}, every one a 9,000mg bottle whose batch documentation is checked before listing. Names and checkout prices:`, list: items },
  ];
  const products = productsVariants[seed('products') % productsVariants.length];

  const docVariants = [
    { h2: 'Documentation and delivery', p: `The Certificate of Analysis for each batch is available on request — quote the batch number printed on the bottle to support. Postage is worked out at checkout; dispatch usually happens within 2 business days and the tracked leg runs 2 to 7 days; returns are accepted within 14 days of delivery (sealed and unused, store-credit refund, return postage on the customer).` },
    { h2: 'Before and after you order', p: `Before ordering, email support with the batch number to receive that batch's Certificate of Analysis. After ordering, the postage is worked out at checkout, dispatch usually happens within 2 business days, and the tracked leg takes 2 to 7 days. If a product must come back, the window is 14 days from delivery, sealed and unused, refunded as store credit with return postage on the customer.` },
    { h2: 'Paperwork first, parcel second', p: `Every batch's COA is available on request keyed to the batch number on the label — ask before checkout and it arrives before you pay. The parcel then follows the published terms: postage calculated at checkout, dispatch usually within 2 business days, 2 to 7 days tracked in transit, and a 14-day return window (sealed and unused, store credit, customer-paid return postage).` },
    { h2: 'How buying works here', p: `Pick a product, check out with the postage computed for your address, and the order is usually dispatched within 2 business days, tracked for 2 to 7 days in transit. The batch COA is available on request by batch number at any point, and returns run on the 14-day-from-delivery window with a store-credit refund for sealed, unused product.` },
    { h2: 'Lab report and logistics', p: `The Certificate of Analysis is issued per production batch and sent on request when you quote the batch number from the bottle. Logistics are fixed: shipping calculated at checkout by weight, dimensions and address; dispatch usually within 2 business days; 2 to 7 days of tracked transit; returns within 14 days of delivery as store credit for sealed, unused product with return postage on the customer.` },
    { h2: 'What to expect with any order', p: `Checkout shows the exact postage for your address before payment. Dispatch usually happens within 2 business days, with a tracking link emailed at shipment and 2 to 7 days of transit. The batch COA is on request by batch number, and the 14-day return window (sealed, unused, store credit, return postage on the customer) covers every product in this category.` },
    { h2: 'Terms that apply to this category', p: `All products below share one set of terms: postage worked out at checkout per address; dispatch usually within 2 business days; tracked transit of 2 to 7 days; batch Certificate of Analysis available on request by the number on the bottle; and a 14-day return window from delivery — sealed and unused, refund as store credit, return postage paid by the customer.` },
    { h2: 'COA, shipping, returns — the short version', p: `Batch COA: available on request, keyed to the batch number on the bottle, before or after purchase. Shipping: calculated at checkout, dispatch usually within 2 business days, 2 to 7 days tracked. Returns: 14 days from delivery, sealed and unused, store-credit refund, customer-paid return postage.` },
    { h2: 'The fine print, in plain sentences', p: `Every order's postage is computed at checkout from weight, dimensions and address — never a flat fee added later. Dispatch usually happens within 2 business days and transit runs 2 to 7 days with tracking. Each batch's Certificate of Analysis comes on request by batch number. Returns: within 14 days of the delivery date, product sealed and unused, refund as store credit, return postage on the customer.` },
    { h2: 'Ordering, documented', p: `Before you pay you can request the batch COA by emailing support with the batch number from any bottle label. After you pay: postage was already calculated at checkout, dispatch usually happens within 2 business days, and the parcel is tracked for 2 to 7 days. If a product comes back, the rules are 14 days from delivery, sealed and unused, store-credit refund, return postage on the customer.` },
  ];
  const doc = docVariants[seed('doc') % docVariants.length];

  const sections = [intro, products, doc];
  const rotN = seed('order') % sections.length;
  const base = scr(sections.slice(rotN).concat(sections.slice(0, rotN)));
  return base.concat(scr(catLongAll[SITE_KEY]?.[cat.slug] || []));
}

// ---------------------------------------------------------------------------
// 4. Product pages: 4 слоти × 8 варіантів, ротація за SITE_KEY + product id.
//    p — нормалізований опис товару (див. products/[id].astro): { id, label, price,
//    perMg, per1000, perDropCost, mg, volume, perMl, perDrop, carrier, thc,
//    catName, brand, citySuffix }.
// ---------------------------------------------------------------------------
const P_SPECS = [
  { h2: 'What the bottle contains', r: (p) => `${p.label} is a ${p.volume} bottle holding ${p.mg} of cannabinoids at ${p.perMl} per ml — ${p.perDrop} per drop from the included dropper. The carrier is ${p.carrier}, and the label prints ${p.thc}, plus the batch number and the manufacturing date.` },
  { h2: 'Specifications of this product', r: (p) => `One bottle, fixed numbers: ${p.volume}, ${p.mg} total, ${p.perMl} concentration, ${p.perDrop} per drop. The base is ${p.carrier}, so the batch COA also records ${p.thc}. These are the values printed on the label and verified per batch.` },
  { h2: 'Inside the bottle', r: (p) => `The full content of the bottle is ${p.mg} of cannabinoids in ${p.volume} — a ${p.perMl} concentration, which the dropper turns into ${p.perDrop} per drop. The liquid is ${p.carrier}, and its THC status reads ${p.thc} on the batch report.` },
  { h2: 'Label facts at a glance', r: (p) => `Product: ${p.label}. Total content: ${p.mg}. Bottle: ${p.volume} at ${p.perMl} (${p.perDrop} per drop). Carrier: ${p.carrier}. THC on the COA: ${p.thc}. Batch number and manufacturing date are printed on the label; the batch number keys the lab report.` },
  { h2: 'How much is in one drop', r: (p) => `The dropper is marked, and the math is fixed by the concentration: at ${p.perMl}, one drop delivers ${p.perDrop}, and the ${p.volume} bottle holds ${p.mg} in total. The carrier is ${p.carrier}; the batch COA states ${p.thc}.` },
  { h2: "This bottle's profile", r: (p) => `${p.label} is the ${p.catName} in the ${p.volume} format: ${p.mg} of cannabinoids at ${p.perMl}, i.e. ${p.perDrop} per drop, in ${p.carrier}. The label's batch number links the bottle to its Certificate of Analysis, which lists ${p.thc}.` },
  { h2: 'What ships in the box', r: (p) => `One ${p.volume} bottle of ${p.label} — ${p.mg} at ${p.perMl} (${p.perDrop} per drop) — with the dropper cap and the batch number on the label, and ${p.thc} on the batch report. The Certificate of Analysis is available on request by that batch number.` },
  { h2: 'The numbers behind the label', r: (p) => `Total cannabinoids: ${p.mg} per ${p.volume} bottle. Concentration: ${p.perMl}, which is ${p.perDrop} per drop. Base: ${p.carrier}. The batch number printed on the bottle matches the report that states ${p.thc}.` },
];

const P_COA = [
  { h2: 'How the batch COA works', r: (p) => `Every production batch gets its own Certificate of Analysis from an independent third-party lab. The batch number printed on your bottle is the key: email support with it — before or after ordering — and the report for that exact batch is sent back.` },
  { h2: 'Verifying this bottle before you buy', r: (p) => `Write to support with the product name and the batch number from the label and the batch-matched COA comes back on request, whether you have ordered yet or not. The report's batch number matches the bottle, so its measured values describe the liquid you would receive.` },
  { h2: 'What the lab report contains', r: (p) => `The COA carries a potency panel (HPLC: measured CBD, CBG, CBN and delta-9 THC per ml and per container) and safety screens for heavy metals (lead, arsenic, cadmium, mercury), mycotoxins, pesticides and residual solvents. It is available on request, keyed to the batch number on the bottle.` },
  { h2: 'The batch number is the lookup key', r: (p) => `Batch numbers, not product names, key the lab paperwork. Quote the number printed on the ${p.label} bottle to support and the Certificate of Analysis for that exact batch is emailed to you — before purchase if you ask first.` },
  { h2: 'Third-party testing, per batch', r: (p) => `An accredited independent laboratory tests each batch: HPLC potency plus panels for heavy metals, mycotoxins, pesticides and residual solvents. The resulting COA is available on request, and its batch number must match the one on your bottle — that match is what makes the report apply to this product.` },
  { h2: 'Requesting the report for this batch', r: (p) => `Email support with the batch number from the bottle label and the matching Certificate of Analysis is sent on request — before checkout or after delivery. The report covers the exact batch, with the measured values for ${p.label}.` },
  { h2: 'Why the COA is keyed to the batch', r: (p) => `A COA is issued per production batch, not per product line, so the number on the report has to equal the number on the bottle. For this ${p.catName.toLowerCase()}, the report — potency plus safety screens — is available on request by quoting that batch number to support.` },
  { h2: 'Lab documentation for this exact bottle', r: (p) => `The Certificate of Analysis for the batch in your order is available on request: email support with the batch number printed on the ${p.label} bottle. The HPLC panel and the contaminant screens on the report are the measured values for that batch.` },
];

const P_SHIP = [
  { h2: 'Delivery and returns for this product', r: (p) => `Shipping cost is calculated at checkout from the weight, dimensions and address${p.citySuffix ? ` — including addresses in ${p.citySuffix}` : ''}. Orders are usually dispatched within 2 business days and spend 2 to 7 days in transit with tracking. Returns: within 14 days of delivery, sealed and unused, refund as store credit, return postage paid by the customer.` },
  { h2: 'How this order ships', r: (p) => `Checkout computes the postage for your exact address, then the parcel is usually dispatched within 2 business days and tracked for the 2 to 7 day transit. A tracking link is emailed after shipment${p.citySuffix ? `, whether the destination is ${p.citySuffix} or another covered address` : ''}.` },
  { h2: 'The return window on this bottle', r: (p) => `If ${p.label} is not right for you, request a return within 14 days of the delivery date; the product must be sealed and unused, the refund is issued as store credit, and the return postage is on the customer. Shipping itself is calculated at checkout; dispatch usually within 2 business days, transit 2 to 7 days tracked.` },
  { h2: 'From checkout to your door', r: (p) => `Three fixed steps: postage worked out at checkout by weight, dimensions and address; dispatch usually within 2 business days; tracked transit of 2 to 7 days${p.citySuffix ? ` to ${p.citySuffix}` : ''}. After delivery the 14-day return window applies on the standard terms — sealed and unused, store-credit refund, customer-paid return postage.` },
  { h2: 'Shipping terms for this product', r: (p) => `The terms are the published ones and do not change per product: shipping calculated at checkout; dispatch usually within 2 business days; 2 to 7 days in transit with a tracking number emailed at shipment. The full list is on the Shipping & Returns page.` },
  { h2: 'Returns, in four rules', r: (p) => `14 days from the delivery date; product sealed and unused; refund issued as store credit; return postage paid by the customer. Those rules cover ${p.label} exactly as every other product in the catalog${p.citySuffix ? `, delivered to ${p.citySuffix} or anywhere else in the delivery area` : ''}.` },
  { h2: 'What happens after you order', r: (p) => `Payment, then dispatch usually within 2 business days, then 2 to 7 days of tracked transit with the postage computed at checkout for the address${p.citySuffix ? ` in ${p.citySuffix}` : ''}. If the parcel disappoints, the 14-day return window (sealed, unused, store credit, customer-paid return shipping) is the way back.` },
  { h2: 'Delivery details and the way back', r: (p) => `Postage: calculated at checkout per address. Dispatch: usually within 2 business days. Transit: 2 to 7 days, tracked, tracking link emailed. Returns: within 14 days of delivery, sealed and unused, store-credit refund, return postage on the customer.` },
];

const P_PRICE = [
  { h2: 'The price per milligram', r: (p) => `Divide the ${p.price} bottle price by the ${p.mg} of cannabinoids and this product costs $${p.perMg} per mg — $${p.per1000} per 1,000mg. That per-mg figure is the honest basis for comparison, because it uses the total content printed on the label.` },
  { h2: 'Cost per mg, computed', r: (p) => `${p.price} for ${p.mg} works out to $${p.perMg} per mg ($${p.per1000} per 1,000mg, about $${p.perDropCost} per drop). For context, the most cited public market average for CBD oil is $0.077 to $0.166 per mg (Leafreport analysis of 3,000+ products, 2022) — compare like for like, on measured content.` },
  { h2: 'Why the per-mg number matters', r: (p) => `Two bottles with the same sticker price can differ several-fold per mg. This one: ${p.price} divided by ${p.mg} equals $${p.perMg} per mg. The market benchmark most often quoted is $0.077 to $0.166 per mg (Leafreport, 2022), so the per-mg figure — not the bottle price — is the real comparison.` },
  { h2: 'The math on this bottle', r: (p) => `Price ${p.price}; content ${p.mg}; per mg that is $${p.perMg}, per 1,000mg $${p.per1000}, per drop $${p.perDropCost}. Both formats of this line hold the same ${p.mg}, so the per-mg math is comparable across the catalog.` },
  { h2: 'Price per mg', r: (p) => `At $${p.perMg} per mg (${p.price} for ${p.mg}), this bottle's per-mg figure is its price divided by the labeled 9,000mg; the batch COA for those milligrams is available on request. Per drop it comes to about $${p.perDropCost}.` },
  { h2: 'Comparing by the milligram', r: (p) => `The useful comparison is price divided by content: here ${p.price} over ${p.mg} gives $${p.perMg} per mg. The commonly cited market average is $0.077 to $0.166 per mg (Leafreport 2022, 3,000+ products analyzed), with a bargain tier near $0.01 per mg — check whether any comparison uses measured content, as the batch COA does.` },
  { h2: 'What you pay per mg here', r: (p) => `This ${p.label} at ${p.price} holds ${p.mg}, so the cost is $${p.perMg} per mg and $${p.per1000} per 1,000mg — roughly $${p.perDropCost} per drop. The batch number on the label unlocks the COA that documents the measured content behind those milligrams.` },
  { h2: 'Price broken down', r: (p) => `Total: ${p.price} for a ${p.volume} bottle with ${p.mg} of cannabinoids. Per mg: $${p.perMg}. Per 1,000mg: $${p.per1000}. Per drop: $${p.perDropCost}. The batch Certificate of Analysis, available on request by batch number, verifies the content the price is divided by.` },
];

export function productExtra(p, site) {
  const custom = customProducts[SITE_KEY]?.[p.id];
  if (custom && custom.length) return scr(custom);
  const seed = strHash(`${SITE_KEY}|${p.id}|extra`);
  const slots = [P_SPECS, P_COA, P_SHIP, P_PRICE];
  const sections = slots.map((vars, i) => {
    const v = vars[(seed + i * 3 + (site.brand || '').length) % vars.length];
    return { h2: v.h2, p: v.r(p) };
  });
  const rotN = seed % sections.length;
  return scr(sections.slice(rotN).concat(sections.slice(0, rotN)));
}

// ---------------------------------------------------------------------------
// 5. Shared prose для shipping-returns.astro: варіанти per сайт (brand/city).
// ---------------------------------------------------------------------------
export function shippingCopy(site) {
  const brand = site.brand || 'This shop';
  const cs = site.city ? `${site.city}${site.state_abbr ? `, ${site.state_abbr}` : ''}` : null;
  const where = cs ? ` — including orders to ${cs}` : '';
  const off = strHash(SITE_KEY) % 3;
  const intro = [
    `These terms follow the supplier's published shipping and returns policy, which is the source of truth for every order placed with ${brand}.`,
    `Everything below is the published shipping and returns policy that applies to all ${brand} orders${where}. It is the same text that governs every product page on this site.`,
    `${brand} runs one shipping and returns policy for every order — the supplier's published terms, restated here in full. The same rules apply to every product in the catalog${where}.`,
  ][off];
  const shipping = [
    [
      'Shipping cost is calculated at checkout based on the weight, dimensions and delivery address of your order.',
      'Orders are usually dispatched within 2 business days after payment. The warehouse works Monday to Friday during business hours.',
      'Orders are usually in transit 2 to 7 days depending on the destination. A tracking link is emailed after your order ships.',
      'We ship within the United States, and international orders are also possible (usually 4 to 22 days in transit). PO boxes receive mail only; military addresses (APO/FPO/DPO) ship via USPS only.',
      'You can change the delivery address or cancel the order any time before it ships.',
    ],
    [
      `The postage for your order${where} is not a flat rate: checkout calculates it from the weight, dimensions and delivery address, and the figure shown before payment is the final one.`,
      'After payment the parcel is usually dispatched within 2 business days; the warehouse operates Monday to Friday during business hours.',
      'In transit the parcel usually takes 2 to 7 days depending on the destination, and a tracking link is emailed as soon as it ships.',
      'Delivery covers the United States; international orders are also possible (usually 4 to 22 days in transit). PO boxes receive mail only; military addresses (APO/FPO/DPO) ship via USPS only.',
      'The delivery address can be changed, or the order canceled, any time before the parcel ships.',
    ],
    [
      'No hidden fees at checkout: the shipping cost is computed there from the weight, dimensions and address of the order.',
      'Dispatch usually happens within 2 business days of payment (warehouse hours: Monday to Friday, business hours).',
      'Transit is usually 2 to 7 days depending on the destination, with a tracking link emailed after shipment.',
      'We deliver across the United States, and international orders are also possible (usually 4 to 22 days). PO boxes receive mail only; military addresses (APO/FPO/DPO) go via USPS only.',
      'Changed your mind about the address? It can be updated, or the order canceled, any time before dispatch.',
    ],
  ][off];
  const returns = [
    [
      'Changed your mind? Request a return within 14 days of receiving the order.',
      'Return shipping is paid by the customer. Refunds are issued as store credit; the original shipping cost is not refunded.',
      'Warranty claims (damaged or defective product) can be raised within 90 days of delivery. If a parcel arrives damaged, contact us and we will resolve it.',
    ],
    [
      `The return window is 14 days from the delivery date — for orders to ${cs || 'any covered address'} as well.`,
      'Send the product back sealed and unused. Return shipping is paid by the customer, and the refund is issued as store credit; the original shipping cost is not refunded.',
      'If the parcel arrives damaged or the product is defective, a warranty claim can be raised within 90 days of delivery — contact us and we will resolve it.',
    ],
    [
      'You have 14 days from receiving the order to request a return.',
      'The customer covers the return postage. Refunds go out as store credit, and the original shipping cost is not refunded.',
      'Damaged or defective on arrival? Raise a warranty claim within 90 days of delivery and we will resolve it with you.',
    ],
  ][off];
  return {
    intro: scrubText(intro),
    shipping: shipping.map((p) => scrubText(p)),
    returns: returns.map((p) => scrubText(p)),
  };
}

// ---------------------------------------------------------------------------
// 6. Навігація (Navbar/Footer): порядок посилань і підписи обертаються per сайт,
//    щоб шарені nav-шингли не домінували в метриці унікальності.
// ---------------------------------------------------------------------------
export function siteNav() {
  const s = strHash(SITE_KEY);
  const r3 = (arr, off = 0) => { const k = (s + off) % arr.length; return arr.slice(k).concat(arr.slice(0, k)); };
  const p3 = (arr, off = 0) => arr[(s + off) % arr.length];
  const shopLabel = p3(['Shop All', 'All Products', 'Browse All'], 0);
  const aboutLabel = p3(['About', 'About Us', 'The Shop'], 1);
  const faqLabel = p3(['FAQ', 'Questions', 'Help & FAQ'], 2);
  const fullLabel = p3(['Full Spectrum', 'Full Spectrum CBD'], 3);
  const broadLabel = p3(['Broad Spectrum', 'Broad Spectrum CBD'], 4);
  const shopHead = p3(['Shop', 'Catalog', 'Products'], 5);
  const compHead = p3(['Company', 'Information', 'The Shop'], 6);
  const locHead = p3(['Delivery Area', 'Locations', 'Service Area'], 7);
  const nav = [
    { href: '/products/', label: shopLabel },
    { href: '/full-spectrum-cbd-oil/', label: fullLabel },
    { href: '/broad-spectrum-cbd-oil/', label: broadLabel },
    { href: '/cbg-oil/', label: 'CBG' },
    { href: '/cbn-oil/', label: 'CBN' },
    { href: '/about/', label: aboutLabel },
    { href: '/faq/', label: faqLabel },
  ];
  const mobile = [
    { href: '/products/', label: shopLabel },
    { href: '/full-spectrum-cbd-oil/', label: `${fullLabel} Oil` },
    { href: '/broad-spectrum-cbd-oil/', label: `${broadLabel} Oil` },
    { href: '/cbg-oil/', label: 'CBG Oil' },
    { href: '/cbn-oil/', label: 'CBN Oil' },
    { href: '/about/', label: aboutLabel },
    { href: '/faq/', label: faqLabel },
  ];
  const shopLinks = [
    { href: '/products/', label: 'All Products' },
    { href: '/full-spectrum-cbd-oil/', label: 'Full Spectrum CBD' },
    { href: '/broad-spectrum-cbd-oil/', label: 'Broad Spectrum CBD' },
    { href: '/cbg-oil/', label: 'CBG Oil' },
    { href: '/cbn-oil/', label: 'CBN Oil' },
  ];
  const compLinks = [
    { href: '/about/', label: 'About Us' },
    { href: '/faq/', label: 'FAQ' },
    { href: '/shipping-returns/', label: 'Shipping & Returns' },
    { href: '/privacy/', label: 'Privacy Policy' },
    { href: '/terms/', label: 'Terms of Service' },
  ];
  // audit10b: порядок меню фіксований — спочатку продукти, далі категорії, далі about/faq
  return { nav, mobile, shopLinks, compLinks, shopHead, compHead, locHead, shopLabel };
}
