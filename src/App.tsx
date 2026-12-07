import { useState } from 'react'
import { Calculator, FolderKanban, History } from 'lucide-react'
import { MOCK_FUNDS } from '@/data/mockFunds'
import { AdBanner } from '@/components/AdBanner'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { FundsDashboard } from '@/pages/FundsDashboard'
import { SimulatorSection } from '@/pages/SimulatorSection'
import { TimelineSection } from '@/pages/TimelineSection'

type ActiveTab = 'dashboard' | 'timeline' | 'simulator'

export function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard')
  const [selectedFundId, setSelectedFundId] = useState<string>(MOCK_FUNDS[0].id)

  const handleSimulateFund = (fundId: string) => {
    setSelectedFundId(fundId)
    setActiveTab('simulator')
  }

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />
      <AdBanner />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 pt-6 sm:px-6 lg:px-8">
        <Tabs
          value={activeTab}
          onValueChange={(value) => setActiveTab(value as ActiveTab)}
          className="space-y-6"
        >
          <div className="flex flex-col justify-between gap-3 border-b border-border pb-4 sm:flex-row sm:items-center">
            <TabsList className="h-auto w-full flex-wrap justify-start gap-1 sm:w-auto">
              <TabsTrigger value="dashboard" className="gap-1.5 px-3.5 py-2">
                <FolderKanban className="size-4" aria-hidden="true" />
                Dashboard de Fundos
              </TabsTrigger>
              <TabsTrigger value="timeline" className="gap-1.5 px-3.5 py-2">
                <History className="size-4" aria-hidden="true" />
                Linha do Tempo
              </TabsTrigger>
              <TabsTrigger value="simulator" className="gap-1.5 px-3.5 py-2">
                <Calculator className="size-4" aria-hidden="true" />
                Simulador Patrimonial
              </TabsTrigger>
            </TabsList>

            <p className="text-xs text-muted-foreground">
              Ambiente demonstrativo • Dados 100% satíricos
            </p>
          </div>

          <TabsContent value="dashboard">
            <FundsDashboard onSimulateFund={handleSimulateFund} />
          </TabsContent>

          <TabsContent value="timeline">
            <TimelineSection />
          </TabsContent>

          <TabsContent value="simulator">
            <SimulatorSection
              selectedFundId={selectedFundId}
              onSelectFund={setSelectedFundId}
            />
          </TabsContent>
        </Tabs>
      </main>

      <Footer />
    </div>
  )
}

export default App
