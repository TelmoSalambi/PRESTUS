/**
 * src/content/services.js
 * Catálogo das 10 áreas de atuação da PRESTUS (PT e EN).
 */

export const SERVICES = [
  {
    id: 'construcao',
    image: 'construcao-civil',
    slugPt: 'construcao-civil',
    slugEn: 'civil-construction',
    code: 'IRCOP 6ª CLASSE · 1637/CCOP/IRCOP/SC/2026',
    pt: {
      title: 'Construção Civil e Obras Públicas',
      shortTitle: 'Construção Civil',
      category: 'Engenharia e obras públicas',
      headline: 'Edifícios, infraestruturas e vias, do projeto à entrega da obra.',
      summary:
        'Construção tradicional, betão armado, estruturas metálicas, revestimentos e acabamentos até 750.000.000,00 AKZ com Alvará IRCOP de 6.ª Classe.',
      licenseNote:
        'Alvará de Construção Civil e Obras Públicas de 6.ª Classe (Nº 1637/CCOP/IRCOP/SC/2026), válido até Jan/2029, com capacidade legal de execução até 750.000.000,00 AKZ.',
      technicalScope:
        'Execução integral de projetos residenciais, comerciais e administrativos, vias de acesso, obras de contenção e estruturas metálicas.',
      deliverables: [
        'Construção e reabilitação de infraestruturas públicas e privadas',
        'Instalações elétricas, hidráulicas e de climatização industrial',
        'Controlo rigoroso de engenharia e ensaios de materiais de construção',
        'Conformidade integral com os regulamentos urbanísticos e de segurança em Angola',
      ],
      ctaLabel: 'Pedir proposta para uma obra',
    },
    en: {
      title: 'Civil Construction and Public Works',
      shortTitle: 'Civil Construction',
      category: 'Engineering and public works',
      headline: 'Buildings, infrastructure and roads, from design to handover.',
      summary:
        'Traditional construction, reinforced concrete, metallic structures, coatings and finishes up to 750,000,000.00 AKZ under an IRCOP Class 6 License.',
      licenseNote:
        'Class 6 Civil Construction and Public Works License (No. 1637/CCOP/IRCOP/SC/2026), valid until Jan/2029, enabling execution up to 750,000,000.00 AKZ.',
      technicalScope:
        'End-to-end execution of residential, commercial and administrative buildings, roads, containment works and metallic structures.',
      deliverables: [
        'Construction and rehabilitation of public and private infrastructure',
        'Electrical, hydraulic and industrial HVAC installations',
        'Engineering control and quality testing of construction materials',
        'Full compliance with urban planning and safety regulations in Angola',
      ],
      ctaLabel: 'Request a works proposal',
    },
  },
  {
    id: 'fiscalizacao',
    image: 'fiscalizacao-obras',
    slugPt: 'fiscalizacao-de-obras',
    slugEn: 'works-supervision',
    code: 'IRCOP 6ª CLASSE · 99/FO/IRCOP/SC/2024',
    pt: {
      title: 'Fiscalização de Obras Públicas',
      shortTitle: 'Fiscalização de Obras',
      category: 'Fiscalização e engenharia',
      headline: 'Supervisão técnica e controlo de qualidade, em nome do dono da obra.',
      summary:
        'Supervisão técnica, controlo de qualidade e auditoria de edifícios e vias de circulação até 250.000.000,00 AKZ (Alvará IRCOP nº 99/FO/IRCOP/SC/2024).',
      licenseNote:
        'Alvará de Fiscalização de 6.ª Classe (Nº 99/FO/IRCOP/SC/2024), válido até Fev/2027, com capacidade de supervisão até 250.000.000,00 AKZ.',
      technicalScope:
        'Acompanhamento pericial de obras de engenharia, garantia da qualidade dos materiais e validação independente de autos de medição.',
      deliverables: [
        'Auditoria técnica pericial e verificação do cumprimento do caderno de encargos',
        'Controlo de prazos, custos e medição de obra',
        'Emissão de pareceres técnicos e relatórios de progresso periódicos',
        'Supervisão de segurança e saúde no trabalho em estaleiro',
      ],
      ctaLabel: 'Pedir proposta de fiscalização',
    },
    en: {
      title: 'Public Works Supervision',
      shortTitle: 'Works Supervision',
      category: 'Supervision and engineering',
      headline: 'Technical supervision and quality control, on the owner’s behalf.',
      summary:
        'Technical supervision, quality control and auditing of buildings and roads up to 250,000,000.00 AKZ (IRCOP License No. 99/FO/IRCOP/SC/2024).',
      licenseNote:
        'Class 6 Supervision License (No. 99/FO/IRCOP/SC/2024), valid until Feb/2027, authorizing works supervision up to 250,000,000.00 AKZ.',
      technicalScope:
        'Expert technical monitoring of engineering works, material quality assurance and independent validation of measurement certificates.',
      deliverables: [
        'Technical auditing and compliance verification against tender specifications',
        'Schedule, cost and physical progress control',
        'Issuance of expert opinions and periodic progress reports',
        'Occupational health and safety supervision on construction sites',
      ],
      ctaLabel: 'Request a supervision proposal',
    },
  },
  {
    id: 'saude',
    image: 'saude-material-hospitalar',
    slugPt: 'saude-e-material-hospitalar',
    slugEn: 'healthcare-and-hospital-supplies',
    code: 'SNCP Nº 671/SNCP/2025 · CAE 46493',
    pt: {
      title: 'Saúde e Material Hospitalar',
      shortTitle: 'Saúde',
      category: 'Saúde e material hospitalar',
      headline: 'Equipamento médico, mobiliário clínico e consumíveis para unidades de saúde.',
      summary:
        'Fornecimento de medicamentos essenciais, mobiliário hospitalar especializado, equipamentos de diagnóstico (ecógrafos, Raios-X) e consumíveis.',
      licenseNote:
        'Fornecedor habilitado do Estado (SNCP Nº 671/SNCP/2025) e licenciamento comercial CAE 46493 para comércio por grosso de produtos farmacêuticos.',
      technicalScope:
        'Fornecimento de equipamentos médicos de diagnóstico, mobiliário clínico e insumos hospitalares para unidades de saúde públicas e privadas.',
      deliverables: [
        'Equipamentos de diagnóstico (Ecógrafos, Raios-X, Monitores de Sinais Vitais)',
        'Mobiliário hospitalar especializado (Camas articuladas, mesas de operações, carrinhos de emergência)',
        'Medicamentos essenciais e reagentes laboratoriais',
        'Consumíveis clínicos e equipamentos de proteção individual (EPIs)',
      ],
      ctaLabel: 'Pedir cotação de material hospitalar',
    },
    en: {
      title: 'Healthcare and Hospital Supplies',
      shortTitle: 'Healthcare',
      category: 'Healthcare and hospital supplies',
      headline: 'Medical equipment, clinical furniture and consumables for health facilities.',
      summary:
        'Supply of essential medicines, specialized hospital furniture, diagnostic equipment (ultrasound, X-Ray) and clinical consumables.',
      licenseNote:
        'State Certified Supplier (SNCP No. 671/SNCP/2025) and commercial license CAE 46493 for wholesale pharmaceutical distribution.',
      technicalScope:
        'Supply of diagnostic medical equipment, clinical furniture and hospital consumables for public and private healthcare facilities.',
      deliverables: [
        'Diagnostic equipment (Ultrasound systems, X-Ray units, Vital Sign Monitors)',
        'Specialized hospital furniture (Articulated beds, operating tables, emergency carts)',
        'Essential medications and laboratory reagents',
        'Clinical consumables and personal protective equipment (PPE)',
      ],
      ctaLabel: 'Request a hospital supplies quote',
    },
  },
  {
    id: 'alimentacao',
    image: 'merenda-escolar',
    slugPt: 'merenda-escolar',
    slugEn: 'school-meals-and-catering',
    code: 'SNCP Nº 671/SNCP/2025',
    pt: {
      title: 'Merenda e Alimentação Escolar',
      shortTitle: 'Merenda Escolar',
      category: 'Alimentação escolar',
      headline: 'Merenda escolar e refeições coletivas, preparadas e entregues a horas.',
      summary:
        'Planeamento alimentar escolar, confeção de refeições diárias, controlo rigoroso de qualidade nutricional e conformidade sanitária.',
      licenseNote:
        'Operação orientada pelos padrões de segurança alimentar e especificações de contratação pública para estabelecimentos de ensino e cantinas.',
      technicalScope:
        'Planeamento, aprovisionamento e confeção de refeições coletivas com controlo rigoroso de higiene e rastreabilidade alimentar.',
      deliverables: [
        'Gestão e distribuição de merenda escolar em estabelecimentos de ensino',
        'Confeção de refeições diárias para refeitórios corporativos e cantinas',
        'Acompanhamento nutricional e menus equilibrados',
        'Conformidade com os padrões de segurança alimentar do Ministério da Saúde',
      ],
      ctaLabel: 'Pedir proposta de alimentação',
    },
    en: {
      title: 'School Meals and Catering',
      shortTitle: 'School Catering',
      category: 'School meals',
      headline: 'School meals and collective catering, prepared and delivered on time.',
      summary:
        'School meal planning, daily meal preparation, strict nutritional quality control and sanitary compliance.',
      licenseNote:
        'Operations aligned with food safety standards and public procurement specifications for educational institutions and canteens.',
      technicalScope:
        'Planning, sourcing and preparation of collective meals under strict hygiene and food traceability controls.',
      deliverables: [
        'Management and distribution of school meals across educational facilities',
        'Daily meal preparation for corporate canteens and refectories',
        'Nutritional planning and balanced menu design',
        'Compliance with Ministry of Health food safety standards',
      ],
      ctaLabel: 'Request a catering proposal',
    },
  },
  {
    id: 'limpeza',
    image: 'limpeza-saneamento',
    slugPt: 'limpeza-e-saneamento',
    slugEn: 'cleaning-and-sanitation',
    code: 'CAE 82900 · SNCP Nº 671/SNCP/2025',
    pt: {
      title: 'Limpeza, Saneamento e Higienização',
      shortTitle: 'Limpeza e saneamento',
      category: 'Saneamento e higiene',
      headline: 'Limpeza industrial, desinfestação e jardinagem para edifícios públicos e privados.',
      summary:
        'Higiene especializada, desinfestação profunda de edifícios e escritórios, jardinagem e gestão de resíduos urbanos.',
      licenseNote:
        'Serviços licenciados de apoio empresarial (CAE 82900) para instalações governamentais, edifícios comerciais e espaços públicos.',
      technicalScope:
        'Manutenção predial, higienização técnica e controlo ambiental para edifícios administrativos, hospitalares e corporativos.',
      deliverables: [
        'Limpeza e desinfestação profunda de edifícios e escritórios corporativos',
        'Tratamento e gestão de resíduos sólidos urbanos',
        'Manutenção de áreas verdes, jardinagem e paisagismo',
        'Serviços de desratização, desinsetização e sanitização ambiental',
      ],
      ctaLabel: 'Pedir proposta de limpeza',
    },
    en: {
      title: 'Cleaning, Sanitation & Hygiene',
      shortTitle: 'Cleaning and sanitation',
      category: 'Sanitation and hygiene',
      headline: 'Industrial cleaning, pest control and landscaping for public and private buildings.',
      summary:
        'Specialized hygiene, deep pest control of buildings and offices, landscaping and urban waste management.',
      licenseNote:
        'Licensed business support services (CAE 82900) for government facilities, commercial buildings and public spaces.',
      technicalScope:
        'Facility maintenance, technical sanitation and environmental control for administrative, healthcare and corporate buildings.',
      deliverables: [
        'Deep cleaning and disinfection of corporate buildings and offices',
        'Urban solid waste treatment and management',
        'Green area maintenance, gardening and landscaping',
        'Pest control and environmental sanitization services',
      ],
      ctaLabel: 'Request a cleaning proposal',
    },
  },
  {
    id: 'informatica',
    image: 'informatica-redes',
    slugPt: 'informatica-e-redes',
    slugEn: 'it-equipment-and-networks',
    code: 'SNCP Nº 671/SNCP/2025',
    pt: {
      title: 'Materiais e Redes Informáticas',
      shortTitle: 'Informática e redes',
      category: 'Tecnologias de informação',
      headline: 'Redes, equipamento informático e assistência técnica.',
      summary:
        'Instalação de redes estruturadas, servidores, roteadores, suporte técnico e fornecimento de computadores, impressoras e consumíveis de TI.',
      licenseNote:
        'Soluções tecnológicas e aprovisionamento de equipamento informático certificado para empresas e instituições do Estado.',
      technicalScope:
        'Implementação de infraestruturas de comunicação de dados, segurança eletrónica e parque informático corporativo.',
      deliverables: [
        'Montagem e certificação de redes estruturadas de voz e dados (Fibra e Cobre)',
        'Fornecimento de servidores, computadores de secretária, portáteis e impressoras',
        'Sistemas de controlo de acessos e videovigilância CCTV',
        'Contratos de suporte técnico continuado e manutenção de hardware',
      ],
      ctaLabel: 'Pedir cotação de informática',
    },
    en: {
      title: 'IT Equipment and Networks',
      shortTitle: 'IT and networks',
      category: 'Information technology',
      headline: 'Networks, computer equipment and technical support.',
      summary:
        'Structured network installation, servers, routers, technical support and supply of computers, printers and IT consumables.',
      licenseNote:
        'Certified technology solutions and IT hardware procurement for corporate clients and public-sector institutions.',
      technicalScope:
        'Deployment of data communication infrastructures, electronic security systems and enterprise IT fleets.',
      deliverables: [
        'Structured voice and data network installation and certification (Fiber & Copper)',
        'Supply of servers, desktops, laptops and enterprise printers',
        'Access control and CCTV video surveillance systems',
        'Ongoing technical support contracts and hardware maintenance',
      ],
      ctaLabel: 'Request an IT quote',
    },
  },
  {
    id: 'escritorio',
    image: 'mobiliario-escritorio',
    slugPt: 'mobiliario-e-escritorio',
    slugEn: 'office-furniture-and-supplies',
    code: 'SNCP Nº 671/SNCP/2025',
    pt: {
      title: 'Mobiliário e Consumíveis de Escritório',
      shortTitle: 'Mobiliário e escritório',
      category: 'Mobiliário e material de escritório',
      headline: 'Mobiliário, equipamento e consumíveis para escritórios e serviços.',
      summary:
        'Fornecimento de secretárias, cadeiras ergonómicas, armários, divisórias e material de papelaria variado para corporações e instituições.',
      licenseNote:
        'Aprovisionamento corporativo com entrega e montagem em todo o território nacional angolano.',
      technicalScope:
        'Equipamento completo de ambientes administrativos e gabinetes executivos com mobiliário durável e consumíveis originais.',
      deliverables: [
        'Secretárias operacionais e de direção, cadeiras ergonómicas e mesas de reunião',
        'Armários metálicos e de madeira, blocos de gavetas e divisórias de escritório',
        'Material de papelaria, consumíveis de impressão e toners originais',
        'Entrega e montagem especializada em todo o território nacional',
      ],
      ctaLabel: 'Pedir cotação de mobiliário',
    },
    en: {
      title: 'Office Furniture and Supplies',
      shortTitle: 'Office and furniture',
      category: 'Office furniture and supplies',
      headline: 'Furniture, equipment and consumables for offices and services.',
      summary:
        'Supply of desks, ergonomic swivel chairs, cabinets, partitions and assorted stationery for corporations and public institutions.',
      licenseNote:
        'Corporate procurement with delivery and specialized assembly nationwide across Angola.',
      technicalScope:
        'Complete outfitting of administrative workspaces and executive offices with durable furniture and original consumables.',
      deliverables: [
        'Operational and executive desks, ergonomic chairs and conference tables',
        'Metallic and wooden cabinets, drawer units and office partitions',
        'Stationery, printing supplies and original toners',
        'Specialized nationwide delivery and assembly',
      ],
      ctaLabel: 'Request a furniture quote',
    },
  },
  {
    id: 'logistica',
    image: 'logistica',
    slugPt: 'logistica-e-planificacao',
    slugEn: 'logistics-and-planning',
    code: 'HUÍLA & LUANDA · COBERTURA NACIONAL',
    pt: {
      title: 'Logística e Planificação',
      shortTitle: 'Logística',
      category: 'Logística e abastecimento',
      headline: 'Transporte, armazenagem e planeamento de abastecimentos em todo o país.',
      summary:
        'Coordenação de transportes, otimização de stocks, armazenamento e planeamento operacional para cadeias de abastecimento.',
      licenseNote:
        'Base operacional na Huíla (Lubango) e sucursal em Luanda (Belas/Kifica) para cobertura eficiente no Sul e Centro-Norte.',
      technicalScope:
        'Planeamento e execução de operações logísticas integradas para projetos de média e grande escala em Angola.',
      deliverables: [
        'Gestão de frotas e transporte rodoviário de carga',
        'Armazenamento, controlo de stocks e distribuição capilar',
        'Planificação de rotas e otimização de prazos de entrega',
        'Apoio logístico dedicado a projetos na Huíla, Luanda e províncias adjacentes',
      ],
      ctaLabel: 'Pedir proposta de logística',
    },
    en: {
      title: 'Logistics and Planning',
      shortTitle: 'Logistics',
      category: 'Logistics and supply',
      headline: 'Transport, storage and supply planning across the country.',
      summary:
        'Transport coordination, inventory optimization, warehousing and operational planning for supply chains.',
      licenseNote:
        'Operational HQ in Huíla (Lubango) and branch in Luanda (Belas/Kifica) enabling efficient South and Central-North coverage.',
      technicalScope:
        'Planning and execution of integrated logistics operations for medium and large-scale projects across Angola.',
      deliverables: [
        'Fleet management and road cargo transportation',
        'Warehousing, stock control and regional distribution',
        'Route planning and delivery lead-time optimization',
        'Dedicated logistics support for projects in Huíla, Luanda and neighboring provinces',
      ],
      ctaLabel: 'Request a logistics proposal',
    },
  },
  {
    id: 'pesca',
    image: 'pescas',
    slugPt: 'recursos-pesqueiros',
    slugEn: 'fishery-resources-management',
    code: 'CADEIA DE FRIO & COMERCIALIZAÇÃO',
    pt: {
      title: 'Gestão de Recursos Pesqueiros',
      shortTitle: 'Recursos Pesqueiros',
      category: 'Recursos Pesqueiros',
      headline: 'Captura, congelação e venda de pescado.',
      summary:
        'Captação, congelação, conservação e comercialização de pescado com infraestrutura de frio e apoio às comunidades costeiras.',
      licenseNote:
        'Valorização sustentável dos recursos marinhos angolanos com cumprimento de normas sanitárias e cadeia de frio controlada.',
      technicalScope:
        'Processamento, conservação frigorífica e distribuição comercial de pescado fresco e congelado.',
      deliverables: [
        'Comercialização de pescado fresco e congelado de qualidade controlada',
        'Processamento, embalamento e conservação em câmaras frigoríficas',
        'Apoio ao desenvolvimento sustentável das comunidades piscatórias costeiras',
        'Distribuição de produtos do mar para redes hoteleiras, institucionais e mercados',
      ],
      ctaLabel: 'Pedir cotação de pescado',
    },
    en: {
      title: 'Fishery Resources Management',
      shortTitle: 'Fisheries',
      category: 'Fishery resources',
      headline: 'Fishing, freezing and sale of fish.',
      summary:
        'Catching, freezing, cold storage and commercialization of fish alongside sustainable support for coastal communities.',
      licenseNote:
        'Sustainable valorization of Angolan marine resources under strict sanitary and cold-chain control.',
      technicalScope:
        'Processing, cold storage preservation and commercial distribution of fresh and frozen fish.',
      deliverables: [
        'Commercialization of quality-controlled fresh and frozen fish',
        'Processing, packaging and cold-chamber preservation',
        'Support for the sustainable development of coastal fishing communities',
        'Distribution of seafood products to hospitality, institutional and retail networks',
      ],
      ctaLabel: 'Request a fish supply quote',
    },
  },
  {
    id: 'diversos',
    image: 'fornecimentos-diversos',
    slugPt: 'bens-e-servicos-diversos',
    slugEn: 'diverse-goods-and-services',
    code: 'CAE 82900 · SNCP Nº 671/SNCP/2025',
    pt: {
      title: 'Fornecimento de Bens e Serviços Diversos',
      shortTitle: 'Bens e serviços diversos',
      category: 'Aprovisionamento geral',
      headline: 'Víveres, material diverso e formação, num só fornecedor.',
      summary:
        'Fornecimento de víveres por grosso, transporte rodoviário de passageiros ou mercadorias e formação profissional corporativa.',
      licenseNote:
        'Fornecedor habilitado para resposta rápida a requisições múltiplas do setor público e empresarial.',
      technicalScope:
        'Soluções integradas de apoio empresarial para necessidades operacionais transversais e contratos de fornecimento contínuo.',
      deliverables: [
        'Fornecimento de víveres e bens alimentares por grosso',
        'Serviços de transporte rodoviário de pessoal e logística de mercadorias',
        'Programas de formação profissional e capacitação de equipas',
        'Aprovisionamento geral de consumíveis industriais e operacionais',
      ],
      ctaLabel: 'Pedir cotação',
    },
    en: {
      title: 'Diverse Goods and Services',
      shortTitle: 'Diverse Supply',
      category: 'General procurement',
      headline: 'Foodstuffs, general supplies and training from one supplier.',
      summary:
        'Wholesale foodstuff supply, road transport of passengers or cargo, and corporate professional training.',
      licenseNote:
        'Certified supplier equipped for multi-item procurement requests from public and private organizations.',
      technicalScope:
        'Integrated business support solutions for cross-functional operational requirements and ongoing supply contracts.',
      deliverables: [
        'Wholesale supply of foodstuffs and essential provisions',
        'Road transport for personnel and cargo logistics',
        'Corporate professional training and workforce development programs',
        'General procurement of industrial and operational consumables',
      ],
      ctaLabel: 'Request a quote',
    },
  },
];

export function getServiceBySlug(slug, lang) {
  return SERVICES.find((s) => (lang === 'en' ? s.slugEn === slug : s.slugPt === slug)) || null;
}
