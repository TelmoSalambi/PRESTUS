/**
 * src/content/pt.js
 * Textos do site em português (idioma principal).
 * Regras de escrita: frases curtas, factos verificáveis, maiúscula só no início da frase.
 */
import { COMPANY } from './company.js';

export default {
  lang: 'pt',
  locale: 'pt_AO',
  skipLink: 'Saltar para o conteúdo',
  backToTop: 'Voltar ao topo',

  routes: {
    home: '/',
    company: '/empresa',
    services: '/servicos',
    procurement: '/contratacao-publica',
    contact: '/contactos',
  },

  nav: {
    home: 'Início',
    company: 'Empresa',
    services: 'Serviços',
    procurement: 'Contratação pública',
    contact: 'Contactos',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
    navDesktop: 'Navegação principal',
    navMobile: 'Navegação',
    logoAlt: 'PRESTUS — Início',
    switchLangLabel: 'Idioma',
    cta: 'Pedir proposta',
    areasMenu: 'Áreas de atuação',
    allAreas: 'Ver as 10 áreas',
  },

  seo: {
    siteName: 'PRESTUS',
    defaultTitle: 'PRESTUS | Construção, fiscalização e fornecimentos em Angola',
    defaultDescription:
      'Empresa angolana de construção civil, fiscalização de obras e fornecimentos. Alvarás IRCOP de 6.ª classe e fornecedor do Estado (SNCP n.º 671/2025).',
    pages: {
      home: {
        title: 'PRESTUS | Construção, fiscalização e fornecimentos em Angola',
        description:
          'Construímos, fiscalizamos e fornecemos para o Estado e para empresas em Angola. Alvarás IRCOP de 6.ª classe, fornecedor do Estado SNCP n.º 671/2025. Lubango e Luanda.',
      },
      company: {
        title: 'Empresa | PRESTUS',
        description:
          'A PRESTUS foi fundada em 2022, tem sede no Lubango e sucursal em Luanda. Quem somos, como trabalhamos e onde estamos.',
      },
      services: {
        title: 'Serviços | PRESTUS — 10 áreas de atuação',
        description:
          'Construção civil, fiscalização de obras, saúde, merenda escolar, limpeza, informática, mobiliário, logística, pescas e fornecimentos diversos.',
      },
      procurement: {
        title: 'Contratação pública e credenciais | PRESTUS',
        description:
          'Alvarás IRCOP de 6.ª classe, registo SNCP n.º 671/2025, NIF e CAE. Tudo o que um júri de concurso precisa de verificar.',
      },
      contact: {
        title: 'Contactos | PRESTUS — Lubango e Luanda',
        description:
          'Telefones, WhatsApp, e-mail e moradas da PRESTUS no Lubango (Huíla) e em Luanda (Belas). Respostas a propostas em 24 a 48 horas úteis.',
      },
      notFound: {
        title: 'Página não encontrada | PRESTUS',
        description: 'Esta página não existe.',
      },
    },
  },

  home: {
    hero: {
      kicker: 'Comércio e prestação de serviços · Angola',
      titleLine1: 'Compromisso',
      titleLine2: 'e Realização',
      subtitle: 'Construímos, fiscalizamos e fornecemos para o Estado e para empresas em Angola.',
      highlights: ['Obras e fiscalização', 'Saúde e informática', 'Fornecimentos ao Estado'],
      ctaPrimary: 'Pedir proposta',
      phoneLabel: 'Ligar para a PRESTUS',
      imageAlt: 'Dois colaboradores da PRESTUS com a camisa da empresa',
    },
    statement: {
      text: 'Uma empresa angolana com alvarás de 6.ª classe, registo de fornecedor do Estado e equipa no Lubango e em Luanda.',
      link: 'Conhecer a empresa',
    },
    numbers: [
      { value: '6.ª', label: 'classe nos alvarás IRCOP de construção e de fiscalização' },
      { value: '750 M', label: 'kwanzas por obra, o limite do nosso alvará de construção' },
      { value: '671', label: 'número de registo no Serviço Nacional da Contratação Pública' },
      { value: '24–48 h', label: 'úteis para responder a um pedido de proposta' },
    ],
    areas: {
      label: 'Serviços',
      title: 'Dez áreas. Uma só empresa responsável.',
      text: 'Cada área tem a sua página, com o que fazemos, os documentos que a habilitam e o contacto direto.',
      viewAll: 'Ver todas as áreas',
    },
    procurement: {
      label: 'Contratação pública',
      title: 'Pronta para concorrer.',
      text: 'Alvarás, registo SNCP e situação fiscal em dia. Enviamos o dossier completo para qualquer concurso.',
      cta: 'Ver credenciais',
    },
  },

  process: {
    label: 'Como trabalhamos',
    title: 'Do pedido à entrega, em quatro passos.',
    steps: [
      {
        step: '01',
        title: 'Lemos o pedido',
        text: 'Analisamos o caderno de encargos, as quantidades, os prazos e as exigências legais.',
      },
      {
        step: '02',
        title: 'Enviamos a proposta',
        text: 'Em 24 a 48 horas úteis, com equipa, materiais, prazo e preço definidos.',
      },
      {
        step: '03',
        title: 'Executamos e controlamos',
        text: 'Acompanhamento em obra ou na entrega, ensaios, segurança e relatórios de progresso.',
      },
      {
        step: '04',
        title: 'Entregamos com papéis',
        text: 'Receção da obra ou do fornecimento, garantias, certificados e documentação fiscal.',
      },
    ],
  },

  cta: {
    title: 'Tem um projeto, um concurso ou uma encomenda?',
    text: 'Envie os requisitos ou o caderno de encargos. Respondemos em 24 a 48 horas úteis.',
    whatsappCta: 'Falar no WhatsApp',
    emailCta: 'Enviar por e-mail',
    portfolioCta: 'Portfólio em PDF',
  },

  companyPage: {
    label: 'Empresa',
    title: 'Uma empresa angolana, feita para cumprir.',
    intro:
      'A PRESTUS — Comércio & Prestação de Serviços (SU), LDA foi constituída a 30 de setembro de 2022. Trabalhamos para instituições públicas e empresas privadas, do Lubango a Luanda.',
    storyTitle: 'Quem somos',
    story: [
      'Começámos no Lubango com uma ideia simples: fazer o que está no contrato, no prazo e com os documentos em ordem.',
      'Hoje temos alvarás de 6.ª classe para construir e fiscalizar obras, registo de fornecedor do Estado e fornecemos material hospitalar, informático, mobiliário, alimentação escolar e logística.',
    ],
    factsTitle: 'Ficha da empresa',
    facts: [
      { label: 'Denominação', value: COMPANY.legalName },
      { label: 'Constituição', value: '30 de setembro de 2022' },
      { label: 'Gerência', value: COMPANY.manager },
      { label: 'NIF', value: COMPANY.nif },
      { label: 'Dimensão', value: 'Pequena empresa certificada (MPME)' },
    ],
    principlesTitle: 'O que nos guia',
    principles: [
      {
        title: 'Missão',
        text: 'Servir o Estado e as empresas com trabalho bem feito, preços claros e respeito pela lei angolana.',
      },
      {
        title: 'Visão',
        text: 'Ser a empresa que um júri de concurso ou um cliente privado escolhe porque sabe que vai cumprir.',
      },
      {
        title: 'Valores',
        text: 'Integridade, cumprimento de prazos, segurança no trabalho e responsabilidade com as comunidades.',
      },
    ],
    presenceTitle: 'Onde estamos',
    presenceText: 'Sede no Sul e sucursal no Centro-Norte, para chegarmos depressa a qualquer obra.',
  },

  servicesPage: {
    label: 'Serviços',
    title: 'Dez áreas de atuação.',
    subtitle:
      'Da obra ao fornecimento, cada área tem documentos que a habilitam e uma pessoa responsável. Escolha uma para ver o detalhe.',
    licensingTitle: 'Habilitação',
    landing: {
      areaOf: 'Área',
      proofLabel: 'Habilitação e capacidade',
      frameworkEyebrow: 'Enquadramento',
      frameworkTitle: 'O que esta área cobre',
      scopeEyebrow: 'Âmbito',
      scopeTitle: 'O que fazemos',
      processEyebrow: 'Como trabalhamos',
      processTitle: 'Do pedido à entrega, em quatro passos.',
      needsEyebrow: 'Para começar',
      needsTitle: 'O que precisamos de si',
      needsText:
        'Com estes elementos preparamos uma proposta concreta. Se ainda não os tiver todos, fale connosco na mesma.',
      faqEyebrow: 'Perguntas frequentes',
      faqTitle: 'Dúvidas sobre esta área',
      finalEyebrow: 'Pedido de proposta',
      finalText: 'Envie os requisitos ou o caderno de encargos. Respondemos em 24 a 48 horas úteis.',
      prev: 'Área anterior',
      next: 'Área seguinte',
      allAreas: 'Todas as áreas',
    },
  },

  procurementPage: {
    label: 'Contratação pública',
    title: 'Habilitada para contratar com o Estado.',
    subtitle:
      'Registos, alvarás e situação fiscal que um júri de concurso precisa de verificar. Pedimos-lhe só uma coisa: confirme sempre nas entidades emissoras.',
    licencesTitle: 'Alvarás e registos',
    licences: [
      {
        title: 'Construção civil e obras públicas',
        number: `N.º ${COMPANY.licenses.construction.code}`,
        detail: 'IRCOP · 6.ª classe · até 750.000.000,00 AKZ',
        validity: 'Válido até jan/2029',
        text: 'Edifícios, vias, pontes e instalações elétricas e hidráulicas.',
      },
      {
        title: 'Fiscalização de obras públicas',
        number: `N.º ${COMPANY.licenses.supervision.code}`,
        detail: 'IRCOP · 6.ª classe · até 250.000.000,00 AKZ',
        validity: 'Válido até fev/2027',
        text: 'Supervisão técnica e controlo de qualidade de edifícios e vias.',
      },
      {
        title: 'Fornecedor do Estado',
        number: `N.º ${COMPANY.licenses.sncp.code}`,
        detail: 'Serviço Nacional da Contratação Pública · Ministério das Finanças',
        validity: 'Registo ativo',
        text: 'Concursos públicos, limitados e por negociação, em todo o país.',
      },
      {
        title: 'Atividades comerciais',
        number: 'CAE 82900 e 46493',
        detail: 'Serviços de apoio às empresas · comércio por grosso de produtos farmacêuticos',
        validity: 'Licenciado',
        text: 'Prestação de serviços e distribuição de material farmacêutico e hospitalar.',
      },
    ],
    complianceTitle: 'Situação fiscal e contributiva',
    compliance: [
      { title: 'AGT', text: 'Obrigações tributárias regularizadas.' },
      { title: 'INSS', text: 'Contribuições para a segurança social em dia.' },
      { title: `NIF ${COMPANY.nif}`, text: 'Pequena empresa certificada (MPME).' },
    ],
    dossierTitle: 'Precisa do dossier para um concurso?',
    dossierText:
      'Enviamos cópias de todos os documentos acima, prontas a anexar à proposta. Ou descarregue já o portfólio da empresa.',
  },

  contactPage: {
    label: 'Contactos',
    title: 'Fale connosco.',
    subtitle: 'O mais rápido é o WhatsApp. Para pedidos formais e cadernos de encargos, use o e-mail.',
    phonesTitle: 'Telefones',
    emailTitle: 'E-mail',
    officesTitle: 'Moradas',
    operationalLabel: 'Sede operacional',
    commercialLabel: 'Escritório comercial',
    branchTitle: 'Sucursal de Luanda',
    hqTitle: 'Lubango, Huíla',
    whatsappCta: 'Abrir WhatsApp',
    emailCta: 'Escrever e-mail',
    emailSubject: 'Pedido de proposta — PRESTUS',
    emailBody:
      'Bom dia,\n\nGostaria de pedir uma proposta para:\n- Área ou projeto:\n- Entidade ou empresa:\n- Local:\n- Prazo pretendido:\n\nCumprimentos,',
    mapCaption: 'Lubango, Huíla — Angola',
    mapOpen: 'Ver no mapa',
    faqTitle: 'Perguntas frequentes',
    faq: [
      {
        q: 'Até que valor pode a PRESTUS executar uma obra?',
        a: 'O nosso alvará de construção civil e obras públicas é de 6.ª classe (N.º 1637/CCOP/IRCOP/SC/2026), emitido pelo IRCOP. Permite executar empreitadas até 750.000.000,00 AKZ.',
      },
      {
        q: 'A PRESTUS pode concorrer a concursos públicos?',
        a: 'Sim. Estamos registados no Serviço Nacional da Contratação Pública com o N.º 671/SNCP/2025 e podemos concorrer a empreitadas, fiscalização e fornecimentos para a administração direta e indireta do Estado.',
      },
      {
        q: 'Fazem fiscalização de obras de outras empresas?',
        a: 'Sim. Temos alvará de fiscalização de 6.ª classe (N.º 99/FO/IRCOP/SC/2024) para edifícios e vias até 250.000.000,00 AKZ. Emitimos relatórios e verificamos o cumprimento do caderno de encargos.',
      },
      {
        q: 'Quanto tempo demora uma proposta?',
        a: 'Respondemos em 24 a 48 horas úteis depois de recebermos os requisitos ou o caderno de encargos. Se o pedido exigir visita ao local, avisamos logo no primeiro contacto.',
      },
      {
        q: 'Onde estão os vossos escritórios?',
        a: 'A sede operacional fica no Bairro Dr. António Agostinho Neto, no Lubango (Huíla), e o escritório comercial na Rua Deolinda Rodrigues, Prédio do Napoleão. Em Luanda, a sucursal fica no Edifício Gabela, Kifica — Belas.',
      },
    ],
  },

  notFoundPage: {
    code: '404',
    title: 'Esta página não existe.',
    text: 'O endereço pode estar errado ou a página mudou de lugar.',
    ctaHome: 'Ir para o início',
    ctaServices: 'Ver serviços',
  },

  footer: {
    description: 'Construção, fiscalização e fornecimentos em Angola desde 2022.',
    navTitle: 'Site',
    areasTitle: 'Áreas',
    contactTitle: 'Contacto',
    downloadPortfolio: 'Portfólio (PDF)',
    copyright: 'PRESTUS — Comércio & Prestação de Serviços (SU), LDA.',
    tagline: 'Compromisso e Realização',
  },

  whatsapp: {
    ariaLabel: 'Falar com a PRESTUS no WhatsApp',
    defaultMessage: 'Olá PRESTUS! Gostaria de pedir uma proposta.',
    serviceMessage: (serviceTitle) => `Olá PRESTUS! Gostaria de pedir uma proposta na área de ${serviceTitle}.`,
  },

  email: {
    serviceSubject: (serviceTitle) => `Pedido de proposta: ${serviceTitle} — PRESTUS`,
    serviceBody: (serviceTitle) =>
      `Bom dia,\n\nGostaria de pedir uma proposta na área de ${serviceTitle}.\n\nEntidade ou empresa:\nLocal:\nDescrição ou caderno de encargos em anexo:\n\nCumprimentos,`,
  },
};
