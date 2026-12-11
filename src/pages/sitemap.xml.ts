// Sitemap voor Google. Voeg hier een pagina toe als er een bij komt.
import type { APIRoute } from 'astro';

// Met slash: Cloudflare serveert /reviews/index.html als /reviews/ (zelfde als de canonical).
const paginas = ['/', '/reviews/'];

export const GET: APIRoute = ({ site }) => {
  const basis = site ?? new URL('https://www.chiefstory.nl');
  const vandaag = new Date().toISOString().slice(0, 10);
  const urls = paginas
    .map((p) => `  <url><loc>${new URL(p, basis).href}</loc><lastmod>${vandaag}</lastmod></url>`)
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
