/**
 * src/components/CtaBand.jsx
 * Chamada final comum às páginas: na cor escura da página, com WhatsApp e e-mail.
 */
import { PORTFOLIO_FILE, buildMailtoUrl, buildWhatsAppUrl } from '../content/company.js';
import Reveal from './Reveal.jsx';
import Title from './Title.jsx';

export default function CtaBand({ copy, title, text }) {
  const { cta } = copy;
  return (
    <section className="cb">
      <Reveal className="container cb-inner">
        <Title className="cb-title">{title ?? cta.title}</Title>
        <p className="cb-text">{text ?? cta.text}</p>
        <div className="cb-actions">
          <a
            href={buildWhatsAppUrl(copy.whatsapp.defaultMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="x-btn x-btn-primary"
          >
            {cta.whatsappCta}
          </a>
          <a
            href={buildMailtoUrl(copy.contactPage.emailSubject, copy.contactPage.emailBody)}
            className="x-btn x-btn-line"
          >
            {cta.emailCta}
          </a>
          <a href={PORTFOLIO_FILE} download className="x-link">
            {cta.portfolioCta} ↓
          </a>
        </div>
      </Reveal>
    </section>
  );
}
