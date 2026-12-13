/**
 * src/content/i18n.js
 * Utilitários de idioma baseados no caminho da URL (/ vs /en) e mapeamento de rotas equivalentes.
 */
import pt from './pt.js';
import en from './en.js';
import { SERVICES, getServiceBySlug } from './services.js';

const DICTS = { pt, en };

export function getCopy(lang = 'pt') {
  return DICTS[lang === 'en' ? 'en' : 'pt'];
}

export function getRoutePath(key, lang = 'pt', serviceId = null) {
  const copy = getCopy(lang);
  if (key === 'serviceDetail' && serviceId) {
    const service = SERVICES.find((item) => item.id === serviceId);
    if (!service) return copy.routes.services;
    return lang === 'en' ? `/en/services/${service.slugEn}` : `/servicos/${service.slugPt}`;
  }
  if (key === 'notFound') {
    return '/404';
  }
  return copy.routes[key] || copy.routes.home;
}

export function getAlternateRoutes(key, serviceId = null) {
  if (key === 'notFound') {
    return null;
  }
  return {
    pt: getRoutePath(key, 'pt', serviceId),
    en: getRoutePath(key, 'en', serviceId),
    xDefault: getRoutePath(key, 'pt', serviceId),
  };
}

export function resolveRouteContext(pathname) {
  const clean = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  const isEn = clean === '/en' || clean.startsWith('/en/');
  const lang = isEn ? 'en' : 'pt';
  const copy = getCopy(lang);

  const staticEntry = Object.entries(copy.routes).find(([, routePath]) => routePath === clean);
  if (staticEntry) {
    return { key: staticEntry[0], lang, service: null };
  }

  const servicePrefix = isEn ? '/en/services/' : '/servicos/';
  if (clean.startsWith(servicePrefix)) {
    const slug = clean.slice(servicePrefix.length);
    const service = getServiceBySlug(slug, lang);
    if (service) {
      return { key: 'serviceDetail', lang, service };
    }
  }

  return { key: 'notFound', lang, service: null };
}
