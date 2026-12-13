import { randomUUID } from 'node:crypto';
import { test, expect, TestInfo } from '@playwright/test';
import { VendeAiApi } from '../api_helper/vendeai_api';
import { anunciosParaSetup } from '../teste_data/anuncios';
import { HomePage } from '../pages/home.page';
import { CriarAnuncioPage } from '../pages/criar_anuncio.page';

const api = new VendeAiApi();
let home : HomePage;
let criar_anuncio : CriarAnuncioPage;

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

let idsAnunciosDoTeste: string[] = [];
let vendedorIdDoAnuncioCriado: string | undefined;

/** Prepara os dados específicos do cenário e abre a página inicial antes do teste. */
test.beforeEach(async ({ page }, testInfo) => {
    idsAnunciosDoTeste = [];
    vendedorIdDoAnuncioCriado = undefined;
    criar_anuncio = new CriarAnuncioPage(page);
    home = new HomePage(page);

    if (CENARIOS_COM_LISTA_VAZIA.includes(testInfo.title)) {
        await page.route('**/products', (route) => {
            // Mantém as gravações reais; somente a consulta da lista deve retornar vazia.
            if (route.request().method() !== 'GET') return route.continue();
            return route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: '[]',
            });
        });
    }

    if (precisaDeAnuncio(testInfo)) {
        idsAnunciosDoTeste = await api.criarMassaDeAnuncios();
    }

    await home.acessar();
});

/** Confirma que os anúncios criados no setup são exibidos na página inicial. */
test('deve exibir os anúncios criados no setup', async ({ page }) => {
    await expect(home.titulo).toBeVisible();

    for (const anuncio of anunciosParaSetup) {
        await expect(page.getByRole('heading', { name: anuncio.title }).first()).toBeVisible();
    }
    
});

/** Verifica o estado vazio simulando uma resposta sem anúncios para a listagem. */
test('Nenhum anúncio deve ser exibido quando não houver anúncios cadastrados', async ({ page }) => {
    await expect(home.titulo).toBeVisible();
    await expect(home.cardsAnuncio).toHaveCount(0);
    await expect(page.getByText('Nenhum anúncio encontrado.')).toBeVisible();
});

/** Cria um anúncio pela interface, valida o POST e confirma sua exibição na lista. */
test('deve criar um novo anúncio e exibi-lo na lista', async ({ page }) => {
    // O vendedor exclusivo permite limpar este anúncio sem afetar dados existentes.
    const sellerId = `playwright-${randomUUID()}`;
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
    await expect(page.getByText('Eletrônicos')).toBeVisible();
});

/** Remove os anúncios de setup e o anúncio criado pela interface após cada cenário. */
test.afterEach(async () => {
    if (vendedorIdDoAnuncioCriado) {
        // A interface não retorna o ID; a consulta localiza o anúncio para removê-lo.
        idsAnunciosDoTeste.push(...await api.buscarIdsPorVendedor(vendedorIdDoAnuncioCriado));
    }

    if (idsAnunciosDoTeste.length > 0) {
        await api.teardown(idsAnunciosDoTeste);
        idsAnunciosDoTeste = [];
    }

    vendedorIdDoAnuncioCriado = undefined;
});