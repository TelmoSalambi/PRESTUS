/**
 * src/components/Footer.jsx
 * Rodapé simples: marca, páginas, as 10 áreas (com a cor de cada uma) e contacto.
 */
import { Link } from 'react-router';
import { COMPANY, PORTFOLIO_FILE, buildWhatsAppUrl } from '../content/company.js';
import { getRoutePath } from '../content/i18n.js';
import { getServiceTheme } from '../content/serviceThemes.js';
import { SERVICES } from '../content/services.js';

const PAGE_KEYS = ['home', 'company', 'services', 'procurement', 'contact'];

export default function Footer({ copy, lang }) {
  const year = new Date().getFullYear();

  return (
    <footer className="ft">
      <div className="container">
        <div className="ft-grid">
          <div className="ft-brand">
            <img
              src="/brand/logo-white.webp"
              alt="PRESTUS"
              className="ft-logo"
              width="395"
              height="160"
              loading="lazy"
            />
            <p>{copy.footer.description}</p>
          </div>

          <div>
            <h2 className="ft-heading">{copy.footer.navTitle}</h2>
            <ul className="ft-list">
              {PAGE_KEYS.map((key) => (
                <li key={key}>
                  <Link to={copy.routes[key]}>{copy.nav[key]}</Link>
                </li>
              ))}
              <li>
                <a href={PORTFOLIO_FILE} download>
                  {copy.footer.downloadPortfolio}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="ft-heading">{copy.footer.areasTitle}</h2>
            <ul className="ft-list ft-areas">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    to={getRoutePath('serviceDetail', lang, service.id)}
                    style={{ '--dot': getServiceTheme(service.id).accent }}
                  >
                    {service[lang].shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="ft-heading">{copy.footer.contactTitle}</h2>
            <ul className="ft-list">
              <li>
                <a
                  href={buildWhatsAppUrl(copy.whatsapp.defaultMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {COMPANY.phones[0].display}
                </a>
              </li>
              <li>
                <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
              </li>
              <li className="ft-muted">Lubango · Luanda</li>
            </ul>
          </div>
        </div>

        <div className="ft-bottom">
          <p>
            © {year} {copy.footer.copyright} NIF {COMPANY.nif}
          </p>
          <p>{copy.footer.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
