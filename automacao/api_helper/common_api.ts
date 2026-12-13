export type Json = Record<string,unknown>;

export class apiError extends Error {

    readonly status: number;
    readonly body: any;

    /** Preserva o status e o corpo da resposta para diagnóstico da falha HTTP. */
    constructor(method: string, path: string, status: number, body: any){
        super(`${method} ${path} -> ${status}: ${body?.erro ?? 'error'}`);
        this.status = status;
        this.body = body;
    }

}

export class ApiBase{
    readonly baseUrl : string;
    token?: string;

    /** Configura a URL base e o token opcional usado nas requisições. */
    constructor(baseUrl: string, token?:string){
        this.baseUrl = baseUrl.replace(/\/$/,'')
        this.token = token;

    }

    /** Executa uma requisição JSON e converte respostas não exitosas em apiError. */
    protected async request<T = any, > (method: string, path: string, json?: Json): Promise <T>{
        const headers: Record<string, string> = {}
        if(this.token ) headers['Authorization' ] = `Bearer ${this.token}`
        if(json !== undefined) headers['Content-Type'] = 'application/json'

        const response = await fetch(`${this.baseUrl}${path}`,{
             method,
             headers,
             body: json !== undefined ? JSON.stringify(json) : undefined,

            })
           
            const text = await response.text()
            const body = text ? JSON.parse(text): null;
            if(!response.ok) throw new apiError(method,path,response.status,body)
            return body as T
    }

    /** Consulta um recurso usando o método HTTP GET. */
    get<T = any>(path: string) {return this.request<T>('GET', path,)}

    /** Envia dados JSON para criar um recurso usando POST. */
    post<T = any>(path: string, json?: Json){return this.request<T>('POST',path, json)}

    /** Atualiza um recurso enviando dados JSON usando PUT. */
    put<T = any>(path: string, json?: Json){return this.request<T>('PUT',path, json)}

    /** Remove um recurso usando o método HTTP DELETE. */
    delete<T = any>(path: string, json?: Json){return this.request<T>('DELETE',path, json)}

}
