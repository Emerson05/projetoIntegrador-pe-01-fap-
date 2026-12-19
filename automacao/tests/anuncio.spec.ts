import { randomUUID } from 'node:crypto';
import { test, expect, TestInfo } from '@playwright/test';
import { VendeAiApi } from '../api_helper/vendeai_api';
import { anunciosParaSetup } from '../teste_data/anuncios';
import { HomePage } from '../pages/home.page';
import { CriarAnuncioPage } from '../pages/criar_anuncio.page';

const api = new VendeAiApi();

// Estes títulos definem quais cenários recebem dados de setup ou uma lista vazia simulada.
const CENARIOS_COM_ANUNCIO = [
    'deve exibir os anúncios criados no setup',
];
const CENARIOS_COM_LISTA_VAZIA = [
    'Nenhum anúncio deve ser exibido quando não houver anúncios cadastrados',
];

/** Indica se o título do teste exige anúncios criados previamente no banco. */
function precisaDeAnuncio(testInfo: TestInfo): boolean {
    return CENARIOS_COM_ANUNCIO.some((nome) => testInfo.title.includes(nome));
}

// Variável para armazenar os IDs dos anúncios criados durante o teste, permitindo sua remoção no teardown.
let idsAnunciosDoTeste: string[] = [];
// Variável para armazenar o ID do vendedor do anúncio criado durante o teste, permitindo sua remoção no teardown.
let vendedorIdDoAnuncioCriado: string | undefined;

let criar_anuncio: CriarAnuncioPage;
let home: HomePage;

/** Prepara os dados específicos do cenário e abre a página inicial antes do teste. */
test.beforeEach(async ({ page }, testInfo) => {
    // Se o cenário exige anúncios, cria-os via API e armazena os IDs para remoção posterior.
    idsAnunciosDoTeste = [];
    // Se o cenário exige um anúncio criado durante o teste, armazena o ID do vendedor para remoção posterior.
    vendedorIdDoAnuncioCriado = undefined;

    criar_anuncio = new CriarAnuncioPage(page);
    home = new HomePage(page);

    if (CENARIOS_COM_LISTA_VAZIA.includes(testInfo.title)) {
        await page.route('**/products', (route) => {
            // Intercepta a requisição GET para /products e retorna uma resposta simulada com uma lista vazia.
            if (route.request().method() !== 'GET') return route.continue();
            return route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: '[]',
            });
        });
    }

    // Cria anúncios via API.
    if (precisaDeAnuncio(testInfo)) {
        idsAnunciosDoTeste = await api.criarMassaDeAnuncios();
    }

    await home.acessar();
});

test.afterEach(async () => {
    // Remove os anúncios criados durante o teste, se houver.
    if (vendedorIdDoAnuncioCriado) {
        // Busca os IDs dos anúncios criados pelo vendedor durante o teste e adiciona à lista de IDs para remoção.
        idsAnunciosDoTeste.push(...await api.buscarIdsPorVendedor(vendedorIdDoAnuncioCriado));
    }

    // Remove os anúncios criados no setup, se houver.
    if (idsAnunciosDoTeste.length > 0) {
        // Remove os anúncios criados durante o teste e no setup, garantindo que não haja duplicatas.
        await api.teardown([...new Set(idsAnunciosDoTeste)]);
        idsAnunciosDoTeste = [];
    }

    vendedorIdDoAnuncioCriado = undefined;
});

/** Confirma que os anúncios criados no setup são exibidos na página inicial. */
test('deve exibir os anúncios criados no setup', async ({ page }) => {
    const home = new HomePage(page);
    await expect(home.titulo).toBeVisible();

    for (const anuncio of anunciosParaSetup) {
        await expect(page.getByRole('heading', { name: anuncio.title }).first()).toBeVisible();
    }
});

/** Verifica o estado vazio simulando uma resposta sem anúncios para a listagem. */
test('Nenhum anúncio deve ser exibido quando não houver anúncios cadastrados', async ({ page }) => {
    const home = new HomePage(page);
    await expect(home.titulo).toBeVisible();
    await expect(home.cardsAnuncio).toHaveCount(0);
    await expect(page.getByText('Nenhum anúncio encontrado.')).toBeVisible();
});

/** Cria um anúncio pela interface, valida o POST e confirma sua exibição na lista. */
test('deve criar um novo anúncio e exibi-lo na lista', async ({ page }) => {
    const sellerId = `playwright-${randomUUID()}`;
    // Armazena o ID do vendedor do anúncio criado para remoção no teardown.
    vendedorIdDoAnuncioCriado = sellerId;

    await home.abrirFormularioDeAnuncio();
    await criar_anuncio.preencher({
        title: 'Novo Anúncio',
        description: 'Descrição do novo anúncio',
        priceInCents: 10000,
        sellerId,
        categoryId: 'Eletrônicos',
    });

    // Registra a espera antes do clique para não perder a resposta do POST.
    const respostaPublicacao = page.waitForResponse((response) =>
        response.request().method() === 'POST' && response.url().endsWith('/products'),
    );

    await criar_anuncio.publicar();
    expect((await respostaPublicacao).ok()).toBeTruthy();
    await criar_anuncio.abrirListaDeAnuncios();

    await expect(page.getByRole('heading', { name: 'Novo Anúncio' }).first()).toBeVisible();
    await expect(page.getByText('Descrição do novo anúncio')).toBeVisible();
    await expect(page.getByText('R$ 100.00')).toBeVisible();
    const cardNovoAnuncio = home.cardsAnuncio.filter({
        has: page.getByRole('heading', { name: 'Novo Anúncio', exact: true }),
    });
    await expect(cardNovoAnuncio.getByText('Eletrônicos', { exact: true })).toBeVisible();
});

//Emerson
test('Validação de Campos Obrigatórios e Mensagens de Erro', async ({ page }) => {
   await home.abrirFormularioDeAnuncio();

    // Verifica se os campos têm o "*" de obrigatório
    await expect(page.getByText('Título *')).toBeVisible();
    await expect(page.getByText('Descrição *')).toBeVisible();
    await expect(page.getByText('Preço *')).toBeVisible();
    await expect(page.getByText('Vendedor *')).toBeVisible();
    await expect(page.getByText('Categoria *')).toBeVisible();

    await criar_anuncio.publicar();

    // Verifica se continuou na tela de cadastro
    await expect(page.getByRole('heading', { name: 'Criar anúncio' })).toBeVisible();

    // Verifica se aparece mensagem de erro para cada campo
    await expect(page.getByText('Título é obrigatório')).toBeVisible();
    await expect(page.getByText('Descrição é obrigatória')).toBeVisible();
    await expect(page.getByText('Preço é obrigatório')).toBeVisible();
    await expect(page.getByText('Vendedor é obrigatório')).toBeVisible();
    await expect(page.getByText('Categoria é obrigatória')).toBeVisible();

});

//Emerson
test('não deve criar anúncio com categoria inexistente', async ({ page }) => {
    const titulo = `Iphone ${randomUUID()}`;
    const sellerId = `fulano-${randomUUID()}`;
    // Serve para o afterEach apagar do banco se o anúncio for criado por causa do bug
    vendedorIdDoAnuncioCriado = sellerId;

    // a. Acessar o cadastro de anúncios
    await home.abrirFormularioDeAnuncio();

    // b. Preencher os campos com os Dados de Teste
    await criar_anuncio.preencher({
        title: titulo,
        description: 'Teste Categoria.',
        priceInCents: 500000, // 500000 centavos = R$ 5000,00
        sellerId,
        categoryId: '$$',
    });

    // c. Clicar em publicar o anúncio
    await criar_anuncio.publicar();
    await page.waitForLoadState('networkidle');

    // d/e. Abrir a lista e verificar que o anúncio NÃO foi criado
    await criar_anuncio.abrirListaDeAnuncios();
    await page.waitForLoadState('networkidle');

    await expect(page.getByRole('heading', { name: titulo, exact: true })).toHaveCount(0);
});

//Thiago
test('não deve publicar anúncio com descrição de 606 caracteres', async ({ page }) => {
    // Repete o texto até formar uma descrição com exatamente 606 caracteres.
    const descricao = 'Lorem ipsum dolor sit amet, consectetur Excepteur sint occaecat cupidatat non proident.'
        .repeat(7)
        .slice(0, 606);
    const sellerId = `playwright-${randomUUID()}`;
    vendedorIdDoAnuncioCriado = sellerId;
    const titulo = `Anúncio ${randomUUID()}`;
    await home.abrirFormularioDeAnuncio();
    await criar_anuncio.preencher({
        title: titulo,
        description: descricao,
        priceInCents: 500000,
        sellerId,
        categoryId: 'Eletrônicos',
    });

    await expect(criar_anuncio.descricao).toHaveValue(descricao);
    expect(descricao).toHaveLength(606);

    await criar_anuncio.publicar();
    // Aguarda o término das requisições do envio antes de consultar a lista.
    await page.waitForLoadState('networkidle');
    await criar_anuncio.abrirListaDeAnuncios();
    // Aguarda o carregamento dos anúncios antes de verificar que não foi publicado.
    await page.waitForLoadState('networkidle');
    await expect(page.getByRole('heading', { name: titulo, exact: true })).toHaveCount(0);
});

//Thiago
test('não deve publicar anúncio com título composto apenas por caracteres especiais', async ({ page }) => {
    const titulo = '!@#$%^&*()';
    const sellerId = `playwright-${randomUUID()}`;
    vendedorIdDoAnuncioCriado = sellerId;

    await home.abrirFormularioDeAnuncio();
    await criar_anuncio.preencher({
        title: titulo,
        description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
        priceInCents: 500000,
        sellerId,
        categoryId: 'Eletrônicos',
    });

    // Registra o alerta antes do clique para capturar a resposta de validação.
    const dialogPromise = page.waitForEvent('dialog');
    await criar_anuncio.publicar();
    const dialog = await dialogPromise;
    const mensagem = dialog.message();
    // Fecha o alerta para permitir que o teste continue.
    await dialog.accept();
    // Confirma que a mensagem comunica a rejeição do anúncio.
    expect(mensagem).toMatch(/erro/i);

    await page.waitForLoadState('networkidle');
    await criar_anuncio.abrirListaDeAnuncios();
    await page.waitForLoadState('networkidle');

    await expect(page.getByRole('heading', { name: titulo, exact: true })).toHaveCount(0);
});

// CT-003 Rafael
test('Não deve criar anúncio contendo preço com valor negativo', async ({ page }) => {
    const titulo = `Preço negativo`;
    const sellerId = `vendedor#${randomUUID()}`;

    await home.abrirFormularioDeAnuncio();

    await criar_anuncio.preencher({
        title: titulo,
        description: 'Teste de preço negativo.',
        priceInCents: -1500,
        sellerId,
        categoryId: 'Abaixo de zero',
    });

    const response = page.waitForResponse('**/products');

    await criar_anuncio.publicar();
    expect((await response).status()).toBe(400);
});

// CT-005 Rafael
test('Não deve conter letras (string) no campo preço', async ({ page }) => {
    await home.abrirFormularioDeAnuncio();

    await criar_anuncio.preco.pressSequentially('abc');
    await expect(criar_anuncio.preco).toHaveValue('');

    // await criar_anuncio.publicar();
});