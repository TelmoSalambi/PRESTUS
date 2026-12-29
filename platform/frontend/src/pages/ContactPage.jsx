/**
 * src/pages/ContactPage.jsx
 * Contactos e perguntas frequentes (a antiga página FAQ foi integrada aqui).
 */
import { useOutletContext } from 'react-router';
import CopyButton from '../components/CopyButton.jsx';
import PageIntro from '../components/PageIntro.jsx';
import ProposalForm from '../components/ProposalForm.jsx';
import Reveal from '../components/Reveal.jsx';
import Title from '../components/Title.jsx';
import { COMPANY, buildMailtoUrl, buildWhatsAppUrl } from '../content/company.js';

export default function ContactPage() {
  const { lang, copy } = useOutletContext();
  const page = copy.contactPage;
  const en = lang === 'en';
  const { lat, lng } = COMPANY.offices.lubango.coordinates;
  const whatsappUrl = buildWhatsAppUrl(copy.whatsapp.defaultMessage);

  return (
    <>
      <PageIntro copy={copy} label={page.label} title={page.title} lead={page.subtitle} />

      {/* Pedido de proposta */}
      <section className="x-section x-soft">
        <div className="container pf-grid">
          <Reveal>
            <Title className="x-h2">{copy.proposalForm.title}</Title>
            <p className="x-lead pf-lead">{copy.proposalForm.text}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <ProposalForm copy={copy} />
          </Reveal>
        </div>
      </section>

      {/* Canais */}
      <section className="x-section">
        <div className="container ct-grid">
          <Reveal className="ct-main">
            <p className="x-label">{page.phonesTitle}</p>
            <ul className="ct-phones">
              {COMPANY.phones.map((phone) => (
                <li key={phone.id}>
                  <a
                    href={phone.isWhatsApp ? whatsappUrl : `tel:${phone.e164}`}
                    target={phone.isWhatsApp ? '_blank' : undefined}
                    rel={phone.isWhatsApp ? 'noopener noreferrer' : undefined}
                  >
                    {phone.display}
                  </a>
                  <span>{en ? phone.labelEn : phone.labelPt}</span>
                  <CopyButton value={phone.display} labels={copy.copyButton} />
                </li>
              ))}
            </ul>
            <p className="x-label">{page.emailTitle}</p>
            <a className="ct-email" href={`mailto:${COMPANY.email}`}>
              {COMPANY.email}
            </a>
            <CopyButton value={COMPANY.email} labels={copy.copyButton} />
            <div className="cb-actions ct-actions">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="x-btn x-btn-dark"
              >
                {page.whatsappCta}
              </a>
              <a
                href={buildMailtoUrl(page.emailSubject, page.emailBody)}
                className="x-btn x-btn-outline"
              >
                {page.emailCta}
              </a>
            </div>
          </Reveal>

          <Reveal className="ct-side" delay={0.1}>
            <p className="x-label">{page.officesTitle}</p>
            <div className="ct-office">
              <h3>{page.hqTitle}</h3>
              <p>
                <strong>{page.operationalLabel}.</strong>{' '}
                {en
                  ? COMPANY.offices.lubango.operationalAddressEn
                  : COMPANY.offices.lubango.operationalAddressPt}
              </p>
              <p>
                <strong>{page.commercialLabel}.</strong>{' '}
                {en
                  ? COMPANY.offices.lubango.commercialAddressEn
                  : COMPANY.offices.lubango.commercialAddressPt}
              </p>
              <a
                className="x-link"
                href={`https://www.google.com/maps?q=${lat},${lng}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {page.mapOpen} →
              </a>
            </div>
            <div className="ct-office">
              <h3>{page.branchTitle}</h3>
              <p>{en ? COMPANY.offices.luanda.addressEn : COMPANY.offices.luanda.addressPt}</p>
              <a
                className="x-link"
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Edifício Gabela, Kifica, Belas, Luanda')}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {page.mapOpen} →
              </a>
            </div>
            <p className="ct-nif">NIF {COMPANY.nif}</p>
          </Reveal>
        </div>
      </section>

      {/* Perguntas frequentes */}
      <section className="x-section x-section-tight">
        <div className="container x-split">
          <Reveal>
            <Title className="x-h2">{page.faqTitle}</Title>
          </Reveal>
          <Reveal className="x-faq" delay={0.1}>
            {page.faq.map((item, i) => (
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
    </>
  );
}
