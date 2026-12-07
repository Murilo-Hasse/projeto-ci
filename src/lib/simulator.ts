import type {
  EndingScenario,
  HealthStage,
  MockFund,
} from '@/data/mockFunds'

export interface SimulationInput {
  initialAmount: number
  months: number
  fund: MockFund
}

export interface SimulationPoint {
  month: number
  label: string
  declaredValue: number
  cdiBenchmarkValue: number
  accountingValue: number | null
}

export interface SimulationOutcome {
  points: SimulationPoint[]
  finalDeclared: number
  finalCdiBenchmark: number
  finalAccounting: number
  illusionGap: number
  plotTwistMonth: number
  endingScenario: EndingScenario
  endingHeadline: string
  endingDetail: string
  consolationPrize: string
}

const MONTHLY_CDI_RATE = 0.0095 // ~0,95% a.m. (~12% a.a. referência tradicional)

export function formatBRL(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 2,
  }).format(value)
}

export function formatCompactBRL(value: number): string {
  if (Math.abs(value) >= 1_000_000_000) {
    return `R$ ${(value / 1_000_000_000).toLocaleString('pt-BR', {
      maximumFractionDigits: 2,
    })} bi`
  }
  if (Math.abs(value) >= 1_000_000) {
    return `R$ ${(value / 1_000_000).toLocaleString('pt-BR', {
      maximumFractionDigits: 2,
    })} mi`
  }
  if (Math.abs(value) >= 1_000) {
    return `R$ ${(value / 1_000).toLocaleString('pt-BR', {
      maximumFractionDigits: 1,
    })} mil`
  }
  return formatBRL(value)
}

export function formatSignedPercent(value: number): string {
  const prefix = value > 0 ? '+' : ''
  return `${prefix}${value.toLocaleString('pt-BR', {
    minimumFractionDigits: 1,
    maximumFractionDigits: 2,
  })}%`
}

export interface FundFilterCriteria {
  searchQuery?: string
  stage?: HealthStage | 'all'
  onlyFgCriativo?: boolean
}

export function filterFunds(
  funds: readonly MockFund[],
  criteria: FundFilterCriteria,
): MockFund[] {
  const normalizedQuery = (criteria.searchQuery ?? '').trim().toLowerCase()
  const stage = criteria.stage ?? 'all'
  const onlyFg = Boolean(criteria.onlyFgCriativo)

  return funds.filter((fund) => {
    if (stage !== 'all' && fund.healthStage !== stage) {
      return false
    }
    if (onlyFg && !fund.fgCriativoCovered) {
      return false
    }
    if (!normalizedQuery) {
      return true
    }
    return (
      fund.name.toLowerCase().includes(normalizedQuery) ||
      fund.ticker.toLowerCase().includes(normalizedQuery) ||
      fund.category.toLowerCase().includes(normalizedQuery) ||
      fund.healthStatus.toLowerCase().includes(normalizedQuery)
    )
  })
}

export function groupFundsByStage(
  funds: readonly MockFund[],
): Record<HealthStage, MockFund[]> {
  return {
    'captacao-euforica': funds.filter(
      (f) => f.healthStage === 'captacao-euforica',
    ),
    'alquimia-contabil': funds.filter(
      (f) => f.healthStage === 'alquimia-contabil',
    ),
    'intervencao-mistica': funds.filter(
      (f) => f.healthStage === 'intervencao-mistica',
    ),
  }
}

export function calculatePortfolioSummary(funds: readonly MockFund[]) {
  if (funds.length === 0) {
    return {
      totalFunds: 0,
      totalDeclaredAumBillions: 0,
      avgDeclaredMonthlyPct: 0,
      avgAccountingPct: 0,
    }
  }

  const totalAumMillions = funds.reduce(
    (acc, fund) => acc + fund.aumDeclaredMillions,
    0,
  )
  const avgDeclaredMonthlyPct =
    funds.reduce((acc, fund) => acc + fund.declaredMonthlyReturnPct, 0) /
    funds.length
  const avgAccountingPct =
    funds.reduce((acc, fund) => acc + fund.accountingReturnPct, 0) /
    funds.length

  return {
    totalFunds: funds.length,
    totalDeclaredAumBillions: Number((totalAumMillions / 1000).toFixed(2)),
    avgDeclaredMonthlyPct: Number(avgDeclaredMonthlyPct.toFixed(2)),
    avgAccountingPct: Number(avgAccountingPct.toFixed(2)),
  }
}

export function simulateInvestment(input: SimulationInput): SimulationOutcome {
  const safeAmount = Math.max(100, Math.min(10_000_000, input.initialAmount))
  const safeMonths = Math.max(6, Math.min(36, Math.round(input.months)))
  const { fund } = input

  const monthlyDeclaredRate = fund.declaredMonthlyReturnPct / 100
  const plotTwistMonth = Math.max(4, Math.floor(safeMonths * 0.65))

  const points: SimulationPoint[] = []
  let finalDeclared = safeAmount
  let finalCdiBenchmark = safeAmount
  let finalAccounting = safeAmount

  for (let m = 0; m <= safeMonths; m += 1) {
    const declaredValue = Math.round(
      safeAmount * Math.pow(1 + monthlyDeclaredRate, m),
    )
    const cdiBenchmarkValue = Math.round(
      safeAmount * Math.pow(1 + MONTHLY_CDI_RATE, m),
    )

    let accountingValue: number | null
    if (m === 0) {
      accountingValue = safeAmount
    } else if (m < plotTwistMonth) {
      // Fase de ilusão suave: sobe levemente acima do CDI no extrato do app
      const honeymoonRate = MONTHLY_CDI_RATE * 1.35
      accountingValue = Math.round(safeAmount * Math.pow(1 + honeymoonRate, m))
      finalAccounting = accountingValue
    } else {
      const residualFactor = Math.max(
        0.0005,
        1 + fund.accountingReturnPct / 100,
      )
      if (fund.endingScenario === 'chart-evaporation' && m > plotTwistMonth) {
        // Gráfico some literalmente após o choque contábil
        accountingValue = null
        finalAccounting = Math.max(0.42, Number((safeAmount * residualFactor).toFixed(2)))
      } else if (fund.endingScenario === 'judicial-freeze') {
        accountingValue = 0.42
        finalAccounting = 0.42
      } else {
        // Rebranding: cai em escadinha a cada troca de nome do fundo
        const stepsAfter = m - plotTwistMonth + 1
        const decayed = safeAmount * Math.pow(0.55, stepsAfter)
        const floorValue = Math.max(12, Math.round(safeAmount * residualFactor))
        accountingValue = Math.max(floorValue, Math.round(decayed))
        finalAccounting = accountingValue
      }
    }

    finalDeclared = declaredValue
    finalCdiBenchmark = cdiBenchmarkValue

    points.push({
      month: m,
      label: `M${m}`,
      declaredValue,
      cdiBenchmarkValue,
      accountingValue,
    })
  }

  const endingMeta = getEndingCopy(fund.endingScenario, plotTwistMonth, fund.ticker)

  return {
    points,
    finalDeclared,
    finalCdiBenchmark,
    finalAccounting,
    illusionGap: Math.max(0, finalDeclared - finalAccounting),
    plotTwistMonth,
    endingScenario: fund.endingScenario,
    ...endingMeta,
  }
}

function getEndingCopy(
  scenario: EndingScenario,
  plotTwistMonth: number,
  ticker: string,
): {
  endingHeadline: string
  endingDetail: string
  consolationPrize: string
} {
  switch (scenario) {
    case 'judicial-freeze':
      return {
        endingHeadline: `Fogos de artifício no Mês ${plotTwistMonth - 1} → Bloqueio Cautelar Místico no Mês ${plotTwistMonth}!`,
        endingDetail: `Logo após o aplicativo soltar confetes digitais comemorando sua rentabilidade recorde em ${ticker}, o Conselho Monetário Místico decretou regime especial. Seu saldo líquido desbloqueado é de R$ 0,42 para custas de reconhecimento de firma.`,
        consolationPrize: '1 voucher de café expresso morno + lugar cativo na assembleia geral de credores.',
      }
    case 'chart-evaporation':
      return {
        endingHeadline: `Evaporação Gráfica Elegante detectada a partir do Mês ${plotTwistMonth}!`,
        endingDetail: `Quando a auditoria clicou em "exibir linhas ocultas" na carteira do ${ticker}, a linha de valor contábil literalmente desapareceu do gráfico e migrou para o plano astral.`,
        consolationPrize: 'PDF comemorativo de 48 páginas com fotos de águias sobrevoando a Avenida Brigadeiro Faria Lima.',
      }
    case 'faria-lima-rebrand':
      return {
        endingHeadline: `Triplo Rebranding Estratégico no Mês ${plotTwistMonth}!`,
        endingDetail: `O fundo ${ticker} mudou de nome três vezes em uma única tarde, converteu cotas sênior em créditos de quadra de areia e aplicou taxa de performance sobre o otimismo acumulado.`,
        consolationPrize: '1 viseira oficial de Beach Tennis bordada com o novo ticker provisório.',
      }
  }
}
