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

    /** Inicializa os locators do formulário e do link para a lista de anúncios. */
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

    /** Abre a rota do formulário de criação de anúncios. */
    async acessar() {
        await this.page.goto('/criar-anuncio');
    }

    /** Preenche os campos do formulário com os dados do anúncio. */
    async preencher(anuncio: NovoAnuncio) {
        await this.titulo.fill(anuncio.title);
        await this.descricao.fill(anuncio.description);
        // Os dados usam centavos, mas o campo espera um valor monetário decimal.
        await this.preco.fill((anuncio.priceInCents / 100).toFixed(2));
        await this.vendedorId.fill(anuncio.sellerId);
        await this.categoria.fill(anuncio.categoryId);
    }

    /** Envia o formulário clicando no botão de publicação. */
    async publicar() {
        await this.publicarButton.click();
    }

    /** Abre a lista de anúncios pelo link exibido após a publicação. */
    async abrirListaDeAnuncios() {
        await this.anunciosLink.click();
    }
}
