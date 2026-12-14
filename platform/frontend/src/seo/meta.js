/**
 * src/seo/meta.js
 * Geração determinística de metadados (title, description, canonical, hreflang, OG e JSON-LD)
 * partilhada entre a pré-renderização estática (SSR) e a navegação no cliente.
 */
import { COMPANY, SITE_URL } from '../content/company.js';
import { getAlternateRoutes, getCopy, getRoutePath } from '../content/i18n.js';
import { getServiceLanding } from '../content/serviceLanding.js';
import { SERVICES } from '../content/services.js';

function absoluteUrl(routePath) {
  if (routePath === '/') return `${SITE_URL}/`;
  return `${SITE_URL}${routePath}`;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildOrganizationSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: COMPANY.legalName,
    alternateName: COMPANY.shortName,
    taxID: COMPANY.nif,
    foundingDate: COMPANY.foundedAt,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/brand/logo.png`,
    email: COMPANY.email,
    telephone: COMPANY.phones[0].e164,
    address: [
      {
        '@type': 'PostalAddress',
        streetAddress: COMPANY.offices.lubango.operationalAddressPt,
        addressLocality: COMPANY.offices.lubango.city,
        addressRegion: COMPANY.offices.lubango.province,
        addressCountry: COMPANY.offices.lubango.country,
      },
      {
        '@type': 'PostalAddress',
        streetAddress: COMPANY.offices.luanda.addressPt,
        addressLocality: COMPANY.offices.luanda.city,
        addressRegion: COMPANY.offices.luanda.province,
        addressCountry: COMPANY.offices.luanda.country,
      },
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: COMPANY.phones[0].e164,
      email: COMPANY.email,
      contactType: 'sales',
      areaServed: 'AO',
      availableLanguage: ['Portuguese', 'English'],
    },
    knowsAbout: [
      'Construção Civil',
      'Fiscalização de Obras Públicas',
      'Saúde e Material Hospitalar',
      'Merenda Escolar',
      'Limpeza e Saneamento',
      'Redes Informáticas',
      'Logística e Planificação',
      'Gestão de Recursos Pesqueiros',
    ],
  };

  if (COMPANY.socialLinks.length > 0) {
    schema.sameAs = COMPANY.socialLinks;
  }

  return schema;
}

function buildLocalBusinessesSchema() {
  const { lat, lng } = COMPANY.offices.lubango.coordinates;
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'GeneralContractor',
      '@id': `${SITE_URL}/#lubango-hq`,
      name: `${COMPANY.shortName} — Sede Lubango`,
      url: `${SITE_URL}/`,
      image: `${SITE_URL}/og/og-pt.jpg`,
      telephone: COMPANY.phones[0].e164,
      email: COMPANY.email,
      parentOrganization: { '@id': `${SITE_URL}/#organization` },
      address: {
        '@type': 'PostalAddress',
        streetAddress: COMPANY.offices.lubango.operationalAddressPt,
        addressLocality: COMPANY.offices.lubango.city,
        addressRegion: COMPANY.offices.lubango.province,
        addressCountry: COMPANY.offices.lubango.country,
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: lat,
        longitude: lng,
      },
      hasMap: `https://www.google.com/maps?q=${lat},${lng}`,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      '@id': `${SITE_URL}/#luanda-branch`,
      name: `${COMPANY.shortName} — Sucursal Luanda`,
      url: `${SITE_URL}/`,
      image: `${SITE_URL}/og/og-pt.jpg`,
      telephone: COMPANY.phones[0].e164,
      email: COMPANY.email,
      parentOrganization: { '@id': `${SITE_URL}/#organization` },
      address: {
        '@type': 'PostalAddress',
        streetAddress: COMPANY.offices.luanda.addressPt,
        addressLocality: COMPANY.offices.luanda.city,
        addressRegion: COMPANY.offices.luanda.province,
        addressCountry: COMPANY.offices.luanda.country,
      },
    },
  ];
}

function buildBreadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

function buildFaqSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };
}

export function buildSeoMeta({ key = 'home', lang = 'pt', serviceId = null }) {
  const copy = getCopy(lang);
  const routePath = getRoutePath(key, lang, serviceId);
  const canonical = absoluteUrl(routePath);
  const alternatesRaw = getAlternateRoutes(key, serviceId);
  const alternates = alternatesRaw
    ? {
        pt: absoluteUrl(alternatesRaw.pt),
        en: absoluteUrl(alternatesRaw.en),
        xDefault: absoluteUrl(alternatesRaw.xDefault),
      }
    : null;

  const ogImage = `${SITE_URL}/og/og-${lang === 'en' ? 'en' : 'pt'}.jpg`;
  const service = serviceId ? SERVICES.find((s) => s.id === serviceId) : null;

  let title = copy.seo.defaultTitle;
  let description = copy.seo.defaultDescription;
  const jsonLd = [];

  if (key === 'serviceDetail' && service) {
    const localized = service[lang];
    title = `${localized.title} | ${copy.seo.siteName}`;
    description = localized.summary;
    jsonLd.push(
      buildOrganizationSchema(),
      buildBreadcrumbSchema([
        { name: copy.nav.home, path: copy.routes.home },
        { name: copy.nav.services, path: copy.routes.services },
        { name: localized.title, path: routePath },
      ]),
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: localized.title,
        serviceType: localized.category,
        description: localized.summary,
        provider: { '@id': `${SITE_URL}/#organization` },
        areaServed: { '@type': 'Country', name: 'Angola' },
        url: canonical,
      },
    );
    const landing = getServiceLanding(service.id, lang);
    if (landing) {
      jsonLd.push(buildFaqSchema(landing.faq));
    }
  } else {
    const pageSeo = copy.seo.pages[key] || copy.seo.pages.home;
    title = pageSeo.title;
    description = pageSeo.description;

    if (key === 'home') {
      jsonLd.push(buildOrganizationSchema(), ...buildLocalBusinessesSchema(), {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: `${COMPANY.shortName} — ${lang === 'en' ? 'Commitment & Delivery' : 'Compromisso e Realização'}`,
        url: `${SITE_URL}/`,
        inLanguage: ['pt', 'en'],
        publisher: { '@id': `${SITE_URL}/#organization` },
      });
    } else if (key !== 'notFound') {
      jsonLd.push(
        buildOrganizationSchema(),
        buildBreadcrumbSchema([
          { name: copy.nav.home, path: copy.routes.home },
          { name: copy.nav[key] || title, path: routePath },
        ]),
      );

      if (key === 'contact') {
        jsonLd.push(buildFaqSchema(copy.contactPage.faq));
      }
    }
  }

  return {
    key,
    lang,
    title,
    description,
    canonical,
    alternates,
    robots:
      key === 'notFound'
        ? 'noindex, nofollow'
        : 'index, follow, max-image-preview:large, max-snippet:-1',
    ogLocale: copy.locale,
    ogImage,
    ogImageAlt:
      lang === 'en'
        ? 'PRESTUS — Institutional Services and Construction in Angola'
        : 'PRESTUS — Serviços Institucionais e Construção em Angola',
    jsonLd,
  };
}

export function renderHeadTags(meta) {
  const lines = [
    `<title>${escapeHtml(meta.title)}</title>`,
    `<meta name="description" content="${escapeHtml(meta.description)}" />`,
    `<meta name="robots" content="${escapeHtml(meta.robots)}" />`,
    `<link rel="canonical" href="${escapeHtml(meta.canonical)}" />`,
  ];

  if (meta.alternates) {
    lines.push(
      `<link rel="alternate" hreflang="pt" href="${escapeHtml(meta.alternates.pt)}" />`,
      `<link rel="alternate" hreflang="en" href="${escapeHtml(meta.alternates.en)}" />`,
      `<link rel="alternate" hreflang="x-default" href="${escapeHtml(meta.alternates.xDefault)}" />`,
    );
  }

  lines.push(
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="PRESTUS" />`,
    `<meta property="og:locale" content="${escapeHtml(meta.ogLocale)}" />`,
    `<meta property="og:url" content="${escapeHtml(meta.canonical)}" />`,
    `<meta property="og:title" content="${escapeHtml(meta.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(meta.description)}" />`,
    `<meta property="og:image" content="${escapeHtml(meta.ogImage)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${escapeHtml(meta.ogImageAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:url" content="${escapeHtml(meta.canonical)}" />`,
    `<meta name="twitter:title" content="${escapeHtml(meta.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(meta.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(meta.ogImage)}" />`,
  );

  for (const schema of meta.jsonLd) {
    const json = JSON.stringify(schema).replace(/</g, '\\u003c');
    lines.push(`<script type="application/ld+json">${json}</script>`);
  }

  return lines.join('\n    ');
}

export function syncClientSeo(meta) {
  if (typeof document === 'undefined') return;
  document.documentElement.lang = meta.lang;
  document.title = meta.title;

  const setMeta = (selector, attr, value) => {
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement('meta');
      const [key, name] = selector.match(/\[(.+?)="(.+?)"\]/)?.slice(1) || [];
      if (key && name) el.setAttribute(key, name);
      document.head.appendChild(el);
    }
    el.setAttribute(attr, value);
  };

  const setLink = (rel, extraSelector, attrs) => {
    const selector = extraSelector ? `link[rel="${rel}"]${extraSelector}` : `link[rel="${rel}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement('link');
      el.setAttribute('rel', rel);
      document.head.appendChild(el);
    }
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
  };

  setMeta('meta[name="description"]', 'content', meta.description);
  setMeta('meta[name="robots"]', 'content', meta.robots);
  setMeta('meta[property="og:locale"]', 'content', meta.ogLocale);
  setMeta('meta[property="og:url"]', 'content', meta.canonical);
  setMeta('meta[property="og:title"]', 'content', meta.title);
  setMeta('meta[property="og:description"]', 'content', meta.description);
  setMeta('meta[property="og:image"]', 'content', meta.ogImage);
  setMeta('meta[name="twitter:url"]', 'content', meta.canonical);
  setMeta('meta[name="twitter:title"]', 'content', meta.title);
  setMeta('meta[name="twitter:description"]', 'content', meta.description);
  setMeta('meta[name="twitter:image"]', 'content', meta.ogImage);

  setLink('canonical', '', { href: meta.canonical });
  if (meta.alternates) {
    setLink('alternate', '[hreflang="pt"]', { hreflang: 'pt', href: meta.alternates.pt });
    setLink('alternate', '[hreflang="en"]', { hreflang: 'en', href: meta.alternates.en });
    setLink('alternate', '[hreflang="x-default"]', {
      hreflang: 'x-default',
      href: meta.alternates.xDefault,
    });
  }
}
