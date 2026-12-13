import { useOutletContext } from 'react-router';
import CtaBand from '../components/CtaBand.jsx';
import PageHero from '../components/PageHero.jsx';
import { PORTFOLIO_FILE } from '../content/company.js';

export default function CredentialsPage() {
  const { copy } = useOutletContext();
  const page = copy.credentialsPage;

  return (
    <>
      <PageHero
        copy={copy}
        eyebrow={page.label}
        title={page.title}
        lead={page.subtitle}
        currentLabel={copy.nav.credentials}
      />

      <section className="section">
        <div className="container">
          <div className="grid-2">
            {page.items.map((item) => (
              <article key={item.code} className="surface-card">
                <span className="code-tag">{item.code}</span>
                <h2 style={{ marginTop: '0.85rem', fontSize: '1.3rem' }}>{item.title}</h2>
                <p
                  style={{
                    marginTop: '0.35rem',
                    fontSize: 'var(--text-sm)',
                    color: 'var(--navy-800)',
                    fontWeight: 600,
                  }}
                >
                  {item.meta}
                </p>
                <p style={{ marginTop: '0.6rem', color: 'var(--ink-700)' }}>{item.text}</p>
              </article>
            ))}

            <article
              className="surface-card"
              style={{
                backgroundColor: 'var(--navy-900)',
                color: 'var(--ink-on-dark)',
                borderColor: 'var(--gold-500)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '1rem',
              }}
            >
              <div>
                <span
                  className="code-tag"
                  style={{
                    backgroundColor: 'rgba(255,255,255,0.08)',
                    color: 'var(--gold-400)',
                    borderColor: 'rgba(255,255,255,0.16)',
                  }}
                >
                  PDF · 2026
                </span>
                <h2 style={{ marginTop: '0.85rem', fontSize: '1.3rem', color: '#fff' }}>
                  {page.download.title}
                </h2>
                <p style={{ marginTop: '0.6rem', color: 'var(--ink-on-dark-muted)' }}>
                  {page.download.text}
                </p>
              </div>
              <div>
                <a href={PORTFOLIO_FILE} download className="btn btn-accent">
                  {page.download.button}
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      <CtaBand copy={copy} />
    </>
  );
}
