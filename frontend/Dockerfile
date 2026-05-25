FROM node:20-alpine

WORKDIR /app
RUN corepack enable

COPY frontend/package.json ./package.json
COPY frontend/tsconfig.json ./tsconfig.json
COPY frontend/next.config.ts ./next.config.ts
COPY frontend/postcss.config.mjs ./postcss.config.mjs
COPY frontend/tailwind.config.ts ./tailwind.config.ts
COPY frontend/next-env.d.ts ./next-env.d.ts
COPY frontend/public ./public
COPY frontend/src ./src

RUN pnpm install --no-frozen-lockfile
RUN pnpm build

EXPOSE 3000
CMD ["pnpm", "start"]

