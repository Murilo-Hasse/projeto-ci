import { Scale } from 'lucide-react'
import { Separator } from '@/components/ui/separator'

export function Footer() {
  return (
    <footer className="mt-12 border-t border-border bg-card text-muted-foreground">
      <div className="mx-auto max-w-7xl space-y-4 px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-foreground">
              Banco Mestre S.A. — Conglomerado Fictício de Estudos Financeiros
            </p>
            <p className="text-xs">
              Av. Brigadeiro das Ilusões, nº 404 — 42º Andar (Cobertura Virtual)
            </p>
          </div>
          <p className="text-xs font-medium">
            Projeto Acadêmico — Disciplina de Integração Contínua (CI/CD)
          </p>
        </div>

        <Separator />

        <div
          role="note"
          aria-label="Aviso de sátira e obra ficcional"
          className="flex items-start gap-2.5 rounded-lg border border-border bg-muted/60 p-3.5 text-xs leading-relaxed"
        >
          <Scale
            className="mt-0.5 size-4 shrink-0 text-primary"
            aria-hidden="true"
          />
          <p>
            <strong className="text-foreground">
              Disclaimer de Sátira &amp; Obra 100% Ficcional:
            </strong>{' '}
            O portal <em>MasterPlan</em>, o <em>Banco Mestre S.A.</em>, todos os
            fundos, tickers, gestoras, personagens, anúncios e indicadores
            exibidos nesta aplicação são <strong>paródias inteiramente fictícias</strong>,
            desenvolvidas exclusivamente para fins didáticos e humorísticos em
            trabalho universitário. Nenhuma informação aqui constitui oferta,
            análise ou recomendação de investimento real. Rentabilidade passada
            em PowerPoint não garante nem o café da recepção.
          </p>
        </div>
      </div>
    </footer>
  )
}
