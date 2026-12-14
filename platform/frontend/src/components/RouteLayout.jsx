/**
 * src/components/RouteLayout.jsx
 * Moldura institucional PT/EN com MotionConfig, Lenis, Header, ViewTransition e Footer.
 */
import '../styles/tokens.css';
import '../styles/base.css';
import '../styles/layout.css';
import '../styles/components.css';
import '../styles/pages.css';
import '../styles/service-landing.css';

import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import Lenis from 'lenis';
import { LazyMotion, MotionConfig, domAnimation } from 'motion/react';
import { ViewTransition, useEffect, useRef, useSyncExternalStore } from 'react';
import { Outlet, useLocation, useMatches } from 'react-router';
import { getAlternateRoutes, getCopy } from '../content/i18n.js';
import { getServiceTheme, themeVars } from '../content/serviceThemes.js';
import { buildSeoMeta, syncClientSeo } from '../seo/meta.js';
import FloatingActions from './FloatingActions.jsx';
import Footer from './Footer.jsx';
import Header from './Header.jsx';
import ScrollProgress from './ScrollProgress.jsx';

const emptySubscribe = () => () => {};

export default function RouteLayout() {
  const matches = useMatches();
  const location = useLocation();
  const leaf = matches[matches.length - 1];
  const handle = leaf?.handle || { key: 'notFound', lang: 'pt', serviceId: null };
  const { key, lang, serviceId } = handle;
  const copy = getCopy(lang);
  // Todas as páginas abrem com banner escuro, excepto a 404: aí o cabeçalho é sólido.
  const hasDarkHero = key !== 'notFound';
  const alternate = getAlternateRoutes(key, serviceId);
  const lenisRef = useRef(null);
  const telemetryReady = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  useEffect(() => {
    const meta = buildSeoMeta({ key, lang, serviceId });
    syncClientSeo(meta);
  }, [key, lang, serviceId]);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!location.hash && typeof window !== 'undefined') {
      // Com o Lenis activo, o topo tem de ser pedido ao Lenis; senão ele repõe a posição antiga.
      if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true, force: true });
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [location.pathname, location.hash]);

  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation} strict>
        <div
          className={`app-shell${serviceId ? ' has-theme' : ''}`}
          style={
            serviceId
              ? {
                  ...themeVars(serviceId),
                  '--header-solid': getServiceTheme(serviceId).deep,
                  '--progress-color': getServiceTheme(serviceId).accent,
                }
              : undefined
          }
        >
          <ScrollProgress />
          <a href="#main-content" className="skip-link">
            {copy.skipLink}
          </a>
          <Header copy={copy} lang={lang} alternate={alternate} solid={!hasDarkHero} />

          <ViewTransition>
            <main id="main-content" className={`app-main${hasDarkHero ? '' : ' has-solid-header'}`}>
              <Outlet context={{ lang, copy, handle }} />
            </main>
          </ViewTransition>

          <Footer copy={copy} lang={lang} />
          <FloatingActions copy={copy} />
          {telemetryReady && (
            <>
              <Analytics />
              <SpeedInsights />
            </>
          )}
        </div>
      </LazyMotion>
    </MotionConfig>
  );
}
