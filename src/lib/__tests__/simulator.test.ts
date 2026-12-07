import { describe, expect, it } from 'vitest'
import { MOCK_FUNDS } from '@/data/mockFunds'
import {
  calculatePortfolioSummary,
  filterFunds,
  formatBRL,
  formatCompactBRL,
  formatSignedPercent,
  groupFundsByStage,
  simulateInvestment,
} from '@/lib/simulator'

describe('simulator utilities and financial engine', () => {
  it('formats currency and percentages in pt-BR locale', () => {
    expect(formatBRL(10000)).toContain('10.000,00')
    expect(formatCompactBRL(500)).toContain('500,00')
    expect(formatCompactBRL(25_000)).toBe('R$ 25 mil')
    expect(formatCompactBRL(4_500_000)).toBe('R$ 4,5 mi')
    expect(formatCompactBRL(2_300_000_000)).toBe('R$ 2,3 bi')
    expect(formatSignedPercent(18.5)).toBe('+18,5%')
    expect(formatSignedPercent(-99.8)).toBe('-99,8%')
  })

  it('filters funds by search query, stage, and FG-Criativo badge', () => {
    const byTicker = filterFunds(MOCK_FUNDS, { searchQuery: 'agmr11' })
    expect(byTicker).toHaveLength(1)
    expect(byTicker[0].id).toBe('agua-de-marco-prev')

    const byStage = filterFunds(MOCK_FUNDS, { stage: 'intervencao-mistica' })
    expect(byStage.length).toBeGreaterThanOrEqual(2)
    expect(byStage.every((f) => f.healthStage === 'intervencao-mistica')).toBe(
      true,
    )

    const onlyFg = filterFunds(MOCK_FUNDS, { onlyFgCriativo: true })
    expect(onlyFg.length).toBeGreaterThan(0)
    expect(onlyFg.every((f) => f.fgCriativoCovered)).toBe(true)

    const empty = filterFunds(MOCK_FUNDS, { searchQuery: 'inexistente-xyz' })
    expect(empty).toHaveLength(0)
  })

  it('groups funds into the three Kanban health columns', () => {
    const grouped = groupFundsByStage(MOCK_FUNDS)
    const totalGrouped =
      grouped['captacao-euforica'].length +
      grouped['alquimia-contabil'].length +
      grouped['intervencao-mistica'].length

    expect(totalGrouped).toBe(MOCK_FUNDS.length)
  })

  it('calculates portfolio summary for populated and empty lists', () => {
    const emptySummary = calculatePortfolioSummary([])
    expect(emptySummary.totalFunds).toBe(0)
    expect(emptySummary.totalDeclaredAumBillions).toBe(0)

    const fullSummary = calculatePortfolioSummary(MOCK_FUNDS)
    expect(fullSummary.totalFunds).toBe(MOCK_FUNDS.length)
    expect(fullSummary.totalDeclaredAumBillions).toBeGreaterThan(30)
    expect(fullSummary.avgDeclaredMonthlyPct).toBeGreaterThan(0)
    expect(fullSummary.avgAccountingPct).toBeLessThan(0)
  })

  it('simulates chart-evaporation scenario with null points after plotTwistMonth', () => {
    const evaporationFund = MOCK_FUNDS.find(
      (f) => f.endingScenario === 'chart-evaporation',
    )!
    const result = simulateInvestment({
      initialAmount: 10_000,
      months: 12,
      fund: evaporationFund,
    })

    expect(result.points).toHaveLength(13) // M0..M12
    expect(result.finalDeclared).toBeGreaterThan(result.finalCdiBenchmark)
    expect(result.finalAccounting).toBeLessThan(10_000)
    expect(result.illusionGap).toBeGreaterThan(0)

    const lastPoint = result.points[result.points.length - 1]
    expect(lastPoint.accountingValue).toBeNull()
  })

  it('simulates judicial-freeze scenario locking balance at R$ 0.42', () => {
    const freezeFund = MOCK_FUNDS.find(
      (f) => f.endingScenario === 'judicial-freeze',
    )!
    const result = simulateInvestment({
      initialAmount: 50_000,
      months: 18,
      fund: freezeFund,
    })

    expect(result.finalAccounting).toBe(0.42)
    expect(result.endingHeadline).toContain('Bloqueio Cautelar Místico')
  })

  it('simulates faria-lima-rebrand scenario and clamps out-of-range inputs', () => {
    const rebrandFund = MOCK_FUNDS.find(
      (f) => f.endingScenario === 'faria-lima-rebrand',
    )!
    const result = simulateInvestment({
      initialAmount: 5, // clamped to 100
      months: 2, // clamped to 6
      fund: rebrandFund,
    })

    expect(result.points).toHaveLength(7) // M0..M6
    expect(result.points[0].declaredValue).toBe(100)
    expect(result.endingHeadline).toContain('Rebranding')
  })
})
