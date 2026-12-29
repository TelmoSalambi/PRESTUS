import { AnimatePresence, m } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { buildWhatsAppUrl } from '../content/company.js';
import { getRoutePath } from '../content/i18n.js';
import { getServiceTheme } from '../content/serviceThemes.js';
import { SERVICES } from '../content/services.js';
import Picture from './Picture.jsx';

const NAV_KEYS = ['home', 'company', 'services', 'procurement', 'contact'];

function Chevron() {
  return (
    <svg
      className="nav-chevron"
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      aria-hidden="true"
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

function placeLens(nav, link) {
  if (!link) {
    delete nav.dataset.lens;
    return;
  }
  const navBox = nav.getBoundingClientRect();
  const box = link.getBoundingClientRect();
  nav.style.setProperty('--lens-x', `${box.left - navBox.left}px`);
  nav.style.setProperty('--lens-w', `${box.width}px`);
  nav.dataset.lens = 'on';
}

/**
 * Cabeçalho em cápsula de vidro, por cima do banner; mais opaco ao fazer scroll.
 * A lista das áreas abre ao passar o rato em «Serviços» (com o teclado ou o dedo, ao carregar)
 * e mostra a fotografia da área apontada.
 * No menu do computador, uma lente de vidro desliza até à página activa ou ao item apontado.
 */
export default function Header({ copy, lang, alternate }) {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [areasOpen, setAreasOpen] = useState(false);
  const [drawerAreasOpen, setDrawerAreasOpen] = useState(false);
  const [previewId, setPreviewId] = useState(null);
  const dropdownRef = useRef(null);
  const hoverTimer = useRef(0);
  const navRef = useRef(null);

  const servicesActive =
    location.pathname === copy.routes.services ||
    location.pathname.startsWith(`${copy.routes.services}/`);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => () => window.clearTimeout(hoverTimer.current), []);

  // Só o rato abre ao passar; uma pequena espera a fechar perdoa desvios do ponteiro.
  const hoverAreas = (open) => (e) => {
    if (e.pointerType !== 'mouse') return;
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setAreasOpen(open), open ? 60 : 260);
  };
  const closeAreas = () => {
    window.clearTimeout(hoverTimer.current);
    setAreasOpen(false);
  };
  const preview =
    SERVICES.find((service) => service.id === previewId) ??
    SERVICES.find(
      (service) => location.pathname === getRoutePath('serviceDetail', lang, service.id),
    ) ??
    SERVICES[0];

  // Lente do menu: mede o item activo depois de cada navegação e quando a largura muda.
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return undefined;
    const reset = () => placeLens(nav, nav.querySelector('.nav-link.is-active'));
    const onOver = (e) => {
      const link = e.target.closest('.nav-link');
      if (link) placeLens(nav, link);
    };
    reset();
    const observer = new ResizeObserver(reset);
    observer.observe(nav);
    nav.addEventListener('pointerover', onOver);
    nav.addEventListener('pointerleave', reset);
    return () => {
      observer.disconnect();
      nav.removeEventListener('pointerover', onOver);
      nav.removeEventListener('pointerleave', reset);
    };
  }, [location.pathname]);

  // Fecha a lista de áreas com Escape ou clique fora.
  useEffect(() => {
    if (!areasOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setAreasOpen(false);
    };
    const onPointerDown = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setAreasOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [areasOpen]);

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
  const isSolid = scrolled || areasOpen;

  return (
    <>
      <header className={`site-header${isSolid ? ' is-solid' : ''}`}>
        <div className="container header-inner">
          <Link to={copy.routes.home} className="brand-link" aria-label={copy.nav.logoAlt}>
            <img
              src="/brand/logo-white.webp"
              alt="PRESTUS"
              className="brand-logo"
              width="395"
              height="160"
              decoding="async"
            />
          </Link>

          <nav ref={navRef} className="desktop-nav" aria-label={copy.nav.navDesktop}>
            <span className="nav-lens" aria-hidden="true" />
            {NAV_KEYS.map((key) =>
              key === 'services' ? (
                <div
                  key={key}
                  ref={dropdownRef}
                  className={`nav-dropdown${areasOpen ? ' is-open' : ''}`}
                  onPointerEnter={hoverAreas(true)}
                  onPointerLeave={hoverAreas(false)}
                >
                  <button
                    type="button"
                    className={`nav-link nav-dropdown-trigger${servicesActive ? ' is-active' : ''}`}
                    aria-expanded={areasOpen}
                    aria-controls="areas-menu"
                    onClick={(e) => {
                      // detail 0 = teclado; com o rato a lista já abriu ao passar.
                      const mouse = e.detail > 0 && e.nativeEvent.pointerType === 'mouse';
                      window.clearTimeout(hoverTimer.current);
                      setAreasOpen((open) => mouse || !open);
                    }}
                  >
                    {copy.nav.services}
                    <Chevron />
                  </button>

                  <div
                    id="areas-menu"
                    className="nav-dropdown-panel"
                    hidden={!areasOpen}
                    aria-label={copy.nav.areasMenu}
                  >
                    <div className="nav-dropdown-list">
                      <ul className="nav-dropdown-grid">
                        {SERVICES.map((service, i) => (
                          <li
                            key={service.id}
                            style={{ '--i': i }}
                            onPointerEnter={() => setPreviewId(service.id)}
                            onFocus={() => setPreviewId(service.id)}
                          >
                            <NavLink
                              to={getRoutePath('serviceDetail', lang, service.id)}
                              className={({ isActive }) =>
                                `nav-dropdown-link${isActive ? ' is-active' : ''}`
                              }
                              style={{ '--dot': getServiceTheme(service.id).accent }}
                              onClick={closeAreas}
                            >
                              {service[lang].shortTitle}
                            </NavLink>
                          </li>
                        ))}
                      </ul>
                      <Link
                        to={copy.routes.services}
                        className="nav-dropdown-all"
                        onClick={closeAreas}
                      >
                        {copy.nav.allAreas}
                        <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                    {areasOpen && (
                      <Link
                        key={preview.id}
                        to={getRoutePath('serviceDetail', lang, preview.id)}
                        className="nav-preview"
                        tabIndex={-1}
                        aria-hidden="true"
                        style={{
                          '--a-deep': getServiceTheme(preview.id).deep,
                          '--a-accent': getServiceTheme(preview.id).accent,
                        }}
                        onClick={closeAreas}
                      >
                        <Picture slug={preview.image} alt="" sizes="320px" priority />
                        <span className="nav-preview-text">
                          <strong>{preview[lang].shortTitle}</strong>
                          {preview[lang].headline}
                        </span>
                      </Link>
                    )}
                  </div>
                </div>
              ) : (
                <NavLink
                  key={key}
                  to={copy.routes[key]}
                  end={key === 'home'}
                  className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}
                >
                  {copy.nav[key]}
                </NavLink>
              ),
            )}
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

            <Link to={copy.routes.contact} className="x-btn x-btn-primary x-btn-sm header-cta">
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
                  width="395"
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
                {NAV_KEYS.map((key) =>
                  key === 'services' ? (
                    <div key={key} className="drawer-group">
                      <button
                        type="button"
                        className={`drawer-link drawer-group-trigger${servicesActive ? ' is-active' : ''}`}
                        aria-expanded={drawerAreasOpen}
                        aria-controls="drawer-areas"
                        onClick={() => setDrawerAreasOpen((open) => !open)}
                      >
                        {copy.nav.services}
                        <Chevron />
                      </button>
                      <ul id="drawer-areas" className="drawer-sublist" hidden={!drawerAreasOpen}>
                        {SERVICES.map((service) => (
                          <li key={service.id}>
                            <NavLink
                              to={getRoutePath('serviceDetail', lang, service.id)}
                              className={({ isActive }) =>
                                `drawer-sublink${isActive ? ' is-active' : ''}`
                              }
                              style={{ '--dot': getServiceTheme(service.id).accent }}
                              onClick={closeMenu}
                            >
                              {service[lang].shortTitle}
                            </NavLink>
                          </li>
                        ))}
                        <li>
                          <Link
                            to={copy.routes.services}
                            className="drawer-sublink drawer-sublink-all"
                            onClick={closeMenu}
                          >
                            {copy.nav.allAreas} →
                          </Link>
                        </li>
                      </ul>
                    </div>
                  ) : (
                    <NavLink
                      key={key}
                      to={copy.routes[key]}
                      end={key === 'home'}
                      className={({ isActive }) => `drawer-link${isActive ? ' is-active' : ''}`}
                      onClick={closeMenu}
                    >
                      {copy.nav[key]}
                    </NavLink>
                  ),
                )}
              </nav>

              <div className="drawer-footer">
                <a
                  href={buildWhatsAppUrl(copy.whatsapp.defaultMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="x-btn x-btn-line"
                  onClick={closeMenu}
                >
                  WhatsApp
                </a>
                <Link to={copy.routes.contact} className="x-btn x-btn-primary" onClick={closeMenu}>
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
