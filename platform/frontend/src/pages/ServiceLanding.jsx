/**
 * src/pages/ServiceLanding.jsx
 * Landing page de cada área de atuação. Cada área tem a sua própria paleta
 * (src/content/serviceThemes.js), aplicada por variáveis CSS (--t-*) no wrapper.
 * Estrutura: banner a toda a largura com o texto por cima → faixa de credenciais →
 * o que fazemos → como trabalhamos → para começar + FAQ → CTA → área seguinte.
 * Animações com motion (desligadas automaticamente com prefers-reduced-motion).
 */
import { m } from 'motion/react';
import { Link, useOutletContext } from 'react-router';
import Picture from '../components/Picture.jsx';
import { buildMailtoUrl, buildWhatsAppUrl } from '../content/company.js';
import { getRoutePath } from '../content/i18n.js';
import { getServiceLanding } from '../content/serviceLanding.js';
import { getServiceTheme, themeVars } from '../content/serviceThemes.js';
import { SERVICES } from '../content/services.js';

const EASE = [0.16, 1, 0.3, 1];
const pad = (n) => String(n).padStart(2, '0');

/** Entrada escalonada do banner */
const heroParent = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};
const heroChild = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

/** Revelação ao fazer scroll */
function Reveal({ as = 'div', delay = 0, y = 32, className, children, ...rest }) {
  const Tag = m[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-12% 0px' }}
      transition={{ duration: 0.75, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

function Arrow() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 12h14M13 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function ServiceLanding({ serviceId }) {
  const { lang, copy } = useOutletContext();
  const index = SERVICES.findIndex((item) => item.id === serviceId);
  if (index === -1) return null;

  const service = SERVICES[index];
  const localized = service[lang];
  const landing = getServiceLanding(service.id, lang);
  const t = copy.servicesPage.landing;
  const total = SERVICES.length;
  const next = SERVICES[(index + 1) % total];
  const prev = SERVICES[(index - 1 + total) % total];
  const nextTheme = getServiceTheme(next.id);
  const whatsappUrl = buildWhatsAppUrl(copy.whatsapp.serviceMessage(localized.title));
  const mailtoUrl = buildMailtoUrl(
    copy.email.serviceSubject(localized.title),
    copy.email.serviceBody(localized.title),
  );

  return (
    <div className="lp" style={themeVars(service.id)}>
      {/* 1. Banner */}
      <section className="lp-hero">
        <div className="lp-hero-media" aria-hidden="true">
          <Picture slug={service.image} alt="" sizes="100vw" priority imgClassName="lp-hero-img" />
        </div>
        <div className="lp-hero-tint" aria-hidden="true" />
        <div className="lp-ambient" aria-hidden="true">
          <span className="lp-orb lp-orb-a" />
          <span className="lp-orb lp-orb-b" />
        </div>
        <span className="lp-hero-index" aria-hidden="true">
          {pad(index + 1)}
        </span>

        <m.div
          className="container lp-hero-inner"
          variants={heroParent}
          initial="hidden"
          animate="show"
        >
          <m.nav className="lp-crumbs" aria-label="Breadcrumb" variants={heroChild}>
            <Link to={copy.routes.home}>{copy.nav.home}</Link>
            <span aria-hidden="true">/</span>
            <Link to={copy.routes.services}>{copy.nav.services}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{localized.shortTitle}</span>
          </m.nav>
          <m.p className="lp-kicker" variants={heroChild}>
            <span className="lp-kicker-line" aria-hidden="true" />
            {t.areaOf} {pad(index + 1)} / {pad(total)} · {localized.category}
          </m.p>
          <m.h1 className="lp-title" variants={heroChild}>
            {localized.title}
          </m.h1>
          <m.p className="lp-headline" variants={heroChild}>
            {localized.headline}
          </m.p>
          <m.div className="lp-actions" variants={heroChild}>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="lp-btn lp-btn-primary"
            >
              <span>{copy.home.ctaBand.whatsappCta}</span>
              <Arrow />
            </a>
            <a href={mailtoUrl} className="lp-btn lp-btn-glass">
              {localized.ctaLabel}
            </a>
          </m.div>
        </m.div>

        <span className="lp-scroll-cue" aria-hidden="true" />
      </section>

      {/* 2. Credenciais */}
      {landing && (
        <section className="lp-facts" aria-label={t.proofLabel}>
          <dl className="container lp-facts-grid">
            {landing.facts.map((fact, i) => (
              <Reveal key={fact.label} className="lp-fact" delay={i * 0.08} y={20}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </Reveal>
            ))}
          </dl>
        </section>
      )}

      {/* 3. O que fazemos */}
      <section className="lp-section">
        <div className="container">
          <Reveal className="lp-head">
            <span className="lp-eyebrow">{t.scopeEyebrow}</span>
            <h2 className="lp-h2">{t.scopeTitle}</h2>
            <p className="lp-lead">{localized.summary}</p>
          </Reveal>
          <ol className="lp-cards">
            {localized.deliverables.map((item, i) => (
              <Reveal as="li" key={item} className="lp-card" delay={(i % 3) * 0.08}>
                <span className="lp-card-num">{pad(i + 1)}</span>
                <p>{item}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 4. Enquadramento (bloco escuro com a cor da área) */}
      <section className="lp-section lp-dark">
        <div className="container lp-split">
          <Reveal>
            <span className="lp-eyebrow">{t.frameworkEyebrow}</span>
            <h2 className="lp-h2">{t.frameworkTitle}</h2>
            <p className="lp-body">{localized.technicalScope}</p>
          </Reveal>
          <Reveal className="lp-glass" delay={0.12}>
            <h3>{copy.servicesPage.licensingTitle}</h3>
            <p>{localized.licenseNote}</p>
          </Reveal>
        </div>
      </section>

      {/* 5. Como trabalhamos */}
      <section className="lp-section">
        <div className="container">
          <Reveal className="lp-head">
            <span className="lp-eyebrow">{t.processEyebrow}</span>
            <h2 className="lp-h2">{t.processTitle}</h2>
          </Reveal>
          <ol className="lp-steps">
            <m.span
              className="lp-steps-line"
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: '-15% 0px' }}
              transition={{ duration: 1.4, ease: EASE }}
            />
            {copy.methodologyPage.steps.map((step, i) => (
              <Reveal as="li" key={step.step} className="lp-step" delay={0.15 + i * 0.12}>
                <span className="lp-step-dot">{step.step}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 6. Para começar + FAQ */}
      {landing && (
        <section className="lp-section lp-tinted">
          <div className="container lp-split">
            <Reveal>
              <span className="lp-eyebrow">{t.needsEyebrow}</span>
              <h2 className="lp-h2">{t.needsTitle}</h2>
              <p className="lp-body">{t.needsText}</p>
              <ul className="lp-checks">
                {landing.requirements.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.1}>
              <span className="lp-eyebrow">{t.faqEyebrow}</span>
              <h2 className="lp-h2">{t.faqTitle}</h2>
              <div className="lp-faq">
                {landing.faq.map((item, i) => (
                  <details key={item.q} open={i === 0}>
                    <summary>
                      <span>{item.q}</span>
                      <span className="lp-faq-sign" aria-hidden="true" />
                    </summary>
                    <p>{item.a}</p>
                  </details>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* 7. CTA */}
      <section className="lp-cta">
        <div className="lp-ambient" aria-hidden="true">
          <span className="lp-orb lp-orb-a" />
          <span className="lp-orb lp-orb-b" />
        </div>
        <Reveal className="container lp-cta-inner">
          <span className="lp-eyebrow">{t.finalEyebrow}</span>
          <h2 className="lp-cta-title">{localized.ctaLabel}</h2>
          <p>{t.finalText}</p>
          <div className="lp-actions lp-actions-center">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="lp-btn lp-btn-primary"
            >
              <span>{copy.home.ctaBand.whatsappCta}</span>
              <Arrow />
            </a>
            <a href={mailtoUrl} className="lp-btn lp-btn-glass">
              {copy.home.ctaBand.emailCta}
            </a>
          </div>
        </Reveal>
      </section>

      {/* 8. Área seguinte (já na cor da próxima área) */}
      <nav className="lp-next" aria-label={t.allAreas}>
        <Link
          to={getRoutePath('serviceDetail', lang, next.id)}
          className="lp-next-link"
          rel="next"
          style={{
            '--n-deep': nextTheme.deep,
            '--n-accent': nextTheme.accent,
            '--n-glow': nextTheme.glow,
          }}
        >
          <span className="container lp-next-inner">
            <span className="lp-next-label">{t.next}</span>
            <span className="lp-next-title">
              {next[lang].shortTitle}
              <Arrow />
            </span>
          </span>
        </Link>
        <div className="container lp-next-row">
          <Link to={getRoutePath('serviceDetail', lang, prev.id)} rel="prev">
            ← {prev[lang].shortTitle}
          </Link>
          <Link to={copy.routes.services}>{t.allAreas}</Link>
        </div>
      </nav>
    </div>
  );
}
