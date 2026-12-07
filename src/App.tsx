import { Badge } from '@/components/ui/badge'

export function App() {
  return (
    <main className="min-h-screen bg-background text-foreground p-8">
      <div className="mx-auto max-w-5xl space-y-2">
        <Badge variant="secondary">Banco Mestre S.A.</Badge>
        <h1 className="text-2xl font-semibold tracking-tight">
          MasterPlan — Private Wealth &amp; Previdência
        </h1>
      </div>
    </main>
  )
}

export default App
