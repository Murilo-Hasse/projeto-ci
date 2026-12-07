import { useMemo, useState } from 'react'
import {
  AlertTriangle,
  Calculator,
  Columns3,
  FileWarning,
  LayoutGrid,
  Search,
  ShieldCheck,
} from 'lucide-react'
import {
  HEALTH_STAGE_META,
  MOCK_FUNDS,
  type HealthStage,
  type MockFund,
} from '@/data/mockFunds'
import {
  calculatePortfolioSummary,
  filterFunds,
  formatBRL,
  formatSignedPercent,
  groupFundsByStage,
} from '@/lib/simulator'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'

interface FundsDashboardProps {
  onSimulateFund: (fundId: string) => void
}

const STAGE_ORDER: readonly HealthStage[] = [
  'captacao-euforica',
  'alquimia-contabil',
  'intervencao-mistica',
]

export function FundsDashboard({ onSimulateFund }: FundsDashboardProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [viewMode, setViewMode] = useState<'kanban' | 'grid'>('kanban')
  const [stageFilter, setStageFilter] = useState<HealthStage | 'all'>('all')
  const [onlyFgCriativo, setOnlyFgCriativo] = useState(false)

  const filteredFunds = useMemo(
    () =>
      filterFunds(MOCK_FUNDS, {
        searchQuery,
        stage: viewMode === 'kanban' ? 'all' : stageFilter,
        onlyFgCriativo,
      }),
    [searchQuery, viewMode, stageFilter, onlyFgCriativo],
  )

  const groupedFunds = useMemo(
    () => groupFundsByStage(filteredFunds),
    [filteredFunds],
  )

  const summary = useMemo(
    () => calculatePortfolioSummary(filteredFunds),
    [filteredFunds],
  )

  return (
    <section aria-labelledby="dashboard-heading" className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h2
            id="dashboard-heading"
            className="text-xl font-bold tracking-tight text-foreground"
          >
            Prateleira Institucional &amp; Kanban de Saúde dos Fundos
          </h2>
          <p className="text-sm text-muted-foreground">
            Compare a rentabilidade prometida na lâmina comercial com o valor
            apurado após abrir as gavetas contábeis.
          </p>
        </div>

        <div className="inline-flex rounded-lg border border-border bg-card p-1 shadow-2xs">
          <Button
            type="button"
            size="sm"
            variant={viewMode === 'kanban' ? 'default' : 'ghost'}
            onClick={() => setViewMode('kanban')}
            className="gap-1.5"
          >
            <Columns3 className="size-4" aria-hidden="true" />
            Kanban por Saúde
          </Button>
          <Button
            type="button"
            size="sm"
            variant={viewMode === 'grid' ? 'default' : 'ghost'}
            onClick={() => setViewMode('grid')}
            className="gap-1.5"
          >
            <LayoutGrid className="size-4" aria-hidden="true" />
            Grade Completa
          </Button>
        </div>
      </div>

      {/* Resumo executivo */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card size="sm">
          <CardHeader>
            <CardDescription>Fundos Listados</CardDescription>
            <CardTitle className="text-2xl font-bold tabular-nums">
              {summary.totalFunds}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground">
            Veículos sob curadoria criativa do conglomerado
          </CardContent>
        </Card>

        <Card size="sm">
          <CardHeader>
            <CardDescription>PL Declarado em Slides</CardDescription>
            <CardTitle className="text-2xl font-bold text-primary tabular-nums">
              R$ {summary.totalDeclaredAumBillions.toLocaleString('pt-BR')} bi
            </CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground">
            Antes do desconto de gravidade e realidade
          </CardContent>
        </Card>

        <Card size="sm">
          <CardHeader>
            <CardDescription>Média Declarada (Teórica)</CardDescription>
            <CardTitle className="text-2xl font-bold text-emerald-700 tabular-nums">
              {formatSignedPercent(summary.avgDeclaredMonthlyPct)} a.m.
            </CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground">
            Projeção com zero volatilidade no PowerPoint
          </CardContent>
        </Card>

        <Card size="sm">
          <CardHeader>
            <CardDescription>Média Contábil (Auditada)</CardDescription>
            <CardTitle className="text-2xl font-bold text-rose-700 tabular-nums">
              {formatSignedPercent(summary.avgAccountingPct)}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground">
            Valor de liquidação após diligência externa
          </CardContent>
        </Card>
      </div>

      {/* Barra de busca e filtros */}
      <div className="flex flex-col gap-3 rounded-xl border border-border bg-card p-4 shadow-2xs md:flex-row md:items-center md:justify-between">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Buscar por nome do fundo, ticker (ex: AGMR11), categoria ou status..."
            aria-label="Buscar fundos"
            className="pl-9"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            size="sm"
            variant={onlyFgCriativo ? 'default' : 'outline'}
            onClick={() => setOnlyFgCriativo((prev) => !prev)}
            className="gap-1.5"
          >
            <ShieldCheck className="size-3.5" aria-hidden="true" />
            Selo FG-Criativo
          </Button>

          {viewMode === 'grid' && (
            <div className="flex flex-wrap items-center gap-1.5">
              <Button
                type="button"
                size="xs"
                variant={stageFilter === 'all' ? 'secondary' : 'ghost'}
                onClick={() => setStageFilter('all')}
              >
                Todos
              </Button>
              {STAGE_ORDER.map((stage) => (
                <Button
                  key={stage}
                  type="button"
                  size="xs"
                  variant={stageFilter === stage ? 'secondary' : 'ghost'}
                  onClick={() => setStageFilter(stage)}
                >
                  {HEALTH_STAGE_META[stage].title}
                </Button>
              ))}
            </div>
          )}
        </div>
      </div>

      {filteredFunds.length === 0 ? (
        <Card className="p-8 text-center">
          <p className="text-sm font-medium text-foreground">
            Nenhum fundo encontrado para os filtros informados.
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Talvez ele já tenha evaporado contabilmente ou mudado de ticker.
          </p>
          <div className="mt-4">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => {
                setSearchQuery('')
                setOnlyFgCriativo(false)
                setStageFilter('all')
              }}
            >
              Limpar filtros
            </Button>
          </div>
        </Card>
      ) : viewMode === 'kanban' ? (
        <div className="grid gap-5 lg:grid-cols-3">
          {STAGE_ORDER.map((stage) => {
            const columnMeta = HEALTH_STAGE_META[stage]
            const columnFunds = groupedFunds[stage]
            return (
              <div
                key={stage}
                data-testid={`kanban-col-${stage}`}
                className="flex flex-col gap-3 rounded-xl border border-border bg-muted/45 p-3.5"
              >
                <div className="flex items-start justify-between gap-2 border-b border-border/80 pb-2.5">
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">
                      {columnMeta.title}
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      {columnMeta.subtitle}
                    </p>
                  </div>
                  <Badge variant="secondary" className="tabular-nums">
                    {columnFunds.length}
                  </Badge>
                </div>

                <div className="flex flex-col gap-3">
                  {columnFunds.map((fund) => (
                    <FundCard
                      key={fund.id}
                      fund={fund}
                      onSimulate={onSimulateFund}
                    />
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredFunds.map((fund) => (
            <FundCard key={fund.id} fund={fund} onSimulate={onSimulateFund} />
          ))}
        </div>
      )}
    </section>
  )
}

function FundCard({
  fund,
  onSimulate,
}: {
  fund: MockFund
  onSimulate: (fundId: string) => void
}) {
  const stageMeta = HEALTH_STAGE_META[fund.healthStage]

  return (
    <Card className="flex h-full flex-col justify-between transition-shadow hover:shadow-md">
      <CardHeader className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-1.5">
          <Badge variant="outline" className="font-mono text-[11px]">
            {fund.ticker}
          </Badge>
          <span
            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${stageMeta.badgeClass}`}
          >
            {fund.healthStatus}
          </span>
        </div>

        <div>
          <CardTitle className="text-base leading-snug font-semibold">
            {fund.name}
          </CardTitle>
          <CardDescription className="mt-0.5 text-xs">
            {fund.category} • {fund.manager}
          </CardDescription>
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        {/* Comparativo Declarada vs Realidade */}
        <div className="grid grid-cols-2 gap-2 rounded-lg border border-border bg-secondary/45 p-2.5 text-xs">
          <div>
            <span className="block text-[11px] text-muted-foreground">
              Declarada (Pitch)
            </span>
            <strong className="text-sm font-bold text-emerald-700">
              {formatSignedPercent(fund.declaredMonthlyReturnPct)} a.m.
            </strong>
            <span className="block text-[10px] text-muted-foreground">
              {fund.cdiPercentageLabel}
            </span>
          </div>
          <div className="border-l border-border pl-2.5">
            <span className="block text-[11px] text-muted-foreground">
              Realidade Contábil
            </span>
            <strong className="text-sm font-bold text-rose-700">
              {formatSignedPercent(fund.accountingReturnPct)}
            </strong>
            <span className="block text-[10px] text-muted-foreground">
              Liquidez: {fund.liquidityLabel}
            </span>
          </div>
        </div>

        {/* Lero-lero corporativo */}
        <p className="text-xs leading-relaxed text-foreground/90">
          “{fund.corporateLeroLero}”
        </p>

        {/* Nota do auditor */}
        <div className="flex items-start gap-2 rounded-md border border-amber-200/90 bg-amber-50/70 p-2 text-[11px] text-amber-950">
          <FileWarning
            className="mt-0.5 size-3.5 shrink-0 text-amber-700"
            aria-hidden="true"
          />
          <span>
            <strong>Nota Explicativa nº 404:</strong> {fund.auditorFootnote}
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px] text-muted-foreground">
          <span>Aporte mín.: {formatBRL(fund.minimumInvestment)}</span>
          {fund.fgCriativoCovered ? (
            <span className="inline-flex items-center gap-1 font-medium text-emerald-800">
              <ShieldCheck className="size-3" aria-hidden="true" />
              Coberto pelo FG-Criativo
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 text-rose-800">
              <AlertTriangle className="size-3" aria-hidden="true" />
              Risco 100% Astral
            </span>
          )}
        </div>
      </CardContent>

      <CardFooter className="pt-0">
        <Button
          type="button"
          size="sm"
          className="w-full gap-1.5"
          onClick={() => onSimulate(fund.id)}
        >
          <Calculator className="size-3.5" aria-hidden="true" />
          Simular aporte em {fund.ticker}
        </Button>
      </CardFooter>
    </Card>
  )
}
