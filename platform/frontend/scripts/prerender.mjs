/**
 * scripts/prerender.mjs
 * Gera HTML estático pré-renderizado para todas as rotas PT/EN + 404 + sitemap.xml.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = path.resolve(import.meta.dirname, '..');
const DIST = path.join(ROOT, 'dist');
const DIST_SSR = path.join(ROOT, 'dist-ssr');
const SITE_URL = 'https://www.prestus.ao';

function toOutputFile(routePath) {
  if (routePath === '/') return path.join(DIST, 'index.html');
  const clean = routePath.replace(/^\/+/, '');
  return path.join(DIST, `${clean}.html`);
}

function buildSitemapXml(routes, buildSeoMeta) {
  const today = new Date().toISOString().slice(0, 10);
  const entries = routes.map((route) => {
    const meta = buildSeoMeta(route);
    const priority =
      route.key === 'home' ? '1.0' : route.key === 'services' ? '0.9' : '0.8';
    const changefreq = route.key === 'home' || route.key === 'services' ? 'weekly' : 'monthly';
    return [
      '  <url>',
      `    <loc>${meta.canonical}</loc>`,
      `    <lastmod>${today}</lastmod>`,
      `    <changefreq>${changefreq}</changefreq>`,
      `    <priority>${priority}</priority>`,
      `    <xhtml:link rel="alternate" hreflang="pt" href="${meta.alternates.pt}" />`,
      `    <xhtml:link rel="alternate" hreflang="en" href="${meta.alternates.en}" />`,
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${meta.alternates.xDefault}" />`,
      '  </url>',
    ].join('\n');
  });

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"`,
    `        xmlns:xhtml="http://www.w3.org/1999/xhtml">`,
    ...entries,
    '</urlset>',
    '',
  ].join('\n');
}

async function main() {
  const template = await fs.readFile(path.join(DIST, 'index.html'), 'utf8');
  const serverEntryUrl = pathToFileURL(path.join(DIST_SSR, 'entry-server.js')).href;
  const { renderRoute, PRERENDER_ROUTES, INDEXABLE_ROUTES, buildSeoMeta } = await import(
    serverEntryUrl
  );

  for (const routeMeta of PRERENDER_ROUTES) {
    const { lang, headHtml, appHtml } = await renderRoute(routeMeta);

    let html = template.replace('<html lang="pt">', `<html lang="${lang}">`);
    html = html.replace('<!--app-head-->', headHtml);
    html = html.replace('<!--app-html-->', appHtml);

    const outFile = toOutputFile(routeMeta.path);
    await fs.mkdir(path.dirname(outFile), { recursive: true });
    await fs.writeFile(outFile, html, 'utf8');
  }

  const sitemapXml = buildSitemapXml(INDEXABLE_ROUTES, buildSeoMeta);
  await fs.writeFile(path.join(DIST, 'sitemap.xml'), sitemapXml, 'utf8');
  await fs.rm(DIST_SSR, { recursive: true, force: true });

  console.log(
    `prerender  ${PRERENDER_ROUTES.length} páginas geradas + sitemap.xml (${SITE_URL})`,
  );
}

main();
