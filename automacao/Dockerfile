FROM mcr.microsoft.com/playwright:v1.65.2-noble

WORKDIR /app

RUN apt-get update \
    && apt-get install -y --no-install-recommends socat \
    && rm -rf /var/lib/apt/lists/*

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

# Encaminha o localhost do runner aos serviços Compose sem publicar portas no host.
CMD ["sh", "-c", "socat TCP-LISTEN:3011,bind=127.0.0.1,fork,reuseaddr TCP:backend:3001 & socat TCP-LISTEN:3012,bind=127.0.0.1,fork,reuseaddr TCP:frontend:3000 & npm test"]
