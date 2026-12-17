import { Locator, Page } from '@playwright/test';

export class HomePage {
    readonly page: Page;
    readonly titulo: Locator;
    readonly subtitulo: Locator;
    readonly tituloAnuncios: Locator;
    readonly criarAnuncioLink: Locator;
    readonly cardsAnuncio: Locator;
    readonly whatsappLinks: Locator;

    /** Inicializa os locators reutilizados pelos testes da página inicial. */
    constructor(page: Page) {
        this.page = page;
        this.titulo = page.getByRole('heading', { name: 'VendeAí', level: 1 });
        this.subtitulo = page.getByText('O marketplace do seu bairro', { exact: true });
        this.tituloAnuncios = page.getByRole('heading', { name: 'Anúncios', level: 2 });
        this.criarAnuncioLink = page.getByRole('link', { name: 'Criar anúncio', exact: true });
        // Localiza os contêineres dos cartões dentro da grade de resultados.
        this.cardsAnuncio = page.locator('main .grid > div');
        this.whatsappLinks = page.getByRole('link', { name: /Conversar no WhatsApp/ });
    }

    /** Navega para a página inicial configurada no Playwright. */
    async acessar() {
        await this.page.goto('/');
    }

    /** Abre o formulário pelo link de criação exibido na página inicial. */
    async abrirFormularioDeAnuncio() {
        await this.criarAnuncioLink.click();
        await this.page.waitForURL('**/criar-anuncio');
        await this.page.waitForLoadState('networkidle')
    }
}