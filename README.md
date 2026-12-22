# Testes automatizados

## Executar os testes automatizados com Docker

Com o Docker Compose principal da aplicação já iniciado, execute na raiz do repositório:

```powershell
docker compose -f automacao\compose.test.yml run --build --rm playwright
```

O Compose constrói (ou atualiza) a imagem, executa a suíte e remove o container ao final. O relatório HTML e os resultados ficam em `automacao\playwright-report` e `automacao\test-results`. A primeira execução precisa construir a imagem; execuções seguintes reaproveitam o cache do Docker. A configuração usa a rede externa `vendeai_default`, então o Compose da aplicação precisa estar ativo e conectado a essa rede.

## Executar os testes no modo UI pelo Docker

Com o Docker Compose principal da aplicação já iniciado, execute na raiz do repositório:

```powershell
docker compose -f automacao\compose.test.yml run --build --rm -p 9323:9323 playwright sh -c 'socat TCP-LISTEN:3011,bind=127.0.0.1,fork,reuseaddr TCP:backend:3001 & socat TCP-LISTEN:3012,bind=127.0.0.1,fork,reuseaddr TCP:frontend:3000 & npx playwright test --ui --ui-host=0.0.0.0 --ui-port=9323'
```

Enquanto o comando estiver em execução, abra `http://localhost:9323` no navegador para usar a interface do Playwright. Encerre a sessão com `Ctrl+C`; o container será removido ao final. Esse comando é executado manualmente e não altera os workflows.

## Abrir o relatório HTML

Depois que os testes terminarem, execute:

```powershell
Set-Location .\automacao
npm exec playwright -- show-report playwright-report
```

O Playwright informa no terminal o endereço local do relatório. Abra esse endereço no navegador e encerre o servidor com `Ctrl+C`.
