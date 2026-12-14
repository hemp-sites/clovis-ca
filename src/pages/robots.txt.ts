import { siteUrl } from '../lib/data.js';

// Sitemap-директиву додаємо лише коли є канонічний URL сайту.
const robots = `User-agent: *
Allow: /
${siteUrl ? `\nSitemap: ${siteUrl}/sitemap.xml\n` : ''}`;

export const GET = () =>
  new Response(robots, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
