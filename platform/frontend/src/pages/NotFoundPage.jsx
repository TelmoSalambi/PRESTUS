import { Link, useOutletContext } from 'react-router';

export default function NotFoundPage() {
  const { copy } = useOutletContext();
  const page = copy.notFoundPage;

  return (
    <section className="section">
      <div className="container not-found-box">
        <p className="not-found-code">{page.code}</p>
        <h1 style={{ marginTop: '0.75rem', fontSize: 'var(--text-3xl)' }}>{page.title}</h1>
        <p style={{ marginTop: '1rem', color: 'var(--ink-700)', fontSize: 'var(--text-lg)' }}>
          {page.text}
        </p>
        <div className="hero-actions">
          <Link to={copy.routes.home} className="btn btn-primary">
            {page.ctaHome}
          </Link>
          <Link to={copy.routes.services} className="btn btn-outline">
            {page.ctaServices}
          </Link>
        </div>
      </div>
    </section>
  );
}
