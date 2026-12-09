import { Locator, Page } from '@playwright/test';
import { NovoAnuncio } from '../teste_data/anuncios';

export class CriarAnuncioPage {
    readonly page: Page;
    readonly titulo: Locator;
    readonly descricao: Locator;
    readonly preco: Locator;
    readonly vendedorId: Locator;
    readonly categoria: Locator;
    readonly publicarButton: Locator;
    readonly anunciosLink: Locator;

    constructor(page: Page) {
        this.page = page;
        this.titulo = page.getByPlaceholder('Ex: iPhone 13');
        this.descricao = page.getByPlaceholder('Descreva o produto...');
        this.preco = page.getByRole('spinbutton');
        this.vendedorId = page.getByPlaceholder('ID do vendedor');
        this.categoria = page.getByPlaceholder('Ex: Eletrônicos');
        this.publicarButton = page.getByRole('button', { name: 'Publicar anúncio' });
        this.anunciosLink = page.getByRole('link', { name: 'Ver anúncios', exact: true });
    }

    async acessar() {
        await this.page.goto('/criar-anuncio');
    }

    async preencher(anuncio: NovoAnuncio) {
        await this.titulo.fill(anuncio.title);
        await this.descricao.fill(anuncio.description);
        await this.preco.fill((anuncio.priceInCents / 100).toFixed(2));
        await this.vendedorId.fill(anuncio.sellerId);
        await this.categoria.fill(anuncio.categoryId);
    }

    async publicar() {
        await this.publicarButton.click();
    }

    async abrirListaDeAnuncios() {
        await this.anunciosLink.click();
    }
}
