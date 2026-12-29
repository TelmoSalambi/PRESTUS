/**
 * src/content/en.js
 * Site copy in English. Same structure as pt.js.
 * Writing rules: short sentences, verifiable facts, sentence case.
 */
import { COMPANY } from './company.js';

export default {
  lang: 'en',
  locale: 'en_US',
  skipLink: 'Skip to content',
  backToTop: 'Back to top',

  routes: {
    home: '/en',
    company: '/en/company',
    services: '/en/services',
    procurement: '/en/public-procurement',
    contact: '/en/contact',
  },

  nav: {
    home: 'Home',
    company: 'Company',
    services: 'Services',
    procurement: 'Public procurement',
    contact: 'Contact',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    navDesktop: 'Main navigation',
    navMobile: 'Navigation',
    logoAlt: 'PRESTUS — Home',
    switchLangLabel: 'Language',
    cta: 'Request a proposal',
    areasMenu: 'Areas of work',
    allAreas: 'See all 10 areas',
  },

  seo: {
    siteName: 'PRESTUS',
    defaultTitle: 'PRESTUS | Construction, supervision and supply in Angola',
    defaultDescription:
      'Angolan company for civil construction, works supervision and supply. IRCOP Class 6 licences and registered State supplier (SNCP No. 671/2025).',
    pages: {
      home: {
        title: 'PRESTUS | Construction, supervision and supply in Angola',
        description:
          'We build, supervise and supply for the State and for companies in Angola. IRCOP Class 6 licences, State supplier SNCP No. 671/2025. Lubango and Luanda.',
      },
      company: {
        title: 'Company | PRESTUS',
        description:
          'PRESTUS was founded in 2022, with headquarters in Lubango and a branch in Luanda. Who we are, how we work and where we are.',
      },
      services: {
        title: 'Services | PRESTUS — 10 areas of work',
        description:
          'Civil construction, works supervision, healthcare, school meals, cleaning, IT, furniture, logistics, fisheries and general supply.',
      },
      procurement: {
        title: 'Public procurement and credentials | PRESTUS',
        description:
          'IRCOP Class 6 licences, SNCP registration No. 671/2025, tax ID and business codes. Everything a tender panel needs to check.',
      },
      contact: {
        title: 'Contact | PRESTUS — Lubango and Luanda',
        description:
          'Phones, WhatsApp, email and addresses of PRESTUS in Lubango (Huíla) and Luanda (Belas). Proposals answered within 24 to 48 business hours.',
      },
      notFound: {
        title: 'Page not found | PRESTUS',
        description: 'This page does not exist.',
      },
    },
  },

  home: {
    hero: {
      kicker: 'Trade and services · Angola',
      titleLine1: 'Commitment',
      titleLine2: 'and Delivery',
      subtitle: 'We build, supervise and supply for the State and for companies in Angola.',
      highlights: ['Works and supervision', 'Healthcare and IT', 'Supply to the State'],
      ctaPrimary: 'Request a proposal',
      phoneLabel: 'Call PRESTUS',
      imageAlt: 'Two PRESTUS team members wearing the company shirt',
    },
    trust: [
      { title: 'IRCOP Class 6 licence', text: 'Civil construction and public works' },
      { title: 'IRCOP Class 6 licence', text: 'Public works supervision' },
      { title: 'State supplier', text: 'SNCP registration no. 671/2025' },
      { title: 'Lubango and Luanda', text: 'Head office in Huíla, branch in Belas' },
    ],
    statement: {
      text: 'An Angolan company with Class 6 licences, State supplier registration and a team in Lubango and Luanda.',
      link: 'About the company',
    },
    about: {
      label: 'Who we are',
      title: 'An Angolan company, built to deliver.',
      paragraphs: [
        'PRESTUS — Comércio & Prestação de Serviços (SU), LDA was founded in Lubango in 2022 with a simple rule: do what the contract says, on time and with the paperwork in order.',
        'Today we build and supervise works, and supply hospital, IT, furniture, school meals and logistics to public institutions and private companies.',
      ],
      points: [
        'Legal qualifications any tender board can verify',
        'One company accountable for the whole contract',
        'Our own team in the South and Centre-North of the country',
      ],
      imageAlt: 'PRESTUS team at work',
      badge: 'Since 2022',
    },
    numbers: [
      { value: 'Class 6', label: 'IRCOP licences for construction and for works supervision' },
      { value: '750 M', label: 'kwanzas per project, the limit of our construction licence' },
      { value: '671', label: 'registration number with the National Public Procurement Service' },
      { value: '24–48 h', label: 'business hours to answer a proposal request' },
    ],
    areas: {
      label: 'Services',
      title: 'Ten areas. One accountable company.',
      text: 'Each area has its own page with what we do, the documents that qualify us and a direct contact.',
      viewAll: 'See all areas',
      featured: 'Core area',
      open: 'View area',
    },
    sectors: {
      label: 'Who we work for',
      title: 'Public and private clients, nationwide.',
      items: [
        {
          title: 'State administration',
          text: 'Ministries, provincial governments and municipal administrations: works, supervision and supplies through public tenders.',
        },
        {
          title: 'Healthcare',
          text: 'Hospitals and health centres: hospital supplies, consumables, equipment and facility maintenance.',
        },
        {
          title: 'Education',
          text: 'Schools and education departments: school meals, furniture, office supplies and classroom rehabilitation.',
        },
        {
          title: 'Private companies',
          text: 'Retail, industry and services: construction, cleaning, IT, networks and tailored logistics.',
        },
      ],
    },
    why: {
      label: 'Why PRESTUS',
      title: 'Six reasons to trust us with your next contract.',
      items: [
        {
          title: 'Verifiable credentials',
          text: 'IRCOP Class 6 licences and SNCP registration with public numbers you can confirm with the issuers.',
        },
        {
          title: 'One accountable party',
          text: 'From works to supplies, one contract, one point of contact and one company answerable for it all.',
        },
        {
          title: 'Fast response',
          text: 'Proposals within 24 to 48 business hours, with team, materials, schedule and price defined.',
        },
        {
          title: 'On the ground',
          text: 'Head office in Lubango and a branch in Luanda, so we reach any site or delivery quickly.',
        },
        {
          title: 'Paperwork in order',
          text: 'Tax and social security up to date, guarantees, certificates and invoicing as the law requires.',
        },
        {
          title: 'Clear pricing',
          text: 'Itemised proposals, with no surprise costs halfway through the contract.',
        },
      ],
    },
    procurement: {
      label: 'Public procurement',
      title: 'Ready to bid.',
      text: 'Licences, SNCP registration and tax status up to date. We send the full dossier for any tender.',
      cta: 'See credentials',
      dossierCta: 'Request the dossier',
      dossierMessage: 'Hello PRESTUS! I would like to receive the company dossier for a tender.',
      verify: 'Always confirm with the issuing bodies.',
    },
    presence: {
      label: 'Where we are',
      title: 'In the South and Centre-North of Angola.',
      text: 'Two bases to respond quickly, from Huíla to Luanda.',
      hq: 'Head office · Lubango, Huíla',
      branch: 'Branch · Luanda',
      operational: 'Operational head office',
      commercial: 'Commercial office',
      address: 'Address',
      map: 'View on map',
      mapLabel: 'Map of Angola with the PRESTUS bases in Luanda and Lubango',
    },
    faq: {
      label: 'FAQ',
      title: 'What we are asked most.',
      more: 'See all questions',
    },
  },

  process: {
    label: 'How we work',
    title: 'From request to delivery, in four steps.',
    steps: [
      {
        step: '01',
        title: 'We read the request',
        text: 'We review the specifications, quantities, deadlines and legal requirements.',
      },
      {
        step: '02',
        title: 'We send the proposal',
        text: 'Within 24 to 48 business hours, with team, materials, timeline and price.',
      },
      {
        step: '03',
        title: 'We execute and control',
        text: 'On-site or delivery follow-up, testing, safety and progress reports.',
      },
      {
        step: '04',
        title: 'We hand over with paperwork',
        text: 'Acceptance of the works or supply, warranties, certificates and tax documents.',
      },
    ],
  },

  cta: {
    title: 'Do you have a project, a tender or an order?',
    text: 'Send us the requirements or the specifications. We reply within 24 to 48 business hours.',
    whatsappCta: 'Chat on WhatsApp',
    emailCta: 'Send an email',
    portfolioCta: 'Portfolio (PDF)',
  },

  companyPage: {
    label: 'Company',
    title: 'An Angolan company built to deliver.',
    intro:
      'PRESTUS — Comércio & Prestação de Serviços (SU), LDA was incorporated on 30 September 2022. We work for public institutions and private companies, from Lubango to Luanda.',
    storyTitle: 'Who we are',
    story: [
      'We started in Lubango with a simple idea: do what the contract says, on time, with the paperwork in order.',
      'Today we hold Class 6 licences to build and to supervise works, we are a registered State supplier, and we supply hospital equipment, IT, furniture, school meals and logistics.',
    ],
    factsTitle: 'Company details',
    facts: [
      { label: 'Legal name', value: COMPANY.legalName },
      { label: 'Incorporated', value: '30 September 2022' },
      { label: 'Management', value: COMPANY.manager },
      { label: 'Tax ID (NIF)', value: COMPANY.nif },
      { label: 'Size', value: 'Certified small enterprise (MPME)' },
    ],
    principlesTitle: 'What guides us',
    principles: [
      {
        title: 'Mission',
        text: 'Serve the State and companies with sound work, clear prices and respect for Angolan law.',
      },
      {
        title: 'Vision',
        text: 'Be the company a tender panel or a private client picks because they know it will deliver.',
      },
      {
        title: 'Values',
        text: 'Integrity, meeting deadlines, safety at work and responsibility towards communities.',
      },
    ],
    presenceTitle: 'Where we are',
    presenceText:
      'Headquarters in the South and a branch in the Centre-North, so we reach any site quickly.',
  },

  servicesPage: {
    label: 'Services',
    title: 'Ten areas of work.',
    subtitle:
      'From construction to supply, each area has the documents that qualify it and a person in charge. Pick one to see the details.',
    licensingTitle: 'Qualification',
    landing: {
      areaOf: 'Area',
      proofLabel: 'Licences and capacity',
      frameworkEyebrow: 'Scope',
      frameworkTitle: 'What this area covers',
      scopeEyebrow: 'Services',
      scopeTitle: 'What we do',
      processEyebrow: 'How we work',
      processTitle: 'From request to delivery, in four steps.',
      needsEyebrow: 'Getting started',
      needsTitle: 'What we need from you',
      needsText:
        'With these we prepare a concrete proposal. If you do not have them all yet, talk to us anyway.',
      faqEyebrow: 'Questions',
      faqTitle: 'Questions about this area',
      finalEyebrow: 'Request a proposal',
      finalText:
        'Send us the requirements or the specifications. We reply within 24 to 48 business hours.',
      prev: 'Previous area',
      next: 'Next area',
      allAreas: 'All areas',
    },
  },

  procurementPage: {
    label: 'Public procurement',
    title: 'Qualified to contract with the State.',
    subtitle:
      'The registrations, licences and tax status a tender panel needs to verify. We only ask one thing: always confirm with the issuing bodies.',
    licencesTitle: 'Licences and registrations',
    licences: [
      {
        title: 'Civil construction and public works',
        number: `No. ${COMPANY.licenses.construction.code}`,
        detail: 'IRCOP · Class 6 · up to 750,000,000.00 AKZ',
        validity: 'Valid until Jan 2029',
        text: 'Buildings, roads, bridges, electrical and plumbing installations.',
      },
      {
        title: 'Public works supervision',
        number: `No. ${COMPANY.licenses.supervision.code}`,
        detail: 'IRCOP · Class 6 · up to 250,000,000.00 AKZ',
        validity: 'Valid until Feb 2027',
        text: 'Technical supervision and quality control of buildings and roads.',
      },
      {
        title: 'State supplier',
        number: `No. ${COMPANY.licenses.sncp.code}`,
        detail: 'National Public Procurement Service · Ministry of Finance',
        validity: 'Active registration',
        text: 'Open, restricted and negotiated procedures across the country.',
      },
      {
        title: 'Business activities',
        number: 'CAE 82900 and 46493',
        detail: 'Business support services · wholesale of pharmaceutical products',
        validity: 'Licensed',
        text: 'Services and distribution of pharmaceutical and hospital supplies.',
      },
    ],
    complianceTitle: 'Tax and social security status',
    compliance: [
      { title: 'AGT', text: 'Tax obligations settled.' },
      { title: 'INSS', text: 'Social security contributions up to date.' },
      { title: `NIF ${COMPANY.nif}`, text: 'Certified small enterprise (MPME).' },
    ],
    dossierTitle: 'Need the dossier for a tender?',
    dossierText:
      'We send copies of all the documents above, ready to attach to your file. Or download the company portfolio now.',
  },

  contactPage: {
    label: 'Contact',
    title: 'Talk to us.',
    subtitle: 'WhatsApp is the fastest. For formal requests and tender documents, use email.',
    phonesTitle: 'Phones',
    emailTitle: 'Email',
    officesTitle: 'Addresses',
    operationalLabel: 'Operational headquarters',
    commercialLabel: 'Commercial office',
    branchTitle: 'Luanda branch',
    hqTitle: 'Lubango, Huíla',
    whatsappCta: 'Open WhatsApp',
    emailCta: 'Write an email',
    emailSubject: 'Proposal request — PRESTUS',
    emailBody:
      'Hello,\n\nI would like to request a proposal for:\n- Area or project:\n- Organisation or company:\n- Location:\n- Target timeline:\n\nKind regards,',
    mapCaption: 'Lubango, Huíla — Angola',
    mapOpen: 'View on map',
    faqTitle: 'Questions',
    faq: [
      {
        q: 'Up to what value can PRESTUS carry out a project?',
        a: 'Our civil construction and public works licence is Class 6 (No. 1637/CCOP/IRCOP/SC/2026), issued by IRCOP. It allows projects up to 750,000,000.00 AKZ.',
      },
      {
        q: 'Can PRESTUS bid in public tenders?',
        a: 'Yes. We are registered with the National Public Procurement Service under No. 671/SNCP/2025 and can bid for works, supervision and supply for direct and indirect State administration.',
      },
      {
        q: 'Do you supervise works built by other companies?',
        a: 'Yes. We hold a Class 6 supervision licence (No. 99/FO/IRCOP/SC/2024) for buildings and roads up to 250,000,000.00 AKZ. We issue reports and check compliance with the specifications.',
      },
      {
        q: 'How long does a proposal take?',
        a: 'We reply within 24 to 48 business hours after receiving the requirements or specifications. If a site visit is needed, we tell you at first contact.',
      },
      {
        q: 'Where are your offices?',
        a: 'Our operational headquarters are in Bairro Dr. António Agostinho Neto, Lubango (Huíla), and the commercial office is on Rua Deolinda Rodrigues, Napoleão Building. In Luanda, the branch is at Gabela Building, Kifica — Belas.',
      },
    ],
  },

  notFoundPage: {
    code: '404',
    title: 'This page does not exist.',
    text: 'The address may be wrong or the page has moved.',
    ctaHome: 'Go to home',
    ctaServices: 'See services',
    areasTitle: 'Most requested areas',
  },

  footer: {
    description: 'Construction, supervision and supply in Angola since 2022.',
    navTitle: 'Site',
    areasTitle: 'Areas',
    contactTitle: 'Contact',
    downloadPortfolio: 'Portfolio (PDF)',
    copyright: 'PRESTUS — Comércio & Prestação de Serviços (SU), LDA.',
    tagline: 'Commitment and Delivery',
  },

  proposalForm: {
    title: 'Request your proposal in three steps.',
    text: 'Tell us what you need. At the end, the message opens ready to send in your WhatsApp or email.',
    steps: ['Area', 'Request', 'Send'],
    titles: ['Which area can we help with?', 'What do you need?', 'Check and send'],
    area: 'Area',
    need: 'Description',
    place: 'Location',
    deadline: 'Target date',
    entity: 'Organisation or company',
    optional: '(optional)',
    hint: 'If you already have it, include:',
    error: 'Write in a few words what you need.',
    back: 'Back',
    next: 'Continue',
    whatsapp: 'Send on WhatsApp',
    email: 'Send by email',
    note: 'This site does not store these details. The message is only sent when you send it.',
    greeting: 'Hello PRESTUS! I would like to request a proposal.',
  },
  copyButton: { copy: 'Copy', copied: 'Copied' },
  mobileBar: { label: 'Shortcuts', call: 'Call' },
  whatsapp: {
    ariaLabel: 'Chat with PRESTUS on WhatsApp',
    defaultMessage: 'Hello PRESTUS! I would like to request a proposal.',
    serviceMessage: (serviceTitle) =>
      `Hello PRESTUS! I would like to request a proposal for ${serviceTitle}.`,
  },

  email: {
    serviceSubject: (serviceTitle) => `Proposal request: ${serviceTitle} — PRESTUS`,
    serviceBody: (serviceTitle) =>
      `Hello,\n\nI would like to request a proposal for ${serviceTitle}.\n\nOrganisation or company:\nLocation:\nDescription or specifications attached:\n\nKind regards,`,
  },
};
