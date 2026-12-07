import { useState } from 'react'
import { History, MessageSquareQuote, RefreshCw } from 'lucide-react'
import {
  MOCK_TIMELINE,
  type TimelineMilestone,
  type TimelineMood,
} from '@/data/mockTimeline'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

const MOOD_FILTERS: readonly { value: TimelineMood | 'all'; label: string }[] = [
  { value: 'all', label: 'Toda a Trajetória' },
  { value: 'euforia', label: 'Euforia & Captação' },
  { value: 'engenharia', label: 'Alquimia Circular' },
  { value: 'alerta', label: 'Choque de Auditoria' },
  { value: 'desfecho', label: 'Epílogo Regulatório' },
]

const MOOD_BADGE_STYLES: Record<TimelineMood, string> = {
  euforia: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  engenharia: 'bg-blue-50 text-blue-900 border-blue-200',
  alerta: 'bg-amber-50 text-amber-900 border-amber-200',
  desfecho: 'bg-rose-50 text-rose-900 border-rose-200',
}

const EXCUSES = [
  '“Trata-se apenas de uma realocação tática de liquidez interdimensional aguardando janela favorável de deságio reverso.”',
  '“Nosso índice de Basileia permanece sólido em 480% quando calculado em créditos de milhagem e prestígio social.”',
  '“Os saques não foram bloqueados; foram elevados a uma experiência de poupança contemplativa de longo prazo.”',
  '“A divergência entre o caixa declarado e o extrato bancário decorre do fuso horário contábil de Atlântida.”',
]

export function TimelineSection() {
  const [selectedMood, setSelectedMood] = useState<TimelineMood | 'all'>('all')
  const [excuseIndex, setExcuseIndex] = useState(0)

  const visibleMilestones =
    selectedMood === 'all'
      ? MOCK_TIMELINE
      : MOCK_TIMELINE.filter((item) => item.mood === selectedMood)

  return (
    <section aria-labelledby="timeline-heading" className="space-y-6">
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <h2
            id="timeline-heading"
            className="text-xl font-bold tracking-tight text-foreground"
          >
            Linha do Tempo Histórica — Ascensão &amp; Alquimia do Banco Mestre
          </h2>
          <p className="text-sm text-muted-foreground">
            Dos primeiros slides dourados ao lacre místico nas portas espelhadas
            da Avenida Brigadeiro.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {MOOD_FILTERS.map((filter) => (
            <Button
              key={filter.value}
              type="button"
              size="sm"
              variant={selectedMood === filter.value ? 'default' : 'outline'}
              onClick={() => setSelectedMood(filter.value)}
            >
              {filter.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Gerador de Comunicado Oficial */}
      <Card className="border-primary/20 bg-secondary/40">
        <CardHeader className="pb-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <MessageSquareQuote
                className="size-4 text-primary"
                aria-hidden="true"
              />
              <CardTitle className="text-sm font-semibold">
                Gerador de Fato Relevante / Desculpa Corporativa
              </CardTitle>
            </div>
            <Button
              type="button"
              size="xs"
              variant="outline"
              onClick={() =>
                setExcuseIndex((current) => (current + 1) % EXCUSES.length)
              }
              className="gap-1.5"
            >
              <RefreshCw className="size-3" aria-hidden="true" />
              Gerar nova nota oficial
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-sm italic text-foreground">
            {EXCUSES[excuseIndex]}
          </p>
        </CardContent>
      </Card>

      {/* Linha do tempo vertical */}
      <ol className="relative ml-3 space-y-6 border-l-2 border-primary/25 pl-6">
        {visibleMilestones.map((milestone, index) => (
          <TimelineCard
            key={milestone.id}
            milestone={milestone}
            stepNumber={index + 1}
          />
        ))}
      </ol>
    </section>
  )
}

function TimelineCard({
  milestone,
  stepNumber,
}: {
  milestone: TimelineMilestone
  stepNumber: number
}) {
  return (
    <li className="relative">
      <span
        aria-hidden="true"
        className="absolute -left-[35px] flex size-6 items-center justify-center rounded-full border-2 border-primary bg-card text-[11px] font-bold text-primary"
      >
        {stepNumber}
      </span>

      <Card>
        <CardHeader className="space-y-2 pb-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="secondary" className="gap-1 font-mono text-xs">
                <History className="size-3" aria-hidden="true" />
                {milestone.dateLabel}
              </Badge>
              <span
                className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${MOOD_BADGE_STYLES[milestone.mood]}`}
              >
                {milestone.eraTag}
              </span>
            </div>
            <span className="text-xs font-semibold text-primary">
              {milestone.headlineMetric}
            </span>
          </div>

          <CardTitle className="text-base font-semibold sm:text-lg">
            {milestone.title}
          </CardTitle>
          <CardDescription className="text-sm leading-relaxed text-foreground/85">
            {milestone.summary}
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-2 pt-0">
          <blockquote className="rounded-lg border-l-4 border-amber-400 bg-amber-50/60 px-3.5 py-2 text-xs italic text-amber-950">
            {milestone.backstageQuote}
          </blockquote>
          <p className="text-xs font-medium text-muted-foreground">
            Impacto registrado na cota:{' '}
            <span className="text-foreground">{milestone.impactOnCota}</span>
          </p>
        </CardContent>
      </Card>
    </li>
  )
}
