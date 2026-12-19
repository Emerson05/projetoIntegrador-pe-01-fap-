export interface NovoAnuncio {
    title: string;
    description: string;
    priceInCents: number|string;
    sellerId: string;
    categoryId: string;
}

export const anunciosParaSetup: NovoAnuncio[] = [
    {
        title: 'Notebook',
        description: 'Anúncio de notebook.',
        priceInCents: 159900,
        sellerId: 'vendedor-teste',
        categoryId: 'Eletrônicos',
    },
    {
        title: 'Mesa',
        description: 'Anúncio de mesa.',
        priceInCents: 85000,
        sellerId: 'vendedor-teste',
        categoryId: 'Móveis',
    },
    {
        title: 'Bicicleta',
        description: 'Anúncio de bicicleta.',
        priceInCents: 125000,
        sellerId: 'vendedor-teste',
        categoryId: 'Esportes',
    },
];

export const anuncioParaTeste = anunciosParaSetup[0];
