import { AnimatePresence, m } from 'motion/react';
import { useState } from 'react';
import { useOutletContext } from 'react-router';
import CtaBand from '../components/CtaBand.jsx';
import PageHero from '../components/PageHero.jsx';

export default function FaqPage() {
  const { copy } = useOutletContext();
  const page = copy.faqPage;
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <>
      <PageHero
        copy={copy}
        eyebrow={page.label}
        title={page.title}
        lead={page.subtitle}
        currentLabel={copy.nav.faq}
      />

      <section className="section">
        <div className="container">
          <div className="faq-list">
            {page.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              return (
                <article key={item.q} className="faq-item">
                  <h2>
                    <button
                      type="button"
                      className="faq-trigger"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    >
                      <span>{item.q}</span>
                      <span className="mono" aria-hidden="true">
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                  </h2>

                  <div id={panelId} hidden={!isOpen}>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <m.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                          style={{ overflow: 'hidden' }}
                        >
                          <p className="faq-answer">{item.a}</p>
                        </m.div>
                      )}
                    </AnimatePresence>
                    {/* Fechada: a resposta continua no HTML (SEO / JSON-LD), escondida por `hidden`. */}
                    {!isOpen && <p className="faq-answer">{item.a}</p>}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand copy={copy} />
    </>
  );
}
