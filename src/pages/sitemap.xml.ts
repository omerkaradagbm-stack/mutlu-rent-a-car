import type { APIRoute } from 'astro';
import { sayfalar } from '../lib/yayin';

export const GET: APIRoute = ({ site }) => {
  const adresler = sayfalar.map((yol) => `  <url><loc>${new URL(yol, site)}</loc></url>`);
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${adresler.join('\n')}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
