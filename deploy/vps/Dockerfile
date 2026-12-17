# syntax=docker/dockerfile:1
# Lista de fundadores · imagen del VPS de Kolibries (inquilino `sensei`, proyecto `kolibries`).
# Contexto de build: la raíz del repo (compose.yaml lo fija). Dos etapas:
#   build  Node 26 + pnpm: svelte-check (tipos) y `vite build`. Si algo falla, no hay imagen nueva.
#   app    Node 26 con solo las dependencias de producción y el servidor de adapter-node.

FROM node:26-bookworm-slim AS build
ENV CI=true
RUN npm install -g pnpm@12.29.0 >/dev/null
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile
COPY . .
RUN pnpm check && pnpm build && test -f build/index.js
RUN pnpm install --frozen-lockfile --prod --offline

FROM node:26-bookworm-slim AS app
ENV NODE_ENV=production PORT=3000
WORKDIR /app
COPY --from=build --chown=node:node /app/package.json ./
COPY --from=build --chown=node:node /app/node_modules ./node_modules
COPY --from=build --chown=node:node /app/build ./build
USER node
EXPOSE 3000
CMD ["node", "build"]
