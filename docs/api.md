# API Surface (Starter)

Base prefix: `/api/v1`

## Auth

- `POST /auth/login`

## Health

- `GET /health`

## Locations

- `GET /locations`
- `POST /locations`
- `POST /locations/:locationId/sync`

## Reviews

- `GET /reviews`
- `POST /reviews/:reviewId/generate`
- `POST /reviews/:reviewId/approve`

## AI

- `POST /ai/reviews/:reviewId/generate`

## Google

- `GET /google/oauth/url`
- `GET /google/oauth/callback`
- `POST /google/locations/:locationId/sync`

## Analytics

- `GET /analytics/overview`

## Notifications

- `POST /notifications/test`

## Admin

- `GET /admin/tenants`
- `GET /admin/audit-logs`

