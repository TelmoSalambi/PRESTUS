/**
 * src/components/AreaIndex.jsx
 * Índice das 10 áreas: uma linha por área, numerada e com a fotografia. Ao passar o rato (ou com foco),
 * a linha enche-se com a cor da área — é a porta de entrada para cada landing page.
 */
import { Link } from 'react-router';
import { getRoutePath } from '../content/i18n.js';
import { getServiceTheme } from '../content/serviceThemes.js';
import { SERVICES } from '../content/services.js';
import Picture from './Picture.jsx';
import Reveal from './Reveal.jsx';

const pad = (n) => String(n).padStart(2, '0');

export default function AreaIndex({ lang, showHeadline = true }) {
  return (
    <ol className="ai">
      {SERVICES.map((service, i) => {
        const t = getServiceTheme(service.id);
        const s = service[lang];
        return (
          <Reveal as="li" key={service.id} delay={Math.min(i, 5) * 0.04} y={16}>
            <Link
              to={getRoutePath('serviceDetail', lang, service.id)}
              className="ai-row"
              style={{ '--a-deep': t.deep, '--a-accent': t.accent, '--a-ink': t.ink }}
            >
              <span className="ai-num">{pad(i + 1)}</span>
              <span className="ai-text">
                <span className="ai-title">{s.title}</span>
                {showHeadline && <span className="ai-sub">{s.headline}</span>}
              </span>
              <Picture slug={service.image} alt="" sizes="200px" className="ai-photo" />
              <svg
                className="ai-arrow"
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M5 12h14M13 6l6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </Reveal>
        );
      })}
    </ol>
  );
}
