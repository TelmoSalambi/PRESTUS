import { Link, useOutletContext } from 'react-router';
import CtaBand from '../components/CtaBand.jsx';
import PageHero from '../components/PageHero.jsx';
import { PORTFOLIO_FILE, buildWhatsAppUrl } from '../content/company.js';

export default function ProcurementPage() {
  const { copy } = useOutletContext();
  const page = copy.procurementPage;

  return (
    <>
      <PageHero
        copy={copy}
        eyebrow={page.label}
        title={page.title}
        lead={page.subtitle}
        currentLabel={copy.nav.procurement}
      />

      <section className="section">
        <div className="container">
          <div className="grid-2">
            {page.blocks.map((block) => (
              <article key={block.code} className="surface-card">
                <span className="code-tag">{block.code}</span>
                <h2 style={{ marginTop: '0.85rem', fontSize: '1.35rem' }}>{block.title}</h2>
                <p style={{ marginTop: '0.6rem', color: 'var(--ink-700)' }}>{block.text}</p>
              </article>
            ))}
          </div>

          <div
            className="surface-card"
            style={{
              marginTop: '2.5rem',
              backgroundColor: 'var(--navy-50)',
              borderColor: 'var(--navy-800)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1.5rem',
            }}
          >
            <div>
              <h2>{page.ctaTitle}</h2>
              <p style={{ marginTop: '0.4rem', color: 'var(--ink-700)' }}>{page.ctaText}</p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              <a
                href={buildWhatsAppUrl(copy.whatsapp.defaultMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                {copy.home.ctaBand.whatsappCta}
              </a>
              <a href={PORTFOLIO_FILE} download className="btn btn-primary">
                {copy.home.ctaBand.portfolioCta}
              </a>
              <Link to={copy.routes.credentials} className="btn btn-outline">
                {copy.nav.credentials}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CtaBand copy={copy} />
    </>
  );
}
