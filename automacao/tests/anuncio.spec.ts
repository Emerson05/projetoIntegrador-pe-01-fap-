import { test, expect, TestInfo } from '@playwright/test';
import { VendeAiApi } from '../api_helper/vendeai_api';
import { anunciosParaSetup } from '../teste_data/anuncios';
import { HomePage } from '../pages/home.page';
import { CriarAnuncioPage } from '../pages/criar_anuncio.page';

const api = new VendeAiApi();
let home : HomePage;
let criar_anuncio : CriarAnuncioPage;

const CENARIOS_COM_ANUNCIO = [
    'deve exibir os anúncios criados no setup',
];


function precisaDeAnuncio(testInfo: TestInfo): boolean {
    return CENARIOS_COM_ANUNCIO.some((nome) => testInfo.title.includes(nome));
}

let idsAnunciosDoTeste: string[] = [];

test.beforeEach(async ({ page }, testInfo) => {
    idsAnunciosDoTeste = [];
    criar_anuncio = new CriarAnuncioPage(page);
    home = new HomePage(page);
    if (precisaDeAnuncio(testInfo)) {
        idsAnunciosDoTeste = await api.criarMassaDeAnuncios();
    }

    await home.acessar();
});

test('deve exibir os anúncios criados no setup', async ({ page }) => {
    await expect(home.titulo).toBeVisible();

    for (const anuncio of anunciosParaSetup) {
        await expect(page.getByRole('heading', { name: anuncio.title }).first()).toBeVisible();
    }
    
});

test('Nenhum anúncio disponível', async () => {
    await expect(home.nhanuncio).toBeVisible();
});

test.afterEach(async ({}, testInfo) => {
    if (precisaDeAnuncio(testInfo) && idsAnunciosDoTeste.length > 0) {
        await api.teardown(idsAnunciosDoTeste);
        idsAnunciosDoTeste = [];
    }
});


test.afterAll(async () => {
    
});