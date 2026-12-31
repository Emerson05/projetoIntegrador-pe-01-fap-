# Projeto Integrador — QA e Automação de Testes (VendeAí)

Repositório de **documentação de QA** e **testes automatizados E2E e de API** para a plataforma **VendeAí** ([`GustavoDevSenai/vendeai`](https://github.com/GustavoDevSenai/vendeai)), um marketplace voltado à divulgação e negociação de produtos em uma comunidade.

A aplicação testada (build `v0.1.0`, conforme `vendeai/TESTING.md`) é mantida em um repositório separado pelo time de desenvolvimento e fica na pasta `vendeai/` (ignorada no `.gitignore` deste repositório).

## Sumário

- [Visão geral](#visão-geral)
- [Tecnologias utilizadas](#tecnologias-utilizadas)
- [Estrutura do repositório](#estrutura-do-repositório)
- [Pré-requisitos](#pré-requisitos)
- [Variáveis de ambiente (`automacao/.env`)](#variáveis-de-ambiente-automacaoenv)
- [Como executar os testes](#como-executar-os-testes)
- [Cobertura de testes automatizados](#cobertura-de-testes-automatizados)
- [Documentação de QA](#documentação-de-qa)
- [Integração contínua (CI/CD)](#integração-contínua-cicd)
- [Equipe de QA](#equipe-de-qa)

## Visão geral

Este projeto combina:

- **Testes automatizados End-to-End (UI)** com Playwright e Page Object Model (POM);
- **Testes automatizados de API** cobrindo saúde, listagem, criação e validação de anúncios;
- **Limpeza automática de dados (teardown)** diretamente no banco MySQL após os testes E2E;
- **Execução padronizada em Docker**, garantindo o mesmo ambiente localmente e no CI;
- **Pipeline de CI no GitHub Actions** com publicação automática do relatório HTML e evidências;
- **Documentação de QA** (plano de teste, testes exploratórios e casos de teste) mapeando escopo, estratégia, validações funcionais, visuais, de usabilidade e bugs conhecidos.

## Tecnologias utilizadas

- **Playwright** (`@playwright/test` `^1.65.2`)
- **TypeScript** (`^7.0.2`)
- **Node.js** / npm
- **mysql2** (`^3.26.6`) — consulta de IDs e teardown de massa de teste
- **dotenv** (`^18.0.10`) — carregamento de variáveis de ambiente
- **Docker** e **Docker Compose** (imagem `mcr.microsoft.com/playwright:v1.65.2-noble` com `socat`)
- **GitHub Actions** — execução automatizada da suíte E2E

## Estrutura do repositório

```text
projetoIntegrador-pe-01-fap-/
├── .github/
│   └── workflows/
│       └── e2e.yml                        # Workflow de CI/CD (E2E Playwright)
├── automacao/
│   ├── api_helper/
│   │   ├── common_api.ts                  # Classe base HTTP (GET, POST, PUT, DELETE)
│   │   └── vendeai_api.ts                 # Cliente da API VendeAí + helpers MySQL/teardown
│   ├── pages/
│   │   ├── home.page.ts                   # Page Object da página inicial/listagem
│   │   └── criar_anuncio.page.ts          # Page Object do formulário de criação
│   ├── teste_data/
│   │   └── anuncios.ts                    # Tipagem e massa de dados de anúncios
│   ├── tests/
│   │   ├── anuncio.spec.ts                # Suíte E2E e casos de teste de interface
│   │   └── api.spec.ts                    # Suíte de testes da API REST
│   ├── .env                               # Variáveis de ambiente locais do runner
│   ├── compose.test.yml                   # Docker Compose da suíte Playwright
│   ├── Dockerfile                         # Imagem do runner com socat
│   ├── package.json
│   └── playwright.config.ts               # Configuração do Playwright (browsers, reporter, etc.)
├── documentacao/
│   ├── imagens/                           # Evidências visuais (relatório exploratório e casos de teste)
│   │   └── caso-de-teste/                 # Evidências extraídas de caso-de-teste.md (ct-001.png a ct-014.png)
│   ├── caso-de-teste.md                   # Especificação e relatório de execução (CT-VENDEAI-001 a 016)
│   ├── plano-de-teste.md                  # Plano de teste (escopo, estratégia, critérios e riscos)
│   └── relatorio-teste-exploratorio.md    # Relatório de testes exploratórios (EXP-001 a EXP-0016)
├── vendeai/                               # Aplicação testada (não versionada aqui)
├── .gitignore
└── README.md
```

## Pré-requisitos

- [Docker](https://www.docker.com/) e Docker Compose instalados;
- Aplicação `vendeai` clonada e em execução na rede externa `vendeai_default`, com:
  - Backend acessível internamente como `backend:3001` (exposto no host em `http://127.0.0.1:3011`);
  - Frontend acessível internamente como `frontend:3000` (exposto no host em `http://127.0.0.1:3012`);
  - MySQL acessível internamente como `mysql:3306`.

Caso ainda não tenha a aplicação clonada e iniciada localmente:

```powershell
git clone https://github.com/GustavoDevSenai/vendeai.git vendeai
docker compose -p vendeai -f vendeai\docker-compose.yml up -d --build
```

> **Atenção:** o `vendeai/backend/.env` precisa estar configurado para conectar ao banco MySQL do Compose (`DB_HOST=mysql`, `DB_PORT=3306`, `DB_USER=root`, `DB_PASSWORD=root`, `DB_NAME=vendeai`). No CI, o workflow também ajusta as chamadas do frontend de `"/api/products"` para `"http://127.0.0.1:3011/products"` para compatibilidade com o runner Docker.

## Variáveis de ambiente (`automacao/.env`)

| Variável | Descrição | Valor usado no Docker/CI |
| :--- | :--- | :--- |
| `DB_HOST` | Host do MySQL | `mysql` (sobrescrito no `compose.test.yml`) |
| `DB_PORT` | Porta do MySQL | `3306` |
| `DB_USER` | Usuário do banco | `root` |
| `DB_PASSWORD` | Senha do banco | `root` |
| `DB_DATABASE` | Nome do banco de dados | `vendeai` |
| `DB_ALLOW_PUBLIC_KEY_RETRIEVAL` | Permite `allowPublicKeyRetrieval` no `mysql2` | `true` (opcional localmente; definido no CI) |
| `VENDEAI_API_URL` | URL base da API nos testes | `http://backend:3001` (sobrescrito no `compose.test.yml`; fallback `http://127.0.0.1:3011`) |

## Como executar os testes

### Executar os testes automatizados com Docker

Com o Docker Compose principal da aplicação já iniciado, execute na raiz do repositório:

```powershell
docker compose -f automacao\compose.test.yml run --build --rm playwright
```

O Compose constrói (ou atualiza) a imagem, executa a suíte e remove o container ao final. O relatório HTML e os resultados ficam em `automacao\playwright-report` e `automacao\test-results`.

A primeira execução precisa construir a imagem; execuções seguintes reaproveitam o cache do Docker. Como o `compose.test.yml` utiliza a rede externa `vendeai_default`, o Compose da aplicação precisa estar ativo e conectado a essa rede.

Internamente, o `Dockerfile` utiliza `socat` para encaminhar `127.0.0.1:3011` → `backend:3001` e `127.0.0.1:3012` → `frontend:3000`, permitindo que o Playwright acesse a aplicação via `localhost` sem precisar expor portas extras no host.

### Executar os testes no modo UI pelo Docker

Com o Docker Compose principal da aplicação já iniciado, execute na raiz do repositório:

```powershell
docker compose -f automacao\compose.test.yml run --build --rm -p 9323:9323 playwright sh -c 'socat TCP-LISTEN:3011,bind=127.0.0.1,fork,reuseaddr TCP:backend:3001 & socat TCP-LISTEN:3012,bind=127.0.0.1,fork,reuseaddr TCP:frontend:3000 & npx playwright test --ui --ui-host=0.0.0.0 --ui-port=9323'
```

Enquanto o comando estiver em execução, abra `http://localhost:9323` no navegador para usar a interface interativa do Playwright. Encerre a sessão com `Ctrl+C`; o container será removido ao final. Esse comando é executado manualmente e não altera os workflows.

### Abrir o relatório HTML

Depois que os testes terminarem, execute:

```powershell
Set-Location .\automacao
npm exec playwright -- show-report playwright-report
```

O Playwright informa no terminal o endereço local do relatório. Abra esse endereço no navegador e encerre o servidor com `Ctrl+C`.

### Configuração do Playwright (`automacao/playwright.config.ts`)

- **Navegadores configurados:** `chromium`, `firefox` e `webkit`;
- **URL base (`baseURL`):** `http://127.0.0.1:3012`;
- **Execução:** `fullyParallel: true` (em CI: `workers: 1`, `retries: 2` e `forbidOnly: true`);
- **Trace:** `on-first-retry`;
- **Reporter:** `html`;
- **`launchOptions.slowMo`:** `2000` ms (facilita visualização durante depuração/modo UI).

## Cobertura de testes automatizados

A suíte conta atualmente com **15 testes automatizados** (`11` em `anuncio.spec.ts` e `4` em `api.spec.ts`), executados nos 3 projetos configurados no Playwright (`chromium`, `firefox` e `webkit`).

### Interface / E2E (`automacao/tests/anuncio.spec.ts`)

| Cenário / CT | Descrição | Observação |
| :--- | :--- | :--- |
| Estado vazio | Verifica mensagem quando não há anúncios cadastrados | Simula `GET /products` retornando `[]` via `page.route` |
| End to End | Publica um anúncio, valida exibição na listagem e redirecionamento para o WhatsApp | Cobre os fluxos de `CT-VENDEAI-012` e `CT-VENDEAI-013`; teardown automático via MySQL |
| CT 01 | Validação de campos obrigatórios e mensagens de erro | Marcado com `test.fail` (`BUG-01`) |
| CT 03 | Rejeição de anúncio com preço negativo | Espera status HTTP `400` |
| CT 04 | Validação de preço igual a zero | Marcado com `test.fail` (`BUG-04`) |
| CT 05 | Bloqueio de caracteres alfabéticos no campo preço | Valida campo vazio após digitar `abc` |
| CT 06 | Validação de valores numéricos excessivamente altos no preço | Marcado com `test.fail` (`BUG-05`) |
| CT 07 | Não deve publicar anúncio com descrição de 606 caracteres | Confirma ausência na listagem |
| CT 08 | Não deve publicar anúncio com título apenas com caracteres especiais | Marcado com `test.fail` (`BUG-03`) |
| CT 14 | Não deve criar anúncio com categoria inexistente | Marcado com `test.fail` (`BUG-02`) |
| CT 16 | Campo "ID do vendedor" deve impedir números | Marcado com `test.fail` (`BUG-06`) |

> **Sobre `test.fail(...)`:** os 6 cenários marcados com `test.fail` representam bugs conhecidos e já documentados na aplicação (`BUG-01` a `BUG-06`). Enquanto o defeito existir, o Playwright considera a falha como esperada; quando o bug for corrigido na aplicação, o teste passará a sinalizar que a marcação `test.fail` deve ser removida.

### API (`automacao/tests/api.spec.ts`)

| Teste | Endpoint | Verificação |
| :--- | :--- | :--- |
| Disponibilidade da API | `GET /` | Status `200` e corpo `"Hello World!"` |
| Listagem de anúncios | `GET /products` | Status `200` e resposta em formato de array |
| Criação de anúncio | `POST /products` + `GET /products` | Status `201`, `status: "AVAILABLE"` e presença na listagem |
| Rejeição de preço negativo | `POST /products` | Status `400` |

> **Observação:** na suíte `anuncio.spec.ts`, o `afterEach` remove automaticamente do banco os anúncios criados durante cada cenário usando `VendeAiApi.teardown`. Já na suíte `api.spec.ts`, o teste de criação utiliza um `sellerId` único (`api-test-<uuid>`), sem remoção automática.

## Documentação de QA

Os arquivos de documentação ficam em `documentacao/`:

- **[`documentacao/plano-de-teste.md`](documentacao/plano-de-teste.md)** — Plano de teste da plataforma VendeAí, definindo escopo e funcionalidades críticas, itens fora do escopo (9 melhorias não contempladas nesta entrega), tipos e níveis de teste (funcional, validação de dados, usabilidade, interface/responsividade, exploratório, API; integração, sistema e aceitação), ambientes e ferramentas, critérios de entrada e saída, além de restrições e riscos do projeto.
- **[`documentacao/caso-de-teste.md`](documentacao/caso-de-teste.md)** — Especificação técnica e relatório de execução dos 16 casos de teste (`CT-VENDEAI-001` a `CT-VENDEAI-016`), abrangendo cadastro, validação de dados, gestão de anúncios, usabilidade e acessibilidade, além de recomendações de melhoria e evidências visuais em `documentacao/imagens/caso-de-teste/`.
  - Resumo da tabela de status do documento: **4 aprovados** (`CT-003`, `CT-005`, `CT-012`, `CT-013`) e **12 reprovados** (`CT-001`, `CT-002`, `CT-004`, `CT-006`, `CT-007`*, `CT-008`, `CT-009`, `CT-010`, `CT-011`, `CT-014`, `CT-015`, `CT-016`).
  - *Nota:* o `CT-VENDEAI-007` aparece como "Reprovado (Bug de Usabilidade)" na tabela de resumo e como "Aprovado com ressalvas" no detalhamento do caso.
- **[`documentacao/relatorio-teste-exploratorio.md`](documentacao/relatorio-teste-exploratorio.md)** — Relatório de testes exploratórios executados entre 12/12/2026 e 15/12/2026, com **16 registros** (`EXP-001` a `EXP-0016`), evidências visuais em `documentacao/imagens/` (`evidencia1.png` a `evidencia21.png`) referenciadas por caminho relativo (compatível com o GitHub e visualizadores locais), sugestões de melhoria e considerações finais.
  - Resumo dos resultados: **3 aprovados** (`EXP-003`, `EXP-005`, `EXP-0012`), **1 aprovado parcialmente** (`EXP-0013` — número fictício no ambiente de testes) e **12 bugs/problemas identificados** (`EXP-001`, `EXP-002`, `EXP-004`, `EXP-006`, `EXP-007`, `EXP-008`, `EXP-009`, `EXP-0010`, `EXP-0011`, `EXP-0014`, `EXP-0015`, `EXP-0016`).

### Bugs conhecidos registrados na automação

| ID | Referência | Descrição |
| :--- | :--- | :--- |
| `BUG-01` | CT 01 | Permite criar anúncio sem preencher campos obrigatórios e não exibe mensagens de erro por campo |
| `BUG-02` | CT 14 | Permite criar anúncio com categoria inexistente |
| `BUG-03` | CT 08 | Permite criar anúncio com título composto apenas por caracteres especiais |
| `BUG-04` | CT 04 | Permite criar anúncio com preço igual a zero sem mensagem de erro adequada |
| `BUG-05` | CT 06 | Permite criar anúncio com preço excessivamente alto |
| `BUG-06` | CT 16 | Campo de ID/nome do vendedor aceita números (tipo texto sem restrição) |

## Integração contínua (CI/CD)

O workflow [`.github/workflows/e2e.yml`](.github/workflows/e2e.yml) é disparado em:

- `push` na branch `main`;
- `pull_request` direcionado à branch `main`;
- execução manual (`workflow_dispatch`).

Etapas executadas pelo pipeline:

1. Checkout deste repositório de automação;
2. Checkout da aplicação `GustavoDevSenai/vendeai` (branch `master`) em `vendeai/`;
3. Ajuste da URL da API no frontend do `vendeai` para `http://127.0.0.1:3011/products`;
4. Criação dos arquivos `.env` e pastas de saída (`automacao/playwright-report`, `automacao/test-results`);
5. Subida do Docker Compose do `vendeai` e espera até backend (`:3011/products`) e frontend (`:3012`) responderem;
6. Execução dos testes Playwright via Docker com `CI=true`;
7. Upload do artefato `playwright-report` (retenção de 14 dias), mesmo em caso de falha;
8. Encerramento e limpeza dos containers e volumes do `vendeai` (`down -v`).

## Equipe de QA

### Plano de Teste

- Ester Cristine - Líder supervisora
- Franciele Alice
- Guilherme David
- Nilton Gabriel

### Testes Exploratórios

- Maria Clara
- Carlos Henrique - Líder supervisor
- Vandeson Barbosa

### Casos de Teste

- Anna Carolina
- Emmily Kathylen - Líder supervisora
- Ivis Alexandre
- Marcelo Allan

### Testes Automatizados

- Emerson Do Nascimento  - Líder supervisor
- Cauan Abraão
- Rafael Matos
- Murillo Santos
- Thiago Yuji
