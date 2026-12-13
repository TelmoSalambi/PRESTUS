import { useOutletContext } from 'react-router';
import PageHero from '../components/PageHero.jsx';
import { COMPANY, PORTFOLIO_FILE, buildMailtoUrl, buildWhatsAppUrl } from '../content/company.js';

export default function ContactPage() {
  const { lang, copy } = useOutletContext();
  const page = copy.contactPage;
  const { lat, lng } = COMPANY.offices.lubango.coordinates;

  return (
    <>
      <PageHero
        copy={copy}
        eyebrow={page.label}
        title={page.title}
        lead={page.subtitle}
        currentLabel={copy.nav.contact}
      />

      <section className="section">
        <div className="container contact-layout">
          <div className="surface-card">
            <div className="contact-block">
              <h2>{page.hqTitle}</h2>
              <p>
                <strong>{page.operationalLabel}:</strong>{' '}
                {lang === 'en'
                  ? COMPANY.offices.lubango.operationalAddressEn
                  : COMPANY.offices.lubango.operationalAddressPt}
              </p>
              <p>
                <strong>{page.commercialLabel}:</strong>{' '}
                {lang === 'en'
                  ? COMPANY.offices.lubango.commercialAddressEn
                  : COMPANY.offices.lubango.commercialAddressPt}
              </p>
            </div>

            <div className="contact-block">
              <h2>{page.branchTitle}</h2>
              <p>
                {lang === 'en'
                  ? COMPANY.offices.luanda.addressEn
                  : COMPANY.offices.luanda.addressPt}
              </p>
            </div>

            <div className="contact-block">
              <h2>{page.phonesTitle}</h2>
              <ul>
                {COMPANY.phones.map((phone) => (
                  <li key={phone.id} className="mono">
                    <a
                      href={
                        phone.isWhatsApp
                          ? buildWhatsAppUrl(copy.whatsapp.defaultMessage)
                          : `tel:${phone.e164}`
                      }
                      target={phone.isWhatsApp ? '_blank' : undefined}
                      rel={phone.isWhatsApp ? 'noopener noreferrer' : undefined}
                      style={{ color: 'var(--navy-800)', fontWeight: 700 }}
                    >
                      {phone.display}
                    </a>{' '}
                    <span style={{ fontFamily: 'var(--font-sans)', color: 'var(--ink-600)' }}>
                      ({lang === 'en' ? phone.labelEn : phone.labelPt})
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="contact-block">
              <h2>{page.emailTitle}</h2>
              <p>
                <a
                  href={`mailto:${COMPANY.email}`}
                  style={{ color: 'var(--navy-800)', fontWeight: 600 }}
                >
                  {COMPANY.email}
                </a>
              </p>
            </div>

            <div className="contact-block">
              <h2>{page.nifTitle}</h2>
              <p className="mono">
                NIF: {COMPANY.nif} · NISS: {COMPANY.niss}
              </p>
            </div>
          </div>

          <aside style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div
              className="surface-card"
              style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}
            >
              <h2>{copy.nav.cta}</h2>
              <p style={{ color: 'var(--ink-700)', fontSize: 'var(--text-sm)' }}>
                {copy.home.ctaBand.text}
              </p>
              <a
                href={buildWhatsAppUrl(copy.whatsapp.defaultMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-lg"
              >
                {page.whatsappCta}
              </a>
              <a
                href={buildMailtoUrl(page.emailSubject, page.emailBody)}
                className="btn btn-primary btn-lg"
              >
                {page.emailCta}
              </a>
              <a href={PORTFOLIO_FILE} download className="btn btn-outline">
                {copy.home.ctaBand.portfolioCta}
              </a>
            </div>

            <div className="map-facade">
              <div className="map-facade-inner">
                <span className="eyebrow" style={{ color: 'var(--gold-400)' }}>
                  GPS · LUBANGO
                </span>
                <h2 style={{ fontSize: '1.25rem', color: '#fff' }}>{page.mapCaption}</h2>
                <p
                  className="mono"
                  style={{ fontSize: 'var(--text-xs)', color: 'var(--ink-on-dark-muted)' }}
                >
                  {lat}, {lng}
                </p>
                <div>
                  <a
                    href={`https://www.google.com/maps?q=${lat},${lng}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-accent"
                  >
                    {page.mapOpen}
                  </a>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
