import type { APIRoute } from 'astro';
import { renders } from '../data/cgi';

// /cv/ is noindex, so it is left out.
const paths = ['/', '/cgi/', ...renders.map((r) => `/project/${r.slug}/`)];

export const GET: APIRoute = ({ site }) => {
  const urls = paths
    .map((path) => `  <url><loc>${new URL(path, site).href}</loc></url>`)
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
