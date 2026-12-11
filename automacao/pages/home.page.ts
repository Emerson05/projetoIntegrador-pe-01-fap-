import { Locator, Page } from '@playwright/test';

export class HomePage {
    readonly page: Page;
    readonly titulo: Locator;
    readonly subtitulo: Locator;
    readonly tituloAnuncios: Locator;
    readonly criarAnuncioLink: Locator;
    readonly cardsAnuncio: Locator;
    readonly whatsappLinks: Locator;
    readonly nhanuncio: Locator;

    constructor(page: Page) {
        this.page = page;
        this.titulo = page.getByRole('heading', { name: 'VendeAí', level: 1 });
        this.subtitulo = page.getByText('O marketplace do seu bairro', { exact: true });
        this.tituloAnuncios = page.getByRole('heading', { name: 'Anúncios', level: 2 });
        this.criarAnuncioLink = page.getByRole('link', { name: 'Criar anúncio', exact: true });
        this.cardsAnuncio = page.locator('main .grid > div');
        this.whatsappLinks = page.getByRole('link', { name: /Conversar no WhatsApp/ });
        this.nhanuncio = page.getByText('Nenhum anúncio encontrado.')
    }

    async acessar() {
        await this.page.goto('/');
    }

    async abrirFormularioDeAnuncio() {
        await this.criarAnuncioLink.click();
    }
}