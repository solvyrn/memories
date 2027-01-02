FROM node:24-alpine AS base
RUN corepack enable
WORKDIR /app

FROM base AS deps
COPY pnpm-workspace.yaml pnpm-lock.yaml package.json ./
COPY services/api/package.json ./services/api/package.json
COPY packages/shared/package.json ./packages/shared/package.json
COPY packages/database/package.json ./packages/database/package.json
COPY packages/database/prisma ./packages/database/prisma
COPY packages/database/prisma.config.ts ./packages/database/prisma.config.ts
COPY packages/config/package.json ./packages/config/package.json
RUN pnpm install --frozen-lockfile

FROM deps AS build
COPY . .
RUN pnpm --filter api deploy --legacy --prod /out

FROM base AS prod
ENV NODE_ENV=production
WORKDIR /app
COPY --from=build /out ./
EXPOSE 5000
CMD ["node_modules/.bin/tsx", "src/server.ts"]