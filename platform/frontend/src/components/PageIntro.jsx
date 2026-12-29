/**
 * src/components/PageIntro.jsx
 * Abertura das páginas institucionais: bloco a toda a largura na cor da página
 * (--t-*), com o texto por cima e o menu transparente dentro dele.
 * `aside` mostra um quadro de factos à direita (opcional).
 */
import { Link } from 'react-router';

export default function PageIntro({ copy, label, title, lead, aside, currentLabel }) {
  return (
    <section className="pi">
      <div className="container pi-grid">
        <div className="rise">
          <nav className="pi-crumbs" aria-label="Breadcrumb">
            <Link to={copy.routes.home}>{copy.nav.home}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{currentLabel ?? label}</span>
          </nav>
          <h1 className="pi-title">{title}</h1>
          {lead && <p className="pi-lead">{lead}</p>}
        </div>
        {aside && <div className="pi-aside">{aside}</div>}
      </div>
      <span className="pi-rule" aria-hidden="true" />
    </section>
  );
}
