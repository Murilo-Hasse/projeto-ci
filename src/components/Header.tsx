import { Building2, ShieldAlert, TrendingUp } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

export function Header() {
  return (
    <header className="border-b border-border bg-card shadow-xs">
      {/* Faixa superior estilo terminal/banco tradicional */}
      <div className="border-b border-border/80 bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 text-xs sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 font-medium">
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-amber-400" aria-hidden="true" />
              Mesa Institucional Aberta (em Horário Lunar)
            </span>
            <span className="hidden text-primary-foreground/60 sm:inline">|</span>
            <span className="hidden sm:inline text-primary-foreground/85">
              Índice de Lero-Lero (IBOV-VIBE): <strong>+412,8%</strong>
            </span>
          </div>
          <div className="flex items-center gap-3 text-primary-foreground/85">
            <span>CDI Referência: 12,15% a.a.</span>
            <span className="hidden md:inline">|</span>
            <span className="hidden md:inline">
              FG-Criativo: Cobertura moral até 1 café expresso
            </span>
          </div>
        </div>
      </div>

      {/* Cabeçalho principal corporativo */}
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-4 py-5 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="flex items-center gap-3.5">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-lg border border-amber-300/60 bg-primary text-primary-foreground shadow-xs">
            <Building2 className="size-6 text-amber-300" aria-hidden="true" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">
                Banco Mestre S.A.
              </span>
              <Badge
                variant="outline"
                className="border-amber-300 bg-amber-50 text-[11px] font-medium text-amber-900"
              >
                Private Wealth &amp; Previdência
              </Badge>
            </div>
            <h1 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
              MasterPlan — Inteligência Patrimonial Criativa
            </h1>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-1.5 rounded-md border border-border bg-secondary/60 px-3 py-1.5 text-xs text-secondary-foreground">
            <TrendingUp className="size-3.5 text-emerald-700" aria-hidden="true" />
            <span>
              PL Declarado no Pitch: <strong>R$ 35,79 bi</strong>
            </span>
          </div>
          <div className="flex items-center gap-1.5 rounded-md border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs text-rose-900">
            <ShieldAlert className="size-3.5 text-rose-700" aria-hidden="true" />
            <span>
              Caixa Auditado: <strong>R$ 147,90</strong>
            </span>
          </div>
        </div>
      </div>
    </header>
  )
}
