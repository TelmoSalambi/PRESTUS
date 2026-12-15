/**
 * src/pages/HomePage.jsx
 * Página inicial, por esta ordem:
 *  1. banner da equipa          6. porquê a PRESTUS (6 razões)
 *  2. faixa de credenciais      7. como trabalhamos (4 passos)
 *  3. quem somos + números      8. contratação pública (alvarás e registos)
 *  4. as 10 áreas, com foto     9. onde estamos (Lubango e Luanda)
 *  5. para quem trabalhamos    10. perguntas frequentes → contacto final
 */
import { m } from 'motion/react';
import { Link, useOutletContext } from 'react-router';
import CtaBand from '../components/CtaBand.jsx';
import Picture from '../components/Picture.jsx';
import ProcessSteps from '../components/ProcessSteps.jsx';
import Reveal, { EASE } from '../components/Reveal.jsx';
import imagesManifest from '../content/images.json';
import { COMPANY, buildWhatsAppUrl } from '../content/company.js';
import { getRoutePath } from '../content/i18n.js';
import { getServiceTheme } from '../content/serviceThemes.js';
import { SERVICES } from '../content/services.js';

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

const Arrow = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M5 12h14M13 6l6 6-6 6"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Check = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M5 12.5l4.5 4.5L19 7.5"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/** Entrada escalonada do banner (igual às áreas) */
const heroParent = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};
const heroChild = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

const GENERAL_PHONE = COMPANY.phones.find((phone) => phone.id === 'general');
const WHATSAPP_PHONE = COMPANY.phones.find((phone) => phone.id === 'whatsapp');
const pad = (n) => String(n).padStart(2, '0');
const mapUrl = (query) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

export default function HomePage() {
  const { copy } = useOutletContext();
  const { lang } = copy;
  const { hero, trust, about, numbers, areas, sectors, why, procurement, presence, faq } =
    copy.home;
  const licences = copy.procurementPage.licences;
  const faqItems = copy.contactPage.faq.slice(0, 4);
  const { lubango, luanda } = COMPANY.offices;
  const isEn = lang === 'en';

  return (
    <>
      {/* 1. Banner no mesmo estilo das áreas, com a foto da equipa */}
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

          <m.div
            className="container lp-hero-inner"
            variants={heroParent}
            initial="hidden"
            animate="show"
          >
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
                <Arrow />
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

      {/* 2. Faixa de credenciais */}
      <section className="hm-trust" aria-label={copy.procurementPage.licencesTitle}>
        <ul className="container hm-trust-list">
          {trust.map((item, i) => (
            <Reveal as="li" key={item.text} className="hm-trust-item" delay={i * 0.06} y={12}>
              <span className="hm-trust-icon" aria-hidden="true">
                <Check />
              </span>
              <span>
                <strong>{item.title}</strong>
                <span>{item.text}</span>
              </span>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* 3. Quem somos + números */}
      <section className="x-section">
        <div className="container">
          <div className="hm-about">
            <Reveal className="hm-about-media">
              <Picture
                slug="quem-somos"
                alt={about.imageAlt}
                sizes="(max-width: 860px) 100vw, 560px"
                imgClassName="hm-about-img"
              />
              <span className="hm-about-badge">{about.badge}</span>
            </Reveal>
            <Reveal className="hm-about-text" delay={0.1}>
              <p className="x-label">{about.label}</p>
              <h2 className="x-h2">{about.title}</h2>
              {about.paragraphs.map((p) => (
                <p key={p} className="x-body">
                  {p}
                </p>
              ))}
              <ul className="hm-checks">
                {about.points.map((point) => (
                  <li key={point}>
                    <Check />
                    {point}
                  </li>
                ))}
              </ul>
              <Link to={copy.routes.company} className="x-btn x-btn-dark hm-about-cta">
                {copy.home.statement.link}
                <Arrow />
              </Link>
            </Reveal>
          </div>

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

      {/* 4. As 10 áreas, com foto e cor própria */}
      <section className="x-section x-soft">
        <div className="container">
          <Reveal className="x-head x-head-split">
            <div>
              <p className="x-label">{areas.label}</p>
              <h2 className="x-h2">{areas.title}</h2>
            </div>
            <p className="x-lead">{areas.text}</p>
          </Reveal>

          <ul className="hm-areas">
            {SERVICES.map((service, i) => {
              const t = getServiceTheme(service.id);
              const s = service[lang];
              const featured = i < 2;
              return (
                <Reveal
                  as="li"
                  key={service.id}
                  className={featured ? 'hm-area hm-area-lg' : 'hm-area'}
                  delay={Math.min(i, 6) * 0.05}
                  y={18}
                >
                  <Link
                    to={getRoutePath('serviceDetail', lang, service.id)}
                    className="hm-area-link"
                    style={{ '--a-deep': t.deep, '--a-accent': t.accent, '--a-ink': t.ink }}
                  >
                    <Picture
                      slug={service.image}
                      alt=""
                      sizes={
                        featured
                          ? '(max-width: 860px) 100vw, 640px'
                          : '(max-width: 600px) 100vw, 320px'
                      }
                      className="hm-area-media"
                      imgClassName="hm-area-img"
                    />
                    <span className="hm-area-shade" aria-hidden="true" />
                    <span className="hm-area-top">
                      <span className="hm-area-num">{pad(i + 1)}</span>
                      {featured && <span className="hm-area-tag">{areas.featured}</span>}
                    </span>
                    <span className="hm-area-body">
                      <span className="hm-area-title">{featured ? s.title : s.shortTitle}</span>
                      <span className="hm-area-sub">{s.headline}</span>
                      <span className="hm-area-go">
                        {areas.open} <Arrow size={16} />
                      </span>
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </ul>

          <Reveal className="hm-areas-foot">
            <Link to={copy.routes.services} className="x-btn x-btn-outline">
              {areas.viewAll}
              <Arrow />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 5. Para quem trabalhamos */}
      <section className="x-section x-dark hm-sectors">
        <div className="container">
          <Reveal className="x-head">
            <p className="x-label">{sectors.label}</p>
            <h2 className="x-h2">{sectors.title}</h2>
          </Reveal>
          <ol className="hm-sector-grid">
            {sectors.items.map((item, i) => (
              <Reveal as="li" key={item.title} className="hm-sector" delay={i * 0.08}>
                <span className="hm-sector-num">{pad(i + 1)}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 6. Porquê a PRESTUS */}
      <section className="x-section">
        <div className="container">
          <Reveal className="x-head x-head-split">
            <div>
              <p className="x-label">{why.label}</p>
              <h2 className="x-h2">{why.title}</h2>
            </div>
            <p className="x-lead">{copy.home.statement.text}</p>
          </Reveal>
          <ul className="hm-why">
            {why.items.map((item, i) => (
              <Reveal as="li" key={item.title} className="hm-why-item" delay={(i % 3) * 0.08}>
                <span className="hm-why-icon" aria-hidden="true">
                  <Check />
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. Como trabalhamos */}
      <section className="x-section x-soft">
        <div className="container">
          <Reveal className="x-head">
            <p className="x-label">{copy.process.label}</p>
            <h2 className="x-h2">{copy.process.title}</h2>
          </Reveal>
          <ProcessSteps steps={copy.process.steps} />
        </div>
      </section>

      {/* 8. Contratação pública: alvarás e registos */}
      <section className="hm-proc">
        <div className="container">
          <div className="hm-proc-inner">
            <Reveal>
              <p className="x-label">{procurement.label}</p>
              <h2 className="hm-proc-title">{procurement.title}</h2>
            </Reveal>
            <Reveal delay={0.1} className="hm-proc-side">
              <p>{procurement.text}</p>
              <div className="hm-proc-actions">
                <Link to={copy.routes.procurement} className="x-btn x-btn-light">
                  {procurement.cta}
                  <Arrow />
                </Link>
                <a
                  href={buildWhatsAppUrl(procurement.dossierMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="x-btn x-btn-line"
                >
                  {procurement.dossierCta}
                </a>
              </div>
            </Reveal>
          </div>

          <ul className="hm-lic">
            {licences.map((lic, i) => (
              <Reveal as="li" key={lic.title} className="hm-lic-card" delay={i * 0.07}>
                <span className="hm-lic-status">{lic.validity}</span>
                <h3>{lic.title}</h3>
                <p className="hm-lic-num">{lic.number}</p>
                <p className="hm-lic-detail">{lic.detail}</p>
              </Reveal>
            ))}
          </ul>
          <p className="hm-lic-note">{procurement.verify}</p>
        </div>
      </section>

      {/* 9. Onde estamos */}
      <section className="x-section">
        <div className="container">
          <Reveal className="x-head x-head-split">
            <div>
              <p className="x-label">{presence.label}</p>
              <h2 className="x-h2">{presence.title}</h2>
            </div>
            <p className="x-lead">{presence.text}</p>
          </Reveal>
          <div className="hm-offices">
            <Reveal className="hm-office">
              <p className="hm-office-tag">{presence.hq}</p>
              <dl>
                <div>
                  <dt>{presence.operational}</dt>
                  <dd>{isEn ? lubango.operationalAddressEn : lubango.operationalAddressPt}</dd>
                </div>
                <div>
                  <dt>{presence.commercial}</dt>
                  <dd>{isEn ? lubango.commercialAddressEn : lubango.commercialAddressPt}</dd>
                </div>
              </dl>
              <div className="hm-office-foot">
                <a href={`tel:${WHATSAPP_PHONE.e164}`}>{WHATSAPP_PHONE.display}</a>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${lubango.coordinates.lat},${lubango.coordinates.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="x-link"
                >
                  {presence.map} ↗
                </a>
              </div>
            </Reveal>
            <Reveal className="hm-office" delay={0.1}>
              <p className="hm-office-tag">{presence.branch}</p>
              <dl>
                <div>
                  <dt>{presence.address}</dt>
                  <dd>{isEn ? luanda.addressEn : luanda.addressPt}</dd>
                </div>
              </dl>
              <div className="hm-office-foot">
                <a href={`tel:${GENERAL_PHONE.e164}`}>{GENERAL_PHONE.display}</a>
                <a
                  href={mapUrl('Edifício Gabela, Kifica, Belas, Luanda')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="x-link"
                >
                  {presence.map} ↗
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 10. Perguntas frequentes */}
      <section className="x-section x-soft">
        <div className="container x-split">
          <Reveal>
            <p className="x-label">{faq.label}</p>
            <h2 className="x-h2">{faq.title}</h2>
            <Link to={copy.routes.contact} className="x-link">
              {faq.more} →
            </Link>
          </Reveal>
          <Reveal className="x-faq" delay={0.1}>
            {faqItems.map((item, i) => (
              <details key={item.q} open={i === 0}>
                <summary>
                  <span>{item.q}</span>
                  <span className="x-faq-sign" aria-hidden="true" />
                </summary>
                <p>{item.a}</p>
              </details>
            ))}
          </Reveal>
        </div>
      </section>

      <CtaBand copy={copy} />
    </>
  );
}
