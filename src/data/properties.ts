export type PropertyCategory =
  | 'Casas'
  | 'Apartamentos'
  | 'Terrenos'
  | 'Imóveis comerciais';

export type TransactionPurpose = 'Comprar' | 'Alugar';

export interface PropertyListing {
  id: string;
  title: string;
  category: PropertyCategory;
  categorySingular: string;
  purpose: TransactionPurpose;
  neighborhood: string;
  city: string;
  regionKey: string;
  bedrooms: number;
  bathrooms: number;
  parkingSpaces: number;
  areaSqm: number;
  priceFormatted: string;
  pricePeriod?: string;
  imageUrl?: string;
  visualType: 'photo' | 'topographic';
  summary: string;
  highlights: string[];
  codePlaceholder: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  locationLabel: string;
  description: string;
  imageUrl: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  iconName: 'key' | 'file-check' | 'building' | 'compass';
}

export interface DifferentialItem {
  number: string;
  title: string;
  description: string;
}

export const AGENCY_INFO = {
  name: 'Casa Nobre',
  legalName: 'Casa Nobre Imóveis',
  tagline: 'Consultoria Imobiliária & Arquitetura Residencial',
  creciPlaceholder: 'CRECI-SP 00000-J (Registro ilustrativo editável)',
  phoneDisplay: '(11) 3000-0000',
  whatsappDisplay: '(11) 90000-0000',
  email: 'contato@casanobre-exemplo.com.br',
  address: 'Av. Exemplo Institucional, 1450 — Jardins, São Paulo/SP',
  addressNote: 'Endereço fictício editável para demonstração',
  openingHours: 'Segunda a Sexta, 9h às 19h · Sábados, 9h às 14h',
  heroImage: '/src/assets/images/hero_modern_residence_1796141734992.jpg',
  officeImage: '/src/assets/images/agency_office_lounge_1796141737306.jpg',
} as const;

export const REGION_OPTIONS = [
  'Todas as regiões',
  'São Paulo — Jardins',
  'São Paulo — Itaim Bibi',
  'São Paulo — Faria Lima',
  'Santana de Parnaíba — Alphaville',
] as const;

export const PROPERTIES: PropertyListing[] = [
  {
    id: 'residencia-jardins-travertino',
    title: 'Residência Jardim Botânico',
    category: 'Casas',
    categorySingular: 'Casa contemporânea',
    purpose: 'Comprar',
    neighborhood: 'Jardins',
    city: 'São Paulo — SP',
    regionKey: 'São Paulo — Jardins',
    bedrooms: 4,
    bathrooms: 5,
    parkingSpaces: 4,
    areaSqm: 480,
    priceFormatted: 'R$ 5.400.000',
    imageUrl: '/src/assets/images/property_casa_moderna_1796141736566.jpg',
    visualType: 'photo',
    summary:
      'Projeto residencial ilustrativo com fachada em mármore travertino, brises em madeira natural e integração completa entre sala de estar, pátio arborizado e piscina aquecida.',
    highlights: [
      '4 suítes amplas com iluminação natural',
      'Área gourmet coberta integrada ao jardim',
      'Sistema ilustrativo de aquecimento solar',
      'Garagem coberta para 4 veículos',
    ],
    codePlaceholder: 'REF-DEMO-101',
  },
  {
    id: 'apartamento-mirante-itaim',
    title: 'Apartamento Mirante do Parque',
    category: 'Apartamentos',
    categorySingular: 'Apartamento de alto padrão',
    purpose: 'Alugar',
    neighborhood: 'Itaim Bibi',
    city: 'São Paulo — SP',
    regionKey: 'São Paulo — Itaim Bibi',
    bedrooms: 3,
    bathrooms: 4,
    parkingSpaces: 3,
    areaSqm: 235,
    priceFormatted: 'R$ 24.500',
    pricePeriod: '/mês',
    imageUrl: '/src/assets/images/property_apartamento_sala_1796141735904.jpg',
    visualType: 'photo',
    summary:
      'Unidade demonstrativa em andar alto com vista livre para a copa das árvores, marcenaria sob medida em nogueira, piso em carvalho europeu e esquadrias acústicas.',
    highlights: [
      'Living panorâmico com pé-direito elevado',
      '3 suítes com armários planejados',
      'Elevador privativo com controle de acesso',
      'Lazer completo no condomínio ilustrativo',
    ],
    codePlaceholder: 'REF-DEMO-102',
  },
  {
    id: 'cobertura-gourmet-jardins',
    title: 'Cobertura Terraço Travertino',
    category: 'Apartamentos',
    categorySingular: 'Apartamento cobertura',
    purpose: 'Comprar',
    neighborhood: 'Jardins',
    city: 'São Paulo — SP',
    regionKey: 'São Paulo — Jardins',
    bedrooms: 3,
    bathrooms: 4,
    parkingSpaces: 3,
    areaSqm: 310,
    priceFormatted: 'R$ 4.180.000',
    imageUrl: '/src/assets/images/property_cozinha_gourmet_1796141736660.jpg',
    visualType: 'photo',
    summary:
      'Cobertura fictícia pensada para quem valoriza gastronomia e convivência: cozinha aberta com ilha monolítica em pedra natural, terraço paisagístico e sala de jantar iluminada.',
    highlights: [
      'Ilha gourmet integrada à sala de jantar',
      'Terraço externo com paisagismo privativo',
      'Acabamentos ilustrativos em carvalho e latão',
      'Depósito privativo no subsolo',
    ],
    codePlaceholder: 'REF-DEMO-103',
  },
  {
    id: 'conjunto-corporativo-faria-lima',
    title: 'Laje Corporativa Horizonte',
    category: 'Imóveis comerciais',
    categorySingular: 'Imóvel comercial',
    purpose: 'Alugar',
    neighborhood: 'Faria Lima',
    city: 'São Paulo — SP',
    regionKey: 'São Paulo — Faria Lima',
    bedrooms: 0,
    bathrooms: 6,
    parkingSpaces: 10,
    areaSqm: 620,
    priceFormatted: 'R$ 68.000',
    pricePeriod: '/mês',
    imageUrl: '/src/assets/images/property_edificio_comercial_1796141737429.jpg',
    visualType: 'photo',
    summary:
      'Andar corporativo demonstrativo em edifício de arquitetura contemporânea, fachada pele de vidro de alta eficiência térmica, piso elevado e auditório modular.',
    highlights: [
      'Planta livre sem pilares centrais',
      'Recepção corporativa com pé-direito triplo',
      'Certificação ambiental ilustrativa',
      '10 vagas de garagem vinculadas',
    ],
    codePlaceholder: 'REF-DEMO-104',
  },
  {
    id: 'villa-sunset-alphaville',
    title: 'Villa Horizonte da Serra',
    category: 'Casas',
    categorySingular: 'Casa em condomínio',
    purpose: 'Alugar',
    neighborhood: 'Alphaville',
    city: 'Santana de Parnaíba — SP',
    regionKey: 'Santana de Parnaíba — Alphaville',
    bedrooms: 5,
    bathrooms: 6,
    parkingSpaces: 6,
    areaSqm: 690,
    priceFormatted: 'R$ 36.000',
    pricePeriod: '/mês',
    imageUrl: '/src/assets/images/hero_modern_residence_1796141734992.jpg',
    visualType: 'photo',
    summary:
      'Residência ilustrativa com balanços estruturais em concreto aparente e madeira cumaru, piscina com borda infinita voltada para o poente e privacidade cercada por mata nativa.',
    highlights: [
      'Piscina com borda infinita e deck solar',
      '5 suítes com varanda privativa',
      'Home theater e escritório independente',
      'Condomínio fechado com portaria 24h ilustrativa',
    ],
    codePlaceholder: 'REF-DEMO-105',
  },
  {
    id: 'terreno-reserva-alphaville',
    title: 'Lote Panorâmico Reserva Sul',
    category: 'Terrenos',
    categorySingular: 'Terreno em condomínio',
    purpose: 'Comprar',
    neighborhood: 'Alphaville',
    city: 'Santana de Parnaíba — SP',
    regionKey: 'Santana de Parnaíba — Alphaville',
    bedrooms: 0,
    bathrooms: 0,
    parkingSpaces: 0,
    areaSqm: 1250,
    priceFormatted: 'R$ 1.890.000',
    visualType: 'topographic',
    summary:
      'Terreno ilustrativo de esquina com topografia suavemente aclive, frente ampla de 28 metros, orientação solar norte privilegiada e vista permanente para área de preservação.',
    highlights: [
      'Área total ilustrativa de 1.250 m²',
      'Frente de 28 m por 44,6 m de profundidade',
      'Infraestrutura subterrânea de energia e fibra',
      'Estudo preliminar de implantação incluso',
    ],
    codePlaceholder: 'REF-DEMO-106',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Compra de imóveis',
    description:
      'Curadoria criteriosa de casas, apartamentos, terrenos e salas comerciais alinhados ao seu perfil de moradia ou investimento, com análise documental completa.',
    iconName: 'key',
  },
  {
    number: '02',
    title: 'Aluguel de imóveis',
    description:
      'Locação ágil e transparente de unidades residenciais e corporativas selecionadas, com suporte contratual claro para inquilinos e proprietários.',
    iconName: 'building',
  },
  {
    number: '03',
    title: 'Venda de propriedades',
    description:
      'Posicionamento estratégico de imóveis no mercado com produção visual dedicada, avaliação comparativa realista e qualificação rigorosa de interessados.',
    iconName: 'file-check',
  },
  {
    number: '04',
    title: 'Consultoria imobiliária',
    description:
      'Orientação técnica, financeira e jurídica em todas as etapas da negociação para decisões seguras e preservação de patrimônio a longo prazo.',
    iconName: 'compass',
  },
];

export const DIFFERENTIALS: DifferentialItem[] = [
  {
    number: '01',
    title: 'Atendimento personalizado',
    description:
      'Cada cliente é atendido por consultores dedicados que compreendem rotina, prioridades arquitetônicas e objetivos patrimoniais antes de sugerir visitas.',
  },
  {
    number: '02',
    title: 'Transparência nas negociações',
    description:
      'Informações objetivas sobre valores, encargos, matrículas e condições contratuais desde o primeiro contato até a entrega das chaves.',
  },
  {
    number: '03',
    title: 'Variedade de imóveis',
    description:
      'Portfólio equilibrado entre residências contemporâneas, apartamentos bem localizados, terrenos em condomínio e endereços corporativos.',
  },
  {
    number: '04',
    title: 'Acompanhamento profissional',
    description:
      'Suporte estruturado em vistorias, conferência documental, aprovações e formalização de escritura ou contrato de locação.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-casas',
    title: 'Arquitetura Residencial Contemporânea',
    category: 'Casas modernas',
    locationLabel: 'Projeto ilustrativo · Jardins',
    description:
      'Volumetria em travertino e brises de madeira natural integrando fachada, jardim tropical e área de convivência externa.',
    imageUrl: '/src/assets/images/property_casa_moderna_1796141736566.jpg',
  },
  {
    id: 'gal-salas',
    title: 'Living com Vista Panorâmica',
    category: 'Salas de estar',
    locationLabel: 'Projeto ilustrativo · Itaim Bibi',
    description:
      'Amplas esquadrias do piso ao teto privilegiam a luz natural e conectam o estar principal à paisagem arborizada.',
    imageUrl: '/src/assets/images/property_apartamento_sala_1796141735904.jpg',
  },
  {
    id: 'gal-cozinhas',
    title: 'Cozinha Gourmet e Sala de Jantar',
    category: 'Cozinhas',
    locationLabel: 'Projeto ilustrativo · Cobertura',
    description:
      'Ilha central em pedra natural combinada a marcenaria ripada em carvalho e iluminação indireta acolhedora.',
    imageUrl: '/src/assets/images/property_cozinha_gourmet_1796141736660.jpg',
  },
  {
    id: 'gal-externa',
    title: 'Área Externa e Piscina ao Entardecer',
    category: 'Áreas externas',
    locationLabel: 'Projeto ilustrativo · Alphaville',
    description:
      'Espelho d’água com borda infinita e terraço coberto desenhados para momentos de descanso com privacidade.',
    imageUrl: '/src/assets/images/hero_modern_residence_1796141734992.jpg',
  },
  {
    id: 'gal-comercial',
    title: 'Torre Corporativa e Praça de Acesso',
    category: 'Imóveis comerciais',
    locationLabel: 'Projeto ilustrativo · Faria Lima',
    description:
      'Fachada envidraçada com aletas metálicas e térreo integrado ao passeio público para empresas que valorizam presença.',
    imageUrl: '/src/assets/images/property_edificio_comercial_1796141737429.jpg',
  },
  {
    id: 'gal-escritorio',
    title: 'Sala de Atendimento Privativo',
    category: 'Apartamentos & Escritório',
    locationLabel: 'Sede ilustrativa · Casa Nobre',
    description:
      'Ambiente reservado na sede da imobiliária para reuniões consultivas, análise de projetos e assinatura de contratos.',
    imageUrl: '/src/assets/images/agency_office_lounge_1796141737306.jpg',
  },
];
