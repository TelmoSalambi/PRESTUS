import { Link } from 'react-router';

export default function PageHero({ copy, eyebrow, title, lead, currentLabel, parentRoute }) {
  return (
    <section className="page-hero">
      <div className="container page-hero-inner">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to={copy.routes.home}>{copy.nav.home}</Link>
          <span aria-hidden="true">/</span>
          {parentRoute && (
            <>
              <Link to={parentRoute.path}>{parentRoute.label}</Link>
              <span aria-hidden="true">/</span>
            </>
          )}
          <span aria-current="page">{currentLabel}</span>
        </nav>

        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        {lead && <p className="page-hero-lead">{lead}</p>}
      </div>
    </section>
  );
}
