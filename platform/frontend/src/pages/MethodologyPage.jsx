import { useOutletContext } from 'react-router';
import CtaBand from '../components/CtaBand.jsx';
import PageHero from '../components/PageHero.jsx';

export default function MethodologyPage() {
  const { copy } = useOutletContext();
  const page = copy.methodologyPage;

  return (
    <>
      <PageHero
        copy={copy}
        eyebrow={page.label}
        title={page.title}
        lead={page.subtitle}
        currentLabel={copy.nav.methodology}
      />

      <section className="section">
        <div className="container">
          <div className="grid-2">
            {page.steps.map((item) => (
              <article key={item.step} className="surface-card step-card">
                <p className="step-number">{item.step}</p>
                <h2>{item.title}</h2>
                <p style={{ marginTop: '0.75rem', color: 'var(--ink-700)' }}>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand copy={copy} />
    </>
  );
}
