import { AnimatePresence, m } from 'motion/react';
import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router';
import { buildWhatsAppUrl } from '../content/company.js';

const NAV_KEYS = ['home', 'company', 'services', 'procurement', 'credentials', 'contact'];

export default function Header({ copy, lang, alternate }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="container header-inner">
          <Link to={copy.routes.home} className="brand-link" aria-label={copy.nav.logoAlt}>
            <img
              src="/brand/logo.webp"
              alt="PRESTUS"
              className="brand-logo"
              width="395"
              height="160"
              decoding="async"
            />
          </Link>

          <nav className="desktop-nav" aria-label={copy.nav.navDesktop}>
            {NAV_KEYS.map((key) => (
              <NavLink
                key={key}
                to={copy.routes[key]}
                end={key === 'home' || key === 'services'}
                className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}
              >
                {copy.nav[key]}
              </NavLink>
            ))}
          </nav>

          <div className="header-actions">
            {alternate && (
              <div className="lang-switch" role="group" aria-label={copy.nav.switchLangLabel}>
                <Link
                  to={alternate.pt}
                  className={`lang-pill${lang === 'pt' ? ' is-current' : ''}`}
                  hrefLang="pt"
                  aria-current={lang === 'pt' ? 'true' : undefined}
                >
                  PT
                </Link>
                <Link
                  to={alternate.en}
                  className={`lang-pill${lang === 'en' ? ' is-current' : ''}`}
                  hrefLang="en"
                  aria-current={lang === 'en' ? 'true' : undefined}
                >
                  EN
                </Link>
              </div>
            )}

            <Link to={copy.routes.contact} className="btn btn-primary btn-sm header-cta">
              {copy.nav.cta}
            </Link>

            <button
              type="button"
              className="menu-toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={menuOpen ? copy.nav.closeMenu : copy.nav.openMenu}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <span className="menu-bars" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <>
            <m.div
              className="drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeMenu}
              aria-hidden="true"
            />
            <m.aside
              id="mobile-navigation-drawer"
              className="mobile-drawer"
              role="dialog"
              aria-modal="true"
              aria-label={copy.nav.navMobile}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            >
              <div className="drawer-header">
                <img
                  src="/brand/logo-white.webp"
                  alt="PRESTUS"
                  className="brand-logo"
                  width="240"
                  height="160"
                />
                <button
                  type="button"
                  className="drawer-close"
                  aria-label={copy.nav.closeMenu}
                  onClick={closeMenu}
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M18 6L6 18M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <nav className="drawer-nav" aria-label={copy.nav.navMobile}>
                {[...NAV_KEYS, 'methodology', 'faq'].map((key) => (
                  <NavLink
                    key={key}
                    to={copy.routes[key]}
                    end={key === 'home'}
                    className={({ isActive }) => `drawer-link${isActive ? ' is-active' : ''}`}
                    onClick={closeMenu}
                  >
                    {copy.nav[key]}
                  </NavLink>
                ))}
              </nav>

              <div className="drawer-footer">
                <a
                  href={buildWhatsAppUrl(copy.whatsapp.defaultMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                  onClick={closeMenu}
                >
                  {copy.home.hero.ctaPrimary}
                </a>
                <Link to={copy.routes.contact} className="btn btn-accent" onClick={closeMenu}>
                  {copy.nav.cta}
                </Link>
              </div>
            </m.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
