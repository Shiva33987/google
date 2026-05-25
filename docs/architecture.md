# Architecture Overview

## Goals

- Multi-tenant isolation with shared infrastructure
- Queue-driven async processing
- AI provider abstraction for OpenAI/Claude
- Enterprise-ready security baseline

## Runtime Topology

```txt
Next.js UI -> NestJS API -> PostgreSQL
                       -> Redis/BullMQ -> Workers -> AI + Google APIs
```

## Multi-Tenant Model

- `Tenant`: Organization-level boundary
- `User`: Identity record
- `Membership`: User-to-tenant role mapping
- `Location`: Google Business Profile location under a tenant
- `Review`: Synced review entity
- `ReviewReply`: AI or human reply draft/published content
- `AuditLog`: Compliance and traceability

## Queue Contracts

- `review-sync`: pull latest reviews from Google
- `ai-generation`: draft reply using configured template and tone
- `reply-publish`: publish approved replies back to Google
- `analytics`: aggregate KPIs
- `notifications`: send alerts/webhooks/slack later

## Security Baseline

- JWT auth + role checks
- Request validation via DTOs
- Input sanitization at controller boundaries
- Global throttling and Helmet headers
- Token storage encrypted at rest (implementation phase)

