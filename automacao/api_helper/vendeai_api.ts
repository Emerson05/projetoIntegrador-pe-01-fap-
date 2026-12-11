import { ApiBase, Json } from './common_api';
import { NovoAnuncio } from '../teste_data/anuncios';
import { config } from 'dotenv';
import { resolve } from 'node:path';
import { Connection, ConnectionOptions, createConnection, RowDataPacket } from 'mysql2/promise';
import { anunciosParaSetup } from '../teste_data/anuncios';

config({ path: resolve(__dirname, '../.env') });

export const API_BASE_URL = process.env.VENDEAI_API_URL ?? 'http://127.0.0.1:3011';

function hasStringId(value: unknown): value is Json & { id: string } {
    return typeof value === 'object'
        && value !== null
        && 'id' in value
        && typeof value.id === 'string';
}

function getDatabaseConfig(): ConnectionOptions {
        const host = process.env.DB_HOST;
        const user = process.env.DB_USER;
        const database = process.env.DB_DATABASE;
        const port = Number(process.env.DB_PORT);

        if (!host) throw new Error('Defina DB_HOST para conectar ao MySQL.');
        if (!user) throw new Error('Defina DB_USER para conectar ao MySQL.');
        if (!database) throw new Error('Defina DB_DATABASE para conectar ao MySQL.');
        if (!Number.isInteger(port) || port < 1 || port > 65535) {
            throw new Error('DB_PORT deve ser um número entre 1 e 65535.');
        }

        return {
            host,
            port,
            user,
            password: process.env.DB_PASSWORD ?? process.env.MYSQL_PASSWORD ?? '',
            database,
            allowPublicKeyRetrieval: process.env.DB_ALLOW_PUBLIC_KEY_RETRIEVAL === 'true',
        };
}

export class VendeAiApi extends ApiBase {
    constructor(baseUrl:string = API_BASE_URL) {
        super(baseUrl);
    }

    private async withConnection<T>(action: (connection: Connection) => Promise<T>): Promise<T> {
        const connection = await createConnection(getDatabaseConfig());
        try {
            return await action(connection);
        } finally {
            await connection.end();
        }
    }

    async listarAnuncios() {
        return this.get('/products');
    }

    async criarAnuncio(anuncio: NovoAnuncio) {
        const idsExistentes = new Set(await this.buscarIdsPorVendedor(anuncio.sellerId));
        const resposta = await this.post<unknown>('/products', { ...anuncio });

        if (hasStringId(resposta)) return resposta;

        const novosIds = (await this.buscarIdsPorVendedor(anuncio.sellerId))
            .filter((id) => !idsExistentes.has(id));

        if (novosIds.length !== 1) {
            throw new Error(
                novosIds.length
                    ? 'Mais de um anúncio foi criado pelo vendedor durante a operação.'
                    : 'Não foi possível identificar o ID do anúncio criado.',
            );
        }

        return { ...anuncio, id: novosIds[0] };
    }

    private buscarIdsPorVendedor(sellerId: string): Promise<string[]> {
        return this.withConnection(async (connection) => {
            const [rows] = await connection.execute<RowDataPacket[]>(
                'SELECT id FROM product_listings WHERE sellerId = ?',
                [sellerId],
            );
            const ids: string[] = [];

            for (const row of rows) {
                if (typeof row.id !== 'string') {
                    throw new Error('A consulta retornou um ID de anúncio inválido.');
                }
                ids.push(row.id);
            }

            return ids;
        });
    }

    async criarMassaDeAnuncios(): Promise<string[]> {
        const ids: string[] = [];
        try {
            for (const anuncio of anunciosParaSetup) {
                const anuncioCriado = await this.criarAnuncio(anuncio);
                ids.push(anuncioCriado.id);
            }
            return ids;
        } catch (error) {
            await this.teardown(ids);
            throw error;
        }
    }

    async teardown(ids: string[]): Promise<void> {
        if (ids.length === 0) return;

        await this.withConnection(async (connection) => {
            const placeholders = ids.map(() => '?').join(', ');
            await connection.execute(
                `DELETE FROM product_listings WHERE id IN (${placeholders})`,
                ids,
            );
        });
    }
}
