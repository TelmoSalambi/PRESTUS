import { Link, useOutletContext } from 'react-router';
import { getRoutePath } from '../content/i18n.js';
import { getServiceTheme } from '../content/serviceThemes.js';
import { SERVICES } from '../content/services.js';

export default function NotFoundPage() {
  const { copy } = useOutletContext();
  const page = copy.notFoundPage;

  return (
    <section className="pi pi-full">
      <div className="container">
        <p className="nf-code">{page.code}</p>
        <h1 className="pi-title">{page.title}</h1>
        <p className="pi-lead">{page.text}</p>
        <div className="cb-actions">
          <Link to={copy.routes.home} className="x-btn x-btn-primary">
            {page.ctaHome}
          </Link>
          <Link to={copy.routes.services} className="x-btn x-btn-line">
            {page.ctaServices}
          </Link>
        </div>
        <h2 className="nf-title">{page.areasTitle}</h2>
        <ul className="nf-areas">
          {SERVICES.slice(0, 4).map((service) => (
            <li key={service.id}>
              <Link
                to={getRoutePath('serviceDetail', copy.lang, service.id)}
                style={{ '--dot': getServiceTheme(service.id).accent }}
              >
                {service[copy.lang].shortTitle}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
