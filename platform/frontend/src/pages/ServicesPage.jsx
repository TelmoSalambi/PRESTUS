import { ViewTransition, useState } from 'react';
import { Link, useOutletContext } from 'react-router';
import CtaBand from '../components/CtaBand.jsx';
import PageHero from '../components/PageHero.jsx';
import Picture from '../components/Picture.jsx';
import { buildMailtoUrl, buildWhatsAppUrl } from '../content/company.js';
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
              onClick={() => setActivePillar('all')}
            >
              {page.filterAll}
            </button>
            {SERVICE_PILLARS.map((pillar) => (
              <button
                key={pillar.id}
                type="button"
                className={`filter-pill${activePillar === pillar.id ? ' is-active' : ''}`}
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
                      <span aria-hidden="true">-&gt;</span>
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

export function ServiceDetailView({ serviceId }) {
  const { lang, copy } = useOutletContext();
  const service = SERVICES.find((item) => item.id === serviceId);
  if (!service) return null;

  const localized = service[lang];
  const page = copy.servicesPage;
  const related = SERVICES.filter(
    (item) => item.pillar === service.pillar && item.id !== service.id,
  );

  return (
    <>
      <PageHero
        copy={copy}
        eyebrow={localized.category}
        title={localized.title}
        lead={localized.headline}
        currentLabel={localized.shortTitle}
        parentRoute={{ path: copy.routes.services, label: copy.nav.services }}
      />

      <section className="section">
        <div className="container service-detail-layout">
          <div>
            <ViewTransition name={`service-img-${service.id}`}>
              <div className="service-detail-media">
                <Picture
                  slug={service.image}
                  alt={localized.title}
                  sizes="(max-width: 960px) 100vw, 760px"
                  priority
                />
              </div>
            </ViewTransition>

            <span className="code-tag">{service.code}</span>
            <p style={{ marginTop: '1rem', fontSize: 'var(--text-lg)', color: 'var(--ink-700)' }}>
              {localized.technicalScope}
            </p>

            <h2 style={{ marginTop: '2.25rem', fontSize: 'var(--text-2xl)' }}>
              {page.deliverablesTitle}
            </h2>
            <ul className="check-list">
              {localized.deliverables.map((item) => (
                <li key={item}>
                  <span className="check-icon" aria-hidden="true">
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <aside className="service-detail-sidebar">
            <div className="license-callout">
              <h2>{page.licensingTitle}</h2>
              <p>{localized.licenseNote}</p>
            </div>

            <div
              className="surface-card"
              style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}
            >
              <h3>{localized.ctaLabel}</h3>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--ink-600)' }}>
                {copy.home.ctaBand.text}
              </p>
              <a
                href={buildWhatsAppUrl(copy.whatsapp.serviceMessage(localized.title))}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                {copy.home.ctaBand.whatsappCta}
              </a>
              <a
                href={buildMailtoUrl(
                  copy.email.serviceSubject(localized.title),
                  copy.email.serviceBody(localized.title),
                )}
                className="btn btn-primary"
              >
                {copy.home.ctaBand.emailCta}
              </a>
              <Link to={copy.routes.services} className="btn btn-outline">
                {page.backToList}
              </Link>
            </div>

            {related.length > 0 && (
              <div className="surface-card">
                <h2 style={{ fontSize: '1.05rem', marginBottom: '0.75rem' }}>
                  {page.relatedTitle}
                </h2>
                <ul className="pillar-links" style={{ marginTop: 0, borderTop: 0, paddingTop: 0 }}>
                  {related.map((item) => (
                    <li key={item.id}>
                      <Link
                        to={getRoutePath('serviceDetail', lang, item.id)}
                        className="pillar-link"
                      >
                        <span>{item[lang].title}</span>
                        <span aria-hidden="true">-&gt;</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </section>
    </>
  );
}
