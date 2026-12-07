import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Megaphone, Sparkles } from 'lucide-react'
import { MOCK_ADS } from '@/data/mockAds'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

export function AdBanner() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [claimedAdId, setClaimedAdId] = useState<string | null>(null)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % MOCK_ADS.length)
    }, 8000)
    return () => window.clearInterval(timer)
  }, [])

  const currentAd = MOCK_ADS[activeIndex]
  const isClaimed = claimedAdId === currentAd.id

  const handlePrev = () => {
    setActiveIndex((current) => (current - 1 + MOCK_ADS.length) % MOCK_ADS.length)
  }

  const handleNext = () => {
    setActiveIndex((current) => (current + 1) % MOCK_ADS.length)
  }

  return (
    <aside
      aria-label="Espaço publicitário patrocinado"
      className="mx-auto max-w-7xl px-4 pt-5 sm:px-6 lg:px-8"
    >
      <div className="relative overflow-hidden rounded-xl border border-amber-300/80 bg-gradient-to-r from-amber-50/90 via-card to-secondary/70 p-4 shadow-xs">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <Badge
                variant="outline"
                className="border-amber-400 bg-amber-100/80 text-[10px] font-semibold tracking-wider text-amber-950 uppercase"
              >
                <Megaphone className="mr-1 size-3" aria-hidden="true" />
                Publicidade Simulada
              </Badge>
              <span className="text-xs font-medium text-muted-foreground">
                {currentAd.sponsor} • {currentAd.tag}
              </span>
            </div>

            <h2 className="text-sm font-semibold text-foreground sm:text-base">
              {currentAd.headline}
            </h2>
            <p className="max-w-3xl text-xs text-muted-foreground sm:text-sm">
              {currentAd.description}
            </p>
            <p className="text-[11px] italic text-muted-foreground/85">
              * {currentAd.disclaimerFinePrint}
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2 self-start lg:self-center">
            <Button
              type="button"
              size="sm"
              variant={isClaimed ? 'secondary' : 'default'}
              onClick={() => setClaimedAdId(currentAd.id)}
              className="gap-1.5"
            >
              <Sparkles className="size-3.5" aria-hidden="true" />
              {isClaimed
                ? 'Inscrição enviada ao além!'
                : currentAd.ctaLabel}
            </Button>

            <div className="flex items-center gap-1">
              <Button
                type="button"
                variant="outline"
                size="icon-sm"
                onClick={handlePrev}
                aria-label="Anúncio anterior"
              >
                <ChevronLeft className="size-4" />
              </Button>
              <span
                className="min-w-10 text-center text-xs font-medium text-muted-foreground tabular-nums"
                aria-live="polite"
              >
                {activeIndex + 1}/{MOCK_ADS.length}
              </span>
              <Button
                type="button"
                variant="outline"
                size="icon-sm"
                onClick={handleNext}
                aria-label="Próximo anúncio"
              >
                <ChevronRight className="size-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </aside>
  )
}
