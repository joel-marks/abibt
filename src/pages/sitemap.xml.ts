/**
 * sitemap.xml, generated at build time from the page files themselves, so a
 * new page is listed without anything to remember (CLAUDE.md D41).
 */
import type { APIRoute } from 'astro';

const paths = Object.keys(import.meta.glob('./**/*.astro'))
  .map((file) => file.replace(/^\./, '').replace(/(index)?\.astro$/, ''))
  .map((path) => (path.endsWith('/') ? path : `${path}/`))
  .filter((path) => path !== '/404/')
  .sort();

export const GET: APIRoute = ({ site }) => {
  const urls = paths.map((path) => `  <url><loc>${new URL(path, site).href}</loc></url>`).join('\n');

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
