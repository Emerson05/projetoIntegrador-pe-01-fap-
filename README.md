# Testes automatizados

## Configuração do arquivo de testes

Em `automacao/tests/anuncio.spec.ts`, `base.extend` cria uma API de teste estendida com o fixture tipado `dadosDoTeste`. A opção `auto: true` faz o Playwright inicializar esse fixture para cada teste, sem exigir que todos o declarem nos parâmetros. O fixture recebe `page` e `testInfo`: a página permite configurar a navegação e interceptações, e `testInfo` identifica o teste atual para selecionar a preparação necessária.

A chamada `use(dados)` disponibiliza o contexto isolado ao teste e aguarda sua conclusão. Em seguida, o bloco `finally` localiza e remove os dados registrados para limpeza, mesmo se o teste falhar. O hook `beforeEach` abre a página inicial antes de cada teste. Essa organização evita estado mutável compartilhado entre testes e permite execução paralela.

### Uso dos recursos de `test`

O `beforeEach` fornece a conveniência comum a todos os testes: abrir a página inicial. Para preparações específicas, o fixture consulta `testInfo.title`. Assim, quando um título corresponde a `CENARIOS_COM_ANUNCIO`, ele cria os dados definidos em `automacao/teste_data/anuncios.ts`; quando corresponde a `CENARIOS_COM_LISTA_VAZIA`, intercepta apenas o `GET /products` e responde com uma lista vazia. A segunda lista exige o título completo do teste; a primeira verifica se o título contém o texto configurado.

Como o fixture é automático, um teste não precisa declará-lo se não for usar seus dados. Quando um teste cria um anúncio pela interface, deve receber `dadosDoTeste` e registrar um vendedor exclusivo antes do envio:

```ts
test('deve criar um anúncio com os dados informados', async ({ page, dadosDoTeste }) => {
    const sellerId = `playwright-${randomUUID()}`;
    dadosDoTeste.vendedoresParaLimpeza.push(sellerId);

    // Use sellerId ao preencher o formulário.
});
```

Esse registro permite que o `finally` do fixture encontre e exclua o anúncio, inclusive se o teste falhar. O fixture também limpa os IDs dos anúncios que criou no setup. Para que esses dados permaneçam isolados durante a execução paralela habilitada em `automacao/playwright.config.ts`, mantenha page objects, IDs e vendedores locais ao teste; não use variáveis globais mutáveis nem dependa da ordem dos testes. Se novos tipos de dados precisarem de limpeza automática, amplie `DadosDoTeste` e o fixture centralizado.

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
