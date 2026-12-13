import { Link, useOutletContext } from 'react-router';
import { getRoutePath } from '../content/i18n.js';
import { SERVICE_PILLARS, SERVICES } from '../content/services.js';
import Picture from '../components/Picture.jsx';

export default function ServicesPage() {
  const { lang, copy } = useOutletContext();
  const page = copy.servicesPage;

  return (
    <section>
      <p>{page.label}</p>
      <h1>{page.title}</h1>
      <p>{page.subtitle}</p>

      {SERVICE_PILLARS.map((pillar) => {
        const items = SERVICES.filter((s) => s.pillar === pillar.id);
        return (
          <section key={pillar.id}>
            <h2>{pillar[lang].title}</h2>
            <p>{pillar[lang].description}</p>
            <div>
              {items.map((service) => {
                const localized = service[lang];
                return (
                  <article key={service.id}>
                    <Picture slug={service.image} alt={localized.title} />
                    <p>{service.code}</p>
                    <h3>{localized.title}</h3>
                    <p>{localized.summary}</p>
                    <Link to={getRoutePath('serviceDetail', lang, service.id)}>
                      {page.openDetail}
                    </Link>
                  </article>
                );
              })}
            </div>
          </section>
        );
      })}
    </section>
  );
}
