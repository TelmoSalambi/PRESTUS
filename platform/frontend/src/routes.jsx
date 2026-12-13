/**
 * src/routes.jsx
 * Definição única de rotas PT/EN e catálogo de rotas para pré-renderização SSG.
 */
import { Link, useOutletContext } from 'react-router';
import RouteLayout from './components/RouteLayout.jsx';
import { getCopy, getRoutePath } from './content/i18n.js';
import { SERVICES } from './content/services.js';
import HomePage from './pages/HomePage.jsx';
import CompanyPage from './pages/CompanyPage.jsx';
import ServicesPage from './pages/ServicesPage.jsx';

function RouteSummaryView({ pageKey, serviceId = null }) {
  const { lang, copy } = useOutletContext();

  if (pageKey === 'serviceDetail' && serviceId) {
    const service = SERVICES.find((item) => item.id === serviceId);
    const localized = service?.[lang];
    if (!localized) return null;
    return (
      <article>
        <Link to={copy.routes.services}>{copy.servicesPage.backToList}</Link>
        <p>{localized.category}</p>
        <h1>{localized.title}</h1>
        <p>{localized.headline}</p>
        <p>{localized.summary}</p>
      </article>
    );
  }

  if (pageKey === 'notFound') {
    return (
      <section>
        <p>{copy.notFoundPage.code}</p>
        <h1>{copy.notFoundPage.title}</h1>
        <p>{copy.notFoundPage.text}</p>
        <Link to={copy.routes.home}>{copy.notFoundPage.ctaHome}</Link>
      </section>
    );
  }

  const pageMap = {
    methodology: copy.methodologyPage,
    procurement: copy.procurementPage,
    credentials: copy.credentialsPage,
    faq: copy.faqPage,
    contact: copy.contactPage,
  };
  const page = pageMap[pageKey];
  if (!page) return null;

  return (
    <section>
      <p>{page.label}</p>
      <h1>{page.title}</h1>
      <p>{page.subtitle}</p>
    </section>
  );
}

function buildLocaleChildren(lang) {
  const copy = getCopy(lang);
  const servicePrefix = lang === 'en' ? 'services' : 'servicos';

  return [
    {
      index: true,
      Component: HomePage,
      handle: { key: 'home', lang, serviceId: null },
    },
    {
      path: copy.routes.company.replace(/^\/(en\/)?/, ''),
      Component: CompanyPage,
      handle: { key: 'company', lang, serviceId: null },
    },
    {
      path: servicePrefix,
      Component: ServicesPage,
      handle: { key: 'services', lang, serviceId: null },
    },
    ...SERVICES.map((service) => ({
      path: `${servicePrefix}/${lang === 'en' ? service.slugEn : service.slugPt}`,
      element: <RouteSummaryView pageKey="serviceDetail" serviceId={service.id} />,
      handle: { key: 'serviceDetail', lang, serviceId: service.id },
    })),
    {
      path: copy.routes.methodology.replace(/^\/(en\/)?/, ''),
      element: <RouteSummaryView pageKey="methodology" />,
      handle: { key: 'methodology', lang, serviceId: null },
    },
    {
      path: copy.routes.procurement.replace(/^\/(en\/)?/, ''),
      element: <RouteSummaryView pageKey="procurement" />,
      handle: { key: 'procurement', lang, serviceId: null },
    },
    {
      path: copy.routes.credentials.replace(/^\/(en\/)?/, ''),
      element: <RouteSummaryView pageKey="credentials" />,
      handle: { key: 'credentials', lang, serviceId: null },
    },
    {
      path: copy.routes.faq.replace(/^\/(en\/)?/, ''),
      element: <RouteSummaryView pageKey="faq" />,
      handle: { key: 'faq', lang, serviceId: null },
    },
    {
      path: copy.routes.contact.replace(/^\/(en\/)?/, ''),
      element: <RouteSummaryView pageKey="contact" />,
      handle: { key: 'contact', lang, serviceId: null },
    },
  ];
}

export const routes = [
  {
    path: '/',
    Component: RouteLayout,
    children: [
      ...buildLocaleChildren('pt'),
      {
        path: 'en',
        children: buildLocaleChildren('en'),
      },
      {
        path: '404',
        element: <RouteSummaryView pageKey="notFound" />,
        handle: { key: 'notFound', lang: 'pt', serviceId: null },
      },
      {
        path: '*',
        element: <RouteSummaryView pageKey="notFound" />,
        handle: { key: 'notFound', lang: 'pt', serviceId: null },
      },
    ],
  },
];

const STATIC_KEYS = [
  'home',
  'company',
  'services',
  'methodology',
  'procurement',
  'credentials',
  'faq',
  'contact',
];

export const INDEXABLE_ROUTES = [
  ...STATIC_KEYS.flatMap((key) => [
    { key, lang: 'pt', serviceId: null, path: getRoutePath(key, 'pt') },
    { key, lang: 'en', serviceId: null, path: getRoutePath(key, 'en') },
  ]),
  ...SERVICES.flatMap((service) => [
    {
      key: 'serviceDetail',
      lang: 'pt',
      serviceId: service.id,
      path: getRoutePath('serviceDetail', 'pt', service.id),
    },
    {
      key: 'serviceDetail',
      lang: 'en',
      serviceId: service.id,
      path: getRoutePath('serviceDetail', 'en', service.id),
    },
  ]),
];

export const PRERENDER_ROUTES = [
  ...INDEXABLE_ROUTES,
  { key: 'notFound', lang: 'pt', serviceId: null, path: '/404' },
];
