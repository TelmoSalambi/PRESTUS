import { AnimatePresence, m } from 'motion/react';
import { useEffect, useState } from 'react';
import { buildWhatsAppUrl } from '../content/company.js';

export function WhatsAppIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12.04 2a9.9 9.9 0 0 0-8.51 14.93L2 22l5.19-1.5A9.9 9.9 0 1 0 12.04 2zm5.77 14.06c-.24.68-1.22 1.3-1.68 1.35-.42.05-.93.24-2.61-.54-2.31-.94-3.79-3.29-3.91-3.44-.11-.16-.94-1.26-.94-2.4 0-1.14.59-1.7.8-1.93.21-.22.46-.28.62-.28h.44c.14 0 .33-.05.51.4.18.44.62 1.52.68 1.63.05.1.08.22.01.35-.06.13-.1.21-.19.33l-.29.34c-.1.1-.2.21-.09.42.12.2.52.86 1.11 1.4.76.68 1.4.89 1.6.99.2.1.32.09.44-.05.12-.14.5-.59.64-.79.13-.2.27-.17.45-.1.18.06 1.13.53 1.32.63.19.1.32.15.37.23.05.09.05.5-.19 1.17z"
      />
    </svg>
  );
}

export default function FloatingActions({ copy }) {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <div className="floating-actions">
      <AnimatePresence>
        {showTop && (
          <m.button
            type="button"
            className="fab-backtop"
            aria-label={copy.backToTop}
            title={copy.backToTop}
            onClick={scrollToTop}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.96 }}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
            >
              <path d="M18 15l-6-6-6 6" />
            </svg>
          </m.button>
        )}
      </AnimatePresence>

      <m.a
        href={buildWhatsAppUrl(copy.whatsapp.defaultMessage)}
        target="_blank"
        rel="noopener noreferrer"
        className="fab-whatsapp"
        aria-label={copy.whatsapp.ariaLabel}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
      >
        <WhatsAppIcon />
        <span className="fab-whatsapp-label">WhatsApp</span>
      </m.a>
    </div>
  );
}
