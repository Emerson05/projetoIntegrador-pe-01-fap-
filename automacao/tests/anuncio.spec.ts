import { randomUUID } from 'node:crypto';
import { test, expect, TestInfo } from '@playwright/test';
import { VendeAiApi } from '../api_helper/vendeai_api';
import { HomePage } from '../pages/home.page';
import { CriarAnuncioPage } from '../pages/criar_anuncio.page';

const api = new VendeAiApi();

// Estes títulos definem quais cenários recebem uma lista vazia simulada.
const CENARIOS_COM_LISTA_VAZIA = [
    'Nenhum anúncio deve ser exibido quando não houver anúncios cadastrados',
];

// Armazena os IDs de anúncios criados pelos cenários do teste para limpeza no teardown.
let idsAnunciosDoTeste: string[] = [];
// Variável para armazenar o ID do vendedor do anúncio criado durante o teste, permitindo sua remoção no teardown.
let vendedorIdDoAnuncioCriado: string | undefined;

let criar_anuncio: CriarAnuncioPage;
let home: HomePage;

/** Prepara os dados específicos do cenário e abre a página inicial antes do teste. */
test.beforeEach(async ({ page }, testInfo) => {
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

    await home.acessar();
});

test.afterEach(async () => {
    // Remove os anúncios criados durante o teste, se houver.
    if (vendedorIdDoAnuncioCriado) {
        // Busca os IDs dos anúncios criados pelo vendedor durante o teste e adiciona à lista de IDs para remoção.
        idsAnunciosDoTeste.push(...await api.buscarIdsPorVendedor(vendedorIdDoAnuncioCriado));
    }

    // Remove os anúncios criados durante o teste, se houver.
    if (idsAnunciosDoTeste.length > 0) {
        // Remove os IDs únicos acumulados durante o teste.
        await api.teardown([...new Set(idsAnunciosDoTeste)]);
        idsAnunciosDoTeste = [];
    }

    vendedorIdDoAnuncioCriado = undefined;
});

/** Verifica o estado vazio simulando uma resposta sem anúncios para a listagem. */
test('Nenhum anúncio deve ser exibido quando não houver anúncios cadastrados', async ({ page }) => {
    const home = new HomePage(page);
    await expect(home.titulo).toBeVisible();
    await expect(home.cardsAnuncio).toHaveCount(0);
    await expect(page.getByText('Nenhum anúncio encontrado.')).toBeVisible();
});


test('End to End', async ({ page }) => {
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

    const cardNovoAnuncio = home.cardsAnuncio.filter({
        has: page.getByRole('heading', { name: 'Novo Anúncio', exact: true }),
        hasText: sellerId,
    });

    await expect(cardNovoAnuncio.getByRole('heading', { name: 'Novo Anúncio', exact: true })).toBeVisible();
    await expect(cardNovoAnuncio.getByText('Descrição do novo anúncio')).toBeVisible();
    await expect(cardNovoAnuncio.getByText('R$ 100.00')).toBeVisible();
    await expect(cardNovoAnuncio.getByText('Eletrônicos', { exact: true })).toBeVisible();

    const whatsappLink = cardNovoAnuncio.getByRole('link', { name: /Conversar no WhatsApp/ });


    const [novaAba] = await Promise.all([
        page.waitForEvent('popup'),
        whatsappLink.click(),
    ]);

    await expect(novaAba).toHaveURL(/wa\.me|api\.whatsapp\.com/);
    
});


test('CT 01 - Validação de Campos Obrigatórios e Mensagens de Erro', async ({ page }) => {
    test.fail(true, 'BUG-01: Sistema permite criar anúncio sem preencher campos obrigatórios, não exibindo mensagens de erro adequadas.');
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


test('CT 14 - Não deve criar anúncio com categoria inexistente', async ({ page }) => {
    test.fail(true, 'BUG-02: Sistema permite criar anúncio com categoria inexistente');
    const titulo = `Iphone ${randomUUID()}`;
    const sellerId = `fulano-${randomUUID()}`;
    vendedorIdDoAnuncioCriado = sellerId;

    await home.abrirFormularioDeAnuncio();

    await criar_anuncio.preencher({
        title: titulo,
        description: 'Teste Categoria.',
        priceInCents: 500000, // 500000 centavos = R$ 5000,00
        sellerId,
        categoryId: '$$',
    });

    await criar_anuncio.publicar();
    await page.waitForLoadState('networkidle');

    await criar_anuncio.abrirListaDeAnuncios();
    await page.waitForLoadState('networkidle');

    await expect(page.getByRole('heading', { name: titulo, exact: true })).toHaveCount(0);
});


test('CT 07 - Não deve publicar anúncio com descrição de 606 caracteres', async ({ page }) => {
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
    await criar_anuncio.abrirListaDeAnuncios();
    await expect(page.getByRole('heading', { name: titulo, exact: true })).toHaveCount(0);
});


test('CT 08 - Não deve publicar anúncio com título composto apenas por caracteres especiais', async ({ page }) => {
     test.fail(true, 'BUG-03: Sistema permite criar anúncio com título composto apenas por caracteres especiais');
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

    await criar_anuncio.abrirListaDeAnuncios();

    await expect(page.getByRole('heading', { name: titulo, exact: true })).toHaveCount(0);
});

test('CT 03 - Não deve criar anúncio contendo preço com valor negativo', async ({ page }) => {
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

test('CT 04 - Validação de Preço Igual a Zero', async ({page}) => {
     test.fail(true, 'BUG-04: Sistema permite criar anúncio com preço igual a zero, não exibindo mensagens de erro adequadas.');
    await home.abrirFormularioDeAnuncio();
    //A constante é criada para ser adicionada na criação do anúncio e efetuar a verificação posteriormente.
    const title = 'Armário'

    //O priceInCents foi colocado com 0 para validarmos o CT.
    await criar_anuncio.preencher({
        title: title,
        description: 'Serve pra guardar coisas',
        priceInCents: 0,
        sellerId: 'Vendedor 67',
        categoryId: 'Móveisteste',
    });

    // Clica no botão para criar o anúncio.
    await criar_anuncio.publicar();
    // Abre a página onde os anúncios criados.
    await criar_anuncio.abrirListaDeAnuncios();
    //Faz a verificação e validação da criação do anúncio.
    await expect(page.getByRole('heading', { name: title, exact: true })).toHaveCount(0);

});

test('CT 05 - Não deve conter letras (string) no campo preço', async ({ page }) => {
    await home.abrirFormularioDeAnuncio();

    await criar_anuncio.preco.pressSequentially('abc');
    await expect(criar_anuncio.preco).toHaveValue('');

    // await criar_anuncio.publicar();
});

test('CT 06 - Validação de Valores Numéricos Excessivamente Altos no Preço', async ({page}) => {
     test.fail(true, 'BUG-05: Sistema permite criar anúncio com preço excessivamente alto ou baixo');
    await home.abrirFormularioDeAnuncio();
    //As constantes são criadas para serem adicionadas na criação do anúncio e efetuar a verificação posteriormente.
    const title = 'Raio laser supersônico'
    const description = 'Feixe de luz com uma potência de 350 gigatons, é necessário apresentar licença para uso pessoal.'

    //O priceInCents foi colocado com 0 para validarmos o CT.
    await criar_anuncio.preencher({
        title: title,
        description: description,
        priceInCents: 676767676767676767676767,
        sellerId: 'Vendedor 67',
        categoryId: 'ArmasInterDimensionais',
    });

    // Clica no botão para criar o anúncio.
    await criar_anuncio.publicar();
    // Abre a página onde os anúncios criados.
    await criar_anuncio.abrirListaDeAnuncios();
    //Faz a verificação e validação da criação do anúncio.
    await expect(page.getByRole('heading', { name: title, exact: true })).toHaveCount(0);
    await expect(page.getByRole('heading', {name: description, exact: true})).toHaveCount(0);

});

test("CT 16 - Campo 'ID do vendedor' deve impedir que números sejam inseridos", async ({page}) => {
    test.fail(true, 'BUG-06: Sistema com campo id vendedor tipo string.');
    await home.abrirFormularioDeAnuncio();

    await criar_anuncio.preencher({
        title: 'Teste',
        description: 'Descrição do teste de validação',
        priceInCents: 1000,
        sellerId: 'Vendedor 47',
        categoryId: 'Teste',
    });

    await expect(criar_anuncio.vendedorId).not.toHaveValue(/\d/);
});




