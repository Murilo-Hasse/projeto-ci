# syntax=docker/dockerfile:1

# ==============================================================================
# Stage 1: Build da SPA (Node 24 + pnpm via Corepack com hash SHA-512 do package.json)
# ==============================================================================
FROM node:24-alpine AS builder

WORKDIR /app

RUN corepack enable

COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

COPY index.html components.json eslint.config.js tsconfig.json tsconfig.app.json tsconfig.node.json vite.config.ts vitest.config.ts ./
COPY public ./public
COPY src ./src

RUN pnpm build

# ==============================================================================
# Stage 2: Runtime enxuto e seguro (Nginx não-root na porta 8080)
# ==============================================================================
FROM nginxinc/nginx-unprivileged:1.27-alpine AS runtime

LABEL org.opencontainers.image.title="MasterPlan SPA" \
      org.opencontainers.image.description="Portal satírico MasterPlan — Trabalho Final de Integração Contínua (CI/CD)" \
      org.opencontainers.image.source="https://github.com/Murilo-Hasse/projeto-ci" \
      org.opencontainers.image.licenses="MIT"

COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1:8080/healthz || exit 1

USER 101

CMD ["nginx", "-g", "daemon off;"]
