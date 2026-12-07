export interface MockAd {
  id: string
  sponsor: string
  tag: string
  headline: string
  description: string
  ctaLabel: string
  disclaimerFinePrint: string
}

export const MOCK_ADS: MockAd[] = [
  {
    id: 'ad-curso-40min',
    sponsor: 'Academia Faria Limer de Oratória Vazia',
    tag: 'Masterclass Patrocinada',
    headline: 'Curso Executivo: Como falar 40 minutos em reunião sem dizer absolutamente nada',
    description:
      'Domine expressões como "destravar alfa assimétrico", "granularidade tática" e "sinergia cross-holding" antes do café esfriar.',
    ctaLabel: 'Garantir vaga (12x R$ 4.997)',
    disclaimerFinePrint: 'Certificado impresso em papel moeda imaginário.',
  },
  {
    id: 'ad-colete-puffer',
    sponsor: 'Alfaiataria Brigadeiro Sartorial',
    tag: 'Moda Corporativa',
    headline: 'Novo Colete Puffer Impermeável a Perguntas da Auditoria Externa',
    description:
      'Tecido térmico suíço projetado para salas com ar-condicionado em 16°C e balancetes com notas explicativas de 90 páginas.',
    ctaLabel: 'Encomendar no azul-marinho',
    disclaimerFinePrint: 'Bolsos internos cabem até 4 pen drives de planilhas.',
  },
  {
    id: 'ad-planilha-quantica',
    sponsor: 'QuantumSheet Enterprise AI',
    tag: 'SaaS Financeiro',
    headline: 'Planilha Quântica v9.4: Converta prejuízo operacional em "EBITDA Ajustado da Alma"',
    description:
      'Remove automaticamente despesas incômodas, multas e realidade macroeconômica com apenas um atalho de teclado.',
    ctaLabel: 'Testar demo criativa',
    disclaimerFinePrint: 'Incompatível com normas IFRS, CPC e leis da termodinâmica.',
  },
  {
    id: 'ad-beach-tennis-vip',
    sponsor: 'Arena Itaim Sand & Equity',
    tag: 'Networking & Lifestyle',
    headline: 'Clube VIP de Beach Tennis: Capte R$ 50 milhões entre um smash e um açaí zero',
    description:
      'Quadras cobertas com acústica ideal para prometer 300% do CDI sem ser ouvido pela mesa reguladora.',
    ctaLabel: 'Solicitar convite na fila',
    disclaimerFinePrint: 'Raquete de fibra de carbono vendida separadamente.',
  },
]
