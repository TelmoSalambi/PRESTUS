import { m } from 'motion/react';
import { Link, useOutletContext } from 'react-router';
import CtaBand from '../components/CtaBand.jsx';
import Picture from '../components/Picture.jsx';
import { buildMailtoUrl, buildWhatsAppUrl } from '../content/company.js';
import { getRoutePath } from '../content/i18n.js';
import { SERVICE_PILLARS, SERVICES } from '../content/services.js';

export default function HomePage() {
  const { lang, copy } = useOutletContext();
  const { hero, trustStrip, companyPreview, servicesPreview, procurementBanner } = copy.home;

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="hero-kicker">{hero.kicker}</span>
            <h1 className="hero-title">
              {hero.titleLine1}
              <span className="hero-title-accent">{hero.titleLine2}</span>
            </h1>
            <p className="hero-subtitle">{hero.subtitle}</p>
            <div className="hero-actions">
              <a
                href={buildWhatsAppUrl(copy.whatsapp.defaultMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-accent btn-lg"
              >
                {hero.ctaPrimary}
              </a>
              <a
                href={buildMailtoUrl(copy.contactPage.emailSubject, copy.contactPage.emailBody)}
                className="btn btn-outline-light btn-lg"
              >
                {hero.ctaEmail}
              </a>
              <Link to={copy.routes.services} className="hero-explore-link">
                <span>{hero.ctaExplore}</span>
                <span aria-hidden="true">-&gt;</span>
              </Link>
            </div>
          </div>

          <m.aside
            className="authority-panel"
            aria-label={hero.authorityPanelTitle}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="authority-panel-title">{hero.authorityPanelTitle}</p>
            <ul className="authority-list">
              {hero.authorityItems.map((item) => (
                <li key={item.code} className="authority-item">
                  <span className="authority-code">{item.code}</span>
                  <span className="authority-value">{item.value}</span>
                  <span className="authority-label">{item.label}</span>
                </li>
              ))}
            </ul>
          </m.aside>
        </div>
      </section>

      <section className="trust-strip" aria-label={copy.nav.credentials}>
        <div className="container">
          <ul className="trust-grid">
            {trustStrip.map((item) => (
              <li key={item.value} className="trust-cell">
                <p className="trust-value">{item.value}</p>
                <p className="trust-label">{item.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container split-editorial">
          <div>
            <span className="eyebrow">{companyPreview.label}</span>
            <h2 style={{ marginTop: '0.75rem', fontSize: 'var(--text-3xl)' }}>
              {companyPreview.title}
            </h2>
            <p style={{ marginTop: '1rem', color: 'var(--ink-700)', fontSize: 'var(--text-lg)' }}>
              {companyPreview.text}
            </p>
            <ul className="check-list">
              {companyPreview.highlights.map((highlight) => (
                <li key={highlight}>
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
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
            <div style={{ marginTop: '1.75rem' }}>
              <Link to={copy.routes.company} className="btn btn-primary">
                {companyPreview.cta}
              </Link>
            </div>
          </div>

          <m.div
            className="editorial-frame"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <Picture
              slug="quem-somos"
              alt={companyPreview.imgAlt}
              sizes="(max-width: 960px) 100vw, 560px"
            />
          </m.div>
        </div>
      </section>

      <section className="section section-subtle">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">{servicesPreview.label}</span>
            <h2>{servicesPreview.title}</h2>
            <p>{servicesPreview.subtitle}</p>
          </div>

          <div className="grid-3">
            {SERVICE_PILLARS.map((pillar, index) => {
              const items = SERVICES.filter((service) => service.pillar === pillar.id);
              return (
                <m.article
                  key={pillar.id}
                  className="surface-card pillar-card"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: index * 0.06 }}
                >
                  <span className="pillar-index">0{index + 1}</span>
                  <h3>{pillar[lang].title}</h3>
                  <p style={{ color: 'var(--ink-700)', fontSize: '0.95rem' }}>
                    {pillar[lang].description}
                  </p>
                  <ul className="pillar-links">
                    {items.map((service) => (
                      <li key={service.id}>
                        <Link
                          to={getRoutePath('serviceDetail', lang, service.id)}
                          className="pillar-link"
                        >
                          <span>{service[lang].title}</span>
                          <span aria-hidden="true">-&gt;</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </m.article>
              );
            })}
          </div>

          <div style={{ marginTop: '2rem' }}>
            <Link to={copy.routes.services} className="btn btn-primary btn-lg">
              {servicesPreview.viewAll}
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container split-editorial">
          <div>
            <span className="eyebrow">{procurementBanner.label}</span>
            <h2 style={{ marginTop: '0.75rem', fontSize: 'var(--text-3xl)', color: '#fff' }}>
              {procurementBanner.title}
            </h2>
            <p
              style={{
                marginTop: '1rem',
                color: 'var(--ink-on-dark-muted)',
                fontSize: 'var(--text-lg)',
              }}
            >
              {procurementBanner.text}
            </p>
            <div className="hero-actions">
              <Link to={copy.routes.procurement} className="btn btn-accent">
                {procurementBanner.ctaPrimary}
              </Link>
              <Link to={copy.routes.credentials} className="btn btn-outline-light">
                {procurementBanner.ctaSecondary}
              </Link>
            </div>
          </div>

          <div className="authority-panel">
            <p className="authority-panel-title">{copy.methodologyPage.label}</p>
            <ul className="authority-list">
              {copy.methodologyPage.steps.map((item) => (
                <li key={item.step} className="authority-item">
                  <span className="authority-code">
                    {lang === 'en' ? 'STAGE' : 'ETAPA'} {item.step}
                  </span>
                  <span className="authority-value" style={{ fontSize: '1.05rem' }}>
                    {item.title}
                  </span>
                </li>
              ))}
            </ul>
            <div style={{ marginTop: '1.25rem' }}>
              <Link to={copy.routes.methodology} className="btn btn-outline-light btn-sm">
                {copy.nav.methodology}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CtaBand copy={copy} />
    </>
  );
}
