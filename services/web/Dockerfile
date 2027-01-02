FROM node:24-alpine AS base
RUN corepack enable
WORKDIR /app

# Copy and install dependencies
FROM base AS deps
COPY pnpm-workspace.yaml pnpm-lock.yaml package.json ./
COPY services/web/package.json ./services/web/package.json
COPY packages/shared/package.json ./packages/shared/package.json
COPY packages/config/package.json ./packages/config/package.json
RUN pnpm install --frozen-lockfile

# Build
FROM deps AS build
COPY . .
RUN pnpm --filter web... build

# Production
FROM base AS prod
ENV NODE_ENV=production
ENV HOSTNAME=0.0.0.0
ENV PORT=3000
COPY --from=build /app/services/web/.next/standalone ./
COPY --from=build /app/services/web/.next/server ./services/web/.next/server
COPY --from=build /app/services/web/.next/static ./services/web/.next/static
# COPY --from=build /app/services/web/public ./services/web/public
EXPOSE 3000
CMD ["node", "services/web/server.js"]