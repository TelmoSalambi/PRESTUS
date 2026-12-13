import { COMPANY, buildWhatsAppUrl } from '../content/company.js';

export default function Topbar({ copy }) {
  return (
    <div className="topbar">
      <div className="container topbar-inner">
        <div className="topbar-meta">
          <span className="topbar-badge">
            <span className="topbar-dot" aria-hidden="true" />
            <span>{copy.topbar.badge}</span>
          </span>
          <span className="mono">{copy.topbar.nif}</span>
          <span>{copy.topbar.location}</span>
        </div>

        <div className="topbar-contacts">
          <a
            href={buildWhatsAppUrl(copy.whatsapp.defaultMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="topbar-link mono"
          >
            {COMPANY.phones[0].display}
          </a>
          <a href={`mailto:${COMPANY.email}`} className="topbar-link">
            {COMPANY.email}
          </a>
        </div>
      </div>
    </div>
  );
}
