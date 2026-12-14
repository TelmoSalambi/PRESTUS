/**
 * src/content/pt.js
 * Conteúdo institucional e textos de interface em Português (idioma principal).
 */
import { COMPANY } from './company.js';

export default {
  lang: 'pt',
  locale: 'pt_AO',
  skipLink: 'Saltar para o conteúdo principal',
  backToTop: 'Voltar ao topo',

  routes: {
    home: '/',
    company: '/empresa',
    services: '/servicos',
    methodology: '/metodologia',
    procurement: '/contratacao-publica',
    credentials: '/credenciais',
    faq: '/perguntas-frequentes',
    contact: '/contactos',
  },

  nav: {
    home: 'Início',
    company: 'Empresa',
    services: 'Serviços',
    procurement: 'Contratação Pública',
    credentials: 'Credenciais',
    contact: 'Contactos',
    methodology: 'Metodologia',
    faq: 'FAQ',
    openMenu: 'Abrir menu de navegação',
    closeMenu: 'Fechar menu de navegação',
    navDesktop: 'Navegação principal',
    navMobile: 'Navegação móvel',
    logoAlt: 'PRESTUS — Página inicial',
    switchLangLabel: 'Mudar idioma para Inglês',
    cta: 'Solicitar Proposta',
  },

  topbar: {
    badge: `Fornecedor do Estado — SNCP nº ${COMPANY.licenses.sncp.code}`,
    nif: `NIF: ${COMPANY.nif}`,
    location: 'Lubango (Sede) · Luanda (Sucursal)',
  },

  seo: {
    siteName: 'PRESTUS',
    defaultTitle: 'PRESTUS | Construção, Fiscalização, Saúde e Fornecimentos em Angola',
    defaultDescription:
      'PRESTUS — Comércio & Prestação de Serviços (SU), LDA. Fornecedor do Estado (SNCP nº 671/2025) e Alvarás IRCOP de 6.ª Classe em Construção Civil e Fiscalização de Obras em Angola.',
    pages: {
      home: {
        title: 'PRESTUS | Construção, Fiscalização, Saúde e Serviços em Angola',
        description:
          'Soluções corporativas e públicas em Construção Civil (até 750M AKZ), Fiscalização de Obras, Saúde, TI, Logística e Fornecimentos em Angola.',
      },
      company: {
        title: 'A Empresa | PRESTUS — História, Missão e Estrutura em Angola',
        description:
          'Conheça a PRESTUS (SU), LDA: fundada em 2022, sede operacional na Huíla e sucursal em Luanda, com rigor técnico e conformidade jurídica.',
      },
      services: {
        title: 'Áreas de Atuação | PRESTUS — 10 Verticais Licenciadas',
        description:
          'Construção Civil, Fiscalização de Obras, Saúde Hospitalar, Merenda Escolar, Limpeza, TI, Mobiliário, Logística, Pescas e Bens Diversos.',
      },
      methodology: {
        title: 'Metodologia e Rigor Técnico | PRESTUS',
        description:
          'Como a PRESTUS executa, fiscaliza e entrega empreitadas e fornecimentos com controlo de qualidade, prazos e conformidade regulamentar.',
      },
      procurement: {
        title: 'Contratação Pública | PRESTUS — Fornecedor Certificado SNCP',
        description:
          'Habilitação legal para concursos públicos em Angola: SNCP nº 671/2025, Alvarás IRCOP 6.ª Classe, conformidade AGT e INSS.',
      },
      credentials: {
        title: 'Credenciais e Alvarás | PRESTUS',
        description:
          'Consulte os alvarás IRCOP, registo SNCP, CAEs comerciais, NIF, NISS e descarregue o Portfólio Corporativo da PRESTUS em PDF.',
      },
      faq: {
        title: 'Perguntas Frequentes | PRESTUS',
        description:
          'Esclarecimentos institucionais sobre limites de alvarás, concursos públicos, fiscalização técnica, prazos de cotação e presença geográfica.',
      },
      contact: {
        title: 'Contactos | PRESTUS — Lubango e Luanda',
        description:
          'Fale com a equipa comercial da PRESTUS via WhatsApp, telefone ou e-mail formal. Sede na Huíla (Lubango) e sucursal em Luanda (Belas).',
      },
      notFound: {
        title: 'Página não encontrada | PRESTUS',
        description:
          'O endereço solicitado não foi encontrado no website institucional da PRESTUS.',
      },
    },
  },

  home: {
    hero: {
      kicker: 'PRESTUS — COMÉRCIO & PRESTAÇÃO DE SERVIÇOS (SU), LDA',
      titleLine1: 'Compromisso e Realização',
      titleLine2: 'em Cada Projeto Nacional',
      subtitle:
        'Engenharia, fiscalização técnica, saúde, tecnologia e aprovisionamento estratégico para o setor público e empresarial em Angola, com idoneidade documental comprovada.',
      ctaPrimary: 'Falar no WhatsApp',
      ctaEmail: 'Enviar Pedido Formal',
      ctaExplore: 'Explorar Áreas de Atuação',
      authorityPanelTitle: 'Capacidade Legal Verificável',
      authorityItems: [
        {
          code: 'IRCOP 1637/CCOP/2026',
          label: 'Construção Civil · 6.ª Classe',
          value: 'Até 750M AKZ',
        },
        {
          code: 'IRCOP 99/FO/2024',
          label: 'Fiscalização de Obras · 6.ª Classe',
          value: 'Até 250M AKZ',
        },
        {
          code: 'SNCP Nº 671/2025',
          label: 'Fornecedor Certificado do Estado',
          value: 'Ministério das Finanças',
        },
        {
          code: `NIF ${COMPANY.nif}`,
          label: 'Conformidade Fiscal & Social',
          value: 'AGT & INSS Regularizados',
        },
      ],
    },
    trustStrip: [
      { value: '6.ª Classe', label: 'Alvarás de Construção e Fiscalização (IRCOP)' },
      { value: 'SNCP 671', label: 'Fornecedor Oficial do Estado Angolano' },
      { value: '10 Áreas', label: 'Verticais de Engenharia, Saúde e Fornecimento' },
      { value: 'Huíla & Luanda', label: 'Sede no Lubango e Sucursal em Belas' },
    ],
    companyPreview: {
      label: 'Identidade Institucional',
      title: 'Uma empresa angolana estruturada para execução rigorosa',
      text: 'Fundada em 30 de Setembro de 2022 e gerida por Manuel Lutamba Tchiveio Tchimbanda, a PRESTUS combina disciplina operacional, regularidade jurídica e cobertura logística entre o Sul e o Centro-Norte de Angola.',
      highlights: [
        'Alvará de Construção Civil de 6.ª Classe do IRCOP (até 750M AKZ)',
        'Registo ativo no Serviço Nacional da Contratação Pública (SNCP)',
        'Conformidade contributiva (INSS) e tributária (AGT) atualizada',
      ],
      cta: 'Conhecer a Empresa',
      imgAlt: 'Equipa e planeamento estratégico PRESTUS',
    },
    servicesPreview: {
      label: 'Áreas de Atuação',
      title: 'Dez verticais licenciadas para responder a projetos complexos',
      subtitle:
        'Organizamos as nossas operações em três eixos estratégicos, cada um com página técnica dedicada e contacto direto para cotação.',
      viewService: 'Ver especificação técnica',
      viewAll: 'Explorar todas as 10 áreas',
    },
    procurementBanner: {
      label: 'Concursos Públicos & B2B',
      title: 'Preparada para cadernos de encargos exigentes',
      text: 'Disponibilizamos dossier documental completo (alvarás IRCOP, certificado SNCP, certidões AGT e INSS) para processos de adjudicação pública e homologação de fornecedores privados.',
      ctaPrimary: 'Ver Habilitação Pública',
      ctaSecondary: 'Consultar Credenciais',
    },
    ctaBand: {
      label: 'Propostas & Parcerias',
      title: 'Precisa de uma proposta técnica ou cotação corporativa?',
      text: 'A nossa equipa comercial responde em 24 a 48 horas úteis após a receção dos requisitos ou do caderno de encargos.',
      whatsappCta: 'Falar no WhatsApp',
      emailCta: 'Solicitar por E-mail Formal',
      portfolioCta: 'Descarregar Portfólio PDF',
    },
  },

  companyPage: {
    label: 'Quem Somos',
    title: 'Solidez institucional, conformidade legal e capacidade de execução',
    intro:
      'A PRESTUS — Comércio & Prestação de Serviços (SU), LDA foi fundada em 30 de Setembro de 2022 com o propósito de servir instituições públicas e empresas privadas em Angola com rigor técnico e transparência documental.',
    factsTitle: 'Ficha Jurídica e Direção',
    facts: [
      { label: 'Denominação Social', value: COMPANY.legalName },
      { label: 'Data de Constituição', value: '30 de Setembro de 2022' },
      { label: 'Gerência', value: COMPANY.manager },
      { label: 'NIF', value: COMPANY.nif },
      { label: 'NISS (Segurança Social)', value: COMPANY.niss },
      { label: 'Classificação MPME', value: 'Empresa de Pequena Dimensão Certificada' },
    ],
    valuesLabel: 'Pilares Institucionais',
    valuesTitle: 'Os princípios que orientam cada contrato',
    values: [
      {
        number: '01',
        title: 'Missão',
        text: 'Prestar serviços e fornecer soluções de excelência ao setor público e privado, com rigor técnico, transparência e total conformidade com a legislação angolana.',
      },
      {
        number: '02',
        title: 'Visão',
        text: 'Ser reconhecida como parceira estratégica de referência em Angola, liderando pela qualidade operacional, credibilidade institucional e impacto no desenvolvimento nacional.',
      },
      {
        number: '03',
        title: 'Valores',
        text: 'Integridade, compromisso com prazos, responsabilidade social, melhoria contínua e respeito pelas normas técnicas e regulatórias em cada projeto executado.',
      },
    ],
    presenceTitle: 'Cobertura Geográfica em Angola',
    presenceSubtitle: 'Estrutura física própria no Sul e no Centro-Norte para resposta ágil.',
  },

  servicesPage: {
    label: 'Portfólio Operacional',
    title: 'Áreas de Atuação Licenciadas',
    subtitle:
      'Cada área dispõe de página técnica própria com âmbito operacional, enquadramento legal e canal direto de solicitação de proposta.',
    filterAll: 'Todas as Áreas (10)',
    openDetail: 'Abrir ficha técnica',
    backToList: 'Voltar às Áreas de Atuação',
    deliverablesTitle: 'Âmbito e Entregáveis Principais',
    licensingTitle: 'Enquadramento Legal e Capacidade',
    relatedTitle: 'Outras Áreas Relacionadas',
    landing: {
      areaOf: 'Área',
      proofLabel: 'Habilitação e capacidade',
      frameworkEyebrow: 'Enquadramento',
      frameworkTitle: 'O que esta área cobre',
      scopeEyebrow: 'Âmbito',
      scopeTitle: 'O que fazemos',
      processEyebrow: 'Como trabalhamos',
      processTitle: 'Quatro passos, do pedido à entrega',
      processLink: 'Ver a metodologia completa',
      needsEyebrow: 'Para começar',
      needsTitle: 'O que precisamos de si',
      needsText:
        'Com estes elementos preparamos uma proposta concreta. Se ainda não os tiver todos, fale connosco na mesma: ajudamos a defini-los.',
      faqEyebrow: 'Perguntas frequentes',
      faqTitle: 'Dúvidas sobre esta área',
      finalEyebrow: 'Pedido de proposta',
      finalText:
        'Envie os requisitos ou o caderno de encargos. Respondemos em 24 a 48 horas úteis.',
      prev: 'Área anterior',
      next: 'Área seguinte',
      allAreas: 'Todas as áreas',
    },
  },

  methodologyPage: {
    label: 'Metodologia Operacional',
    title: 'Rigor técnico do caderno de encargos à entrega final',
    subtitle:
      'Aplicamos um ciclo estruturado de planeamento, controlo documental e verificação em obra ou fornecimento para reduzir riscos de prazo, custo e conformidade.',
    steps: [
      {
        step: '01',
        title: 'Levantamento & Análise do Caderno de Encargos',
        text: 'Estudo detalhado dos requisitos técnicos, mapas de quantidades, especificações legais e cronogramas exigidos pelo cliente ou entidade adjudicante.',
      },
      {
        step: '02',
        title: 'Proposta Técnica & Planeamento Logístico',
        text: 'Elaboração de proposta transparente no prazo de 24 a 48 horas úteis, com definição de equipas, materiais certificados e cadeia de abastecimento.',
      },
      {
        step: '03',
        title: 'Execução Controlada & Fiscalização de Qualidade',
        text: 'Acompanhamento contínuo em estaleiro ou entrega, ensaios de materiais, controlo de segurança e emissão de relatórios de progresso e autos de medição.',
      },
      {
        step: '04',
        title: 'Entrega Formal & Conformidade Documental',
        text: 'Receção provisória/definitiva, entrega de garantias, certificados técnicos e documentação fiscal completa para fecho contratual.',
      },
    ],
  },

  procurementPage: {
    label: 'Contratação Pública',
    title: 'Habilitação integral para Concursos do Estado Angolano',
    subtitle:
      'A PRESTUS reúne os registos regulamentares, fiscais e técnicos necessários para participar em concursos públicos, limitados ou por negociação junto de órgãos da Administração Direta e Indireta do Estado.',
    blocks: [
      {
        code: 'SNCP Nº 671/SNCP/2025',
        title: 'Registo no Serviço Nacional da Contratação Pública',
        text: 'Certificação oficial emitida pelo Ministério das Finanças que comprova a elegibilidade da PRESTUS para contratar com entidades públicas angolanas.',
      },
      {
        code: 'IRCOP 6.ª CLASSE',
        title: 'Capacidade em Empreitadas e Fiscalização',
        text: 'Alvará de Construção Civil até 750.000.000,00 AKZ e Alvará de Fiscalização de Obras até 250.000.000,00 AKZ.',
      },
      {
        code: 'AGT & INSS',
        title: 'Regularidade Tributária e Contributiva',
        text: 'Certidão de Conformidade Tributária ativa perante a AGT e situação regularizada perante o Instituto Nacional de Segurança Social (NISS 005721693).',
      },
      {
        code: '24H – 48H ÚTEIS',
        title: 'Resposta Ágil a Convites e Cadernos de Encargos',
        text: 'Equipa dedicada para análise de peças concursais, visitas técnicas e submissão atempada de propostas técnicas e financeiras.',
      },
    ],
    ctaTitle: 'Precisa do dossier de habilitação para um concurso?',
    ctaText: 'Solicite a nossa pasta documental ou descarregue o Portfólio Corporativo oficial.',
  },

  credentialsPage: {
    label: 'Credenciais & Licenças',
    title: 'Certificados, Alvarás e Idoneidade Jurídica',
    subtitle:
      'Documentação verificável que sustenta a atuação da PRESTUS nos setores público e privado em Angola.',
    items: [
      {
        title: 'Alvará de Construção Civil e Obras Públicas',
        code: `Nº ${COMPANY.licenses.construction.code}`,
        meta: '6.ª Classe · IRCOP · Até 750.000.000,00 AKZ · Válido até Jan/2029',
        text: 'Habilitação para execução de edifícios, pontes, vias e instalações elétricas e hidráulicas.',
      },
      {
        title: 'Alvará de Fiscalização de Obras Públicas',
        code: `Nº ${COMPANY.licenses.supervision.code}`,
        meta: '6.ª Classe · IRCOP · Até 250.000.000,00 AKZ · Válido até Fev/2027',
        text: 'Autorização para supervisão técnica, auditoria de qualidade e fiscalização de edifícios, monumentos e vias públicas.',
      },
      {
        title: 'Certificado de Fornecedor do Estado',
        code: `Nº ${COMPANY.licenses.sncp.code}`,
        meta: 'SNCP — Ministério das Finanças',
        text: 'Certificação oficial habilitando a empresa para participação em concursos e adjudicações públicas em todo o país.',
      },
      {
        title: 'Alvarás Comerciais e Atividades Económicas',
        code: 'CAE 82900 & 46493',
        meta: 'Serviços de Apoio & Comércio Farmacêutico por Grosso',
        text: 'Licenciamento mercantil para prestação de serviços empresariais e distribuição grossista de produtos farmacêuticos e hospitalares.',
      },
      {
        title: 'Conformidade Fiscal e Segurança Social',
        code: `NIF ${COMPANY.nif} · NISS ${COMPANY.niss}`,
        meta: 'AGT & INSS Regularizados · Certificado MPME',
        text: 'Situação contributiva perante o INSS e obrigações tributárias junto da AGT plenamente regularizadas.',
      },
    ],
    download: {
      title: 'Portfólio Corporativo Oficial (PDF)',
      text: 'Descarregue o documento de apresentação institucional com o resumo completo de serviços, licenças e registo comercial da PRESTUS.',
      button: 'Descarregar Portfólio PDF',
    },
  },

  faqPage: {
    label: 'Esclarecimentos Institucionais',
    title: 'Perguntas Frequentes',
    subtitle:
      'Respostas diretas sobre alvarás, concursos públicos, fiscalização técnica, prazos de proposta e presença geográfica.',
    items: [
      {
        q: 'Qual é o limite de valor e capacidade dos Alvarás de Construção da PRESTUS?',
        a: 'A PRESTUS possui o Alvará de Construção Civil e Obras Públicas de 6.ª Classe (Nº 1637/CCOP/IRCOP/SC/2026), emitido pelo IRCOP, que nos habilita legalmente a executar empreitadas com valor até 750.000.000,00 AKZ (Setecentos e Cinquenta Milhões de Kwanzas).',
      },
      {
        q: 'A PRESTUS está habilitada a concorrer a Concursos Públicos do Estado Angolano?',
        a: 'Sim. Somos fornecedor certificado oficial do Estado com registo no SNCP (Serviço Nacional da Contratação Pública) sob o Nº 671/SNCP/2025, habilitados a participar em concursos públicos para empreitadas, fiscalização e fornecimento de bens e serviços a órgãos da Administração Direta e Indireta do Estado.',
      },
      {
        q: 'Como funciona a Fiscalização Técnica de Obras Públicas?',
        a: 'Detemos o Alvará de Fiscalização de 6.ª Classe (Nº 99/FO/IRCOP/SC/2024), autorizando auditoria e controlo de qualidade técnico em edifícios, pontes e vias até 250.000.000,00 AKZ. A nossa equipa emite relatórios periciais e garante o cumprimento escrupuloso do caderno de encargos.',
      },
      {
        q: 'Qual é o prazo médio de resposta para Propostas Técnicas e Cotações Corporativas?',
        a: 'A nossa equipa comercial e técnica responde a solicitações de propostas corporativas no prazo de 24 a 48 horas úteis após a receção dos requisitos detalhados ou do caderno de encargos.',
      },
      {
        q: 'Como está estruturada a presença geográfica da PRESTUS em Angola?',
        a: 'Possuímos a nossa Sede Operacional na Província da Huíla (Bairro Dr. António Agostinho Neto, Lubango), endereço comercial na Rua Deolinda Rodrigues (Prédio do Napoleão) e uma Sucursal Operacional na Província de Luanda (Edifício Gabela, Kifica — Belas), permitindo cobertura logística e operacional eficiente no Sul e no Centro-Norte do país.',
      },
    ],
  },

  contactPage: {
    label: 'Canais Institucionais',
    title: 'Fale com a Nossa Equipa Comercial',
    subtitle:
      'Atendimento direto via WhatsApp para agilidade imediata ou por e-mail para pedidos formais e envio de cadernos de encargos.',
    hqTitle: 'Sede — Lubango, Província da Huíla',
    operationalLabel: 'Sede Operacional',
    commercialLabel: 'Endereço Comercial',
    branchTitle: 'Sucursal — Luanda',
    phonesTitle: 'Telefones & WhatsApp',
    emailTitle: 'E-mail',
    nifTitle: 'NIF & Registo Fiscal',
    whatsappCta: 'Iniciar Conversa no WhatsApp',
    emailCta: 'Enviar Pedido Formal por E-mail',
    emailSubject: 'Pedido de Proposta / Informação Institucional — PRESTUS',
    emailBody:
      'Exmos. Senhores da PRESTUS,\n\nGostaria de solicitar uma proposta / esclarecimento relativamente a:\n- Área ou Projeto:\n- Entidade / Empresa:\n- Prazo pretendido:\n\nCom os melhores cumprimentos,',
    mapTitle: 'Localização de referência da PRESTUS em Lubango, Huíla',
    mapCaption: 'Lubango, Província da Huíla — Angola',
    mapOpen: 'Abrir no Google Maps',
  },

  notFoundPage: {
    code: '404',
    title: 'Página não encontrada',
    text: 'O endereço a que tentou aceder não existe ou foi movido. Utilize a navegação abaixo para regressar ao portal institucional da PRESTUS.',
    ctaHome: 'Voltar à Página Inicial',
    ctaServices: 'Ver Áreas de Atuação',
  },

  footer: {
    description:
      'Construindo parcerias duradouras e executando obras, fiscalização e fornecimentos com excelência técnica e conformidade jurídica em Angola.',
    institutionalTitle: 'Institucional',
    servicesTitle: 'Principais Áreas',
    officesTitle: 'Presença em Angola',
    downloadPortfolio: 'Descarregar Portfólio (PDF)',
    copyright:
      'PRESTUS — Comércio & Prestação de Serviços (SU), LDA. Todos os direitos reservados.',
    tagline: 'Compromisso • Realização • Conformidade Legal',
  },

  whatsapp: {
    ariaLabel: 'Falar com a PRESTUS no WhatsApp',
    defaultMessage: 'Olá PRESTUS! Gostaria de solicitar uma proposta comercial.',
    serviceMessage: (serviceTitle) =>
      `Olá PRESTUS! Gostaria de solicitar uma proposta técnica na área de: ${serviceTitle}.`,
  },

  email: {
    serviceSubject: (serviceTitle) => `Pedido de Proposta: ${serviceTitle} — PRESTUS`,
    serviceBody: (serviceTitle) =>
      `Exmos. Senhores da PRESTUS,\n\nSolicitamos proposta técnica / cotação na área de "${serviceTitle}".\n\nEntidade / Empresa:\nLocal de execução / entrega:\nDescrição breve ou anexo do caderno de encargos:\n\nCom os melhores cumprimentos,`,
  },
};
