# MasterPlan — Private Wealth & Previdência (SPA)

[![CI/CD Pipeline](https://github.com/Murilo-Hasse/projeto-ci/actions/workflows/ci.yml/badge.svg)](https://github.com/Murilo-Hasse/projeto-ci/actions/workflows/ci.yml)
[![CodeQL SAST](https://github.com/Murilo-Hasse/projeto-ci/actions/workflows/codeql.yml/badge.svg)](https://github.com/Murilo-Hasse/projeto-ci/actions/workflows/codeql.yml)
[![Monitoramento Pós-Deploy](https://github.com/Murilo-Hasse/projeto-ci/actions/workflows/monitor.yml/badge.svg)](https://github.com/Murilo-Hasse/projeto-ci/actions/workflows/monitor.yml)

> **Aplicação publicada (GitHub Pages):** [https://murilo-hasse.github.io/projeto-ci-build/](https://murilo-hasse.github.io/projeto-ci-build/)  
> **Repositório de Artefato (dist/):** [Murilo-Hasse/projeto-ci-build](https://github.com/Murilo-Hasse/projeto-ci-build)  
> **Imagem Docker (GHCR):** `ghcr.io/murilo-hasse/projeto-ci:latest`

---

## 1. Sobre o projeto

O **MasterPlan** é uma *Single Page Application* (SPA) desenvolvida como trabalho final da disciplina de **Integração Contínua (CI/CD)**. A aplicação combina utilidade prática — um **comparador de fundos e simulador interativo de juros compostos versus benchmark CDI** — com uma ambientação humorística e satírica inspirada no universo corporativo da Faria Lima (*Banco Mestre S.A.*).

O foco central do repositório é demonstrar, ponta a ponta, um processo moderno e automatizado de engenharia de software cobrindo versionamento estruturado, validação estática, testes automatizados com meta de cobertura, varreduras de segurança em múltiplas camadas, geração de artefatos imutáveis, containerização não-root, publicação contínua e monitoramento pós-deploy.

> [!NOTE]
> **Disclaimer de Sátira:** O *Banco Mestre S.A.*, todos os fundos, tickers, gestoras, personagens e anúncios exibidos na interface são **paródias 100% fictícias** criadas exclusivamente para fins didáticos e acadêmicos. Nenhuma informação constitui recomendação de investimento real.

---

## 2. Serviço proposto

A aplicação entrega um portal financeiro interativo para consulta, filtragem e simulação patrimonial comparativa:

- **Problema abordado (de forma didática e bem-humorada):** evidenciar a diferença matemática e contábil entre promessas comerciais irreais de rentabilidade exponencial ("rentabilidade de PowerPoint") e o retorno consistente de um indexador de referência (100% do CDI), ilustrando riscos de liquidez e crédito.
- **Público-alvo:** estudantes de tecnologia e finanças, curiosos do mercado de capitais e banca avaliadora acadêmica.
- **Modelo de monetização previsto (simulado):** faixa superior rotativa de **publicidade patrocinada** (`AdBanner`), exibindo anúncios fictícios segmentados ao público corporativo com call-to-action interativo.

---

## 3. Funcionalidades

1. **Dashboard & Kanban de Saúde dos Fundos (`RF01`):**
   - Indicadores executivos agregados (total de veículos, PL declarado, média prometida vs. média contábil auditada).
   - Alternância instantânea entre **Visão Kanban** (3 colunas por estágio de saúde: *Captação Eufórica*, *Alquimia Contábil* e *Sob Intervenção Mística*) e **Visão em Grade Completa**.
   - Busca textual em tempo real por nome, ticker, categoria ou status, além de filtro rápido pelo selo *FG-Criativo* e atalho direto de cada card para simulação.
2. **Linha do Tempo Histórica Interativa (`RF02`):**
   - Marcos cronológicos filtráveis por fase (*Euforia & Captação*, *Alquimia Circular*, *Choque de Auditoria* e *Epílogo Regulatório*).
   - **Gerador de Fato Relevante / Desculpa Corporativa** interativo para alternar notas oficiais satíricas.
3. **Simulador Patrimonial com Gráficos Comparativos (`RF03`):**
   - Parametrização de fundo, aporte inicial (campo numérico + atalhos de R$ 1 mil a R$ 250 mil) e prazo de 6 a 36 meses via slider.
   - Gráfico interativo (**Recharts + Shadcn Charts**) comparando três curvas: *Promessa no PowerPoint*, *100% CDI Tradicional* e *Saldo Contábil Auditado*, com modo de zoom entre escala completa e escala de realidade.
   - Três desfechos cômicos determinísticos por perfil de fundo (*Bloqueio Cautelar Místico*, *Evaporação Gráfica* onde a curva some após auditoria, e *Triplo Rebranding Estratégico*), além do botão de celebração instantânea seguida de bloqueio.
4. **Espaço Publicitário Rotativo (`Monetização Mock`):**
   - Carrossel automático e manual de 4 campanhas patrocinadas fictícias.

---

## 4. Tecnologias utilizadas

| Camada | Tecnologia | Papel no Projeto |
| :--- | :--- | :--- |
| **Core SPA** | React 19 + TypeScript 7 | Interface declarativa com tipagem estrita (`tsc -b`) |
| **Bundler** | Vite 8 (Rolldown) | Dev server rápido e empacotamento com *code-splitting* |
| **Estilização & UI** | Tailwind CSS v4 + Shadcn UI (Radix) | Tema institucional claro, acessível e responsivo |
| **Visualização** | Recharts 3 + Lucide Icons | Curvas comparativas do simulador e iconografia |
| **Qualidade** | ESLint 10 + `typescript-eslint` 8 | Linting estático (com compatibilidade *side-by-side* TS 6 API) |
| **Testes** | Vitest 5 + Testing Library + v8 | Testes unitários e de integração com gate de cobertura >= 70% |
| **Container** | Docker Multi-Stage + Nginx Unprivileged | Execução isolada não-root (`UID 101`) na porta `8080` |
| **CI/CD & SecOps** | GitHub Actions, CodeQL, Gitleaks, Dependabot | Automação de integração, segurança, deploy e observabilidade |

---

## 5. Arquitetura da aplicação

A aplicação é 100% *client-side*, desacoplando dados estáticos tipados (`src/data/`), regras puras de negócio e cálculo financeiro (`src/lib/simulator.ts`), componentes institucionais reutilizáveis (`src/components/`) e seções principais (`src/pages/`).

```text
masterplan-spa/
├── .github/
│   ├── dependabot.yml            # Atualização semanal de pacotes npm e actions
│   └── workflows/
│       ├── ci.yml                # Pipeline principal (Qualidade, Testes, Segurança, Build, Docker, Deploy)
│       ├── codeql.yml            # Análise estática de segurança (SAST)
│       └── monitor.yml           # Health check agendado pós-deploy com abertura/fechamento de Issue
├── docker/
│   └── nginx.conf                # Configuração SPA, cache imutável, gzip e /healthz na porta 8080
├── public/
│   └── favicon.svg               # Brasão institucional vetorial
├── src/
│   ├── components/
│   │   ├── ui/                   # Primitivos acessíveis do Shadcn UI
│   │   ├── Header.tsx            # Cabeçalho bancário e indicadores de topo
│   │   ├── AdBanner.tsx          # Carrossel de anúncios patrocinados (monetização simulada)
│   │   └── Footer.tsx            # Rodapé corporativo + Disclaimer obrigatório de sátira
│   ├── data/
│   │   ├── mockFunds.ts          # Catálogo tipado dos 6 fundos fictícios
│   │   ├── mockTimeline.ts       # Marcos cronológicos da linha do tempo
│   │   └── mockAds.ts            # Campanhas publicitárias falsas
│   ├── lib/
│   │   ├── simulator.ts          # Motor puro de cálculo financeiro, filtros e agrupamento Kanban
│   │   └── __tests__/            # Testes unitários do motor financeiro
│   ├── pages/
│   │   ├── FundsDashboard.tsx    # RF01: Kanban e Grade de fundos
│   │   ├── TimelineSection.tsx   # RF02: Linha do tempo e gerador de fatos relevantes
│   │   ├── SimulatorSection.tsx  # RF03: Simulador com Recharts e desfechos cômicos
│   │   └── __tests__/            # Testes de integração de fluxos completos da SPA
│   ├── test/setup.ts             # Configuração global do Vitest + mocks de ResizeObserver/DOM
│   ├── App.tsx                   # Orquestração das abas (Shadcn Tabs)
│   └── main.tsx                  # Ponto de entrada React
├── Dockerfile                    # Build multi-stage (Node 24 Alpine -> Nginx Unprivileged Alpine)
├── SPEC.md                       # Especificação funcional e registro de decisões (D01–D12)
├── vite.config.ts                # Configuração de build e divisão de chunks
└── vitest.config.ts              # Configuração de testes e thresholds de cobertura
```

### Como executar localmente

```bash
# 1. Instalar dependências respeitando o lockfile
pnpm install --frozen-lockfile

# 2. Iniciar servidor de desenvolvimento (http://localhost:5173)
pnpm dev

# 3. Executar validações de qualidade, tipos e testes com cobertura
pnpm lint
pnpm typecheck
pnpm test:coverage

# 4. Gerar artefato de produção em dist/ e pré-visualizar
pnpm build
pnpm preview
```

---

## 6. Estratégia de branches e versionamento

O projeto adota **Git Flow enxuto combinado com branches curtas por funcionalidade/etapa**, Pull Requests e tags de **Versionamento Semântico (SemVer)**:

- **`master`**: branch de produção. Todo commit/merge em `master` aciona o pipeline completo, publica a imagem `:latest` no GHCR e realiza o deploy automático no GitHub Pages.
- **`develop`**: branch de integração contínua onde as entregas incrementais são consolidadas via merges explícitos (`--no-ff`), preservando a rastreabilidade de cada etapa no grafo do Git.
- **Branches curtas temáticas:**
  - `docs/*` — especificações, decisões arquiteturais e documentação (`docs/spec-decisions`, `docs/readme-and-architecture`)
  - `feat/*` — evolução incremental do produto e infraestrutura (`feat/ui-foundation`, `feat/mock-data-and-shell`, `feat/spa-modules`, `feat/docker-bonus`)
  - `test/*` — suíte automatizada e cobertura (`test/vitest-coverage`)
  - `ci/*` — automações de pipeline, segurança e observabilidade (`ci/full-pipeline-security-monitoring`)
- **Versionamento SemVer (tags anotadas):** `v0.1.0` (fundação UI) → `v0.2.0` (dados e layout) → `v0.3.0` (módulos SPA) → `v0.4.0` (testes e cobertura) → `v0.5.0` (Docker) → `v0.6.0` (CI/CD, segurança e monitoramento) → `v1.0.0` (release final).

```mermaid
flowchart LR
  M0["master (inicial)"] --> D0["develop"]
  D0 --> B1["docs/spec-decisions"] --> D1["develop"]
  D1 --> B2["feat/ui-foundation"] --> D2["develop (v0.1.0)"]
  D2 --> B3["feat/mock-data-and-shell"] --> D3["develop (v0.2.0)"]
  D3 --> B4["feat/spa-modules"] --> D4["develop (v0.3.0)"]
  D4 --> B5["test/vitest-coverage"] --> D5["develop (v0.4.0)"]
  D5 --> B6["feat/docker-bonus"] --> D6["develop (v0.5.0)"]
  D6 --> B7["ci/full-pipeline-security-monitoring"] --> D7["develop (v0.6.0)"]
  D7 --> B8["docs/readme-and-architecture"] --> D8["develop"]
  D8 -->|Pull Request / Release| M1["master (v1.0.0)"]
```

---

## 7. Pipeline CI/CD

O workflow principal ([`.github/workflows/ci.yml`](.github/workflows/ci.yml)) é disparado automaticamente em `push` (`master`, `develop` e tags `v*`), `pull_request` (`master`, `develop`) e manualmente via `workflow_dispatch`.

```mermaid
flowchart LR
  Trigger["Push / Pull Request"] --> Q["1. Qualidade\n(ESLint + tsc -b)"]
  Trigger --> T["2. Testes & Cobertura\n(Vitest >= 70%)"]
  Trigger --> S["3. Segurança\n(pnpm audit + Gitleaks)"]
  Q --> B["4. Build & Artefato\n(Vite dist/ + upload-artifact)"]
  T --> B
  S --> B
  B --> D["5. Docker & GHCR\n(Multi-stage Image)"]
  B --> P["6. Deploy\n(projeto-ci-build / GitHub Pages — master)"]
```

- **Execução paralela e *Fail-Fast*:** os jobs `quality`, `test` e `security` rodam em paralelo para feedback rápido. O job `build` declara `needs: [quality, test, security]`, garantindo que **qualquer falha de lint, tipagem, teste, cobertura ou segurança bloqueie imediatamente a geração do artefato e o deploy**.
- **Controle de concorrência:** execuções repetidas em branches de desenvolvimento cancelam runs obsoletas em andamento, preservando minutos de execução sem interromper deploys ativos na `master`.

---

## 8. Testes automatizados

A validação funcional e de regressão utiliza **Vitest 5**, **React Testing Library**, **`@testing-library/user-event`** e ambiente **`jsdom`**:

- **Testes unitários (`src/lib/__tests__/simulator.test.ts`):** validam formatação monetária/percentual em `pt-BR`, filtragem combinada de fundos, agrupamento nas colunas do Kanban, agregação executiva da carteira (incluindo listas vazias), limites de segurança (`clamping` de valores e meses) e a matemática dos três cenários de desfecho do simulador.
- **Testes de integração de interface (`src/pages/__tests__/App.test.tsx`):** exercitam a experiência real do usuário — rotação manual e automática do banner publicitário, busca sem resultados e reset de filtros, alternância Kanban/Grade, navegação entre abas, filtro de humores e gerador de notas na Linha do Tempo, seleção de fundo a partir de um card e acionamento do alerta de bloqueio cautelar no Simulador.
- **Gate automático de cobertura:** configurado em `vitest.config.ts` exigindo **mínimo de 70%** em *statements*, *branches*, *functions* e *lines* (atualmente acima de **90%** em todas as métricas), além de publicar tabela resumida no *Job Summary* e arquivar o relatório HTML/LCOV como artefato (`coverage-report`).

---

## 9. Qualidade de código

- **Linting (`pnpm lint`):** ESLint 10 com `typescript-eslint`, `eslint-plugin-react-hooks` e `eslint-plugin-react-refresh`. Como o compilador nativo TypeScript 7 não expõe a API legada de AST exigida pelo `typescript-eslint`, o projeto utiliza a estratégia oficial *side-by-side* (`@typescript/native` em TS 7.0 para compilação rápida e alias `typescript -> @typescript/typescript6` para o ecossistema de lint).
- **Análise estática de tipos (`pnpm typecheck`):** execução dedicada de `tsc -b` com `strict`, `noUnusedLocals`, `noUnusedParameters`, `verbatimModuleSyntax` e `erasableSyntaxOnly` habilitados.

---

## 10. Segurança

O pipeline incorpora práticas de *DevSecOps* cobrindo código, segredos, dependências e cadeia de suprimentos:

1. **SAST — GitHub CodeQL ([`.github/workflows/codeql.yml`](.github/workflows/codeql.yml)):**
   - *Justificativa:* motor semântico oficial do GitHub capaz de rastrear fluxos de dados vulneráveis (XSS, injeções, protótipos poluídos) em JavaScript/TypeScript a cada push, PR e varredura semanal agendada, integrando alertas diretamente na aba *Security* do repositório.
2. **Secret Scanning — Gitleaks (`gitleaks-action` em `ci.yml`):**
   - *Justificativa:* analisa todo o histórico Git (`fetch-depth: 0`) em busca de chaves privadas, tokens de API e credenciais acidentalmente commitadas antes que qualquer build prossiga. Não há nenhuma credencial no código-fonte.
3. **Análise de Dependências / SCA (`pnpm audit` + [`.github/dependabot.yml`](.github/dependabot.yml)):**
   - *Justificativa:* `pnpm audit --audit-level=high` bloqueia o pipeline caso surjam CVEs críticas ou altas na árvore de pacotes, enquanto o Dependabot abre PRs semanais para `npm` e `github-actions`.
   - *Caso real mitigado no projeto:* durante a configuração do gate SCA, o `pnpm audit` identificou vulnerabilidades transitivas em `cross-spawn < 7.1.1` e `minimatch < 11.0.8` (trazidas por dependências de desenvolvimento). Ambas foram corrigidas via `pnpm.overrides` no `package.json`, resultando em **0 vulnerabilidades conhecidas**.
4. **Segurança da Cadeia de Suprimentos & Menor Privilégio:**
   - Todas as GitHub Actions são **fixadas por hash SHA de 40 caracteres imutável** (evitando ataques de *tag hijacking*).
   - `packageManager` no `package.json` fixa a versão exata do `pnpm` com checksum `sha512`, validado pelo Corepack e `pnpm install --frozen-lockfile`.
   - Bloco `permissions` restritivo declarado explicitamente em cada workflow/job, utilizando apenas `GITHUB_TOKEN` efêmero, **SSH Deploy Key exclusiva** (`secrets.BUILD_REPO_DEPLOY_KEY` com permissão restrita ao repositório de artefato `projeto-ci-build`) e variáveis de repositório (`vars.BUILD_REPO`, `vars.BUILD_REPO_BRANCH`, `vars.APP_PUBLIC_URL`).

---

## 11. Build e artefatos

Respondendo objetivamente aos critérios de geração e uso do artefato:

1. **Como o build é realizado:** o comando `pnpm build` executa primeiro `tsc -b` (garantindo integridade de tipos) e em seguida `vite build` com `base: './'` (caminhos relativos portáveis tanto para subdiretório do GitHub Pages quanto para raiz em container Nginx).
2. **Quais arquivos constituem o artefato (`dist/`):**
   - `dist/index.html` e `dist/favicon.svg` (documento raiz e ícone vetorial);
   - `dist/assets/index-*.css` (folha de estilos compilada e minificada pelo Tailwind v4);
   - `dist/assets/index-*.js` (código da aplicação);
   - `dist/assets/vendor-ui-*.js` e `dist/assets/vendor-charts-*.js` (bundles separados via *code-splitting* para cache eficiente no navegador, junto às fontes `.woff2` da família Geist).
3. **Em qual etapa do pipeline é produzido:** no job `build` (`Build & Artefato SPA`) do workflow `ci.yml`, somente após aprovação simultânea dos jobs `quality`, `test` e `security`.
4. **Como o artefato é utilizado na publicação:**
   - É arquivado no histórico da execução via `actions/upload-artifact` com o nome **`masterplan-spa-dist`** (disponível para download e auditoria por 14 dias);
   - Em pushes na branch `master`, o job `deploy` baixa esse **exato artefato** via `actions/download-artifact` (`masterplan-spa-dist`), adiciona `.nojekyll` e publica apenas os arquivos compilados na branch `main` do repositório dedicado de artefato [`Murilo-Hasse/projeto-ci-build`](https://github.com/Murilo-Hasse/projeto-ci-build) — garantindo separação completa entre código-fonte e artefato de produção sem recompilação.

---

## 12. Deploy

A publicação segue o modelo de **repositório dedicado de artefato** ([`Murilo-Hasse/projeto-ci-build`](https://github.com/Murilo-Hasse/projeto-ci-build)) servido pelo **GitHub Pages**, automatizado pelo job `deploy` em [`.github/workflows/ci.yml`](.github/workflows/ci.yml):

- **URL pública:** `https://murilo-hasse.github.io/projeto-ci-build/`
- **Autenticação segura:** o job lê a chave SSH privada armazenada no secret `BUILD_REPO_DEPLOY_KEY` (com acesso de escrita restrito exclusivamente ao repositório `projeto-ci-build`), grava a chave temporariamente em `$RUNNER_TEMP`, valida a identidade do host GitHub via `ssh-keyscan`, envia um commit limpo contendo a `dist/` e remove a chave imediatamente ao término (`if: always()`).
- **Variáveis de ambiente configuráveis (`Settings → Secrets and variables → Actions → Variables`):**
  - `BUILD_REPO`: `Murilo-Hasse/projeto-ci-build`
  - `BUILD_REPO_BRANCH`: `main`
  - `APP_PUBLIC_URL`: `https://murilo-hasse.github.io/projeto-ci-build/`
- **Configuração no repositório `projeto-ci-build`:** em *Settings → Pages → Build and deployment*, selecionar **Source: Deploy from a branch**, branch **`main`**, pasta **`/ (root)`**.

---

## 13. Monitoramento e observabilidade

Enquanto o pipeline de **CI/CD** valida se uma *nova versão* está apta a ser entregue, o workflow de **Monitoramento Pós-Deploy** ([`.github/workflows/monitor.yml`](.github/workflows/monitor.yml)) verifica continuamente se a *versão já publicada em produção* permanece acessível e íntegra.

```mermaid
flowchart LR
  Cron["Cron a cada 6h\nou Disparo Manual"] --> HC["Health Check HTTP\n(até 3 tentativas c/ backoff)"]
  HC --> Check{"HTTP 200 +\nMarcadores HTML?"}
  Check -->|Sim| OK["Registra Sucesso no Summary\n& Fecha Issue aberta (se houver)"]
  Check -->|Não| Fail["Marca Run como Falha +\nAbre/Atualiza GitHub Issue de Incidente"]
```

### Como identifica disponibilidade vs. indisponibilidade

1. **Requisição com novas tentativas (*retries*):** realiza até **3 tentativas** espaçadas por 5 segundos (`curl -sS -L --max-time 15`) contra a URL pública (`https://murilo-hasse.github.io/projeto-ci-build/` ou variável `vars.APP_PUBLIC_URL`), evitando falsos positivos por oscilação momentânea de rede.
2. **Validação dupla (Status + Conteúdo):** a aplicação só é considerada saudável se responder **`HTTP 200`** **e** o HTML contiver os marcadores esperados (`MasterPlan | Banco Mestre S.A.` e `<div id="root"></div>`).
3. **Registro e resposta a incidentes:**
   - Toda execução grava uma tabela com URL, código HTTP, latência em segundos, número de tentativas e carimbo UTC no *Job Summary* do GitHub Actions.
   - Se as 3 tentativas falharem, o job encerra com erro (`exit 1`) e abre automaticamente uma **GitHub Issue de Incidente** (ou adiciona comentário na Issue aberta existente, gerando notificação ao mantenedor). Assim que uma execução futura volta a ter sucesso, a Issue aberta é comentada e encerrada automaticamente.

---

## 14. Docker (bônus)

O projeto inclui containerização de produção em [`Dockerfile`](Dockerfile) utilizando **build multi-stage**:

- **Estágio 1 (`builder` — `node:24-alpine`):** habilita o Corepack, instala dependências com `pnpm install --frozen-lockfile` e gera o bundle estático `dist/`.
- **Estágio 2 (`runtime` — `nginxinc/nginx-unprivileged:1.27-alpine`):** copia apenas os arquivos estáticos compilados e [`docker/nginx.conf`](docker/nginx.conf), executando como **usuário não-root (`UID 101`)** na porta `8080`, com compressão Gzip, cabeçalhos de segurança HTTP e `HEALTHCHECK` nativo no endpoint `/healthz`.
- **Publicação automatizada no GHCR:** o job `docker` em `ci.yml` valida o build da imagem em todo PR/branch e, na `master` ou em tags `v*`, publica automaticamente a imagem em `ghcr.io/murilo-hasse/projeto-ci`.

### Executar com Docker localmente

```bash
# Construir a imagem localmente
docker build -t masterplan-spa:local .

# Executar o container mapeando a porta 8080
docker run --rm -p 8080:8080 masterplan-spa:local

# Testar o endpoint de healthcheck e acessar no navegador
curl http://localhost:8080/healthz
# Abra http://localhost:8080
```

---

## 15. Evidências

Links rápidos para verificação prática de todos os critérios avaliativos no repositório:

- **Histórico de execuções do Pipeline CI/CD:** [`Actions → CI/CD Pipeline`](https://github.com/Murilo-Hasse/projeto-ci/actions/workflows/ci.yml)
- **Análise SAST (CodeQL):** [`Actions → CodeQL SAST`](https://github.com/Murilo-Hasse/projeto-ci/actions/workflows/codeql.yml)
- **Histórico de Health Checks Pós-Deploy:** [`Actions → Monitoramento Pós-Deploy`](https://github.com/Murilo-Hasse/projeto-ci/actions/workflows/monitor.yml)
- **Pacote de Imagem Container (GHCR):** [`Packages → projeto-ci`](https://github.com/Murilo-Hasse/projeto-ci/pkgs/container/projeto-ci)
- **Branches, Tags e Pull Requests:** [`Network / Branches`](https://github.com/Murilo-Hasse/projeto-ci/network) e [`Pull Requests`](https://github.com/Murilo-Hasse/projeto-ci/pulls)
- **Repositório de Artefato (dist/):** [`Murilo-Hasse/projeto-ci-build`](https://github.com/Murilo-Hasse/projeto-ci-build)
- **Aplicação em Produção (GitHub Pages):** [https://murilo-hasse.github.io/projeto-ci-build/](https://murilo-hasse.github.io/projeto-ci-build/)
