Projeto final
Contorno da seção

    1. Objetivo

    O trabalho final tem como objetivo aplicar, de forma integrada, os principais conceitos e ferramentas estudados na disciplina de Integração Contínua.

    Cada aluno deverá desenvolver uma Single Page Application (SPA) e construir ao redor dela um processo automatizado de integração, validação, build e entrega de software.

    O foco da avaliação não será a complexidade da aplicação, mas a qualidade do processo utilizado para desenvolvê-la e entregá-la.

    2. Proposta da aplicação

    A SPA deverá oferecer algum serviço útil ao usuário. Recomenda-se pensar em uma aplicação que poderia existir como um pequeno produto ou serviço Web e que possua potencial de monetização, por exemplo, por meio de espaços para anúncios.

    Algumas possibilidades:
        guia de restaurantes, bares ou estabelecimentos;
        catálogo de profissionais e serviços;
        classificados;
        comparador de produtos ou serviços;
        guia turístico;
        portal de eventos;
        catálogo de veículos ou imóveis;
        portal de vagas;
        ferramenta de cálculo ou simulação;
        agregador de conteúdo;
        plataforma de avaliações ou recomendações;
        serviço relacionado a esportes, entretenimento ou jogos.

    O tema é livre. Outras propostas são permitidas.

    A monetização não precisa ser implementada. Entretanto, a interface pode prever espaços destinados a anúncios ou conteúdos patrocinados.

        Importante: não é objetivo do trabalho desenvolver um sistema complexo. A SPA é o produto utilizado para demonstrar, na prática, o processo de CI/CD estudado durante a disciplina.


    3. Requisitos da aplicação

    A aplicação deverá:
        ser uma SPA funcional;
        estar armazenada em um repositório Git;
        possuir interface adequada ao serviço proposto;
        possuir funcionalidades suficientes para demonstrar o funcionamento do produto;
        possuir testes automatizados;
        gerar um artefato de build;
        estar publicada e acessível pela Internet.

    Não é obrigatório desenvolver backend. APIs públicas, mocks, arquivos JSON ou outras fontes de dados podem ser utilizados quando adequados ao projeto.

    4. Repositório e versionamento

    O código-fonte deverá estar hospedado em um repositório Git.

    Durante o desenvolvimento, deverão ser demonstradas práticas trabalhadas na disciplina, como:

    Git → Branches → Pull Requests → Versionamento

    O histórico do repositório será considerado uma das evidências da evolução do projeto.

    O aluno deverá utilizar uma estratégia de branches coerente com o projeto e explicar essa estratégia no README.md.

    5. Pipeline de Integração Contínua

    O projeto deverá possuir um pipeline automatizado de CI/CD.

    Como referência, espera-se um fluxo semelhante a:

    Commit/PR → Dependências → Qualidade → Testes → Build → Deploy

    O pipeline deverá ser executado automaticamente a partir de eventos do repositório.

    Pode ser utilizado GitHub Actions ou outra solução de CI/CD, desde que o funcionamento seja demonstrado e documentado.

    6. Testes e qualidade

    O pipeline deverá executar automaticamente mecanismos de validação da aplicação.

    Deverão ser contemplados, quando aplicáveis:
        testes automatizados;
        lint;
        análise estática;
        cobertura de testes;
        critérios automatizados de qualidade.

    Uma falha relevante deverá ser capaz de interromper o pipeline, evitando que uma versão inválida seja publicada.

    Esses requisitos correspondem aos conteúdos de qualidade, testes e análise de código previstos no planejamento da disciplina.

    7. Segurança

    O pipeline deverá incorporar mecanismos de segurança estudados na disciplina.

    O projeto deverá demonstrar, quando aplicáveis:
        análise de dependências;
        identificação de vulnerabilidades;
        SAST;
        secret scanning;
        utilização adequada de secrets e variáveis;
        ausência de credenciais diretamente no código-fonte.

    Não é necessário utilizar uma ferramenta específica. O aluno deverá justificar as ferramentas escolhidas.

    O planejamento da disciplina contempla especificamente SAST, análise de dependências, secret scanning e segurança da cadeia de suprimentos.

    8. Build e artefato

    O pipeline deverá produzir automaticamente o artefato da aplicação.

    Exemplo:

    Código-fonte → Validações → Testes → Build → Artefato

    O aluno deverá ser capaz de explicar:
        como o build é realizado;
        quais arquivos constituem o artefato;
        em qual etapa do pipeline ele é produzido;
        como o artefato é utilizado no processo de publicação.

    9. Deploy e aplicação publicada

    A aplicação deverá estar implantada, funcional e publicamente acessível pela Internet.

    O aluno poderá escolher o serviço de hospedagem.

    Exemplos:
        GitHub Pages;
        Cloudflare Pages;
        outro serviço de hospedagem compatível com a aplicação.

    A publicação deverá, preferencialmente, fazer parte do processo automatizado de CI/CD.

    O objetivo é chegar ao fluxo:

    Código → Testes → Qualidade → Segurança → Build → Deploy → Aplicação

    10. Monitoramento da aplicação

    Após o deploy, a aplicação deverá possuir um mecanismo automatizado para verificar se continua disponível e funcional.

    O monitoramento poderá ser implementado utilizando GitHub Actions com execução agendada, sem necessidade de contratação de serviços externos.

    O workflow de monitoramento deverá, no mínimo:
        executar periodicamente;
        acessar a URL pública da aplicação;
        verificar se a aplicação responde corretamente;
        identificar falhas de acesso;
        registrar o resultado das verificações no histórico do GitHub Actions.

    Fluxo esperado:

    GitHub Actions → Aplicação publicada → Health Check → Sucesso/Falha

    Como melhorias, poderão ser implementados:
        verificação de conteúdo esperado na página;
        novas tentativas em caso de falha;
        criação automática de uma GitHub Issue quando uma indisponibilidade for detectada;
        notificações em caso de falha do monitoramento.

    O monitoramento deverá ocorrer após o deploy, permitindo diferenciar duas responsabilidades do processo:

        CI/CD: verifica se uma nova versão pode ser validada e entregue.
        Monitoramento: verifica se a versão já publicada continua disponível.

    No README.md e no vídeo, o aluno deverá apresentar o workflow de monitoramento, demonstrar pelo menos uma execução e explicar como identifica se a aplicação publicada está disponível ou indisponível.

    Não será exigida a utilização de serviços pagos ou infraestrutura própria para atender a este requisito.

    11. Docker — requisito bônus

    A utilização de Docker não é obrigatória.

    O aluno que desejar poderá adicionar ao projeto:
        Dockerfile;
        build automatizado da imagem;
        execução da aplicação em container;
        publicação da imagem em um registry;
        integração do processo ao pipeline.

    A utilização correta e documentada de Docker será considerada bônus na avaliação.

    Não será exigida a contratação de VPS, serviço de nuvem pago ou qualquer infraestrutura que exija cadastro de cartão de crédito.

    12. README obrigatório

    O repositório deverá possuir um README.md que permita compreender o projeto e reproduzir seus principais processos.

    Sugere-se a seguinte estrutura:


    # Nome do Projeto

    ## 1. Sobre o projeto
    ## 2. Serviço proposto
    ## 3. Funcionalidades
    ## 4. Tecnologias utilizadas
    ## 5. Arquitetura da aplicação
    ## 6. Estratégia de branches e versionamento
    ## 7. Pipeline CI/CD
    ## 8. Testes automatizados
    ## 9. Qualidade de código
    ## 10. Segurança
    ## 11. Build e artefatos
    ## 12. Deploy
    ## 13. Monitoramento e observabilidade
    ## 14. Docker (opcional)
    ## 15. Evidências



    Diagramas, imagens e badges do pipeline podem ser utilizados para facilitar a compreensão.

    13. Vídeo de apresentação

    O aluno deverá produzir um vídeo apresentando o projeto e todo o processo de CI/CD desenvolvido.

    O vídeo não deverá se limitar à navegação pela aplicação.

    A apresentação deverá contemplar os critérios de avaliação e demonstrar, principalmente:

    Código → Git → Pipeline → Testes → Qualidade → Segurança → Build → Deploy → Aplicação publicada

    Durante o vídeo, deverão ser apresentadas evidências reais do funcionamento das automações.

    É recomendável demonstrar pelo menos uma execução do pipeline e explicar suas principais etapas.

    14. Entrega

    A entrega no Moodle será composta por 3 links:
    Entrega 	Conteúdo
    1. Repositório 	Código-fonte e README.md contendo a documentação do trabalho
    2. Aplicação 	SPA implantada, pública e funcional
    3. Vídeo 	Apresentação do projeto, pipeline e evidências relacionadas aos critérios de avaliação

    Os três links deverão permanecer acessíveis durante o período de avaliação.
