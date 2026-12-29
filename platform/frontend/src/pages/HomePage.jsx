/**
 * src/pages/HomePage.jsx
 * Página inicial, por esta ordem:
 *  1. banner da equipa          6. porquê a PRESTUS (6 razões)
 *  2. faixa de credenciais      7. como trabalhamos (4 passos)
 *  3. quem somos + números      8. contratação pública (alvarás e registos)
 *  4. as 10 áreas, com foto     9. onde estamos (Lubango e Luanda)
 *  5. para quem trabalhamos    10. perguntas frequentes → contacto final
 */
import { Link, useOutletContext } from 'react-router';
import AngolaMap from '../components/AngolaMap.jsx';
import CountUp from '../components/CountUp.jsx';
import CtaBand from '../components/CtaBand.jsx';
import HeroMedia from '../components/HeroMedia.jsx';
import Picture from '../components/Picture.jsx';
import ProcessSteps from '../components/ProcessSteps.jsx';
import Reveal from '../components/Reveal.jsx';
import Title from '../components/Title.jsx';
import imagesManifest from '../content/images.json';
import { COMPANY, buildWhatsAppUrl } from '../content/company.js';
import { getRoutePath } from '../content/i18n.js';
import { getServiceTheme } from '../content/serviceThemes.js';
import { SERVICES } from '../content/services.js';
import { trackSpotlight } from '../lib/spotlight.js';

// Até este ponto de quebra usa-se o banner vertical (desenho do dono para telemóvel).
const BANNER_MOBILE_QUERY = '(max-width: 600px)';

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

/** Um ícone por razão, pela ordem dos textos: habilitação, responsável, rapidez, terreno, papéis, preço */
const WHY_ICONS = [
  'M12 3l7 3v5c0 4.6-2.9 8.2-7 10-4.1-1.8-7-5.4-7-10V6zM9 12l2.200 2.200L15.200 10',
  'M12 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM5 20c.6-3.600 3.400-5.500 7-5.500s6.400 1.900 7 5.500',
  'M12 21a8.500 8.500 0 1 0 0-17 8.500 8.500 0 0 0 0 17zM12 8v4.500l3 2M9.500 2h5',
  'M12 21c4.300-4.200 6.500-7.700 6.500-10.700a6.500 6.500 0 0 0-13 0C5.500 13.300 7.700 16.800 12 21zM12 12.500a2.300 2.300 0 1 0 0-4.600 2.300 2.300 0 0 0 0 4.600z',
  'M7 3h7l4 4v14H7zM14 3v4h4M10 12h5M10 16h5',
  'M4 12V5a1 1 0 0 1 1-1h7l8 8-8 8zM8.500 8.500h.01',
];

const WhyIcon = ({ d }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path
      d={d}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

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
      {/* 1. Banner com a foto da equipa e 2. faixa de credenciais, num só cartão de vidro */}
      <div className="lp">
        <section className="lp-hero hm-hero">
          <HeroMedia>
            <BannerPicture alt={hero.imageAlt} />
          </HeroMedia>
          <div className="lp-hero-tint hm-hero-tint" aria-hidden="true" />

          <div className="container lp-hero-inner rise">
            <p className="lp-kicker">
              <span className="lp-kicker-line" aria-hidden="true" />
              {hero.kicker}
            </p>
            <h1 className="lp-title">
              {hero.titleLine1} <span className="hm-title-gold">{hero.titleLine2}</span>
            </h1>
            <p className="lp-headline">{hero.subtitle}</p>
            <div className="lp-actions">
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
            </div>
          </div>

          <div className="container hm-trust">
            <ul className="hm-trust-list" aria-label={copy.procurementPage.licencesTitle}>
              {trust.map((item) => (
                <li key={item.text} className="hm-trust-item">
                  <span className="hm-trust-icon" aria-hidden="true">
                    <Check />
                  </span>
                  <span>
                    <strong>{item.title}</strong>
                    <span>{item.text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      {/* 3. Quem somos + números */}
      <section className="x-section">
        <div className="container">
          <div className="hm-about">
            <Reveal className="hm-about-media" mask>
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
              <Title className="x-h2">{about.title}</Title>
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
                <dt>{item.value === '750 M' ? <CountUp value={item.value} /> : item.value}</dt>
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
              <Title className="x-h2">{areas.title}</Title>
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
            <Title className="x-h2">{sectors.title}</Title>
          </Reveal>
          <ol className="hm-sector-grid" onPointerMove={trackSpotlight}>
            {sectors.items.map((item, i) => (
              <Reveal as="li" key={item.title} className="hm-sector" data-spot="" delay={i * 0.08}>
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
              <Title className="x-h2">{why.title}</Title>
            </div>
            <p className="x-lead">{copy.home.statement.text}</p>
          </Reveal>
          <ul className="hm-why" onPointerMove={trackSpotlight}>
            {why.items.map((item, i) => (
              <Reveal
                as="li"
                key={item.title}
                className="hm-why-item"
                data-spot=""
                delay={(i % 3) * 0.08}
              >
                <span className="hm-why-icon" aria-hidden="true">
                  <WhyIcon d={WHY_ICONS[i]} />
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
        <ProcessSteps process={copy.process} />
      </section>

      {/* 8. Contratação pública: alvarás e registos */}
      <section className="hm-proc">
        <div className="container">
          <div className="hm-proc-inner">
            <Reveal>
              <p className="x-label">{procurement.label}</p>
              <Title className="hm-proc-title">{procurement.title}</Title>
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

          <ul className="hm-lic" onPointerMove={trackSpotlight}>
            {licences.map((lic, i) => (
              <Reveal as="li" key={lic.title} className="hm-lic-card" data-spot="" delay={i * 0.07}>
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
              <Title className="x-h2">{presence.title}</Title>
            </div>
            <p className="x-lead">{presence.text}</p>
          </Reveal>
          <div className="hm-offices">
            <Reveal className="hm-map">
              <AngolaMap label={presence.mapLabel} />
            </Reveal>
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
            <Title className="x-h2">{faq.title}</Title>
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
