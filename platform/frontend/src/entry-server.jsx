/**
 * src/entry-server.jsx
 * Renderização estática (SSR/SSG) para cada rota na etapa de build.
 */
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from 'react-router';
import { SITE_URL } from './content/company.js';
import { PRERENDER_ROUTES, INDEXABLE_ROUTES, routes } from './routes.jsx';
import { buildSeoMeta, renderHeadTags } from './seo/meta.js';

const { query, dataRoutes } = createStaticHandler(routes);

export async function renderRoute(routeMeta) {
  const request = new Request(`${SITE_URL}${routeMeta.path}`);
  const context = await query(request);

  if (context instanceof Response) {
    throw new Error(`Unexpected redirect response during prerender for ${routeMeta.path}`);
  }

  const router = createStaticRouter(dataRoutes, context);
  const appHtml = renderToString(
    <StrictMode>
      <StaticRouterProvider router={router} context={context} />
    </StrictMode>,
  );

  const seoMeta = buildSeoMeta(routeMeta);
  const headHtml = renderHeadTags(seoMeta);

  return {
    lang: seoMeta.lang,
    headHtml,
    appHtml,
  };
}

export { PRERENDER_ROUTES, INDEXABLE_ROUTES, buildSeoMeta };
