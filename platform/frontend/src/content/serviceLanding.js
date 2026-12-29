/**
 * src/content/serviceLanding.js
 * Conteúdo das landing pages por área de atuação (PT & EN): faixa de prova, requisitos do
 * cliente e FAQ da área. Só usa factos já publicados no site (alvarás, SNCP, CAE, sedes,
 * prazo de resposta). Rever com o dono antes de publicar (ver docs/).
 */

const SNCP = { pt: 'Nº 671/SNCP/2025', en: 'No. 671/SNCP/2025' };
const RESPONSE = { pt: '24–48 h úteis', en: '24–48 business hours' };
const COVERAGE = { pt: 'Huíla & Luanda', en: 'Huíla & Luanda' };

function supplyFacts(lang, extra) {
  const pt = lang === 'pt';
  return [
    { label: pt ? 'Registo SNCP' : 'SNCP Registration', value: SNCP[lang] },
    ...extra,
    { label: pt ? 'Resposta a propostas' : 'Proposal response', value: RESPONSE[lang] },
    { label: pt ? 'Base operacional' : 'Operating bases', value: COVERAGE[lang] },
  ];
}

const shared = {
  pt: {
    tenderFaq: {
      q: 'A PRESTUS pode concorrer a concursos públicos nesta área?',
      a: 'Sim. A PRESTUS está registada no Serviço Nacional da Contratação Pública (SNCP) sob o Nº 671/SNCP/2025 e pode participar em concursos públicos, limitados ou por negociação, para órgãos da Administração Direta e Indireta do Estado.',
    },
    responseFaq: {
      q: 'Em quanto tempo recebo a proposta?',
      a: 'Respondemos em 24 a 48 horas úteis depois de recebermos os requisitos ou o caderno de encargos. Pedidos com muitos itens ou visita ao local podem precisar de mais tempo; nesse caso avisamos logo no primeiro contacto.',
    },
  },
  en: {
    tenderFaq: {
      q: 'Can PRESTUS bid in public tenders in this area?',
      a: 'Yes. PRESTUS is registered with Angola’s National Public Procurement Service (SNCP) under No. 671/SNCP/2025 and can take part in open, restricted and negotiated procedures for direct and indirect State administration bodies.',
    },
    responseFaq: {
      q: 'How soon will I receive a proposal?',
      a: 'We reply within 24 to 48 business hours after receiving your requirements or tender specifications. Requests with many items or a site visit may take longer; if so, we tell you at first contact.',
    },
  },
};

export const SERVICE_LANDING = {
  construcao: {
    pt: {
      facts: [
        { label: 'Alvará IRCOP', value: '6.ª Classe' },
        { label: 'Valor máximo por obra', value: '750.000.000 AKZ' },
        { label: 'Validade', value: 'Jan/2029' },
        { label: 'Registo SNCP', value: SNCP.pt },
      ],
      requirements: [
        'Projeto de execução ou peças desenhadas disponíveis',
        'Mapa de quantidades ou caderno de encargos',
        'Localização da obra e prazo pretendido',
      ],
      faq: [
        {
          q: 'Qual é o valor máximo de obra que a PRESTUS pode executar?',
          a: 'O Alvará de Construção Civil e Obras Públicas de 6.ª Classe (Nº 1637/CCOP/IRCOP/SC/2026), emitido pelo IRCOP, habilita a PRESTUS a executar empreitadas até 750.000.000,00 AKZ. O alvará é válido até janeiro de 2029.',
        },
        {
          q: 'Que tipo de obras executam?',
          a: 'Edifícios residenciais, comerciais e administrativos, reabilitação de infraestruturas, vias de acesso, obras de contenção e estruturas metálicas, incluindo instalações elétricas, hidráulicas e de climatização.',
        },
        shared.pt.tenderFaq,
      ],
    },
    en: {
      facts: [
        { label: 'IRCOP License', value: 'Class 6' },
        { label: 'Maximum contract value', value: '750,000,000 AKZ' },
        { label: 'Valid until', value: 'Jan/2029' },
        { label: 'SNCP Registration', value: SNCP.en },
      ],
      requirements: [
        'Execution design or drawings available',
        'Bill of quantities or tender specifications',
        'Site location and target schedule',
      ],
      faq: [
        {
          q: 'What is the maximum contract value PRESTUS can execute?',
          a: 'The Class 6 Civil Construction and Public Works License (No. 1637/CCOP/IRCOP/SC/2026), issued by IRCOP, allows PRESTUS to execute works up to 750,000,000.00 AKZ. The license is valid until January 2029.',
        },
        {
          q: 'What kind of works do you carry out?',
          a: 'Residential, commercial and administrative buildings, infrastructure rehabilitation, access roads, containment works and metallic structures, including electrical, plumbing and HVAC installations.',
        },
        shared.en.tenderFaq,
      ],
    },
  },

  fiscalizacao: {
    pt: {
      facts: [
        { label: 'Alvará de Fiscalização', value: '6.ª Classe' },
        { label: 'Valor máximo por obra', value: '250.000.000 AKZ' },
        { label: 'Validade', value: 'Fev/2027' },
        { label: 'Registo SNCP', value: SNCP.pt },
      ],
      requirements: [
        'Caderno de encargos e projeto aprovado da obra',
        'Contrato de empreitada e cronograma do empreiteiro',
        'Localização da obra e fase em que se encontra',
      ],
      faq: [
        {
          q: 'Até que valor de obra a PRESTUS pode fiscalizar?',
          a: 'O Alvará de Fiscalização de 6.ª Classe (Nº 99/FO/IRCOP/SC/2024) habilita a PRESTUS a fiscalizar obras até 250.000.000,00 AKZ. O alvará é válido até fevereiro de 2027.',
        },
        {
          q: 'O que recebe o dono de obra durante a fiscalização?',
          a: 'Relatórios de progresso periódicos, validação independente dos autos de medição, controlo de prazos e custos, pareceres técnicos e acompanhamento da segurança em estaleiro.',
        },
        shared.pt.tenderFaq,
      ],
    },
    en: {
      facts: [
        { label: 'Supervision License', value: 'Class 6' },
        { label: 'Maximum contract value', value: '250,000,000 AKZ' },
        { label: 'Valid until', value: 'Feb/2027' },
        { label: 'SNCP Registration', value: SNCP.en },
      ],
      requirements: [
        'Tender specifications and approved project',
        'Works contract and contractor schedule',
        'Site location and current stage of the works',
      ],
      faq: [
        {
          q: 'Up to what contract value can PRESTUS supervise?',
          a: 'The Class 6 Supervision License (No. 99/FO/IRCOP/SC/2024) allows PRESTUS to supervise works up to 250,000,000.00 AKZ. The license is valid until February 2027.',
        },
        {
          q: 'What does the project owner receive during supervision?',
          a: 'Periodic progress reports, independent validation of measurement certificates, schedule and cost control, technical opinions and on-site safety monitoring.',
        },
        shared.en.tenderFaq,
      ],
    },
  },

  saude: {
    pt: {
      facts: supplyFacts('pt', [{ label: 'Licença comercial', value: 'CAE 46493' }]),
      requirements: [
        'Lista de equipamentos ou produtos com especificações técnicas',
        'Quantidades e unidade de saúde de destino',
        'Prazo de entrega e condições do concurso, se aplicável',
      ],
      faq: [
        {
          q: 'Que produtos hospitalares fornecem?',
          a: 'Equipamentos de diagnóstico (ecógrafos, Raios-X, monitores de sinais vitais), mobiliário hospitalar (camas articuladas, mesas de operações, carrinhos de emergência), medicamentos essenciais, reagentes laboratoriais, consumíveis clínicos e EPIs.',
        },
        {
          q: 'A PRESTUS está licenciada para comercializar produtos farmacêuticos?',
          a: 'Sim. A PRESTUS tem licenciamento comercial CAE 46493 para comércio por grosso de produtos farmacêuticos.',
        },
        shared.pt.tenderFaq,
      ],
    },
    en: {
      facts: supplyFacts('en', [{ label: 'Commercial license', value: 'CAE 46493' }]),
      requirements: [
        'List of equipment or products with technical specifications',
        'Quantities and destination healthcare facility',
        'Delivery deadline and tender conditions, if applicable',
      ],
      faq: [
        {
          q: 'Which hospital products do you supply?',
          a: 'Diagnostic equipment (ultrasound, X-Ray, vital sign monitors), hospital furniture (articulated beds, operating tables, emergency carts), essential medicines, laboratory reagents, clinical consumables and PPE.',
        },
        {
          q: 'Is PRESTUS licensed to trade pharmaceutical products?',
          a: 'Yes. PRESTUS holds commercial license CAE 46493 for wholesale trade of pharmaceutical products.',
        },
        shared.en.tenderFaq,
      ],
    },
  },

  alimentacao: {
    pt: {
      facts: supplyFacts('pt', [{ label: 'Âmbito', value: 'Escolas & cantinas' }]),
      requirements: [
        'Número de beneficiários e refeições por dia',
        'Estabelecimentos e localidades a servir',
        'Duração do contrato e requisitos nutricionais',
      ],
      faq: [
        {
          q: 'A PRESTUS gere a merenda escolar de ponta a ponta?',
          a: 'Sim. Tratamos do planeamento dos menus, do aprovisionamento, da confeção e da distribuição das refeições nos estabelecimentos de ensino, com controlo de higiene e rastreabilidade dos alimentos.',
        },
        {
          q: 'Também servem cantinas de empresas?',
          a: 'Sim. Confecionamos refeições diárias para refeitórios corporativos e cantinas institucionais, com menus equilibrados.',
        },
        shared.pt.responseFaq,
      ],
    },
    en: {
      facts: supplyFacts('en', [{ label: 'Scope', value: 'Schools & canteens' }]),
      requirements: [
        'Number of beneficiaries and meals per day',
        'Facilities and locations to serve',
        'Contract duration and nutritional requirements',
      ],
      faq: [
        {
          q: 'Does PRESTUS run school meals end to end?',
          a: 'Yes. We handle menu planning, sourcing, cooking and distribution of meals in schools, with hygiene control and food traceability.',
        },
        {
          q: 'Do you also serve corporate canteens?',
          a: 'Yes. We prepare daily meals for corporate refectories and institutional canteens, with balanced menus.',
        },
        shared.en.responseFaq,
      ],
    },
  },

  limpeza: {
    pt: {
      facts: supplyFacts('pt', [{ label: 'Licença de atividade', value: 'CAE 82900' }]),
      requirements: [
        'Tipo de instalação e área aproximada em m²',
        'Frequência pretendida (pontual ou contrato contínuo)',
        'Serviços necessários: limpeza, desinfestação, jardinagem ou resíduos',
      ],
      faq: [
        {
          q: 'Que serviços de higienização prestam?',
          a: 'Limpeza e desinfeção profunda de edifícios e escritórios, desratização e desinsetização, gestão de resíduos sólidos urbanos e manutenção de áreas verdes e jardins.',
        },
        {
          q: 'Trabalham com edifícios públicos e hospitalares?',
          a: 'Sim. Prestamos serviços a instalações governamentais, edifícios administrativos e hospitalares e espaços comerciais, ao abrigo da licença CAE 82900.',
        },
        shared.pt.tenderFaq,
      ],
    },
    en: {
      facts: supplyFacts('en', [{ label: 'Activity license', value: 'CAE 82900' }]),
      requirements: [
        'Type of facility and approximate area in m²',
        'Desired frequency (one-off or ongoing contract)',
        'Services needed: cleaning, pest control, landscaping or waste',
      ],
      faq: [
        {
          q: 'Which sanitation services do you provide?',
          a: 'Deep cleaning and disinfection of buildings and offices, rodent and insect control, urban solid waste management and maintenance of green areas and gardens.',
        },
        {
          q: 'Do you work with public and healthcare buildings?',
          a: 'Yes. We serve government facilities, administrative and healthcare buildings and commercial spaces under license CAE 82900.',
        },
        shared.en.tenderFaq,
      ],
    },
  },

  informatica: {
    pt: {
      facts: supplyFacts('pt', [{ label: 'Redes', value: 'Fibra & cobre' }]),
      requirements: [
        'Lista de equipamentos ou número de postos de trabalho',
        'Planta ou descrição do edifício para redes e CCTV',
        'Necessidade de suporte técnico após a instalação',
      ],
      faq: [
        {
          q: 'Instalam e certificam redes estruturadas?',
          a: 'Sim. Montamos e certificamos redes de voz e dados em fibra e cobre, e instalamos sistemas de controlo de acessos e videovigilância (CCTV).',
        },
        {
          q: 'Fazem contratos de manutenção?',
          a: 'Sim. Além do fornecimento de servidores, computadores, portáteis e impressoras, oferecemos contratos de suporte técnico continuado e manutenção de hardware.',
        },
        shared.pt.tenderFaq,
      ],
    },
    en: {
      facts: supplyFacts('en', [{ label: 'Networks', value: 'Fiber & copper' }]),
      requirements: [
        'Equipment list or number of workstations',
        'Floor plan or building description for networks and CCTV',
        'Need for technical support after installation',
      ],
      faq: [
        {
          q: 'Do you install and certify structured networks?',
          a: 'Yes. We install and certify fiber and copper voice and data networks, and deploy access control and CCTV video surveillance systems.',
        },
        {
          q: 'Do you offer maintenance contracts?',
          a: 'Yes. Besides supplying servers, desktops, laptops and printers, we offer ongoing technical support and hardware maintenance contracts.',
        },
        shared.en.tenderFaq,
      ],
    },
  },

  escritorio: {
    pt: {
      facts: supplyFacts('pt', [{ label: 'Entrega & montagem', value: 'Todo o país' }]),
      requirements: [
        'Lista de artigos e quantidades',
        'Morada de entrega e necessidade de montagem',
        'Referências, acabamentos ou marcas pretendidas',
      ],
      faq: [
        {
          q: 'Entregam e montam fora de Luanda e da Huíla?',
          a: 'Sim. Fazemos entrega e montagem especializada de mobiliário em todo o território nacional.',
        },
        {
          q: 'Os consumíveis de impressão são originais?',
          a: 'Sim. Fornecemos toners e consumíveis de impressão originais, além de material de papelaria variado.',
        },
        shared.pt.responseFaq,
      ],
    },
    en: {
      facts: supplyFacts('en', [{ label: 'Delivery & assembly', value: 'Nationwide' }]),
      requirements: [
        'List of items and quantities',
        'Delivery address and assembly needs',
        'Preferred references, finishes or brands',
      ],
      faq: [
        {
          q: 'Do you deliver and assemble outside Luanda and Huíla?',
          a: 'Yes. We provide specialized furniture delivery and assembly across the whole country.',
        },
        {
          q: 'Are printing supplies original?',
          a: 'Yes. We supply original toners and printing consumables, as well as assorted stationery.',
        },
        shared.en.responseFaq,
      ],
    },
  },

  logistica: {
    pt: {
      facts: supplyFacts('pt', [{ label: 'Cobertura', value: 'Sul e Centro-Norte' }]),
      requirements: [
        'Tipo e volume de carga',
        'Origem, destino e datas pretendidas',
        'Necessidade de armazenamento ou distribuição',
      ],
      faq: [
        {
          q: 'Que regiões de Angola cobrem?',
          a: 'Operamos a partir da sede no Lubango (Huíla) e da sucursal em Belas (Luanda), o que nos permite servir o Sul e o Centro-Norte do país, incluindo províncias vizinhas.',
        },
        {
          q: 'Fazem também armazenamento?',
          a: 'Sim. Além do transporte rodoviário de carga, tratamos de armazenamento, controlo de stocks, distribuição e planeamento de rotas.',
        },
        shared.pt.responseFaq,
      ],
    },
    en: {
      facts: supplyFacts('en', [{ label: 'Coverage', value: 'South & Centre-North' }]),
      requirements: [
        'Type and volume of cargo',
        'Origin, destination and target dates',
        'Warehousing or distribution needs',
      ],
      faq: [
        {
          q: 'Which regions of Angola do you cover?',
          a: 'We operate from our head office in Lubango (Huíla) and our branch in Belas (Luanda), serving the South and Central-North of the country, including neighboring provinces.',
        },
        {
          q: 'Do you also provide warehousing?',
          a: 'Yes. Besides road freight, we handle warehousing, stock control, distribution and route planning.',
        },
        shared.en.responseFaq,
      ],
    },
  },

  pesca: {
    pt: {
      facts: supplyFacts('pt', [{ label: 'Conservação', value: 'Cadeia de frio' }]),
      requirements: [
        'Espécies e quantidades pretendidas',
        'Fresco ou congelado, e tipo de embalagem',
        'Local e frequência de entrega',
      ],
      faq: [
        {
          q: 'Fornecem pescado fresco e congelado?',
          a: 'Sim. Comercializamos pescado fresco e congelado, processado, embalado e conservado em câmaras frigoríficas com cadeia de frio controlada.',
        },
        {
          q: 'A quem vendem?',
          a: 'A hotéis e restaurantes, instituições e mercados. Apoiamos também o desenvolvimento das comunidades piscatórias costeiras.',
        },
        shared.pt.responseFaq,
      ],
    },
    en: {
      facts: supplyFacts('en', [{ label: 'Preservation', value: 'Cold chain' }]),
      requirements: [
        'Species and quantities required',
        'Fresh or frozen, and type of packaging',
        'Delivery location and frequency',
      ],
      faq: [
        {
          q: 'Do you supply fresh and frozen fish?',
          a: 'Yes. We sell fresh and frozen fish, processed, packaged and stored in cold rooms under a controlled cold chain.',
        },
        {
          q: 'Who are your buyers?',
          a: 'Hotels and restaurants, institutions and markets. We also support the development of coastal fishing communities.',
        },
        shared.en.responseFaq,
      ],
    },
  },

  diversos: {
    pt: {
      facts: supplyFacts('pt', [{ label: 'Licença de atividade', value: 'CAE 82900' }]),
      requirements: [
        'Lista de bens ou descrição do serviço',
        'Quantidades e local de entrega',
        'Prazo e periodicidade do fornecimento',
      ],
      faq: [
        {
          q: 'Que tipo de fornecimentos aceitam?',
          a: 'Víveres e bens alimentares por grosso, consumíveis industriais e operacionais, transporte rodoviário de pessoal e de mercadorias, e programas de formação profissional.',
        },
        {
          q: 'Respondem a requisições com muitos itens diferentes?',
          a: 'Sim. Estamos preparados para requisições múltiplas do setor público e empresarial, num único fornecedor e numa única proposta.',
        },
        shared.pt.tenderFaq,
      ],
    },
    en: {
      facts: supplyFacts('en', [{ label: 'Activity license', value: 'CAE 82900' }]),
      requirements: [
        'List of goods or description of the service',
        'Quantities and delivery location',
        'Deadline and supply frequency',
      ],
      faq: [
        {
          q: 'What kind of supply requests do you take?',
          a: 'Wholesale foodstuffs, industrial and operational consumables, road transport of staff and cargo, and professional training programs.',
        },
        {
          q: 'Do you handle requests with many different items?',
          a: 'Yes. We are set up for multi-item requests from public and private organizations, with one supplier and one proposal.',
        },
        shared.en.tenderFaq,
      ],
    },
  },
};

export function getServiceLanding(serviceId, lang) {
  const entry = SERVICE_LANDING[serviceId];
  return entry ? entry[lang === 'en' ? 'en' : 'pt'] : null;
}
