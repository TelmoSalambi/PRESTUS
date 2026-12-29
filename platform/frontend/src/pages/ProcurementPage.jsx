/**
 * src/pages/ProcurementPage.jsx
 * Contratação pública e credenciais (a antiga página "Credenciais" foi integrada aqui):
 * alvarás e registos em forma de ficha, situação fiscal e pedido do dossier.
 */
import { useOutletContext } from 'react-router';
import CopyButton from '../components/CopyButton.jsx';
import PageIntro from '../components/PageIntro.jsx';
import Reveal from '../components/Reveal.jsx';
import Title from '../components/Title.jsx';
import { COMPANY, PORTFOLIO_FILE, buildWhatsAppUrl } from '../content/company.js';

export default function ProcurementPage() {
  const { copy } = useOutletContext();
  const page = copy.procurementPage;

  return (
    <>
      <PageIntro
        copy={copy}
        label={page.label}
        title={page.title}
        lead={page.subtitle}
        image="fiscalizacao-obras"
        aside={
          <dl className="pi-facts pi-card">
            <div>
              <dt>SNCP</dt>
              <dd>{COMPANY.licenses.sncp.code}</dd>
            </div>
            <div>
              <dt>IRCOP</dt>
              <dd>6.ª</dd>
            </div>
            <div>
              <dt>NIF</dt>
              <dd>{COMPANY.nif}</dd>
            </div>
          </dl>
        }
      />

      <section className="x-section">
        <div className="container">
          <Reveal className="x-head">
            <Title className="x-h2">{page.licencesTitle}</Title>
          </Reveal>
          <ol className="x-docs">
            {page.licences.map((item, i) => (
              <Reveal as="li" key={item.title} className="x-doc" delay={i * 0.06}>
                <div className="x-doc-main">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
                <dl className="x-doc-meta">
                  <div>
                    <dt>{item.number}</dt>
                    <dd>{item.detail}</dd>
                    <dd>
                      <CopyButton
                        value={item.number.replace(/^(N\.º|No\.)\s*/i, '')}
                        what={`${item.title}, ${item.number}`}
                        labels={copy.copyButton}
                      />
                    </dd>
                  </div>
                  <div className="x-doc-valid">{item.validity}</div>
                </dl>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="x-section x-soft">
        <div className="container">
          <Reveal className="x-head">
            <Title className="x-h2">{page.complianceTitle}</Title>
          </Reveal>
          <div className="x-cols">
            {page.compliance.map((item, i) => (
              <Reveal key={item.title} className="x-col x-col-light" delay={i * 0.08}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="cb">
        <Reveal className="container cb-inner">
          <Title className="cb-title">{page.dossierTitle}</Title>
          <p className="cb-text">{page.dossierText}</p>
          <div className="cb-actions">
            <a
              href={buildWhatsAppUrl(copy.whatsapp.defaultMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="x-btn x-btn-primary"
            >
              {copy.cta.whatsappCta}
            </a>
            <a href={PORTFOLIO_FILE} download className="x-btn x-btn-line">
              {copy.cta.portfolioCta} ↓
            </a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
