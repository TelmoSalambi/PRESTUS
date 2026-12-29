/**
 * src/components/NextArea.jsx
 * Passagem para a área seguinte: a fotografia dela cresce até às margens ao descer a página.
 */
import { m, useMotionTemplate, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { Link } from 'react-router';
import { getRoutePath } from '../content/i18n.js';
import { getServiceTheme } from '../content/serviceThemes.js';
import Picture from './Picture.jsx';

export default function NextArea({ service, lang, label }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  const side = useTransform(scrollYProgress, [0, 0.9], [reduce ? 0 : 14, 0]);
  const top = useTransform(scrollYProgress, [0, 0.9], [reduce ? 0 : 18, 0]);
  const round = useTransform(scrollYProgress, [0, 0.9], [reduce ? 0 : 40, 0]);
  const clipPath = useMotionTemplate`inset(${top}% ${side}% 0% ${side}% round ${round}px ${round}px 0px 0px)`;
  const theme = getServiceTheme(service.id);

  return (
    <Link
      ref={ref}
      to={getRoutePath('serviceDetail', lang, service.id)}
      className="na"
      rel="next"
      style={{ '--n-deep': theme.deep, '--n-accent': theme.accent }}
    >
      <m.span className="na-frame" style={{ clipPath }}>
        <Picture slug={service.image} alt="" sizes="100vw" className="na-photo" />
        <span className="container na-text">
          <span className="na-label">{label}</span>
          <span className="na-title">{service[lang].title}</span>
          <span className="na-sub">{service[lang].headline}</span>
          <span className="na-go" aria-hidden="true">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
              <path
                d="M5 12h14M13 6l6 6-6 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </span>
      </m.span>
    </Link>
  );
}
