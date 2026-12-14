// SEO builders — audit9: title ~70 chars (40–90), description ~200 (150–250),
// keyword near the start, location outside the brand, complete phrases (never truncated).
import { SITE_KEY } from './data.js';

export const stAbbr = (site) => site.state_abbr || '';
// Display city for H1s: the two Sacramento shops must not share H1s.
// Національний сайт (SITE_ID=us) не має міста — повертаємо null, а місця
// використання підставляють нейтральний варіант замість «null, null».
export const displayCity = (site) => (site.city ? (SITE_KEY === 'sacto' ? 'Midtown Sacramento' : site.city) : null);
export const cityLabel = (site) =>
  displayCity(site) ? `${displayCity(site)}${site.state ? `, ${site.state}` : ''}` : 'the United States';
export const cityFull = (site) => cityLabel(site);

export function homeTitle(site) {
  const where = displayCity(site) ? `${displayCity(site)}, ${stAbbr(site)}` : 'the United States';
  return `CBD Oil in ${where} — CBD, CBG and CBN Oils, 9,000mg per Bottle`;
}

export function homeDesc(site) {
  const c = cityLabel(site);
  const variants = [
    `Shop CBD oil in ${c}: eight CBD, CBG and CBN oils at 9,000mg per bottle, full spectrum and broad spectrum, MCT and liposomal. Batch lab report by number, tracked delivery, 14-day returns.`,
    `CBD oil delivered in ${c}: eight cannabinoid oils at 9,000mg per bottle across the CBD, CBG and CBN categories. Postage computed at checkout, tracked 2 to 7 day transit, batch report on request.`,
    `Buy CBD, CBG and CBN oils in ${c}: every bottle holds 9,000mg and prints its price to the cent, from $79.95 to $145.90. Dispatch within 2 business days, tracked transit, returns within 14 days.`,
  ];
  let h = 0;
  for (const ch of SITE_KEY) h = (h * 31 + ch.charCodeAt(0)) | 0;
  return variants[Math.abs(h) % variants.length];
}

export function catTitle(cat, site) {
  const tail = '9,000mg, 30ml and 60ml';
  if (!displayCity(site)) return `${cat.title} — ${tail}`;
  return `${cat.title} in ${displayCity(site)}${SITE_KEY === 'sacto' ? '' : `, ${stAbbr(site)}`} — ${tail}`;
}

export function catDesc(cat, site) {
  const c = cityLabel(site);
  const base = `two 9,000mg bottles — MCT 30ml at 300mg per ml and liposomal 60ml at 150mg per ml`;
  const tail = `Batch lab report on request, tracked shipping, 14-day returns.`;
  const byKey = {
    'full-spectrum-cbd-oil': `Full spectrum CBD oil delivered in ${c}: ${base}. ${tail}`,
    'broad-spectrum-cbd-oil': `Broad spectrum CBD oil delivered in ${c}: ${base}, with THC removed to non-detect. ${tail}`,
    'cbg-oil': `CBG oil delivered in ${c}: ${base}, pressed from CBG-rich hemp cultivars. ${tail}`,
    'cbn-oil': `CBN oil delivered in ${c}: ${base}, an isolate with non-detect THC. ${tail}`,
  };
  return byKey[cat.slug] || `${cat.title} delivered in ${c}: ${base}. ${tail}`;
}

export function prodTitle(label, site) {
  if (!displayCity(site)) return `${label} — 9,000mg, Batch Lab Report`;
  const full = `${label} — Delivery in ${displayCity(site)}, ${stAbbr(site)}`;
  if (full.length <= 90) return full;
  return `${label} in ${displayCity(site)}`;
}

export function prodDesc(p, site) {
  const c = cityLabel(site);
  const carrier = p.volume.startsWith('60') ? 'a liposomal base' : 'an MCT base';
  const vol = p.volume.startsWith('60') ? '60ml' : '30ml';
  const cn0 = (p.catName || '').replace(/\b(cbd|cbg|cbn)\b/g, (m) => m.toUpperCase());
  const cn = cn0.charAt(0).toUpperCase() + cn0.slice(1);
  return `${cn} — 9,000mg in a ${vol} bottle, delivered in ${c}: ${p.perMl} per ml, ${carrier}, ${p.thc}. Lab report by batch number, tracked shipping, returns within 14 days.`;
}

export function locTitle(h1base) {
  const full = `${h1base} — 9,000mg CBD Oils, Tracked Shipping`;
  if (full.length <= 90) return full;
  const mid = `${h1base} — 9,000mg CBD Oils`;
  if (mid.length <= 90) return mid;
  return h1base;
}

export function locDesc(locName, site) {
  return `CBD oil delivery to ${locName}: eight 9,000mg oils covering CBD, CBG and CBN, postage computed at checkout, dispatch within 2 business days, tracked 2 to 7 day transit, returns within 14 days.`;
}

export const homeH1 = (site) => `CBD Oil in ${cityFull(site)}`;
export const catH1 = (cat, site) => (displayCity(site) ? `${cat.title} in ${displayCity(site)}` : cat.title);
