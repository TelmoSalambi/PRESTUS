/**
 * src/pages/HomePage.jsx
 * Página inicial: banner da equipa → frase de apresentação → números → índice das 10
 * áreas (cada linha na cor da área) → como trabalhamos → contratação pública → contacto.
 */
import { m } from 'motion/react';
import { Link, useOutletContext } from 'react-router';
import AreaIndex from '../components/AreaIndex.jsx';
import CtaBand from '../components/CtaBand.jsx';
import ProcessSteps from '../components/ProcessSteps.jsx';
import Reveal, { EASE } from '../components/Reveal.jsx';
import imagesManifest from '../content/images.json';
import { COMPANY } from '../content/company.js';

// Até este ponto de quebra usa-se o banner vertical (desenho do dono para telemóvel).
const BANNER_MOBILE_QUERY = '(max-width: 860px)';

function srcSet(slug, format) {
  return imagesManifest[slug].widths.map((w) => `/img/${slug}-${w}.${format} ${w}w`).join(', ');
}

/** Banner com direção de arte: imagem larga no computador, imagem vertical no telemóvel. */
function BannerPicture({ alt }) {
  const desktop = imagesManifest['banner-equipa'];
  return (
    <picture>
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
        className="lp-hero-img hm-hero-img"
        fetchPriority="high"
        decoding="async"
      />
    </picture>
  );
}

/** Entrada escalonada do banner (igual às áreas) */
const heroParent = { hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } } };
const heroChild = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

const GENERAL_PHONE = COMPANY.phones.find((phone) => phone.id === 'general');

export default function HomePage() {
  const { copy } = useOutletContext();
  const { lang } = copy;
  const { hero, statement, numbers, areas, procurement } = copy.home;

  return (
    <>
      {/* Banner no mesmo estilo das áreas, com a foto da equipa */}
      <div className="lp">
        <section className="lp-hero hm-hero">
          <div className="lp-hero-media">
            <BannerPicture alt={hero.imageAlt} />
          </div>
          <div className="lp-hero-tint hm-hero-tint" aria-hidden="true" />
          <div className="lp-ambient" aria-hidden="true">
            <span className="lp-orb lp-orb-a" />
            <span className="lp-orb lp-orb-b" />
          </div>

          <m.div className="container lp-hero-inner" variants={heroParent} initial="hidden" animate="show">
            <m.p className="lp-kicker" variants={heroChild}>
              <span className="lp-kicker-line" aria-hidden="true" />
              {hero.kicker}
            </m.p>
            <m.h1 className="lp-title" variants={heroChild}>
              {hero.titleLine1} {hero.titleLine2}
            </m.h1>
            <m.p className="lp-headline" variants={heroChild}>
              {hero.subtitle}
            </m.p>
            <m.div className="lp-actions" variants={heroChild}>
              <Link to={copy.routes.contact} className="lp-btn lp-btn-primary">
                <span>{hero.ctaPrimary}</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
              <a
                href={`tel:${GENERAL_PHONE.e164}`}
                className="lp-btn lp-btn-glass"
                aria-label={`${hero.phoneLabel}: ${GENERAL_PHONE.display}`}
              >
                {GENERAL_PHONE.display}
              </a>
            </m.div>
          </m.div>

          <span className="lp-scroll-cue" aria-hidden="true" />
        </section>
      </div>

      {/* Frase de apresentação + números */}
      <section className="x-section">
        <div className="container">
          <Reveal as="p" className="hm-statement">
            {statement.text}
          </Reveal>
          <Reveal delay={0.1}>
            <Link to={copy.routes.company} className="x-link">
              {statement.link} →
            </Link>
          </Reveal>
          <dl className="hm-numbers">
            {numbers.map((item, i) => (
              <Reveal key={item.value} className="hm-number" delay={i * 0.08}>
                <dt>{item.value}</dt>
                <dd>{item.label}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* Índice das áreas */}
      <section className="x-section x-section-tight">
        <div className="container">
          <Reveal className="x-head x-head-split">
            <div>
              <p className="x-label">{areas.label}</p>
              <h2 className="x-h2">{areas.title}</h2>
            </div>
            <p className="x-lead">{areas.text}</p>
          </Reveal>
          <AreaIndex lang={lang} />
        </div>
      </section>

      {/* Como trabalhamos */}
      <section className="x-section x-soft">
        <div className="container">
          <Reveal className="x-head">
            <p className="x-label">{copy.process.label}</p>
            <h2 className="x-h2">{copy.process.title}</h2>
          </Reveal>
          <ProcessSteps steps={copy.process.steps} />
        </div>
      </section>

      {/* Contratação pública */}
      <section className="hm-proc">
        <div className="container hm-proc-inner">
          <Reveal>
            <p className="x-label">{procurement.label}</p>
            <h2 className="hm-proc-title">{procurement.title}</h2>
          </Reveal>
          <Reveal delay={0.1} className="hm-proc-side">
            <p>{procurement.text}</p>
            <Link to={copy.routes.procurement} className="x-btn x-btn-light">
              {procurement.cta}
            </Link>
          </Reveal>
        </div>
      </section>

      <CtaBand copy={copy} />
    </>
  );
}
