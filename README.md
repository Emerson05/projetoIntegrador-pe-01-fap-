# Testes automatizados

## Executar os testes automatizados com Docker

Com o Docker Compose principal da aplicação já iniciado, execute na raiz do repositório:

```powershell
docker compose -f automacao\compose.test.yml run --build --rm playwright
```

O Compose constrói (ou atualiza) a imagem, executa a suíte e remove o container ao final. O relatório HTML e os resultados ficam em `automacao\playwright-report` e `automacao\test-results`. A primeira execução precisa construir a imagem; execuções seguintes reaproveitam o cache do Docker. A configuração usa a rede externa `vendeai_default`, então o Compose da aplicação precisa estar ativo e conectado a essa rede.

## Abrir o relatório HTML

Depois que os testes terminarem, execute:

```powershell
Set-Location .\automacao
npm exec playwright -- show-report playwright-report
```

O Playwright informa no terminal o endereço local do relatório. Abra esse endereço no navegador e encerre o servidor com `Ctrl+C`.
