import { ViewTransition, useState } from 'react';
import { Link, useOutletContext } from 'react-router';
import CtaBand from '../components/CtaBand.jsx';
import PageHero from '../components/PageHero.jsx';
import Picture from '../components/Picture.jsx';
import { buildMailtoUrl, buildWhatsAppUrl } from '../content/company.js';
import { getRoutePath } from '../content/i18n.js';
import { getServiceLanding } from '../content/serviceLanding.js';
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

function CheckIcon() {
  return (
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
  );
}

const pad = (n) => String(n).padStart(2, '0');

export function ServiceDetailView({ serviceId }) {
  const { lang, copy } = useOutletContext();
  const index = SERVICES.findIndex((item) => item.id === serviceId);
  if (index === -1) return null;

  const service = SERVICES[index];
  const localized = service[lang];
  const landing = getServiceLanding(service.id, lang);
  const page = copy.servicesPage;
  const t = page.landing;
  const total = SERVICES.length;
  const prev = SERVICES[(index - 1 + total) % total];
  const next = SERVICES[(index + 1) % total];
  const whatsappUrl = buildWhatsAppUrl(copy.whatsapp.serviceMessage(localized.title));
  const mailtoUrl = buildMailtoUrl(
    copy.email.serviceSubject(localized.title),
    copy.email.serviceBody(localized.title),
  );

  return (
    <>
      {/* 1. Hero */}
      <section className="svc-hero">
        <div className="container svc-hero-grid">
          <div className="svc-hero-copy">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link to={copy.routes.home}>{copy.nav.home}</Link>
              <span aria-hidden="true">/</span>
              <Link to={copy.routes.services}>{copy.nav.services}</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{localized.shortTitle}</span>
            </nav>

            <p className="hero-kicker">
              <span>
                {t.areaOf} {pad(index + 1)} / {pad(total)}
              </span>
              <span aria-hidden="true">·</span>
              <span>{localized.category}</span>
            </p>
            <h1>{localized.title}</h1>
            <p className="svc-hero-headline">{localized.headline}</p>
            <p className="svc-hero-lead">{localized.summary}</p>

            <div className="svc-hero-actions">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-lg"
              >
                {copy.home.ctaBand.whatsappCta}
              </a>
              <a href={mailtoUrl} className="btn btn-outline-light btn-lg">
                {localized.ctaLabel}
              </a>
            </div>
          </div>

          <ViewTransition name={`service-img-${service.id}`}>
            <figure className="svc-hero-media">
              <Picture
                slug={service.image}
                alt={localized.title}
                sizes="(max-width: 960px) 100vw, 560px"
                priority
              />
              <figcaption className="code-tag">{service.code}</figcaption>
            </figure>
          </ViewTransition>
        </div>
      </section>

      {/* 2. Faixa de prova */}
      {landing && (
        <section className="svc-proof" aria-label={t.proofLabel}>
          <dl className="container svc-proof-grid">
            {landing.facts.map((fact) => (
              <div key={fact.label} className="svc-proof-item">
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {/* 3. Enquadramento + 4. Âmbito */}
      <section className="section">
        <div className="container svc-split">
          <div>
            <span className="eyebrow">{t.frameworkEyebrow}</span>
            <h2 className="svc-h2">{t.frameworkTitle}</h2>
            <p className="svc-body">{localized.technicalScope}</p>
            <div className="license-callout svc-callout">
              <h3>{page.licensingTitle}</h3>
              <p>{localized.licenseNote}</p>
            </div>
          </div>

          <div>
            <span className="eyebrow">{t.scopeEyebrow}</span>
            <h2 className="svc-h2">{t.scopeTitle}</h2>
            <ol className="svc-scope">
              {localized.deliverables.map((item, i) => (
                <li key={item}>
                  <span className="svc-scope-num" aria-hidden="true">
                    {pad(i + 1)}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 5. Como trabalhamos */}
      <section className="section section-subtle">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">{t.processEyebrow}</span>
            <h2>{t.processTitle}</h2>
          </div>
          <ol className="svc-steps">
            {copy.methodologyPage.steps.map((step) => (
              <li key={step.step} className="svc-step">
                <span className="step-number">{step.step}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
          <p className="svc-more">
            <Link to={copy.routes.methodology} className="service-card-link">
              <span>{t.processLink}</span>
              <span aria-hidden="true">→</span>
            </Link>
          </p>
        </div>
      </section>

      {/* 6. Requisitos + 7. FAQ */}
      {landing && (
        <section className="section">
          <div className="container svc-split">
            <div>
              <span className="eyebrow">{t.needsEyebrow}</span>
              <h2 className="svc-h2">{t.needsTitle}</h2>
              <p className="svc-body">{t.needsText}</p>
              <ul className="check-list">
                {landing.requirements.map((item) => (
                  <li key={item}>
                    <CheckIcon />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <span className="eyebrow">{t.faqEyebrow}</span>
              <h2 className="svc-h2">{t.faqTitle}</h2>
              <div className="svc-faq">
                {landing.faq.map((item, i) => (
                  <details key={item.q} className="faq-item" open={i === 0}>
                    <summary className="faq-trigger">
                      <span>{item.q}</span>
                      <span className="mono svc-faq-sign" aria-hidden="true" />
                    </summary>
                    <p className="faq-answer">{item.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 8. CTA final + navegação entre áreas */}
      <section className="section cta-band">
        <div className="container cta-band-grid">
          <div className="cta-band-copy">
            <span className="eyebrow">{t.finalEyebrow}</span>
            <h2>{localized.ctaLabel}</h2>
            <p>{t.finalText}</p>
          </div>
          <div className="cta-band-actions">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp btn-lg"
            >
              {copy.home.ctaBand.whatsappCta}
            </a>
            <a href={mailtoUrl} className="btn btn-accent btn-lg">
              {copy.home.ctaBand.emailCta}
            </a>
          </div>
        </div>
      </section>

      <nav className="svc-pager" aria-label={t.allAreas}>
        <div className="container svc-pager-grid">
          <Link
            to={getRoutePath('serviceDetail', lang, prev.id)}
            className="svc-pager-link"
            rel="prev"
          >
            <span className="svc-pager-label">← {t.prev}</span>
            <span className="svc-pager-title">{prev[lang].shortTitle}</span>
          </Link>
          <Link to={copy.routes.services} className="svc-pager-all">
            {t.allAreas}
          </Link>
          <Link
            to={getRoutePath('serviceDetail', lang, next.id)}
            className="svc-pager-link svc-pager-next"
            rel="next"
          >
            <span className="svc-pager-label">{t.next} →</span>
            <span className="svc-pager-title">{next[lang].shortTitle}</span>
          </Link>
        </div>
      </nav>
    </>
  );
}
