import { Link, useOutletContext } from 'react-router';

export default function NotFoundPage() {
  const { copy } = useOutletContext();
  const page = copy.notFoundPage;

  return (
    <section className="pi pi-full">
      <div className="container">
        <p className="nf-code">{page.code}</p>
        <h1 className="pi-title">{page.title}</h1>
        <p className="pi-lead">{page.text}</p>
        <div className="cb-actions">
          <Link to={copy.routes.home} className="x-btn x-btn-primary">
            {page.ctaHome}
          </Link>
          <Link to={copy.routes.services} className="x-btn x-btn-line">
            {page.ctaServices}
          </Link>
        </div>
      </div>
    </section>
  );
}
