# Testes automatizados

## Construir o runner

Na raiz deste repositório, construa o runner:

```powershell
docker build -t vendeai-playwright -f automacao\Dockerfile automacao
```

Reconstrua a imagem quando alterar os testes, as dependências ou o `Dockerfile`.

## Executar a suíte

Na raiz deste repositório, crie as pastas para salvar o relatório e os resultados e execute o container:

```powershell
New-Item -ItemType Directory -Force .\automacao\playwright-report, .\automacao\test-results | Out-Null
$report = (Resolve-Path .\automacao\playwright-report).Path
$results = (Resolve-Path .\automacao\test-results).Path

docker run --rm `
  --network vendeai_default `
  --env-file .\automacao\.env `
  -e DB_HOST=mysql `
  -e VENDEAI_API_URL=http://backend:3001 `
  --mount "type=bind,source=$report,target=/app/playwright-report" `
  --mount "type=bind,source=$results,target=/app/test-results" `
  vendeai-playwright
```

O `CMD` do Dockerfile configura os encaminhamentos de rede e executa `npm test` (`playwright test`). O resultado de cada teste aparece no terminal; o relatório HTML e os resultados ficam nas pastas correspondentes. `--rm` remove o container temporário ao terminar.

## Abrir o relatório HTML

Depois que os testes terminarem, execute:

```powershell
Set-Location .\automacao
npm exec playwright -- show-report playwright-report
```

O Playwright informa no terminal o endereço local do relatório. Abra esse endereço no navegador e encerre o servidor com `Ctrl+C`.
