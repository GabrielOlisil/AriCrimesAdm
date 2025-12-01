# Estágio 1: Builder (Compila a aplicação)
FROM node:20-alpine AS builder

WORKDIR /app

# Copia os arquivos de dependência
COPY package.json package-lock.json ./

# Instala as dependências do projeto
RUN npm ci

# Copia todo o código fonte
COPY . .

# Gera a pasta /dist com os arquivos estáticos otimizados
RUN npm run build

# -------------------------------------------------------------------

# Estágio 2: Runner (Servidor Node.js leve)
FROM node:20-alpine

WORKDIR /app

# Instala globalmente o pacote 'serve' para servir os arquivos estáticos
RUN npm install -g serve

# Copia APENAS a pasta 'dist' gerada no estágio anterior
# Isso descarta a pasta node_modules pesada de desenvolvimento
COPY --from=builder /app/dist ./dist

# Expõe a porta 3000 (padrão do serve, mas vamos configurar para 80 ou 8080)
EXPOSE 80

# Comando para iniciar o servidor
# -s: Single Page Application (redireciona rotas desconhecidas para index.html)
# dist: A pasta que queremos servir
# -l 8080: A porta onde vai rodar
CMD ["serve", "-s", "dist", "-l", "80"]