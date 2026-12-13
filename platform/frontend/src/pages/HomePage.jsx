import { Link, useOutletContext } from 'react-router';
import { COMPANY, buildMailtoUrl, buildWhatsAppUrl } from '../content/company.js';
import { getRoutePath } from '../content/i18n.js';
import { SERVICES } from '../content/services.js';
import Picture from '../components/Picture.jsx';

export default function HomePage() {
  const { lang, copy } = useOutletContext();
  const { hero, trustStrip, companyPreview, servicesPreview, procurementBanner } = copy.home;

  return (
    <>
      <section>
        <p>{hero.kicker}</p>
        <h1>
          {hero.titleLine1} {hero.titleLine2}
        </h1>
        <p>{hero.subtitle}</p>
        <div>
          <a href={buildWhatsAppUrl(copy.whatsapp.defaultMessage)} target="_blank" rel="noopener noreferrer">
            {hero.ctaPrimary}
          </a>
          <a href={buildMailtoUrl(copy.contactPage.emailSubject, copy.contactPage.emailBody)}>
            {hero.ctaEmail}
          </a>
          <Link to={copy.routes.services}>{hero.ctaExplore}</Link>
        </div>
        <aside aria-label={hero.authorityPanelTitle}>
          <ul>
            {hero.authorityItems.map((item) => (
              <li key={item.code}>
                <strong>{item.value}</strong> — {item.label} ({item.code})
              </li>
            ))}
          </ul>
        </aside>
      </section>

      <section aria-label="Credenciais">
        <ul>
          {trustStrip.map((item) => (
            <li key={item.value}>
              <strong>{item.value}</strong> — {item.label}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>{companyPreview.title}</h2>
        <p>{companyPreview.text}</p>
        <Picture slug="quem-somos" alt={companyPreview.imgAlt} />
        <Link to={copy.routes.company}>{companyPreview.cta}</Link>
      </section>

      <section>
        <h2>{servicesPreview.title}</h2>
        <p>{servicesPreview.subtitle}</p>
        <ul>
          {SERVICES.map((service) => (
            <li key={service.id}>
              <Link to={getRoutePath('serviceDetail', lang, service.id)}>
                {service[lang].title}
              </Link>
            </li>
          ))}
        </ul>
        <Link to={copy.routes.services}>{servicesPreview.viewAll}</Link>
      </section>

      <section>
        <h2>{procurementBanner.title}</h2>
        <p>{procurementBanner.text}</p>
        <p>{COMPANY.legalName}</p>
        <Link to={copy.routes.procurement}>{procurementBanner.ctaPrimary}</Link>
        <Link to={copy.routes.credentials}>{procurementBanner.ctaSecondary}</Link>
      </section>
    </>
  );
}
