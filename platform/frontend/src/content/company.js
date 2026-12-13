/**
 * src/content/company.js
 * Fonte única de dados institucionais, contactos, endereços e credenciais legais da PRESTUS.
 */

export const SITE_URL = 'https://www.prestus.ao';
export const PORTFOLIO_FILE = '/PRESTUS_Portfolio_2026.pdf';

export const COMPANY = {
  legalName: 'PRESTUS — Comércio & Prestação de Serviços (SU), LDA',
  shortName: 'PRESTUS',
  foundedAt: '2022-09-30',
  manager: 'Manuel Lutamba Tchiveio Tchimbanda',
  nif: '5001180177',
  niss: '005721693',
  email: 'prestuslda1@gmail.com',
  whatsappNumber: '244923677253',
  phones: [
    {
      id: 'whatsapp',
      display: '+244 923 677 253',
      e164: '+244923677253',
      isWhatsApp: true,
      labelPt: 'Escritório / WhatsApp',
      labelEn: 'Office / WhatsApp',
    },
    {
      id: 'general',
      display: '+244 926 903 666',
      e164: '+244926903666',
      isWhatsApp: false,
      labelPt: 'Geral',
      labelEn: 'General',
    },
    {
      id: 'support',
      display: '+244 923 007 543',
      e164: '+244923007543',
      isWhatsApp: false,
      labelPt: 'Suporte',
      labelEn: 'Support',
    },
  ],
  offices: {
    lubango: {
      id: 'lubango',
      city: 'Lubango',
      province: 'Huíla',
      country: 'AO',
      coordinates: { lat: -14.92111, lng: 13.48779 },
      operationalAddressPt:
        'Bairro Dr. António Agostinho Neto (próximo ao Tribunal Militar e Ponte da Swapo), Lubango, Huíla',
      operationalAddressEn:
        'Bairro Dr. António Agostinho Neto (near the Military Court and Swapo Bridge), Lubango, Huíla',
      commercialAddressPt:
        'Rua Deolinda Rodrigues, Prédio do Napoleão, 3.º andar, Apt. 8 — Lubango, Huíla',
      commercialAddressEn:
        'Rua Deolinda Rodrigues, Napoleão Building, 3rd floor, Apt. 8 — Lubango, Huíla',
      shortPt: 'Sede Operacional: Bairro Dr. António Agostinho Neto, Lubango',
      shortEn: 'Operational HQ: Bairro Dr. António Agostinho Neto, Lubango',
    },
    luanda: {
      id: 'luanda',
      city: 'Luanda',
      province: 'Luanda',
      country: 'AO',
      addressPt: 'Rua V, Edifício Gabela, Kifica — Belas, Luanda',
      addressEn: 'Rua V, Edifício Gabela, Kifica — Belas, Luanda',
      shortPt: 'Sucursal: Edifício Gabela, Kifica — Belas, Luanda',
      shortEn: 'Branch: Gabela Building, Kifica — Belas, Luanda',
    },
  },
  licenses: {
    construction: {
      code: '1637/CCOP/IRCOP/SC/2026',
      classLevel: 6,
      issuer: 'IRCOP',
      capAkz: '750.000.000,00 AKZ',
      capShort: '750M AKZ',
      validUntilPt: 'Jan/2029',
      validUntilEn: 'Jan/2029',
    },
    supervision: {
      code: '99/FO/IRCOP/SC/2024',
      classLevel: 6,
      issuer: 'IRCOP',
      capAkz: '250.000.000,00 AKZ',
      capShort: '250M AKZ',
      validUntilPt: 'Fev/2027',
      validUntilEn: 'Feb/2027',
    },
    sncp: {
      code: '671/SNCP/2025',
      issuer: 'SNCP — Ministério das Finanças',
    },
    commercial: {
      caes: ['82900', '46493'],
    },
  },
  socialLinks: [],
};

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(subject, body) {
  const params = new URLSearchParams({ subject, body });
  return `mailto:${COMPANY.email}?${params.toString().replace(/\+/g, '%20')}`;
}
