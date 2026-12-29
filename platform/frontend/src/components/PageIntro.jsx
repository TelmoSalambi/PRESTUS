/**
 * src/components/PageIntro.jsx
 * Abertura das páginas institucionais: bloco a toda a largura na cor da página
 * (--t-*), com o texto por cima e o menu transparente dentro dele.
 * `aside` mostra um quadro de factos à direita e `image` uma fotografia (opcionais).
 */
import { Link } from 'react-router';
import HeroMedia from './HeroMedia.jsx';
import Picture from './Picture.jsx';

export default function PageIntro({ copy, label, title, lead, aside, image, currentLabel }) {
  return (
    <section className={image ? 'pi pi-photo' : 'pi'}>
      {image && (
        <HeroMedia aria-hidden="true">
          <Picture slug={image} alt="" sizes="(max-width: 860px) 125vw, 70vw" priority />
        </HeroMedia>
      )}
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
