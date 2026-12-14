import { ViewTransition, useState } from 'react';
import { Link, useOutletContext } from 'react-router';
import CtaBand from '../components/CtaBand.jsx';
import PageHero from '../components/PageHero.jsx';
import Picture from '../components/Picture.jsx';
import { getRoutePath } from '../content/i18n.js';
import { SERVICE_PILLARS, SERVICES } from '../content/services.js';

export default function ServicesPage() {
  const { lang, copy } = useOutletContext();
  const page = copy.servicesPage;
  const [activePillar, setActivePillar] = useState('all');

  const visibleServices =
    activePillar === 'all'
      ? SERVICES
      : SERVICES.filter((service) => service.pillar === activePillar);

  return (
    <>
      <PageHero
        copy={copy}
        eyebrow={page.label}
        title={page.title}
        lead={page.subtitle}
        currentLabel={copy.nav.services}
      />

      <section className="section">
        <div className="container">
          <div className="filter-bar" role="group" aria-label={page.label}>
            <button
              type="button"
              className={`filter-pill${activePillar === 'all' ? ' is-active' : ''}`}
              aria-pressed={activePillar === 'all'}
              onClick={() => setActivePillar('all')}
            >
              {page.filterAll}
            </button>
            {SERVICE_PILLARS.map((pillar) => (
              <button
                key={pillar.id}
                type="button"
                className={`filter-pill${activePillar === pillar.id ? ' is-active' : ''}`}
                aria-pressed={activePillar === pillar.id}
                onClick={() => setActivePillar(pillar.id)}
              >
                {pillar[lang].title}
              </button>
            ))}
          </div>

          <div className="grid-3">
            {visibleServices.map((service, index) => {
              const localized = service[lang];
              return (
                <article key={service.id} className="surface-card service-card">
                  <ViewTransition name={`service-img-${service.id}`}>
                    <div className="service-card-media">
                      <Picture
                        slug={service.image}
                        alt={localized.title}
                        sizes="(max-width: 680px) 100vw, (max-width: 1024px) 50vw, 400px"
                        priority={index < 3}
                      />
                    </div>
                  </ViewTransition>

                  <div className="service-card-body">
                    <span className="code-tag">{service.code}</span>
                    <h3>{localized.title}</h3>
                    <p>{localized.summary}</p>
                    <Link
                      to={getRoutePath('serviceDetail', lang, service.id)}
                      className="service-card-link"
                    >
                      <span>{page.openDetail}</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand copy={copy} />
    </>
  );
}

export { default as ServiceDetailView } from './ServiceLanding.jsx';
