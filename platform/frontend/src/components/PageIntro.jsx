/**
 * src/components/PageIntro.jsx
 * Abertura das páginas institucionais: bloco a toda a largura na cor da página
 * (--t-*), com o texto por cima e o menu transparente dentro dele.
 * `aside` mostra um quadro de factos à direita (opcional).
 */
import { m } from 'motion/react';
import { Link } from 'react-router';
import { EASE } from './Reveal.jsx';

const parent = { hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } } };
const child = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
};

export default function PageIntro({ copy, label, title, lead, aside, currentLabel }) {
  return (
    <section className="pi">
      <div className="container pi-grid">
        <m.div variants={parent} initial="hidden" animate="show">
          <m.nav className="pi-crumbs" aria-label="Breadcrumb" variants={child}>
            <Link to={copy.routes.home}>{copy.nav.home}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{currentLabel ?? label}</span>
          </m.nav>
          <m.h1 className="pi-title" variants={child}>
            {title}
          </m.h1>
          {lead && (
            <m.p className="pi-lead" variants={child}>
              {lead}
            </m.p>
          )}
        </m.div>
        {aside && (
          <m.div
            className="pi-aside"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.3, ease: EASE }}
          >
            {aside}
          </m.div>
        )}
      </div>
      <m.span
        className="pi-rule"
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.2, delay: 0.2, ease: EASE }}
      />
    </section>
  );
}
