# Google Reviews + AI Auto-Reply System

Production-ready monorepo starter for a multi-tenant SaaS that ingests Google Business Profile reviews, generates AI replies, and publishes approved responses with queue-backed reliability.

## Stack

- Frontend: Next.js 15, React 19, TypeScript, Tailwind, Zustand, TanStack Query
- Backend: NestJS, TypeScript, PostgreSQL, Prisma, Redis, BullMQ
- AI: OpenAI/Claude provider abstraction
- DevOps: Docker Compose, GitHub Actions

## Project Layout

```txt
google-review-ai-system/
├── frontend/
├── backend/
├── docker/
├── docs/
├── scripts/
├── .github/
├── docker-compose.yml
└── .env.example
```

## Quick Start

1. Copy env templates.
2. Start infra services.
3. Install dependencies.
4. Run backend + frontend.

```bash
cp .env.example .env
cp backend/.env.example backend/.env
cp frontend/.env.local.example frontend/.env.local
docker compose up -d postgres redis
pnpm install
pnpm --filter @google-review-ai/backend prisma:generate
pnpm dev
```

Frontend: `http://localhost:3000`  
Backend: `http://localhost:4000/api/v1/health`

## Core Flows Included

- Multi-tenant domain model (tenant, membership, location, review, reply, audit log)
- Queue orchestration service for:
  - `review-sync`
  - `ai-generation`
  - `reply-publish`
  - `analytics`
  - `notifications`
- AI prompt templates with guardrails
- Approval workflow fields for auto/manual moderation
- Security baseline (Helmet, CORS, validation pipe, throttling)

See additional docs in:
- `docs/architecture.md`
- `docs/api.md`

## Next Implementation Steps

1. Wire real auth provider (Clerk/Auth.js) and JWT claims.
2. Add Google OAuth consent + token refresh.
3. Implement Google Business Profile sync/reply API adapters.
4. Connect AI provider keys and moderation checks.
5. Add e2e tests and Sentry/Grafana integrations.

Current scaffold note: auth, AI generation, and Google sync/publish are stubbed with production-ready interfaces but mock processing logic.

## Commands

```bash
pnpm dev
pnpm build
pnpm lint
pnpm typecheck
pnpm test
```
