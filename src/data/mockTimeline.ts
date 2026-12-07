export type TimelineMood = 'euforia' | 'engenharia' | 'alerta' | 'desfecho'

export interface TimelineMilestone {
  id: string
  dateLabel: string
  eraTag: string
  title: string
  mood: TimelineMood
  headlineMetric: string
  summary: string
  backstageQuote: string
  impactOnCota: string
}

export const MOCK_TIMELINE: TimelineMilestone[] = [
  {
    id: 'm1-rebranding-dourado',
    dateLabel: 'Março / Ano I',
    eraTag: 'Gênese do Brilho',
    title: 'Nasce o Banco Mestre S.A. após rebranding com letra serifada dourada',
    mood: 'euforia',
    headlineMetric: 'Patrimônio de R$ 12 mi vira R$ 1,8 bi no slide 4',
    summary:
      'Uma antiga corretora de vale-refeição fotocopiado troca a fachada por mármore travertino alugado, contrata três baristas premiados e anuncia que descobriu como pagar o triplo da taxa básica sem correr risco.',
    backstageQuote:
      '“Risco de crédito é apenas falta de pensamento positivo na marcação na curva.” — Dr. Enzo Montebello, Chief Vibes Officer',
    impactOnCota: '+140% em cota teórica antes do almoço',
  },
  {
    id: 'm2-cdb-310-cdi',
    dateLabel: 'Outubro / Ano II',
    eraTag: 'Era da Captação',
    title: 'Lançamento do lendário CDB 310% do CDI com cashback em raquete de Beach Tennis',
    mood: 'euforia',
    headlineMetric: 'R$ 9,1 bilhões captados em 14 semanas',
    summary:
      'Plataformas digitais destacam o título no topo do aplicativo com selo "Oportunidade Rara". Perguntados sobre onde o dinheiro rendia 45% ao ano para pagar a conta, executivos respondem apenas "ecossistema sinérgico".',
    backstageQuote:
      '“Se o FG-Criativo garante no imaginário popular, quem somos nós para estragar a festa?” — Diretoria de Distribuição',
    impactOnCota: 'Comissão de 8% na ponta, alegria geral no Itaim',
  },
  {
    id: 'm3-espelho-infinito',
    dateLabel: 'Junho / Ano III',
    eraTag: 'Alquimia Circular',
    title: 'Descoberta da Moto-Contínuo Financeira: o Fundo A compra o Fundo B que compra o A',
    mood: 'engenharia',
    headlineMetric: 'Zero reais novos, +380% de valorização contábil',
    summary:
      'A equipe de produtos estrutura seis fundos em cascata negociando precatórios do século XIX e ações de uma empresa de gelo desidratado entre si todas as sextas-feiras às 16h59.',
    backstageQuote:
      '“Isaac Newton perdeu dinheiro na Bolsa de Londres porque não conhecia cota subordinada mezanino.” — Comitê Quântico',
    impactOnCota: 'Volatilidade de 0,00% por 29 meses seguidos',
  },
  {
    id: 'm4-coquetel-previdencia',
    dateLabel: 'Fevereiro / Ano IV',
    eraTag: 'Expansão Institucional',
    title: 'Seminário "Meta Atuarial Sem Suor" em resort all-inclusive conquista fundos de previdência',
    mood: 'engenharia',
    headlineMetric: '48 slides de águias, 0 notas explicativas lidas',
    summary:
      'Com promessa de bater IPCA + 29% ao ano sem oscilação, o Fundo Água de Março S.A. vira queridinho em apresentações com canapés de brie com damasco.',
    backstageQuote:
      '“Liquidez imediata é um conceito burguês; o verdadeiro investidor pensa no século XXII.” — Palestra de encerramento',
    impactOnCota: 'Captação recorde de R$ 4,2 bi em letras subordinadas',
  },
  {
    id: 'm5-gaveta-aberta',
    dateLabel: 'Setembro / Ano IV',
    eraTag: 'Choque de Realidade',
    title: 'Estagiário de auditoria clica em "Mostrar linhas ocultas" na planilha mestre',
    mood: 'alerta',
    headlineMetric: 'Linhas 14 a 9.842 continham apenas emojis de foguete',
    summary:
      'Ao tentar conciliar o caixa com o extrato real, descobre-se que 91% das garantias consistiam em créditos a receber de uma mina de nióbio localizada em Nárnia.',
    backstageQuote:
      '“Não é rombo, é um descompasso temporal entre a narrativa e o razão contábil.” — Nota Oficial às 23h58 de domingo',
    impactOnCota: '-64% após primeira remarcação tímida',
  },
  {
    id: 'm6-fusao-salvadora-quase',
    dateLabel: 'Janeiro / Ano V',
    eraTag: 'Operação Salvamento',
    title: 'Tentativa de venda da carteira "filé mignon" para o Banco Tradicional do Cerrado',
    mood: 'alerta',
    headlineMetric: 'Due diligence dura 37 minutos antes do pedido de socorro',
    summary:
      'Analistas convidados para avaliar os ativos pedem licença para buscar água no bebedouro e pegam o primeiro voo de volta sem se despedir.',
    backstageQuote:
      '“Tirando os passivos, os ativos ilíquidos e as contingências, sobra um excelente jogo de xícaras.” — Relatório Técnico',
    impactOnCota: 'Resgates suspensos "para atualização cadastral do cosmos"',
  },
  {
    id: 'm7-intervencao-mistica',
    dateLabel: 'Maio / Ano V',
    eraTag: 'Epílogo Regulatório',
    title: 'Conselho Monetário Místico decreta Liquidação Extrajudicial Elegante',
    mood: 'desfecho',
    headlineMetric: 'Saldo remanescente: R$ 0,42 + 1 colete puffer penhorado',
    summary:
      'As portas de vidro espelhado recebem lacre dourado, os gráficos nos aplicativos ganham efeito de fumaça e nasce um novo curso online ensinando "Lições de Resiliência Patrimonial".',
    backstageQuote:
      '“O verdadeiro rendimento foram os amigos que fizemos na fila do fundo garantidor.” — Carta final aos cotistas',
    impactOnCota: '-99,8% contábil / +100% em memes acadêmicos',
  },
]
