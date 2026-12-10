import { ApiBase, Json } from './common_api';
import { NovoAnuncio } from '../teste_data/anuncios';

export class VendeAiApi extends ApiBase {
    constructor(baseUrl = 'http://127.0.0.1:3011') {
        super(baseUrl);
    }

    async listarAnuncios() {
        return this.get('/products');
    }

    async criarAnuncio(anuncio: NovoAnuncio) {
        return this.post('/products', { ...anuncio } as Json);
    }

    async criarMassaDeAnuncios(anuncios: NovoAnuncio[]) {
        const criados: any[] = [];
        for (const anuncio of anuncios) {
            const criado = await this.criarAnuncio(anuncio);
            criados.push(criado);
        }
        return criados;
    }
}