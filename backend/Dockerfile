FROM node:20-alpine

WORKDIR /app
RUN corepack enable

COPY backend/package.json ./package.json
COPY backend/tsconfig.json ./tsconfig.json
COPY backend/tsconfig.build.json ./tsconfig.build.json
COPY backend/nest-cli.json ./nest-cli.json
COPY backend/jest.config.ts ./jest.config.ts
COPY backend/prisma ./prisma
COPY backend/src ./src

RUN pnpm install --no-frozen-lockfile
RUN pnpm prisma:generate
RUN pnpm build

EXPOSE 4000
CMD ["pnpm", "start"]

