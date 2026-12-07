export type HealthStage =
  | 'captacao-euforica'
  | 'alquimia-contabil'
  | 'intervencao-mistica'

export type RiskAppetite = 'conservador-criativo' | 'moderado-alavancado' | 'arrojado-astral'

export type EndingScenario =
  | 'judicial-freeze'
  | 'chart-evaporation'
  | 'faria-lima-rebrand'

export interface MockFund {
  id: string
  ticker: string
  name: string
  category: string
  manager: string
  custodian: string
  declaredMonthlyReturnPct: number
  declaredLabel: string
  accountingReturnPct: number
  accountingLabel: string
  cdiPercentageLabel: string
  healthStatus: string
  healthStage: HealthStage
  riskAppetite: RiskAppetite
  endingScenario: EndingScenario
  minimumInvestment: number
  liquidityLabel: string
  aumDeclaredMillions: number
  fgCriativoCovered: boolean
  corporateLeroLero: string
  auditorFootnote: string
}

export const HEALTH_STAGE_META: Record<
  HealthStage,
  {
    title: string
    subtitle: string
    badgeClass: string
  }
> = {
  'captacao-euforica': {
    title: 'Captação Eufórica',
    subtitle: 'Fase de coquetel, colete novo e PowerPoint brilhando',
    badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  },
  'alquimia-contabil': {
    title: 'Alquimia Contábil',
    subtitle: 'Esmaecendo com elegância em notas explicativas de rodapé',
    badgeClass: 'bg-amber-50 text-amber-900 border-amber-200',
  },
  'intervencao-mistica': {
    title: 'Sob Intervenção Mística',
    subtitle: 'Liquidez transferida para o plano espiritual',
    badgeClass: 'bg-rose-50 text-rose-900 border-rose-200',
  },
}

export const MOCK_FUNDS: MockFund[] = [
  {
    id: 'agua-de-marco-prev',
    ticker: 'AGMR11',
    name: 'Fundo de Previdência Água de Março S.A.',
    category: 'Previdência Privada Criativa',
    manager: 'Mestre Asset & Vibe Management',
    custodian: 'Custódia São Nunca DTVM',
    declaredMonthlyReturnPct: 18.5,
    declaredLabel: '+18,5% a.m. (Teórico no Pitch)',
    accountingReturnPct: -99.8,
    accountingLabel: '-99,8% (Contábil Auditado)',
    cdiPercentageLabel: '340% do CDI Imaginário',
    healthStatus: 'Esmaecendo com elegância',
    healthStage: 'alquimia-contabil',
    riskAppetite: 'conservador-criativo',
    endingScenario: 'chart-evaporation',
    minimumInvestment: 1000,
    liquidityLabel: 'D+1825 (dias úteis lunares)',
    aumDeclaredMillions: 4280,
    fgCriativoCovered: true,
    corporateLeroLero:
      'Orquestramos sinergias previdenciárias assimétricas via desintermediação de passivos ilíquidos, capturando alfa estrutural em janelas pluviométricas de fim de estação.',
    auditorFootnote:
      '94% do patrimônio alocado em debêntures perpétuas emitidas por uma fábrica de guarda-chuvas solares.',
  },
  {
    id: 'cdb-alquimia-310',
    ticker: 'CDBM310',
    name: 'CDB Pós-Fixado Alquimia Líquida 310% CDI',
    category: 'Renda Fixa Desafiadora da Gravidade',
    manager: 'Tesouraria Banco Mestre S.A.',
    custodian: 'Câmara de Liquidação Otimista',
    declaredMonthlyReturnPct: 3.2,
    declaredLabel: '+3,2% a.m. (Garantido verbalmente)',
    accountingReturnPct: -87.4,
    accountingLabel: '-87,4% (Após marcação à realidade)',
    cdiPercentageLabel: '310% do CDI na vitrine',
    healthStatus: 'Captação em ritmo de carnaval',
    healthStage: 'captacao-euforica',
    riskAppetite: 'conservador-criativo',
    endingScenario: 'judicial-freeze',
    minimumInvestment: 500,
    liquidityLabel: 'Diária (até alguém tentar sacar)',
    aumDeclaredMillions: 9150,
    fgCriativoCovered: true,
    corporateLeroLero:
      'Potencializamos o carrego tático de títulos bancários por meio de alavancagem reputacional cruzada e distribuição gamificada em plataformas de assessoria.',
    auditorFootnote:
      'Cobertura pelo FG-Criativo limitada a um voucher de café coado especial por CPF.',
  },
  {
    id: 'precatorio-astral-fim',
    ticker: 'ASTR42',
    name: 'Fundo Precatório Astral FIM Crédito Privado',
    category: 'Direitos Creditórios Transcendentais',
    manager: 'Oráculo Capital Partners',
    custodian: 'Cartório 7º Ofício de Atlântida',
    declaredMonthlyReturnPct: 45.0,
    declaredLabel: '+45,0% a.m. (Reavaliação holística)',
    accountingReturnPct: -99.95,
    accountingLabel: '-99,95% (Valor de liquidação)',
    cdiPercentageLabel: '890% do CDI Cósmico',
    healthStatus: 'Sob intervenção mística',
    healthStage: 'intervencao-mistica',
    riskAppetite: 'arrojado-astral',
    endingScenario: 'judicial-freeze',
    minimumInvestment: 5000,
    liquidityLabel: 'D+Infinito (após trânsito julgado)',
    aumDeclaredMillions: 6720,
    fgCriativoCovered: false,
    corporateLeroLero:
      'Monetizamos créditos judiciais do Império do Brasil corrigidos por índices proprietários de otimismo institucional, destravando valor oculto em balanços circulares.',
    auditorFootnote:
      'Os ativos subjacentes dependem de despacho assinado por Dom Pedro II com firma reconhecida.',
  },
  {
    id: 'torre-espelhada-fii',
    ticker: 'TORR11',
    name: 'FII Torre de Papel Espelhada Brigadeiro',
    category: 'Imobiliário Corporativo Virtual',
    manager: 'Mestre Real Estate & Coletes',
    custodian: 'Custódia São Nunca DTVM',
    declaredMonthlyReturnPct: 8.4,
    declaredLabel: '+8,4% a.m. (Yield projetado)',
    accountingReturnPct: -64.2,
    accountingLabel: '-64,2% (Vacância de 112%)',
    cdiPercentageLabel: '195% do CDI + Dividendos em Mimo',
    healthStatus: 'Rebranding estratégico em curso',
    healthStage: 'captacao-euforica',
    riskAppetite: 'moderado-alavancado',
    endingScenario: 'faria-lima-rebrand',
    minimumInvestment: 100,
    liquidityLabel: 'D+2 no book imaginário',
    aumDeclaredMillions: 2340,
    fgCriativoCovered: false,
    corporateLeroLero:
      'Reposicionamos lajes triple-A conceituais com contratos atípicos celebrados entre subsidiárias do próprio conglomerado para maximizar ocupação contábil.',
    auditorFootnote:
      'O único inquilino é outro fundo gerido na mesma mesa ao lado da máquina de expresso.',
  },
  {
    id: 'horizonte-circular-fic',
    ticker: 'CIRC99',
    name: 'FIC FIM Espelho Infinito Multiestratégia',
    category: 'Fundo de Fundos Autorreferentes',
    manager: 'Mestre Asset & Vibe Management',
    custodian: 'Câmara de Liquidação Otimista',
    declaredMonthlyReturnPct: 12.8,
    declaredLabel: '+12,8% a.m. (Cota sobre cota)',
    accountingReturnPct: -93.1,
    accountingLabel: '-93,1% (Desfazimento do loop)',
    cdiPercentageLabel: '260% do CDI Recursivo',
    healthStatus: 'Esmaecendo com elegância',
    healthStage: 'alquimia-contabil',
    riskAppetite: 'moderado-alavancado',
    endingScenario: 'faria-lima-rebrand',
    minimumInvestment: 2500,
    liquidityLabel: 'D+360 com taxa de saída emocional',
    aumDeclaredMillions: 5490,
    fgCriativoCovered: false,
    corporateLeroLero:
      'Arquitetura proprietária em que o Fundo A compra cotas do Fundo B, que financia debêntures da Holding C, que aporta novamente no Fundo A gerando valor perpétuo.',
    auditorFootnote:
      'Diagrama societário causou vertigem labiríntica em três equipes independentes de compliance.',
  },
  {
    id: 'previdencia-fenix-soberana',
    ticker: 'FENX77',
    name: 'Plano PGBL Fênix Institucional Premium',
    category: 'Previdência de Institutos & Regimes',
    manager: 'Mestre Institucional S.A.',
    custodian: 'Cartório 7º Ofício de Atlântida',
    declaredMonthlyReturnPct: 24.0,
    declaredLabel: '+24,0% a.m. (Meta atuarial mágica)',
    accountingReturnPct: -98.4,
    accountingLabel: '-98,4% (Provisão integral)',
    cdiPercentageLabel: '420% do CDI Atuarial',
    healthStatus: 'Sob intervenção mística',
    healthStage: 'intervencao-mistica',
    riskAppetite: 'arrojado-astral',
    endingScenario: 'chart-evaporation',
    minimumInvestment: 10000,
    liquidityLabel: 'Carência até o próximo cometa Halley',
    aumDeclaredMillions: 7810,
    fgCriativoCovered: false,
    corporateLeroLero:
      'Superamos metas atuariais severas combinando letras financeiras subordinadas de emissão amigável com governança baseada em entusiasmo coletivo.',
    auditorFootnote:
      'Apresentação institucional continha 48 slides com águias voando e nenhuma demonstração de fluxo de caixa.',
  },
]
