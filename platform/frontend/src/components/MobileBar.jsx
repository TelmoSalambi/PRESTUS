/**
 * src/components/MobileBar.jsx
 * Barra de vidro no fundo do ecrã (telemóvel): substitui o botão flutuante do WhatsApp,
 * que tapava texto. O .app-shell reserva espaço para ela no fim da página.
 */
import { NavLink } from 'react-router';
import { COMPANY, buildWhatsAppUrl } from '../content/company.js';
import { WhatsAppIcon } from './FloatingActions.jsx';

const GENERAL_PHONE = COMPANY.phones.find((phone) => phone.id === 'general');

const Icon = ({ children }) => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

const itemClass = ({ isActive }) => `mb-item${isActive ? ' is-active' : ''}`;

export default function MobileBar({ copy }) {
  return (
    <nav className="mb" aria-label={copy.mobileBar.label}>
      <NavLink to={copy.routes.home} end className={itemClass}>
        <Icon>
          <path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z" />
        </Icon>
        {copy.nav.home}
      </NavLink>
      <NavLink to={copy.routes.services} className={itemClass}>
        <Icon>
          <path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" />
        </Icon>
        {copy.nav.services}
      </NavLink>
      <a
        href={`tel:${GENERAL_PHONE.e164}`}
        className="mb-item"
        aria-label={`${copy.mobileBar.call}: ${GENERAL_PHONE.display}`}
      >
        <Icon>
          <path d="M6 3h3l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v3a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3z" />
        </Icon>
        {copy.mobileBar.call}
      </a>
      <a
        href={buildWhatsAppUrl(copy.whatsapp.defaultMessage)}
        target="_blank"
        rel="noopener noreferrer"
        className="mb-item mb-whatsapp"
      >
        <WhatsAppIcon />
        WhatsApp
      </a>
    </nav>
  );
}
