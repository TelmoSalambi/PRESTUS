import { PORTFOLIO_FILE, buildMailtoUrl, buildWhatsAppUrl } from '../content/company.js';

export default function CtaBand({ copy }) {
  const { ctaBand } = copy.home;

  return (
    <section className="section cta-band">
      <div className="container cta-band-grid">
        <div className="cta-band-copy">
          <span className="eyebrow">{ctaBand.label}</span>
          <h2>{ctaBand.title}</h2>
          <p>{ctaBand.text}</p>
        </div>

        <div className="cta-band-actions">
          <a
            href={buildWhatsAppUrl(copy.whatsapp.defaultMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp btn-lg"
          >
            {ctaBand.whatsappCta}
          </a>
          <a
            href={buildMailtoUrl(copy.contactPage.emailSubject, copy.contactPage.emailBody)}
            className="btn btn-accent btn-lg"
          >
            {ctaBand.emailCta}
          </a>
          <a href={PORTFOLIO_FILE} download className="btn btn-outline-light btn-lg">
            {ctaBand.portfolioCta}
          </a>
        </div>
      </div>
    </section>
  );
}
