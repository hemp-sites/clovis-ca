import { products, categories, locations, nearbyCities, isCitySite, siteUrl } from '../lib/data.js';

const staticPaths = ['/', '/products/', '/about/', '/faq/', '/shipping-returns/', '/privacy/', '/terms/', '/locations/'];
const categoryPaths = categories().map((c) => `/${c.slug}/`);
const productPaths = products.map((p) => `/products/${p.id}/`);
const locationPaths = (isCitySite ? nearbyCities : locations).map((l) => `/locations/${l.slug}/`);

const all = [...staticPaths, ...categoryPaths, ...productPaths, ...locationPaths];
const urls = all
  .map((p) => {
    const loc = `${siteUrl}${p}`;
    return `  <url><loc>${loc}</loc><changefreq>weekly</changefreq><priority>${p === '/' ? '1.0' : '0.7'}</priority></url>`;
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
