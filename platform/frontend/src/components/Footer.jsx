import { Link } from 'react-router';
import { COMPANY, PORTFOLIO_FILE, buildWhatsAppUrl } from '../content/company.js';
import { getRoutePath } from '../content/i18n.js';
import { SERVICES } from '../content/services.js';

const FEATURED_SERVICE_IDS = ['construcao', 'fiscalizacao', 'saude', 'informatica', 'logistica'];

export default function Footer({ copy, lang }) {
  const year = new Date().getFullYear();
  const featuredServices = SERVICES.filter((item) => FEATURED_SERVICE_IDS.includes(item.id));

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <img
              src="/brand/logo-white.webp"
              alt="PRESTUS"
              className="footer-logo"
              width="395"
              height="160"
              loading="lazy"
            />
            <p className="footer-desc">{copy.footer.description}</p>
            <p className="footer-meta mono">
              NIF: {COMPANY.nif} · SNCP: {COMPANY.licenses.sncp.code}
            </p>
          </div>

          <div>
            <h2 className="footer-heading">{copy.footer.institutionalTitle}</h2>
            <ul className="footer-list">
              <li>
                <Link to={copy.routes.company}>{copy.nav.company}</Link>
              </li>
              <li>
                <Link to={copy.routes.methodology}>{copy.nav.methodology}</Link>
              </li>
              <li>
                <Link to={copy.routes.procurement}>{copy.nav.procurement}</Link>
              </li>
              <li>
                <Link to={copy.routes.credentials}>{copy.nav.credentials}</Link>
              </li>
              <li>
                <Link to={copy.routes.faq}>{copy.nav.faq}</Link>
              </li>
              <li>
                <a href={PORTFOLIO_FILE} download>
                  {copy.footer.downloadPortfolio}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="footer-heading">{copy.footer.servicesTitle}</h2>
            <ul className="footer-list">
              {featuredServices.map((service) => (
                <li key={service.id}>
                  <Link to={getRoutePath('serviceDetail', lang, service.id)}>
                    {service[lang].shortTitle}
                  </Link>
                </li>
              ))}
              <li>
                <Link to={copy.routes.services}>{copy.home.servicesPreview.viewAll}</Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="footer-heading">{copy.footer.officesTitle}</h2>
            <div className="footer-list">
              <p className="footer-office">
                <strong>Lubango (Huíla)</strong>
                {lang === 'en' ? COMPANY.offices.lubango.shortEn : COMPANY.offices.lubango.shortPt}
              </p>
              <p className="footer-office">
                <strong>Luanda</strong>
                {lang === 'en' ? COMPANY.offices.luanda.shortEn : COMPANY.offices.luanda.shortPt}
              </p>
              <p className="footer-office mono">
                <a
                  href={buildWhatsAppUrl(copy.whatsapp.defaultMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {COMPANY.phones[0].display}
                </a>
              </p>
              <p className="footer-office">
                <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
              </p>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            &copy; {year} {copy.footer.copyright}
          </p>
          <p>{copy.footer.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
