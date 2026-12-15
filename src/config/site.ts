export interface INavLink {
  label: string;
  href: string;
}

export interface IServiceConfig {
  id: string;
  code: string;
  badgeTag: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: readonly string[];
  imageId: string;
  imageSrc: string;
  imageAlt: string;
  whatsappMessage: string;
  reverseOnDesktop: boolean;
}

export interface IDifferentialItem {
  code: string;
  stepNumber: string;
  title: string;
  description: string;
  highlight: string;
  iconName: "map-pin" | "shield-check" | "wrench" | "package-check";
}

export interface IFaqItem {
  id: string;
  code: string;
  number: string;
  question: string;
  answer: string;
}

export const siteConfig = {
  brand: {
    name: "Tree Tecnologia",
    shortTagline: "Field Service & Infraestrutura B2B",
    regionLabel: "Presidente Prudente - SP e todo o Oeste Paulista",
    websiteUrl: "https://www.tree.tech.br",
    websiteDisplay: "www.tree.tech.br",
    logoMarkSrc: "/images/logo-tree-mark.webp",
    logoFullSrc: "/images/logo-tree.webp",
    logoAlt: "Tree Tecnologia — Parceiro técnico de Field Service no Oeste Paulista",
    headerLogoId: "logo-tree-tecnologia",
    footerLogoId: "logo-tree-footer",
  },
  contact: {
    whatsappNumber: "5518998156737",
    whatsappDisplay: "(18) 99815-6737",
    phoneHref: "tel:+5518998156737",
    defaultWhatsAppMessage:
      "Olá, equipe Tree Tecnologia! Gostaria de acionar atendimento técnico / parceria B2B em Presidente Prudente e Oeste Paulista.",
    email: "contato@tree.tech.br",
    defaultEmailSubject: "Parceria B2B / Field Service — Oeste Paulista (Tree Tecnologia)",
    defaultEmailBody:
      "Olá, equipe Tree Tecnologia,\n\nGostaria de alinhar atendimento técnico / parceria B2B na região de Presidente Prudente e Oeste Paulista.\n\n- Empresa / Integradora:\n- Cidade(s) da demanda:\n- Escopo (Field Service, Redes, Telecom ou Ponto de Apoio):\n- Prazo / SLA desejado:\n- Telefone para retorno:\n",
    locationSummary: "Base operacional em Presidente Prudente - SP • Atendimento em todo o Oeste Paulista",
  },
  coverageCities: [
    "Presidente Prudente (Hub)",
    "Assis",
    "Dracena",
    "Presidente Venceslau",
    "Presidente Epitácio",
    "Adamantina",
    "Osvaldo Cruz",
    "Rancharia",
    "Santo Anastácio",
    "Martinópolis",
    "Pirapozinho",
    "Regente Feijó",
  ] as const,
  seo: {
    title: "Tree Tecnologia | Field Service TI, Redes e Telecom em Presidente Prudente e Oeste Paulista",
    description:
      "Parceiro técnico B2B de Field Service, ativos de rede, cabeamento estruturado, suporte de TI in loco, telecomunicações e ponto de apoio com logística reversa em Presidente Prudente - SP e todo o Oeste Paulista.",
    keywords: [
      "Field Service Presidente Prudente",
      "Atendimento técnico TI Oeste Paulista",
      "Ponto de apoio técnico logística reversa Presidente Prudente",
      "Instalação switches roteadores Oeste Paulista",
      "Cabeamento estruturado Presidente Prudente",
      "Smart Hands Oeste Paulista",
      "Manutenção PABX VoIP Presidente Prudente",
      "Tree Tecnologia Presidente Prudente",
    ],
  },
  navLinks: [
    { label: "Início", href: "#inicio" },
    { label: "Cobertura", href: "#cobertura" },
    { label: "Serviços", href: "#ativos-rede" },
    { label: "Diferenciais", href: "#diferenciais" },
    { label: "Dúvidas", href: "#faq" },
    { label: "Contato", href: "#contato" },
  ] satisfies readonly INavLink[],
  footerNavLinks: [
    { label: "Cobertura Regional", href: "#cobertura" },
    { label: "Ativos de Rede", href: "#ativos-rede" },
    { label: "Redes Estruturadas", href: "#redes-estruturadas" },
    { label: "TI In Loco", href: "#ti-in-loco" },
    { label: "Telecomunicações", href: "#telecom" },
    { label: "Ponto de Apoio", href: "#ponto-apoio" },
    { label: "Diferenciais B2B", href: "#diferenciais" },
    { label: "Dúvidas Frequentes", href: "#faq" },
  ] satisfies readonly INavLink[],
  headerCtaLabel: "Acionar Equipe Técnica",
  hero: {
    badge: "NOC & FIELD SERVICE • OESTE PAULISTA",
    headlinePrefix: "Seu parceiro técnico presencial em",
    headlineAccent: "Presidente Prudente e todo o Oeste Paulista.",
    subheadline:
      "Atuamos em parceria estratégica com integradoras de TI, operadoras de telecom e redes corporativas que precisam de Field Service confiável, infraestrutura de redes, telecomunicações e base de logística reversa sob demanda na região.",
    primaryCta: "Acionar Equipe via WhatsApp",
    secondaryCta: "Explorar Serviços Técnicos",
    trustPoints: [
      "Hub em Presidente Prudente",
      "Smart Hands & Rollouts",
      "SLA e Evidência Fotográfica",
      "Ponto de Apoio & Reversa",
    ],
    telemetryPanel: {
      title: "MALHA OPERACIONAL REGIONAL",
      status: "DISPONÍVEL B2B",
      hubLabel: "HUB CENTRAL: PRESIDENTE PRUDENTE - SP",
      nodes: [
        { label: "Cobertura Territorial", value: "PP + 50 Municípios do Oeste" },
        { label: "Modelo de Operação", value: "Contrato SLA, Rollout & Avulso" },
        { label: "Atuação em Campo", value: "Smart Hands & Evidência Técnica" },
        { label: "Logística Técnica", value: "Ponto de Apoio & Reversa Local" },
      ],
      actionLabel: "ACIONAR EQUIPE AGORA",
    },
  },
  confidenceBand: {
    tagLeft: "TREE TECNOLOGIA • HUB PP",
    message:
      "Base operacional em Presidente Prudente com atendimento técnico presencial e logística reversa em todo o Oeste Paulista.",
    tagRight: "OESTE PAULISTA",
  },
  regionalOverview: {
    eyebrow: "COBERTURA ESTRATÉGICA NO INTERIOR",
    titlePrefix: "Sua operação no interior paulista",
    titleHighlight: "sem custo de deslocamento da matriz.",
    description:
      "Integradoras, operadoras e redes corporativas perdem prazo e margem enviando técnicos da capital para chamados no interior. A Tree Tecnologia atua como sua extensão operacional local com saída imediata de Presidente Prudente.",
    actionLabel: "Solicitar cobertura na minha cidade",
    card: {
      watermark: "PP",
      eyebrow: "PRESENÇA LOCAL COM SLA",
      title: "Operação regional estruturada para integradoras e filiais.",
      description:
        "Recebemos seus equipamentos na nossa base em Presidente Prudente, executamos o atendimento em campo em sintonia com seu NOC remoto e concluímos a devolução reversa com RAT e registro fotográfico completo.",
    },
  },
  servicesSectionHeader: {
    eyebrow: "ESCOPO TÉCNICO CORE BUSINESS",
    titlePrefix: "Infraestrutura, campo e logística técnica",
    titleHighlight: "em uma única parceria regional.",
    description:
      "Execução padronizada para chamados avulsos, projetos de implantação (rollouts), manutenção preventiva e atendimento sob SLA para empresas de todo o Brasil com operação no interior paulista.",
  },
  services: [
    {
      id: "ativos-rede",
      code: "SRV-01",
      badgeTag: "CORE & EDGE",
      category: "CAMADA DE ACESSO & CORE",
      title: "Ativos de Rede",
      subtitle: "Instalação, configuração e substituição de Roteadores, Switches e Access Points.",
      description:
        "Executamos o comissionamento físico e lógico de equipamentos corporativos com checklist de conectividade, validação de portas, uplinks em fibra e cobertura Wi-Fi em lojas, escritórios, clínicas e plantas industriais.",
      deliverables: [
        "Montagem em rack, energização e patch de uplinks em switches e roteadores",
        "Substituição programada ou emergencial (swap) com apoio ao NOC remoto",
        "Instalação e posicionamento de Access Points corporativos",
        "Registro fotográfico pós-execução e testes de link em campo",
      ],
      imageId: "img-srv-ativos-rede",
      imageSrc: "/images/srv-ativos-rede.webp",
      imageAlt:
        "Rack corporativo com switches gerenciáveis, roteadores e patch cords ópticos configurados pela Tree Tecnologia",
      whatsappMessage:
        "Olá! Preciso de atendimento para Ativos de Rede (Roteadores, Switches ou Access Points) na região de Presidente Prudente / Oeste Paulista.",
      reverseOnDesktop: false,
    },
    {
      id: "redes-estruturadas",
      code: "SRV-02",
      badgeTag: "CAT6 / RACKS",
      category: "CAMADA FÍSICA & ORGANIZAÇÃO",
      title: "Redes Estruturadas",
      subtitle: "Instalação e reparo de cabeamento estruturado, certificação de pontos e organização de racks.",
      description:
        "Padronizamos a infraestrutura física de dados e voz para eliminar falhas intermitentes. Realizamos lançamento de cabos, conectorização em patch panels, mapeamento, certificação e revitalização completa de racks.",
      deliverables: [
        "Passagem e reparo de cabeamento UTP (Cat5e/Cat6/Cat6a) e pontos de rede",
        "Certificação e identificação de pontos lógicos com mapeamento claro",
        "Organização, higienização técnica e readequação de racks e patch panels",
        "Correção de atenuação, ruído e conexões críticas em ambientes ativos",
      ],
      imageId: "img-srv-redes-estruturadas",
      imageSrc: "/images/srv-redes-estruturadas.webp",
      imageAlt:
        "Rack de telecomunicações com cabeamento estruturado organizado, patch panels identificados e fibras ópticas",
      whatsappMessage:
        "Olá! Gostaria de solicitar suporte ou orçamento para Redes Estruturadas e organização de racks no Oeste Paulista.",
      reverseOnDesktop: true,
    },
    {
      id: "ti-in-loco",
      code: "SRV-03",
      badgeTag: "SMART HANDS",
      category: "FIELD SERVICE & SMART HANDS",
      title: "Atendimento Técnico de TI In Loco",
      subtitle: "Field Service presencial, suporte a estações, servidores, periféricos e Smart Hands para equipes remotas.",
      description:
        "Somos os olhos e as mãos da sua equipe de TI centralizada no Oeste Paulista. Atuamos em chamados presenciais de N1/N2/N3 hardware, diagnóstico local e intervenções guiadas diretamente com seu time remoto.",
      deliverables: [
        "Smart Hands para equipes remotas de infraestrutura, NOC e Service Desk",
        "Manutenção e substituição de estações de trabalho, servidores e nobreaks",
        "Instalação e diagnóstico de periféricos corporativos, PDVs e coletores",
        "Acompanhamento de janelas de manutenção e testes operacionais in loco",
      ],
      imageId: "img-srv-suporte-ti",
      imageSrc: "/images/srv-suporte-ti.webp",
      imageAlt:
        "Técnico de Field Service realizando diagnóstico presencial com notebook e analisador de rede junto a servidor corporativo",
      whatsappMessage:
        "Olá! Precisamos de Atendimento Técnico de TI In Loco / Smart Hands na região de Presidente Prudente e Oeste Paulista.",
      reverseOnDesktop: false,
    },
    {
      id: "telecom",
      code: "SRV-04",
      badgeTag: "PABX & VOIP",
      category: "VOZ CORPORATIVA & TELEFONIA",
      title: "Telecomunicações",
      subtitle: "Instalação, configuração e manutenção de centrais telefônicas (PABX analógico, digital e IP/VoIP), ramais e troncos.",
      description:
        "Garantimos continuidade operacional em sistemas de telefonia corporativa, integrando tecnologia legada e plataformas IP modernas com testes de qualidade de áudio, roteamento de chamadas e estrutura de ramais.",
      deliverables: [
        "Implantação e manutenção de centrais PABX analógicas, digitais e IP/VoIP",
        "Ativação, remanejamento e testes de ramais internos e aparelhos IP",
        "Configuração e validação física de troncos telefônicos e gateways",
        "Diagnóstico de falhas de sinalização, ruídos e quedas de chamadas",
      ],
      imageId: "img-srv-telecom",
      imageSrc: "/images/srv-telecom.webp",
      imageAlt:
        "Rack de telecomunicações com gateways VoIP, módulos de central PABX e cabeamento de voz identificado",
      whatsappMessage:
        "Olá! Tenho demanda de Telecomunicações (PABX analógico/digital/VoIP, ramais ou troncos) no Oeste Paulista.",
      reverseOnDesktop: true,
    },
    {
      id: "ponto-apoio",
      code: "SRV-05",
      badgeTag: "HUB LOGÍSTICO",
      category: "BASE AVANÇADA & REVERSA",
      title: "Ponto de Apoio e Logística Reversa",
      subtitle: "Disponibilidade de ponto de apoio à equipe técnica na região, com recebimento, conferência, distribuição de peças/materiais e logística reversa.",
      description:
        "Elimine atrasos de transporte e gargalos de estoque em campo. Nossa base em Presidente Prudente recebe equipamentos enviados pela sua matriz ou distribuidor, realiza conferência, guarda segura, entrega ao técnico ou filial e devolução reversa.",
      deliverables: [
        "Recebimento programado e conferência física de peças, switches e sobressalentes",
        "Armazenagem segura e ponto de apoio operacional para equipes técnicas na região",
        "Distribuição ágil de materiais para chamados em Presidente Prudente e cidades vizinhas",
        "Triagem, embalagem e despacho organizado de logística reversa de ativos substituídos",
      ],
      imageId: "img-srv-ponto-apoio",
      imageSrc: "/images/srv-ponto-apoio.webp",
      imageAlt:
        "Base logística técnica com bancada ESD, maletas de equipamentos e estoque organizado para distribuição e logística reversa",
      whatsappMessage:
        "Olá! Gostaria de alinhar parceria de Ponto de Apoio Técnico e Logística Reversa em Presidente Prudente.",
      reverseOnDesktop: false,
    },
  ] satisfies readonly IServiceConfig[],
  differentialsSection: {
    eyebrow: "POR QUE OPERAR COM A TREE TECNOLOGIA",
    titlePrefix: "Estrutura regional pensada para",
    titleHighlight: "quem gerencia operações à distância.",
    description:
      "Reduza custos de deslocamento interestadual e ganhe previsibilidade técnica em campo com um parceiro dedicado ao Oeste Paulista.",
    items: [
      {
        code: "DIF-01",
        stepNumber: "01",
        title: "Cobertura no Oeste Paulista",
        description:
          "Base estratégica em Presidente Prudente - SP com mobilidade rápida para atender filiais, agências, lojas e unidades em toda a região.",
        highlight: "Presença Regional Real",
        iconName: "map-pin",
      },
      {
        code: "DIF-02",
        stepNumber: "02",
        title: "Foco em Parcerias e SLA",
        description:
          "Comunicação direta com gestores de TI, integradoras e operadoras, seguindo checklists, janelas programadas e relatório fotográfico.",
        highlight: "Governança & Evidências",
        iconName: "shield-check",
      },
      {
        code: "DIF-03",
        stepNumber: "03",
        title: "Smart Hands em Campo",
        description:
          "Atuação técnica precisa em conjunto com seu NOC ou Service Desk remoto, do acesso console local à substituição completa de ativos.",
        highlight: "Execução Guiada & Autônoma",
        iconName: "wrench",
      },
      {
        code: "DIF-04",
        stepNumber: "04",
        title: "Base Logística Local",
        description:
          "Recebimento, conferência, guarda e logística reversa de peças e ativos diretamente em Presidente Prudente para acelerar o SLA.",
        highlight: "Logística Reversa Integrada",
        iconName: "package-check",
      },
    ] satisfies readonly IDifferentialItem[],
  },
  faqSection: {
    eyebrow: "GOVERNANÇA & OPERAÇÃO B2B",
    titlePrefix: "Dúvidas",
    titleHighlight: "frequentes",
    description:
      "Transparência operacional sobre cobertura regional, modelos de contratação, janelas técnicas e funcionamento da nossa base em Presidente Prudente.",
    ctaLabel: "Falar com a equipe técnica",
    items: [
      {
        id: "faq-cidades",
        code: "FAQ-01",
        number: "01",
        question: "Quais municípios do Oeste Paulista a Tree Tecnologia atende?",
        answer:
          "Operamos a partir da nossa base central em Presidente Prudente - SP cobrindo todo o Oeste Paulista, incluindo Assis, Dracena, Presidente Venceslau, Presidente Epitácio, Adamantina, Osvaldo Cruz, Rancharia, Santo Anastácio, Martinópolis, Pirapozinho, Regente Feijó e municípios vizinhos sob consulta de rota.",
      },
      {
        id: "faq-modelos",
        code: "FAQ-02",
        number: "02",
        question: "Vocês atuam por chamado avulso, rollout ou contrato recorrente com SLA?",
        answer:
          "Atendemos nas três modalidades B2B: acionamento sob demanda (chamado avulso), projetos de implantação multi-unidades (rollouts e migrações tecnológicas) e contratos recorrentes de Field Service com SLA e atendimento dedicado para integradoras e empresas com filiais na região.",
      },
      {
        id: "faq-evidencias",
        code: "FAQ-03",
        number: "03",
        question: "Como é feita a validação do atendimento com nosso NOC ou TI matriz?",
        answer:
          "Nossos técnicos atuam em linha direta com o seu NOC ou analista responsável durante toda a intervenção (Smart Hands), realizando acesso console, testes de conectividade, identificação física e envio de RAT / checklist com registro fotográfico antes da liberação do chamado.",
      },
      {
        id: "faq-logistica",
        code: "FAQ-04",
        number: "04",
        question: "Como funciona o Ponto de Apoio e a Logística Reversa em Presidente Prudente?",
        answer:
          "Sua empresa ou transportadora despacha switches, roteadores, PDVs ou peças sobressalentes direto para nossa base em Presidente Prudente. Realizamos conferência no recebimento, guarda organizada, transporte ao local do chamado pelo próprio técnico e embalagem/postagem reversa do ativo substituído.",
      },
      {
        id: "faq-janelas",
        code: "FAQ-05",
        number: "05",
        question: "É possível agendar janelas fora do horário comercial e faturamento PJ?",
        answer:
          "Sim. Realizamos intervenções programadas em janelas noturnas ou finais de semana para evitar parada de lojas, agências e plantas produtivas, com atendimento formal B2B e emissão de Nota Fiscal de serviços.",
      },
    ] satisfies readonly IFaqItem[],
  },
  finalCta: {
    badge: "PARCERIAS B2B & ACIONAMENTO SOB DEMANDA",
    titlePrefix: "Precisa de um parceiro técnico confiável",
    titleHighlight: "no Oeste Paulista?",
    description:
      "Fale diretamente com a equipe da Tree Tecnologia pelo WhatsApp ou envie o escopo por e-mail corporativo para estruturar atendimentos recorrentes, rollouts ou uso do nosso Ponto de Apoio em Presidente Prudente - SP.",
    primaryCta: "Iniciar Parceria via WhatsApp",
    emailCta: "Solicitar Proposta por E-mail",
    secondaryLabel:
      "Atendimento comercial e operacional B2B para integradoras de TI, operadoras de telecom e empresas multi-filiais.",
  },
  footer: {
    brandSummary:
      "Parceiro técnico regional de Field Service, ativos de rede, cabeamento estruturado, telecomunicações e logística reversa em Presidente Prudente - SP.",
    contactTitle: "CONTATO",
    linksTitle: "NAVEGAÇÃO",
    coverageTitle: "COBERTURA",
    coverageText:
      "Base operacional em Presidente Prudente - SP com atendimento presencial em mais de 50 municípios do Oeste Paulista.",
    copyright: "Tree Tecnologia. Todos os direitos reservados.",
  },
} as const;
