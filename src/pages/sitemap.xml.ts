import { products, categories, locations, nearbyCities, isCitySite, siteUrl, catalogEnabled } from '../lib/data.js';

const staticPaths = ['/', '/products/', '/about/', '/faq/', '/shipping-returns/', '/privacy/', '/terms/', '/locations/'];
// Категорії та товари існують лише коли каталог увімкнений (catalog: false у site.yaml).
const categoryPaths = catalogEnabled ? categories().map((c) => `/${c.slug}/`) : [];
const productPaths = catalogEnabled ? products.map((p) => `/products/${p.id}/`) : [];
const locationPaths = (isCitySite ? nearbyCities : locations).map((l) => `/locations/${l.slug}/`);

// lastmod: дата збірки (можна перевизначити BUILD_DATE=YYYY-MM-DD).
const lastmod = process.env.BUILD_DATE || new Date().toISOString().slice(0, 10);

const all = [...staticPaths, ...categoryPaths, ...productPaths, ...locationPaths];
const urls = all
  .map((p) => {
    const loc = `${siteUrl}${p}`;
    return `  <url><loc>${loc}</loc><lastmod>${lastmod}</lastmod><changefreq>weekly</changefreq><priority>${p === '/' ? '1.0' : '0.7'}</priority></url>`;
  })
  .join('\n');

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

export const GET = () =>
  new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
