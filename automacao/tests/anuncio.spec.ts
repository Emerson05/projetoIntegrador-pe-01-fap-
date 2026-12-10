import { test, expect } from '@playwright/test';
import { VendeAiApi } from '../api_helper/vendeai_api';
import { anunciosParaSetup } from '../teste_data/anuncios';
import { HomePage } from '../pages/home.page';
import { CriarAnuncioPage } from '../pages/criar_anuncio.page';

const api = new VendeAiApi();
let home : HomePage;
let criar_anuncio : CriarAnuncioPage;


test.beforeAll(async () => {
   
    await api.criarMassaDeAnuncios(anunciosParaSetup);
});

test.beforeEach(async ({ page }) => {
    criar_anuncio = new CriarAnuncioPage(page);
    home = new HomePage(page);
    await home.acessar();
});

test('deve exibir os anúncios criados no setup', async ({ page }) => {
    await expect(home.titulo).toBeVisible();

    for (const anuncio of anunciosParaSetup) {
        await expect(page.getByRole('heading', { name: anuncio.title }).first()).toBeVisible();
    }
    
});

test.afterEach(async() =>{
    
}),

test.afterAll(async () => {
    
});