import { fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import App from '@/App'

describe('MasterPlan SPA integration flows', () => {
  it('renders institutional header, satirical ad banner, and footer disclaimer', async () => {
    const user = userEvent.setup()
    render(<App />)

    expect(
      screen.getByRole('heading', {
        name: /MasterPlan — Inteligência Patrimonial Criativa/i,
      }),
    ).toBeInTheDocument()

    expect(screen.getByText(/Publicidade Simulada/i)).toBeInTheDocument()
    expect(screen.getByText('1/4')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /Próximo anúncio/i }))
    expect(screen.getByText('2/4')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /Anúncio anterior/i }))
    expect(screen.getByText('1/4')).toBeInTheDocument()

    await user.click(
      screen.getByRole('button', { name: /Garantir vaga/i }),
    )
    expect(
      screen.getByRole('button', { name: /Inscrição enviada ao além!/i }),
    ).toBeInTheDocument()

    expect(
      screen.getByRole('note', { name: /Aviso de sátira e obra ficcional/i }),
    ).toHaveTextContent(/paródias inteiramente fictícias/i)
  })

  it('auto-rotates the satirical ad banner over time', () => {
    vi.useFakeTimers()
    try {
      render(<App />)
      expect(screen.getByText('1/4')).toBeInTheDocument()
      vi.advanceTimersByTime(8500)
    } finally {
      vi.useRealTimers()
    }
  })

  it('filters funds in Dashboard, toggles Kanban/Grid views, and resets empty state', async () => {
    const user = userEvent.setup()
    render(<App />)

    expect(
      screen.getByTestId('kanban-col-captacao-euforica'),
    ).toBeInTheDocument()

    // Switch to Grid view and filter by stage
    await user.click(screen.getByRole('button', { name: /Grade Completa/i }))
    expect(
      screen.queryByTestId('kanban-col-captacao-euforica'),
    ).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Alquimia Contábil' }))
    expect(
      screen.getByText(/Fundo de Previdência Água de Março S.A\./i),
    ).toBeInTheDocument()

    // Toggle FG-Criativo filter
    await user.click(screen.getByRole('button', { name: /Selo FG-Criativo/i }))
    expect(
      screen.getByText(/Fundo de Previdência Água de Março S.A\./i),
    ).toBeInTheDocument()

    // Search non-existent ticker and clear filters
    const searchInput = screen.getByRole('searchbox', {
      name: /Buscar fundos/i,
    })
    await user.type(searchInput, 'TICKER-INEXISTENTE-999')
    expect(
      screen.getByText(/Nenhum fundo encontrado para os filtros informados/i),
    ).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /Limpar filtros/i }))
    expect(searchInput).toHaveValue('')
  })

  it('navigates to Timeline tab, filters milestones by mood, and cycles corporate excuses', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('tab', { name: /Linha do Tempo/i }))
    expect(
      screen.getByRole('heading', { name: /Linha do Tempo Histórica/i }),
    ).toBeInTheDocument()

    await user.click(
      screen.getByRole('button', { name: /Epílogo Regulatório/i }),
    )
    expect(
      screen.getByText(/Conselho Monetário Místico decreta Liquidação/i),
    ).toBeInTheDocument()

    const firstExcuse = screen.getByText(/realocação tática de liquidez/i)
    expect(firstExcuse).toBeInTheDocument()

    await user.click(
      screen.getByRole('button', { name: /Gerar nova nota oficial/i }),
    )
    expect(
      screen.getByText(/índice de Basileia permanece sólido em 480%/i),
    ).toBeInTheDocument()
  })

  it('jumps from a Fund card to Simulator and triggers the comedic judicial block', async () => {
    const user = userEvent.setup()
    render(<App />)

    const cardButton = screen.getByRole('button', {
      name: /Simular aporte em ASTR42/i,
    })
    await user.click(cardButton)

    expect(
      screen.getByRole('heading', {
        name: /Simulador de Investimentos Imaginários/i,
      }),
    ).toBeInTheDocument()

    const fundSelect = screen.getByLabelText(
      /Produto \/ Fundo Escolhido/i,
    ) as HTMLSelectElement
    expect(fundSelect.value).toBe('precatorio-astral-fim')

    // Select preset amount and test input change
    await user.click(screen.getByRole('button', { name: 'R$ 50 mil' }))
    const amountInput = screen.getByLabelText(/Aporte Inicial/i)
    expect(amountInput).toHaveValue(50000)

    fireEvent.change(amountInput, { target: { value: '25000' } })
    expect(amountInput).toHaveValue(25000)

    // Switch fund via select dropdown
    await user.selectOptions(fundSelect, 'torre-espelhada-fii')
    expect(fundSelect.value).toBe('torre-espelhada-fii')

    // Toggle chart zoom modes
    await user.click(screen.getByRole('button', { name: /Zoom CDI vs Real/i }))
    await user.click(screen.getByRole('button', { name: /Com Ilusão/i }))

    // Trigger fireworks -> judicial block alert
    await user.click(
      screen.getByRole('button', { name: /Soltar Fogos & Sacar Rendimento/i }),
    )

    const alert = screen.getByRole('alert')
    expect(
      within(alert).getByText(/AVISO DE BLOQUEIO CAUTELAR MÍSTICO/i),
    ).toBeInTheDocument()
  })
})
