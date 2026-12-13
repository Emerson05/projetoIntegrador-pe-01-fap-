import { randomUUID } from 'node:crypto';
import { test as base, expect, TestInfo } from '@playwright/test';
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

interface DadosDoTeste {
    idsAnuncios: string[];
    vendedoresParaLimpeza: string[];
}

/** Mantém os dados criados e removidos isolados em cada execução de teste. */
const test = base.extend<{ dadosDoTeste: DadosDoTeste }>({
    dadosDoTeste: [async ({ page }, use, testInfo) => {
        const dados: DadosDoTeste = {
            idsAnuncios: [],
            vendedoresParaLimpeza: [],
        };

        try {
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
                dados.idsAnuncios = await api.criarMassaDeAnuncios();
            }

            await use(dados);
        } finally {
            for (const vendedorId of dados.vendedoresParaLimpeza) {
                dados.idsAnuncios.push(...await api.buscarIdsPorVendedor(vendedorId));
            }

            if (dados.idsAnuncios.length > 0) {
                await api.teardown([...new Set(dados.idsAnuncios)]);
            }
        }
    }, { auto: true }],
});

/** Abre a página inicial para cada cenário. */
test.beforeEach(async ({ page }) => {
    await new HomePage(page).acessar();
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
test('deve criar um novo anúncio e exibi-lo na lista', async ({ page, dadosDoTeste }) => {
    const home = new HomePage(page);
    const criarAnuncio = new CriarAnuncioPage(page);

    // permite limpar este anúncio sem afetar dados existentes.
    const sellerId = `playwright-${randomUUID()}`;
    dadosDoTeste.vendedoresParaLimpeza.push(sellerId);

    await home.abrirFormularioDeAnuncio();
    await criarAnuncio.preencher({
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
    await criarAnuncio.publicar();
    expect((await respostaPublicacao).ok()).toBeTruthy();

    await criarAnuncio.abrirListaDeAnuncios();
    await expect(page.getByRole('heading', { name: 'Novo Anúncio' }).first()).toBeVisible();
    await expect(page.getByText('Descrição do novo anúncio')).toBeVisible();
    await expect(page.getByText('R$ 100.00')).toBeVisible();
    await expect(page.getByText('Eletrônicos')).toBeVisible();
});