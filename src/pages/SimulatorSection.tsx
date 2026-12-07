import { useMemo, useState } from 'react'
import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  XAxis,
  YAxis,
} from 'recharts'
import {
  Flame,
  Gavel,
  PartyPopper,
  Sparkles,
  TrendingDown,
  TrendingUp,
} from 'lucide-react'
import { MOCK_FUNDS } from '@/data/mockFunds'
import {
  formatBRL,
  formatCompactBRL,
  simulateInvestment,
} from '@/lib/simulator'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart'
import { Input } from '@/components/ui/input'
import { Slider } from '@/components/ui/slider'

interface SimulatorSectionProps {
  selectedFundId: string
  onSelectFund: (fundId: string) => void
}

const PRESET_AMOUNTS = [1_000, 10_000, 50_000, 250_000] as const

const chartConfig = {
  declaredValue: {
    label: 'Promessa no PowerPoint',
    color: 'var(--chart-1)',
  },
  cdiBenchmarkValue: {
    label: '100% CDI Tradicional',
    color: 'var(--chart-3)',
  },
  accountingValue: {
    label: 'Saldo Contábil Auditado',
    color: 'var(--chart-2)',
  },
} satisfies ChartConfig

export function SimulatorSection({
  selectedFundId,
  onSelectFund,
}: SimulatorSectionProps) {
  const [initialAmount, setInitialAmount] = useState<number>(10_000)
  const [months, setMonths] = useState<number>(18)
  const [chartZoomMode, setChartZoomMode] = useState<'full' | 'reality'>('full')
  const [celebrationTriggered, setCelebrationTriggered] = useState(false)

  const selectedFund = useMemo(
    () =>
      MOCK_FUNDS.find((fund) => fund.id === selectedFundId) ?? MOCK_FUNDS[0],
    [selectedFundId],
  )

  const simulation = useMemo(
    () =>
      simulateInvestment({
        initialAmount,
        months,
        fund: selectedFund,
      }),
    [initialAmount, months, selectedFund],
  )

  const handleAmountInputChange = (rawValue: string) => {
    const parsed = Number(rawValue)
    if (Number.isNaN(parsed)) {
      setInitialAmount(100)
      return
    }
    setInitialAmount(Math.max(0, Math.min(10_000_000, parsed)))
  }

  return (
    <section aria-labelledby="simulator-heading" className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h2
            id="simulator-heading"
            className="text-xl font-bold tracking-tight text-foreground"
          >
            Simulador de Investimentos Imaginários &amp; Choque de Realidade
          </h2>
          <p className="text-sm text-muted-foreground">
            Projete seu patrimônio no mundo dos slides dourados e veja o exato
            mês em que a contabilidade encontra a gravidade.
          </p>
        </div>

        <Button
          type="button"
          variant={celebrationTriggered ? 'destructive' : 'default'}
          onClick={() => setCelebrationTriggered((prev) => !prev)}
          className="gap-2"
        >
          {celebrationTriggered ? (
            <>
              <Gavel className="size-4" aria-hidden="true" />
              Ordem de Bloqueio Místico Ativa!
            </>
          ) : (
            <>
              <PartyPopper className="size-4" aria-hidden="true" />
              Soltar Fogos &amp; Sacar Rendimento
            </>
          )}
        </Button>
      </div>

      {celebrationTriggered && (
        <Alert
          variant="destructive"
          className="border-rose-300 bg-rose-50 text-rose-950"
        >
          <Flame className="size-4 text-rose-700" />
          <AlertTitle className="font-bold">
            🎉 Fogos disparados por 0,3 segundos → 🚨 AVISO DE BLOQUEIO CAUTELAR
            MÍSTICO!
          </AlertTitle>
          <AlertDescription className="text-rose-900">
            Sua solicitação de resgate de{' '}
            <strong>{formatBRL(simulation.finalDeclared)}</strong> despertou o
            Conselho Monetário Místico. Saldo efetivamente liberado para PIX:{' '}
            <strong>{formatBRL(simulation.finalAccounting)}</strong>. Brinde de
            consolação: <em>{simulation.consolationPrize}</em>
          </AlertDescription>
        </Alert>
      )}

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Painel de parâmetros */}
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle className="text-base">Parâmetros do Aporte</CardTitle>
            <CardDescription>
              Escolha o produto estruturado, valor inicial e horizonte.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-5">
            {/* Seletor de Fundo */}
            <div className="space-y-2">
              <label
                htmlFor="fund-select"
                className="text-xs font-semibold tracking-wide text-foreground uppercase"
              >
                Produto / Fundo Escolhido
              </label>
              <select
                id="fund-select"
                value={selectedFund.id}
                onChange={(event) => onSelectFund(event.target.value)}
                className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm font-medium text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                {MOCK_FUNDS.map((fund) => (
                  <option key={fund.id} value={fund.id}>
                    {fund.ticker} — {fund.name}
                  </option>
                ))}
              </select>
              <p className="text-xs text-muted-foreground">
                Promessa comercial: <strong>{selectedFund.declaredLabel}</strong>
              </p>
            </div>

            {/* Valor do Aporte */}
            <div className="space-y-2">
              <label
                htmlFor="amount-input"
                className="text-xs font-semibold tracking-wide text-foreground uppercase"
              >
                Aporte Inicial (R$)
              </label>
              <Input
                id="amount-input"
                type="number"
                min={100}
                max={10000000}
                step={500}
                value={initialAmount}
                onChange={(event) => handleAmountInputChange(event.target.value)}
              />
              <div className="flex flex-wrap gap-1.5 pt-1">
                {PRESET_AMOUNTS.map((preset) => (
                  <Button
                    key={preset}
                    type="button"
                    size="xs"
                    variant={initialAmount === preset ? 'default' : 'outline'}
                    onClick={() => setInitialAmount(preset)}
                  >
                    {formatCompactBRL(preset)}
                  </Button>
                ))}
              </div>
            </div>

            {/* Prazo em meses */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold tracking-wide text-foreground uppercase">
                  Horizonte da Simulação
                </span>
                <Badge variant="secondary" className="tabular-nums">
                  {months} meses
                </Badge>
              </div>
              <Slider
                aria-label="Horizonte da simulação em meses"
                min={6}
                max={36}
                step={1}
                value={[months]}
                onValueChange={(values) => {
                  if (values[0] !== undefined) {
                    setMonths(values[0])
                  }
                }}
              />
              <div className="flex justify-between text-[11px] text-muted-foreground">
                <span>6 meses (curto prazo)</span>
                <span>Choque: Mês {simulation.plotTwistMonth}</span>
                <span>36 meses</span>
              </div>
            </div>

            <div className="rounded-lg border border-border bg-muted/50 p-3 text-xs space-y-1">
              <p className="font-semibold text-foreground">
                Custodiante: {selectedFund.custodian}
              </p>
              <p className="text-muted-foreground">
                Regra de liquidez: {selectedFund.liquidityLabel}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Gráfico + Indicadores */}
        <div className="space-y-5 lg:col-span-8">
          <div className="grid gap-3 sm:grid-cols-3">
            <Card size="sm">
              <CardHeader>
                <CardDescription className="flex items-center gap-1">
                  <TrendingUp className="size-3.5 text-primary" />
                  Saldo no PowerPoint
                </CardDescription>
                <CardTitle className="text-lg font-bold text-primary tabular-nums">
                  {formatCompactBRL(simulation.finalDeclared)}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-[11px] text-muted-foreground">
                Exato: {formatBRL(simulation.finalDeclared)}
              </CardContent>
            </Card>

            <Card size="sm">
              <CardHeader>
                <CardDescription className="flex items-center gap-1">
                  <Sparkles className="size-3.5 text-amber-600" />
                  100% CDI Tradicional
                </CardDescription>
                <CardTitle className="text-lg font-bold text-amber-800 tabular-nums">
                  {formatBRL(simulation.finalCdiBenchmark)}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-[11px] text-muted-foreground">
                Renda fixa sem malabarismo astral
              </CardContent>
            </Card>

            <Card size="sm">
              <CardHeader>
                <CardDescription className="flex items-center gap-1">
                  <TrendingDown className="size-3.5 text-rose-700" />
                  Valor Contábil Real
                </CardDescription>
                <CardTitle
                  data-testid="final-accounting-value"
                  className="text-lg font-bold text-rose-700 tabular-nums"
                >
                  {formatBRL(simulation.finalAccounting)}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-[11px] text-muted-foreground">
                Ilusão evaporada: {formatCompactBRL(simulation.illusionGap)}
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <div>
                <CardTitle className="text-base">
                  Curva Comparativa ({selectedFund.ticker})
                </CardTitle>
                <CardDescription>
                  {simulation.endingScenario === 'chart-evaporation'
                    ? 'Repare na linha contábil sumindo literalmente após a auditoria.'
                    : 'Compare a exponencial prometida com a aterrissagem forçada.'}
                </CardDescription>
              </div>

              <div className="inline-flex rounded-lg border border-border p-0.5">
                <Button
                  type="button"
                  size="xs"
                  variant={chartZoomMode === 'full' ? 'secondary' : 'ghost'}
                  onClick={() => setChartZoomMode('full')}
                >
                  Com Ilusão
                </Button>
                <Button
                  type="button"
                  size="xs"
                  variant={chartZoomMode === 'reality' ? 'secondary' : 'ghost'}
                  onClick={() => setChartZoomMode('reality')}
                >
                  Zoom CDI vs Real
                </Button>
              </div>
            </CardHeader>

            <CardContent>
              <ChartContainer
                config={chartConfig}
                className="max-h-[320px] min-h-[240px] w-full"
              >
                <LineChart
                  data={simulation.points}
                  margin={{ top: 10, right: 16, left: 8, bottom: 4 }}
                >
                  <CartesianGrid vertical={false} strokeDasharray="3 3" />
                  <XAxis dataKey="label" tickLine={false} axisLine={false} />
                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    width={80}
                    tickFormatter={(val: number) => formatCompactBRL(val)}
                  />
                  <ChartTooltip
                    content={
                      <ChartTooltipContent
                        formatter={(value, name) => (
                          <div className="flex w-full items-center justify-between gap-3">
                            <span className="text-muted-foreground">
                              {chartConfig[name as keyof typeof chartConfig]
                                ?.label ?? String(name)}
                            </span>
                            <span className="font-mono font-semibold tabular-nums">
                              {typeof value === 'number'
                                ? formatBRL(value)
                                : 'Evaporou'}
                            </span>
                          </div>
                        )}
                      />
                    }
                  />
                  <ChartLegend content={<ChartLegendContent />} />
                  <ReferenceLine
                    x={`M${simulation.plotTwistMonth}`}
                    stroke="var(--destructive)"
                    strokeDasharray="4 4"
                  />
                  {chartZoomMode === 'full' && (
                    <Line
                      type="monotone"
                      dataKey="declaredValue"
                      stroke="var(--color-declaredValue)"
                      strokeWidth={2.5}
                      dot={false}
                    />
                  )}
                  <Line
                    type="monotone"
                    dataKey="cdiBenchmarkValue"
                    stroke="var(--color-cdiBenchmarkValue)"
                    strokeWidth={2}
                    strokeDasharray="5 3"
                    dot={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="accountingValue"
                    stroke="var(--color-accountingValue)"
                    strokeWidth={2.5}
                    connectNulls={false}
                    dot={{ r: 2.5 }}
                  />
                </LineChart>
              </ChartContainer>
            </CardContent>
          </Card>

          {/* Desfecho cômico detalhado */}
          <Card className="border-amber-300/90 bg-amber-50/55">
            <CardHeader className="pb-2">
              <div className="flex flex-wrap items-center gap-2">
                <Badge
                  variant="outline"
                  className="border-amber-400 bg-amber-100 text-amber-950"
                >
                  Diagnóstico Pós-Choque (Mês {simulation.plotTwistMonth})
                </Badge>
                <CardTitle className="text-sm font-bold text-amber-950">
                  {simulation.endingHeadline}
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-1.5 text-xs text-amber-950/90">
              <p>{simulation.endingDetail}</p>
              <p>
                <strong>Prêmio de consolação ao cotista:</strong>{' '}
                {simulation.consolationPrize}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
