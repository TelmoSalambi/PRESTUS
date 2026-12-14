import { m } from 'motion/react';
import { Link, useOutletContext } from 'react-router';
import CtaBand from '../components/CtaBand.jsx';
import Picture from '../components/Picture.jsx';
import imagesManifest from '../content/images.json';
import { COMPANY } from '../content/company.js';
import { getRoutePath } from '../content/i18n.js';
import { SERVICE_PILLARS, SERVICES } from '../content/services.js';

// Até este ponto de quebra usa-se o banner vertical (desenho do dono para telemóvel).
const BANNER_MOBILE_QUERY = '(max-width: 860px)';

function srcSet(slug, format) {
  return imagesManifest[slug].widths.map((w) => `/img/${slug}-${w}.${format} ${w}w`).join(', ');
}

/** Banner com direção de arte: imagem larga no computador, imagem vertical no telemóvel. */
function BannerPicture({ alt }) {
  const desktop = imagesManifest['banner-equipa'];
  return (
    <picture className="banner-hero-media">
      <source
        media={BANNER_MOBILE_QUERY}
        type="image/avif"
        srcSet={srcSet('banner-equipa-mobile', 'avif')}
        sizes="100vw"
      />
      <source
        media={BANNER_MOBILE_QUERY}
        type="image/webp"
        srcSet={srcSet('banner-equipa-mobile', 'webp')}
        sizes="100vw"
      />
      <source type="image/avif" srcSet={srcSet('banner-equipa', 'avif')} sizes="100vw" />
      <source type="image/webp" srcSet={srcSet('banner-equipa', 'webp')} sizes="100vw" />
      <img
        src="/img/banner-equipa-1920.webp"
        alt={alt}
        width={desktop.w}
        height={desktop.h}
        fetchPriority="high"
        decoding="async"
      />
    </picture>
  );
}

const GENERAL_PHONE = COMPANY.phones.find((phone) => phone.id === 'general');

export default function HomePage() {
  const { lang, copy } = useOutletContext();
  const { hero, trustStrip, companyPreview, servicesPreview, procurementBanner } = copy.home;

  return (
    <>
      <section className="banner-hero">
        <BannerPicture alt={hero.imageAlt} />
        <div className="container banner-hero-inner">
          <p className="banner-hero-kicker">{hero.kicker}</p>
          <h1 className="banner-hero-title">
            {hero.titleLine1}
            <span className="banner-hero-accent">{hero.titleLine2}</span>
          </h1>
          <p className="banner-hero-subtitle">{hero.subtitle}</p>
          <ul className="banner-hero-highlights">
            {hero.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="banner-hero-actions">
            <Link to={copy.routes.contact} className="btn btn-sky btn-lg">
              {hero.ctaPrimary}
            </Link>
            <a
              href={`tel:${GENERAL_PHONE.e164}`}
              className="banner-hero-phone"
              aria-label={`${hero.phoneLabel}: ${GENERAL_PHONE.display}`}
            >
              {GENERAL_PHONE.display}
            </a>
          </div>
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
