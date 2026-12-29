/**
 * src/pages/ServiceLanding.jsx
 * Landing page de cada área de atuação. Cada área tem a sua própria paleta
 * (src/content/serviceThemes.js), aplicada por variáveis CSS (--t-*) no wrapper.
 * Estrutura: banner com foto, texto e cartão de vidro com a habilitação → o que fazemos
 * (bento) → enquadramento → como trabalhamos → para começar + FAQ → CTA → área seguinte.
 * Movimento: Reveal, .rise (CSS) e parallax do banner; tudo parado com prefers-reduced-motion.
 */
import { Link, useOutletContext } from 'react-router';
import HeroMedia from '../components/HeroMedia.jsx';
import Picture from '../components/Picture.jsx';
import Reveal from '../components/Reveal.jsx';
import { buildMailtoUrl, buildWhatsAppUrl } from '../content/company.js';
import { getRoutePath } from '../content/i18n.js';
import { getServiceLanding } from '../content/serviceLanding.js';
import { getServiceTheme, themeVars } from '../content/serviceThemes.js';
import { SERVICES } from '../content/services.js';

const pad = (n) => String(n).padStart(2, '0');

/** Luz suave que segue o rato dentro do cartão apontado (só lê a posição; a cor vem do CSS) */
function trackSpotlight(e) {
  const card = e.target.closest('.lp-card');
  if (!card) return;
  const box = card.getBoundingClientRect();
  card.style.setProperty('--mx', `${e.clientX - box.left}px`);
  card.style.setProperty('--my', `${e.clientY - box.top}px`);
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
      {/* 1. Banner, com a habilitação num cartão de vidro */}
      <section className="lp-hero ar-hero">
        <HeroMedia aria-hidden="true">
          <Picture
            slug={service.image}
            alt=""
            sizes="(max-width: 860px) 125vw, 86vw"
            priority
            imgClassName="lp-hero-img"
          />
        </HeroMedia>
        <div className="lp-hero-tint" aria-hidden="true" />

        <div className="container ar-hero-grid">
          <div className="lp-hero-inner rise">
            <nav className="lp-crumbs" aria-label="Breadcrumb">
              <Link to={copy.routes.home}>{copy.nav.home}</Link>
              <span aria-hidden="true">/</span>
              <Link to={copy.routes.services}>{copy.nav.services}</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{localized.shortTitle}</span>
            </nav>
            <h1 className="lp-title">{localized.title}</h1>
            <p className="lp-headline">{localized.headline}</p>
            <div className="lp-actions">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="lp-btn lp-btn-primary"
              >
                <span>{copy.cta.whatsappCta}</span>
                <Arrow />
              </a>
              <a href={mailtoUrl} className="lp-btn lp-btn-glass">
                {localized.ctaLabel}
              </a>
            </div>
          </div>

          {landing && (
            <aside className="ar-card" aria-label={t.proofLabel}>
              <p className="ar-card-title">{t.proofLabel}</p>
              <dl>
                {landing.facts.map((fact) => (
                  <div key={fact.label}>
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          )}
        </div>
      </section>

      {/* 2. O que fazemos */}
      <section className="lp-section">
        <div className="container">
          <Reveal className="lp-head">
            <span className="lp-eyebrow">{t.scopeEyebrow}</span>
            <h2 className="lp-h2">{t.scopeTitle}</h2>
            <p className="lp-lead">{localized.summary}</p>
          </Reveal>
          <ol className="lp-cards" onPointerMove={trackSpotlight}>
            {localized.deliverables.map((item, i) => (
              <Reveal as="li" key={item} className="lp-card" delay={(i % 3) * 0.08}>
                <span className="lp-card-num">{pad(i + 1)}</span>
                <p>{item}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 3. Enquadramento (bloco escuro com a cor da área) */}
      <section className="lp-section lp-dark">
        <div className="container lp-split">
          <Reveal>
            <span className="lp-eyebrow">{t.frameworkEyebrow}</span>
            <h2 className="lp-h2">{t.frameworkTitle}</h2>
            <p className="lp-body">{localized.technicalScope}</p>
          </Reveal>
          <Reveal className="lp-licence" delay={0.12}>
            <h3>{copy.servicesPage.licensingTitle}</h3>
            <p>{localized.licenseNote}</p>
          </Reveal>
        </div>
      </section>

      {/* 4. Como trabalhamos */}
      <section className="lp-section">
        <div className="container">
          <Reveal className="lp-head">
            <span className="lp-eyebrow">{t.processEyebrow}</span>
            <h2 className="lp-h2">{t.processTitle}</h2>
          </Reveal>
          <ol className="lp-steps">
            <Reveal
              as="span"
              className="lp-steps-line"
              aria-hidden="true"
              from="scaleX(0)"
              duration={1.3}
            />
            {copy.process.steps.map((step, i) => (
              <Reveal as="li" key={step.step} className="lp-step" delay={0.15 + i * 0.12}>
                <span className="lp-step-dot">{step.step}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 5. Para começar + FAQ */}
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

      {/* 6. CTA */}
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
              <span>{copy.cta.whatsappCta}</span>
              <Arrow />
            </a>
            <a href={mailtoUrl} className="lp-btn lp-btn-glass">
              {copy.cta.emailCta}
            </a>
          </div>
        </Reveal>
      </section>

      {/* 7. Área seguinte (já na cor da próxima área) */}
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
