// Writes one static HTML page per route, so pages load fast, can be shared, and work without JavaScript.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { renderAll } from '../dist-ssr/entry-server.js';

const template = readFileSync('dist/index.html', 'utf8');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const pages = renderAll();
for (const page of pages) {
  const head = `
    <title>${esc(page.title)}</title>
    <meta name="description" content="${esc(page.description)}" />
    <link rel="canonical" href="${page.canonical}" />
    <link rel="alternate" hreflang="en" href="${page.alternates.en}" />
    <link rel="alternate" hreflang="ar" href="${page.alternates.ar}" />
    <link rel="alternate" hreflang="x-default" href="${page.alternates.en}" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="${esc(page.title)}" />
    <meta property="og:description" content="${esc(page.description)}" />
    <meta property="og:url" content="${page.canonical}" />
    <meta property="og:image" content="${page.image}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta name="twitter:card" content="summary_large_image" />`;
  const html = template
    .replace(/<html[^>]*>/, `<html lang="${page.lang}" dir="${page.lang === 'ar' ? 'rtl' : 'ltr'}" data-route="${page.path}">`)
    .replace(/<title>[\s\S]*?<\/title>/, () => head.trim())
    .replaceAll('"./', `"${page.root}`)
    .replace('<div id="root"></div>', () => `<div id="root">${page.html}</div>`);
  mkdirSync(join('dist', page.path), { recursive: true });
  writeFileSync(join('dist', page.path, 'index.html'), html);
}

const site = pages[0].canonical;
writeFileSync(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `  <url><loc>${p.canonical}</loc></url>`).join('\n')}\n</urlset>\n`,
);
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${site}sitemap.xml\n`);
rmSync('dist-ssr', { recursive: true, force: true });
console.log(`pre-rendered ${pages.length} pages`);
