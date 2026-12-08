# SPEC.md - Especificação Base do Produto

## Nome Provisório: MasterPlan Simulator & Timeline (Sátira Faria Limer)

---

## 1. Visão Geral do Produto

O **MasterPlan** é uma Single Page Application (SPA) web com foco humorístico e satírico, simulando um portal financeiro corporativo de fundos de investimento e previdência ligados ao "Caso Master". A aplicação cumpre o requisito acadêmico de oferecer um **serviço útil/interativo (simulador financeiro e comparador)**, ao mesmo tempo em que utiliza dados mockados, nomenclaturas corporativas vazias ("lero-lero") e uma linha do tempo alternativa para entreter os avaliadores.

---

## 2. Público-Alvo e Monetização (Simulada)

- **Público:** Estudantes de tecnologia, entusiastas de finanças, curiosos e bancas avaliadoras de trabalhos acadêmicos.
- **Modelo de Monetização (Mock):** Espaços publicitários e banners falsos na interface (ex: _"Curso de Faria Limer: Como falar 40 minutos sem dizer nada"_).

---

## 3. Requisitos Funcionais (RF)

### RF01: Dashboard de Fundos Envolvidos (Cards / Kanban)

- Listagem de fundos de previdência e investimentos icônicos do caso.
- Cada card deve conter:
  - Nome do fundo (ex: _Fundo de Previdência Água de Março S.A._).
  - Rentabilidade declarada vs. Realidade (ex: "+450% ao mês (Teórico) / -99.8% (Contábil)").
  - Descrição em "lero-lero" corporativo gerado por IA/pirotecnia.
  - Status de saúde do fundo (ex: _"Esmaecendo com elegância", "Sob intervenção mística"_).

### RF02: Linha do Tempo Histórica (Timeline Sátira)

- Componente visual interativo exibindo marcos temporais fictícios/exagerados da trajetória do Banco Master e seus parceiros.
- Cada marco possui título, ano/data fictícia e uma descrição cômica dos bastidores.

### RF03: Simulador de Investimentos Imaginários

- Ferramenta interativa onde o usuário simula um aporte financeiro (ex: R$ 10.000).
- Gráficos e indicadores de retorno que simulam o comportamento de investimentos de alto risco com finais cômicos (gráfico que some, fogos de artifício seguidos de aviso de bloqueio judicial).

---

## 4. Requisitos Não Funcionais (RNF)

- **RNF01:** Aplicação SPA responsiva (Mobile First, com forte foco em Desktop pela natureza corporativa).
- **RNF02:** Experiência de usuário fluida, com micro-interações via Tailwind CSS.
- **RNF03:** Componentes acessíveis e limpos com base no ecossistema Shadcn UI.

---

## 5. Registro de Decisões

Decisões tomadas ao longo do desenvolvimento (pergunta → resposta do responsável pelo produto).

### D01 (2026-10-25): Navegação

- **Pergunta:** Como navegar entre Dashboard, Timeline e Simulador?
- **Decisão:** Abas (componente `Tabs` do Shadcn) numa única página, **sem rotas** (sem React Router).

### D02 (2026-10-25): Tema visual

- **Pergunta:** Tema escuro, claro ou os dois?
- **Decisão:** **Só tema claro**, com cara de banco tradicional. Não haverá alternância de tema.

### D03 (2026-10-25): Nomes reais vs. fictícios

- **Pergunta:** Podemos usar nomes reais (Banco Master, pessoas envolvidas)?
- **Decisão:** **Só nomes fictícios ou paródias** (ex: _"Banco Mestre"_, _"Fundo Água de Março"_). O rodapé deve ter um **disclaimer de sátira** deixando claro que tudo é fictício.

### D04 (2026-10-25): Biblioteca de gráficos

- **Pergunta:** Qual biblioteca usar nos gráficos do Simulador?
- **Decisão:** **Recharts via Shadcn Charts** (componente `chart` do Shadcn).

### D05 (2026-10-25): Escopo da primeira rodada

- **Pergunta:** O que entra na primeira entrega?
- **Decisão:** Setup (Tailwind + Shadcn + layout base) e **as 3 telas (RF01, RF02, RF03) em versão protótipo**, com dados mockados.

### D06 (2026-10-25): Banners de publicidade falsos

- **Pergunta:** Os banners da monetização simulada entram já?
- **Decisão:** **Sim.** Entra um banner rotativo com anúncios satíricos.

### D07 (2026-12-06): Hospedagem e Deploy Automatizado

- **Pergunta:** Hospedar no GitHub Pages com deploy via GitHub Actions ou Cloudflare Pages?
- **Decisão:** **GitHub Pages**, publicado automaticamente pelo pipeline no GitHub Actions a partir do artefato gerado na etapa de build.

### D08 (2026-12-06): Testes Automatizados e Cobertura

- **Pergunta:** Usar Vitest + Testing Library com cobertura mínima de 70% bloqueando o pipeline?
- **Decisão:** **Sim.** Suíte com **Vitest + React Testing Library + `@vitest/coverage-v8`**, exigindo cobertura mínima de **70%** (linhas, funções, branches e statements) como quality gate bloqueante no CI.

### D09 (2026-12-06): Ferramentas de Segurança no Pipeline

- **Pergunta:** Adotar CodeQL (SAST), Gitleaks (secret scanning), `pnpm audit` + Dependabot (SCA) e actions fixadas por SHA?
- **Decisão:** **Sim, conjunto completo aprovado:**
  - **SAST:** GitHub CodeQL (`codeql.yml`) analisando JavaScript/TypeScript.
  - **Secret Scanning:** Gitleaks (`gitleaks-action`) verificando vazamento de credenciais.
  - **Dependências (SCA):** `pnpm audit` no pipeline + Dependabot configurado para `npm` e `github-actions`.
  - **Supply Chain:** Actions de terceiros fixadas por hash SHA imutável e `permissions` mínimas em todos os workflows.

### D10 (2026-12-06): Containerização com Docker (Bônus)

- **Pergunta:** Incluir `Dockerfile` multi-stage com Nginx e publicação automatizada no GHCR?
- **Decisão:** **Sim.** Build multi-stage (`node:24-alpine` + `nginx:1.27-alpine`) com publicação automática da imagem no **GitHub Container Registry (`ghcr.io`)** integrada ao pipeline.

### D11 (2026-12-06): Estratégia de Branches e Versionamento

- **Pergunta:** GitHub Flow ou Git Flow com branches curtas e PRs?
- **Decisão:** **Git Flow** (`master` para produção + `develop` para integração) combinado com **branches curtas por funcionalidade/etapa** (`feat/*`, `ci/*`, `test/*`, `docs/*`), merges preservando histórico (`--no-ff`), Pull Requests e tags SemVer (`v0.1.0` a `v1.0.0`).

### D12 (2026-12-06): Monitoramento Pós-Deploy

- **Pergunta:** Como estruturar o monitoramento contínuo exigido após o deploy?
- **Decisão:** Workflow dedicado no GitHub Actions (`monitor.yml`) com execução agendada (`cron`) e disparo manual (`workflow_dispatch`), validando código HTTP, tempo de resposta, conteúdo esperado da SPA publicada, novas tentativas automáticas (retries) e abertura automática de Issue em caso de indisponibilidade.

### D13 (2026-12-07): Repositório Dedicado de Artefato/Deploy (`projeto-ci-build`)

- **Pergunta:** Publicar o GitHub Pages no mesmo repositório ou enviar a pasta `dist/` para um repositório dedicado de build/artefato?
- **Decisão:** **Repositório dedicado de artefato (`Murilo-Hasse/projeto-ci-build`)**, mantendo separação física entre código-fonte (`projeto-ci`) e artefato publicado (`projeto-ci-build`).
- **Segurança & Configuração:** O job `deploy` baixa o artefato validado `masterplan-spa-dist` e realiza o push da pasta `dist/` (com `.nojekyll`) para a branch `main` de `projeto-ci-build` autenticando via **SSH Deploy Key** exclusiva (`secrets.BUILD_REPO_DEPLOY_KEY`) e variáveis de repositório (`vars.BUILD_REPO`, `vars.BUILD_REPO_BRANCH`, `vars.APP_PUBLIC_URL`).

### D14 (2026-12-07): Consolidação para Trunk-Based Development

- **Contexto:** Durante o bootstrap inicial até a `v1.0.0`, o projeto utilizou branches temáticas consolidadas em `develop` e promovidas via `release/v1.0.0` por Pull Request para `master`.
- **Decisão:** Adotar **Trunk-Based Development** (`master` como tronco único + branches curtas por mudança integradas via Pull Request + tags SemVer direto no tronco), removendo a branch permanente `develop`.
- **Justificativa:** Para um time enxuto apoiado por automações de CI/CD, manter múltiplas branches de longa duração adiciona atrito sem ganho real de segurança, uma vez que o próprio pipeline (lint, análise estática, testes >= 70%, SCA, SAST e secret scanning) atua como barreira automatizada antes de qualquer merge no tronco.
