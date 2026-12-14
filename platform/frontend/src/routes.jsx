/**
 * src/routes.jsx
 * Definição única de rotas PT/EN e catálogo de rotas para pré-renderização SSG.
 */
import RouteLayout from './components/RouteLayout.jsx';
import { getCopy, getRoutePath } from './content/i18n.js';
import { SERVICES } from './content/services.js';
import CompanyPage from './pages/CompanyPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import CredentialsPage from './pages/CredentialsPage.jsx';
import FaqPage from './pages/FaqPage.jsx';
import HomePage from './pages/HomePage.jsx';
import MethodologyPage from './pages/MethodologyPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import ProcurementPage from './pages/ProcurementPage.jsx';
import ServicesPage, { ServiceDetailView } from './pages/ServicesPage.jsx';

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
      element: <ServiceDetailView serviceId={service.id} />,
      handle: { key: 'serviceDetail', lang, serviceId: service.id },
    })),
    {
      path: copy.routes.methodology.replace(/^\/(en\/)?/, ''),
      Component: MethodologyPage,
      handle: { key: 'methodology', lang, serviceId: null },
    },
    {
      path: copy.routes.procurement.replace(/^\/(en\/)?/, ''),
      Component: ProcurementPage,
      handle: { key: 'procurement', lang, serviceId: null },
    },
    {
      path: copy.routes.credentials.replace(/^\/(en\/)?/, ''),
      Component: CredentialsPage,
      handle: { key: 'credentials', lang, serviceId: null },
    },
    {
      path: copy.routes.faq.replace(/^\/(en\/)?/, ''),
      Component: FaqPage,
      handle: { key: 'faq', lang, serviceId: null },
    },
    {
      path: copy.routes.contact.replace(/^\/(en\/)?/, ''),
      Component: ContactPage,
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
        children: [
          ...buildLocaleChildren('en'),
          {
            path: '*',
            Component: NotFoundPage,
            handle: { key: 'notFound', lang: 'en', serviceId: null },
          },
        ],
      },
      {
        path: '404',
        Component: NotFoundPage,
        handle: { key: 'notFound', lang: 'pt', serviceId: null },
      },
      {
        path: '*',
        Component: NotFoundPage,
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
