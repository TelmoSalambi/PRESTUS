/**
 * src/content/en.js
 * Institutional copy and UI strings in English.
 */
import { COMPANY } from './company.js';

export default {
  lang: 'en',
  locale: 'en_US',
  skipLink: 'Skip to main content',
  backToTop: 'Back to top',

  routes: {
    home: '/en',
    company: '/en/company',
    services: '/en/services',
    methodology: '/en/methodology',
    procurement: '/en/public-procurement',
    credentials: '/en/credentials',
    faq: '/en/faq',
    contact: '/en/contact',
  },

  nav: {
    home: 'Home',
    company: 'Company',
    services: 'Services',
    procurement: 'Public Procurement',
    credentials: 'Credentials',
    contact: 'Contact',
    methodology: 'Methodology',
    faq: 'FAQ',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
    navDesktop: 'Main navigation',
    navMobile: 'Mobile navigation',
    logoAlt: 'PRESTUS — Home',
    switchLangLabel: 'Mudar idioma para Português',
    cta: 'Request Proposal',
  },

  topbar: {
    badge: `State Certified Supplier — SNCP No. ${COMPANY.licenses.sncp.code}`,
    nif: `Tax ID: ${COMPANY.nif}`,
    location: 'Lubango (HQ) · Luanda (Branch)',
  },

  seo: {
    siteName: 'PRESTUS',
    defaultTitle: 'PRESTUS | Construction, Supervision, Healthcare & Supply in Angola',
    defaultDescription:
      'PRESTUS — Trade & Service Provision (SU), LDA. State Certified Supplier (SNCP No. 671/2025) and IRCOP Class 6 Licenses in Civil Construction and Works Supervision in Angola.',
    pages: {
      home: {
        title: 'PRESTUS | Construction, Supervision, Healthcare & Services in Angola',
        description:
          'Corporate and public-sector solutions in Civil Construction (up to 750M AKZ), Works Supervision, Healthcare, IT, Logistics and Supply in Angola.',
      },
      company: {
        title: 'Company | PRESTUS — Profile, Mission & Presence in Angola',
        description:
          'Discover PRESTUS (SU), LDA: founded in 2022, operational headquarters in Huíla and branch in Luanda, built on technical rigor and legal compliance.',
      },
      services: {
        title: 'Areas of Expertise | PRESTUS — 10 Licensed Verticals',
        description:
          'Civil Construction, Works Supervision, Hospital Supplies, School Catering, Cleaning, IT Networks, Office Furniture, Logistics, Fisheries and General Supply.',
      },
      methodology: {
        title: 'Methodology & Technical Rigor | PRESTUS',
        description:
          'How PRESTUS plans, supervises and delivers construction contracts and corporate supplies with quality control and regulatory compliance.',
      },
      procurement: {
        title: 'Public Procurement | PRESTUS — SNCP Certified State Supplier',
        description:
          'Full eligibility for public tenders in Angola: SNCP No. 671/2025, IRCOP Class 6 Licenses, AGT and INSS compliance.',
      },
      credentials: {
        title: 'Credentials & Licenses | PRESTUS',
        description:
          'Inspect PRESTUS IRCOP licenses, SNCP registration, commercial CAEs, Tax ID, NISS and download the official Corporate Portfolio PDF.',
      },
      faq: {
        title: 'Frequently Asked Questions | PRESTUS',
        description:
          'Institutional answers on license limits, public tenders, technical supervision, quotation lead times and geographic presence.',
      },
      contact: {
        title: 'Contact | PRESTUS — Lubango & Luanda',
        description:
          'Reach the PRESTUS commercial team via WhatsApp, phone or formal email. Headquarters in Huíla (Lubango) and branch in Luanda (Belas).',
      },
      notFound: {
        title: 'Page not found | PRESTUS',
        description: 'The requested page could not be found on the PRESTUS institutional website.',
      },
    },
  },

  home: {
    hero: {
      kicker: 'PRESTUS — TRADE & SERVICE PROVISION (SU), LDA',
      titleLine1: 'Commitment and Delivery',
      titleLine2: 'Across Every Project',
      subtitle:
        'Engineering, technical supervision, healthcare, technology and strategic procurement for Angola’s public and private sectors, backed by verifiable legal compliance.',
      ctaPrimary: 'Chat on WhatsApp',
      ctaEmail: 'Send Formal Email',
      ctaExplore: 'Explore Areas of Expertise',
      authorityPanelTitle: 'Verifiable Legal Capacity',
      authorityItems: [
        {
          code: 'IRCOP 1637/CCOP/2026',
          label: 'Civil Construction · Class 6',
          value: 'Up to 750M AKZ',
        },
        {
          code: 'IRCOP 99/FO/2024',
          label: 'Works Supervision · Class 6',
          value: 'Up to 250M AKZ',
        },
        {
          code: 'SNCP No. 671/2025',
          label: 'State Certified Supplier',
          value: 'Ministry of Finance',
        },
        {
          code: `Tax ID ${COMPANY.nif}`,
          label: 'Tax & Social Compliance',
          value: 'AGT & INSS Regularized',
        },
      ],
    },
    trustStrip: [
      { value: 'Class 6', label: 'Construction & Supervision Licenses (IRCOP)' },
      { value: 'SNCP 671', label: 'Official Angolan State Supplier' },
      { value: '10 Areas', label: 'Engineering, Healthcare & Supply Verticals' },
      { value: 'Huíla & Luanda', label: 'HQ in Lubango & Branch in Belas' },
    ],
    companyPreview: {
      label: 'Institutional Profile',
      title: 'An Angolan company structured for rigorous execution',
      text: 'Founded on September 30, 2022 and managed by Manuel Lutamba Tchiveio Tchimbanda, PRESTUS combines operational discipline, legal regularity and logistics coverage across Southern and Central-Northern Angola.',
      highlights: [
        'Class 6 Civil Construction License from IRCOP (up to 750M AKZ)',
        'Active registration with the National Public Procurement Service (SNCP)',
        'Up-to-date social security (INSS) and tax compliance (AGT)',
      ],
      cta: 'About the Company',
      imgAlt: 'PRESTUS team and strategic planning',
    },
    servicesPreview: {
      label: 'Areas of Expertise',
      title: 'Ten licensed verticals built for demanding projects',
      subtitle:
        'We structure our operations into three strategic pillars, each with dedicated technical specifications and direct quotation channels.',
      viewService: 'View technical datasheet',
      viewAll: 'Explore all 10 areas',
    },
    procurementBanner: {
      label: 'Public Tenders & B2B',
      title: 'Prepared for strict tender specifications',
      text: 'We provide a complete compliance dossier (IRCOP licenses, SNCP certificate, AGT and INSS clearances) for public procurement awards and private vendor onboarding.',
      ctaPrimary: 'View Public Eligibility',
      ctaSecondary: 'Inspect Credentials',
    },
    ctaBand: {
      label: 'Proposals & Partnerships',
      title: 'Need a technical proposal or corporate quotation?',
      text: 'Our commercial team responds within 24 to 48 business hours upon receiving your technical requirements or tender specifications.',
      whatsappCta: 'Chat on WhatsApp',
      emailCta: 'Request via Formal Email',
      portfolioCta: 'Download Portfolio PDF',
    },
  },

  companyPage: {
    label: 'Who We Are',
    title: 'Institutional strength, legal compliance and execution capacity',
    intro:
      'PRESTUS — Trade & Service Provision (SU), LDA was founded on September 30, 2022 to serve public institutions and private enterprises in Angola with technical rigor and documentary transparency.',
    factsTitle: 'Legal Profile & Management',
    facts: [
      { label: 'Legal Name', value: 'PRESTUS — Comércio & Prestação de Serviços (SU), LDA' },
      { label: 'Incorporation Date', value: 'September 30, 2022' },
      { label: 'Managing Director', value: COMPANY.manager },
      { label: 'Tax ID (NIF)', value: COMPANY.nif },
      { label: 'Social Security (NISS)', value: COMPANY.niss },
      { label: 'MSME Status', value: 'Certified Small Enterprise (MPME)' },
    ],
    valuesLabel: 'Institutional Pillars',
    valuesTitle: 'The principles behind every contract',
    values: [
      {
        number: '01',
        title: 'Mission',
        text: 'To provide services and deliver solutions of excellence to the public and private sectors, with technical rigor, transparency and full compliance with Angolan legislation.',
      },
      {
        number: '02',
        title: 'Vision',
        text: 'To be recognized as a strategic partner of reference in Angola, leading through operational quality, institutional credibility and impact on national development.',
      },
      {
        number: '03',
        title: 'Values',
        text: 'Integrity, commitment to deadlines, social responsibility, continuous improvement and respect for technical and regulatory standards in every project we deliver.',
      },
    ],
    presenceTitle: 'Geographic Presence in Angola',
    presenceSubtitle: 'Dedicated offices in the South and Central-North for agile execution.',
  },

  servicesPage: {
    label: 'Operational Portfolio',
    title: 'Licensed Areas of Expertise',
    subtitle:
      'Each service features a dedicated technical page detailing operational scope, regulatory framework and direct quotation channels.',
    filterAll: 'All Areas (10)',
    openDetail: 'Open technical sheet',
    backToList: 'Back to Areas of Expertise',
    deliverablesTitle: 'Core Scope & Deliverables',
    licensingTitle: 'Regulatory Framework & Capacity',
    relatedTitle: 'Related Areas of Expertise',
    landing: {
      areaOf: 'Area',
      proofLabel: 'Licensing and capacity',
      frameworkEyebrow: 'Framework',
      frameworkTitle: 'What this area covers',
      scopeEyebrow: 'Scope',
      scopeTitle: 'What we do',
      processEyebrow: 'How we work',
      processTitle: 'Four steps, from request to delivery',
      processLink: 'See the full methodology',
      needsEyebrow: 'To get started',
      needsTitle: 'What we need from you',
      needsText:
        'With these details we prepare a concrete proposal. If you do not have them all yet, contact us anyway: we will help you define them.',
      faqEyebrow: 'Frequently asked questions',
      faqTitle: 'Questions about this area',
      finalEyebrow: 'Request a proposal',
      finalText:
        'Send your requirements or tender specifications. We reply within 24 to 48 business hours.',
      prev: 'Previous area',
      next: 'Next area',
      allAreas: 'All areas',
    },
  },

  methodologyPage: {
    label: 'Operational Methodology',
    title: 'Technical rigor from tender review to final handover',
    subtitle:
      'We follow a structured cycle of planning, documentary control and site/delivery verification to mitigate schedule, cost and compliance risks.',
    steps: [
      {
        step: '01',
        title: 'Scope & Tender Specification Review',
        text: 'Detailed analysis of technical requirements, bills of quantities, regulatory obligations and schedules set by the client or contracting authority.',
      },
      {
        step: '02',
        title: 'Technical Proposal & Logistics Planning',
        text: 'Preparation of a transparent quotation within 24 to 48 business hours, assigning teams, certified materials and supply-chain routes.',
      },
      {
        step: '03',
        title: 'Controlled Execution & Quality Supervision',
        text: 'Continuous site or delivery monitoring, material testing, workplace safety enforcement, periodic progress reporting and measurement validation.',
      },
      {
        step: '04',
        title: 'Formal Handover & Documentary Closure',
        text: 'Provisional and final acceptance, delivery of warranties, technical certificates and complete tax documentation for contract closure.',
      },
    ],
  },

  procurementPage: {
    label: 'Public Procurement',
    title: 'Full eligibility for Angolan State Tenders',
    subtitle:
      'PRESTUS maintains the regulatory, tax and technical registrations required to participate in open, restricted or negotiated public procurement across Direct and Indirect State Administration.',
    blocks: [
      {
        code: 'SNCP No. 671/SNCP/2025',
        title: 'National Public Procurement Service Registry',
        text: 'Official certification issued by the Ministry of Finance confirming PRESTUS eligibility to contract with Angolan public entities.',
      },
      {
        code: 'IRCOP CLASS 6',
        title: 'Works Execution & Supervision Capacity',
        text: 'Civil Construction License up to 750,000,000.00 AKZ and Public Works Supervision License up to 250,000,000.00 AKZ.',
      },
      {
        code: 'AGT & INSS',
        title: 'Tax & Social Security Regularity',
        text: 'Active Tax Compliance Certificate with AGT and regularized contributory status with the National Social Security Institute (NISS 005721693).',
      },
      {
        code: '24H – 48H BUSINESS',
        title: 'Responsive Tender & RFQ Turnaround',
        text: 'Dedicated team for tender documentation review, technical site visits and timely submission of technical and financial bids.',
      },
    ],
    ctaTitle: 'Need our compliance dossier for a tender?',
    ctaText: 'Request our qualification documents or download the official Corporate Portfolio.',
  },

  credentialsPage: {
    label: 'Credentials & Licenses',
    title: 'Certificates, Licenses & Legal Standing',
    subtitle:
      'Verifiable documentation supporting PRESTUS operations across Angola’s public and private sectors.',
    items: [
      {
        title: 'Civil Construction & Public Works License',
        code: `No. ${COMPANY.licenses.construction.code}`,
        meta: 'Class 6 · IRCOP · Up to 750,000,000.00 AKZ · Valid until Jan/2029',
        text: 'Qualification for executing buildings, bridges, roads and electrical/hydraulic installations.',
      },
      {
        title: 'Public Works Supervision License',
        code: `No. ${COMPANY.licenses.supervision.code}`,
        meta: 'Class 6 · IRCOP · Up to 250,000,000.00 AKZ · Valid until Feb/2027',
        text: 'Authorization for technical supervision, quality auditing and oversight of buildings, monuments and public roads.',
      },
      {
        title: 'State Certified Supplier Certificate',
        code: `No. ${COMPANY.licenses.sncp.code}`,
        meta: 'SNCP — Ministry of Finance',
        text: 'Official certification enabling participation in public tenders and government contracts nationwide.',
      },
      {
        title: 'Commercial Licenses (CAE)',
        code: 'CAE 82900 & 46493',
        meta: 'Support Services & Wholesale Pharmaceutical Trade',
        text: 'Mercantile licensing for corporate support services and wholesale distribution of pharmaceutical and hospital goods.',
      },
      {
        title: 'Tax & Social Security Compliance',
        code: `Tax ID ${COMPANY.nif} · NISS ${COMPANY.niss}`,
        meta: 'AGT & INSS Regularized · MSME Certificate',
        text: 'Regularized social security standing with INSS and active tax compliance certification issued by AGT.',
      },
    ],
    download: {
      title: 'Official Corporate Portfolio (PDF)',
      text: 'Download the institutional presentation document featuring PRESTUS full service portfolio, licenses and commercial registry.',
      button: 'Download Portfolio PDF',
    },
  },

  faqPage: {
    label: 'Institutional Clarifications',
    title: 'Frequently Asked Questions',
    subtitle:
      'Direct answers regarding license caps, public tenders, technical supervision, quotation lead times and geographic presence.',
    items: [
      {
        q: 'What is the value limit and capacity of PRESTUS Construction Licenses?',
        a: 'PRESTUS holds a Class 6 Civil Construction and Public Works License (No. 1637/CCOP/IRCOP/SC/2026), issued by IRCOP, enabling us to legally execute contracts valued up to 750,000,000.00 AKZ (Seven Hundred and Fifty Million Kwanzas).',
      },
      {
        q: 'Is PRESTUS eligible for Angolan State Public Tenders?',
        a: 'Yes. We are an official certified State supplier registered with SNCP (National Public Procurement Service) under No. 671/SNCP/2025, eligible to bid on works, supervision and supply of goods and services for State Direct and Indirect Administration bodies.',
      },
      {
        q: 'How does the Technical Supervision of Public Works work?',
        a: 'We hold a Class 6 Supervision License (No. 99/FO/IRCOP/SC/2024), authorizing technical quality auditing and control in buildings, bridges and roads up to 250,000,000.00 AKZ. Our team issues expert reports and ensures strict compliance with tender specifications.',
      },
      {
        q: 'What is the average response time for Technical Proposals and Corporate Quotations?',
        a: 'Our commercial and technical team responds to corporate proposal requests within 24 to 48 business hours after receiving detailed requirements or tender specifications.',
      },
      {
        q: 'How is PRESTUS geographic presence structured in Angola?',
        a: 'We operate our Operational Headquarters in Huíla Province (Bairro Dr. António Agostinho Neto, Lubango), a commercial office on Rua Deolinda Rodrigues (Napoleão Building), and an Operational Branch in Luanda Province (Edifício Gabela, Kifica — Belas), ensuring efficient South and Central-North coverage.',
      },
    ],
  },

  contactPage: {
    label: 'Institutional Channels',
    title: 'Speak with Our Commercial Team',
    subtitle:
      'Reach us directly on WhatsApp for immediate coordination or by email for formal RFQs and tender documentation.',
    hqTitle: 'Headquarters — Lubango, Huíla Province',
    operationalLabel: 'Operational HQ',
    commercialLabel: 'Commercial Address',
    branchTitle: 'Branch Office — Luanda',
    phonesTitle: 'Phone & WhatsApp',
    emailTitle: 'Email',
    nifTitle: 'Tax ID & Registry',
    whatsappCta: 'Start WhatsApp Conversation',
    emailCta: 'Send Formal Email Request',
    emailSubject: 'Proposal / Institutional Inquiry — PRESTUS',
    emailBody:
      'Dear PRESTUS Team,\n\nWe would like to request a proposal / clarification regarding:\n- Area or Project:\n- Organization / Company:\n- Target timeline:\n\nBest regards,',
    mapTitle: 'PRESTUS reference location in Lubango, Huíla',
    mapCaption: 'Lubango, Huíla Province — Angola',
    mapOpen: 'Open in Google Maps',
  },

  notFoundPage: {
    code: '404',
    title: 'Page not found',
    text: 'The address you requested does not exist or has been moved. Use the links below to return to the PRESTUS institutional website.',
    ctaHome: 'Back to Home',
    ctaServices: 'Explore Services',
  },

  footer: {
    description:
      'Building lasting partnerships and delivering works, supervision and supplies with technical excellence and legal integrity in Angola.',
    institutionalTitle: 'Institutional',
    servicesTitle: 'Key Areas',
    officesTitle: 'Presence in Angola',
    downloadPortfolio: 'Download Portfolio (PDF)',
    copyright: 'PRESTUS — Trade & Service Provision (SU), LDA. All rights reserved.',
    tagline: 'Commitment • Delivery • Legal Compliance',
  },

  whatsapp: {
    ariaLabel: 'Chat with PRESTUS on WhatsApp',
    defaultMessage: 'Hello PRESTUS! I would like to request a commercial proposal.',
    serviceMessage: (serviceTitle) =>
      `Hello PRESTUS! I would like to request a technical proposal for: ${serviceTitle}.`,
  },

  email: {
    serviceSubject: (serviceTitle) => `Proposal Request: ${serviceTitle} — PRESTUS`,
    serviceBody: (serviceTitle) =>
      `Dear PRESTUS Team,\n\nWe would like to request a technical proposal / quotation for "${serviceTitle}".\n\nOrganization / Company:\nExecution / Delivery location:\nBrief description or tender reference:\n\nBest regards,`,
  },
};
