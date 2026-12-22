import { randomUUID } from 'node:crypto';
import { resolve } from 'node:path';
import { config } from 'dotenv';
import { expect, test } from '@playwright/test';

config({ path: resolve(__dirname, '../.env') });

const baseUrl = (process.env.VENDEAI_API_URL ?? 'http://127.0.0.1:3011').replace(/\/$/, '');

test.describe('API do VendeAí', () => {
    // Confirma o status HTTP e a mensagem retornada pelo endpoint de saúde.
    test('deve informar que a API está disponível', async ({ request }) => {
        const response = await request.get(`${baseUrl}/`);

        expect(response.status()).toBe(200);
        expect(await response.text()).toBe('Hello World!');
    }); 

    // Confirma que a listagem de anúncios responde com sucesso e retorna um array.
    test('deve listar os anúncios cadastradoos', async ({ request }) => {
        const response = await request.get(`${baseUrl}/products`);

        expect(response.status()).toBe(200);
        expect(Array.isArray(await response.json())).toBe(true);
    });

    // Verifica a criação do anúncio e sua presença na resposta da listagem.
    test('deve criar um anúncio e disponibilizá-lo na listagem', async ({ request }) => {
        const sellerId = `api-test-${randomUUID()}`;
        const anuncio = {
            title: 'Anúncio de teste da API',
            description: 'Anúncio criado pela suíte de testes da API.',
            priceInCents: 12500,
            sellerId,
            categoryId: 'categoria-api-teste',
        };

        const response = await request.post(`${baseUrl}/products`, { data: anuncio });

        expect(response.status()).toBe(201);
        expect(await response.json()).toMatchObject({
            data: {
                ...anuncio,
                status: 'AVAILABLE',
            },
        });

        const listResponse = await request.get(`${baseUrl}/products`);
        expect(listResponse.status()).toBe(200);
        expect(await listResponse.json()).toEqual(expect.arrayContaining([
            expect.objectContaining({
                data: expect.objectContaining({ sellerId }),
            }),
        ]));

        
    });

    // Confirma que a validação da API rejeita um preço abaixo do limite permitido.
    test('deve rejeitar anúncio com preço negativo', async ({ request }) => {
        const response = await request.post(`${baseUrl}/products`, {
            data: {
                title: 'Anúncio inválido',
                description: 'Preço negativo não deve ser aceito.',
                priceInCents: -1,
                sellerId: `api-test-${randomUUID()}`,
                categoryId: 'categoria-api-teste',
            },
        });

        expect(response.status()).toBe(400);
    });

 
});
