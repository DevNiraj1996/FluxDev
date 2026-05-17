# Developer Platform API

NestJS backend service for the developer-recruiter platform.

## Tech Stack
- NestJS (REST API)
- TypeORM
- PostgreSQL
- TypeScript

## Prerequisites
- Node.js 20+
- npm 10+
- Podman (recommended) or any PostgreSQL instance running locally/remotely

## Environment
1. Copy `.env.example` to `.env.local` if needed.
2. Ensure these values are set:
   - `PORT=5000`
   - `FRONTEND_ORIGIN=http://localhost:3001,http://localhost:3002,http://localhost:3003`
   - `DATABASE_URL` for your PostgreSQL instance (preferred)
   - `JWT_SECRET` and `JWT_EXPIRES_IN_SECONDS`

If `DATABASE_URL` is not provided, the API falls back to these defaults from `src/database/typeorm.config.ts`:
- `DATABASE_HOST=localhost`
- `DATABASE_PORT=5432`
- `DATABASE_USER=postgres`
- `DATABASE_PASSWORD=postgres`
- `DATABASE_NAME=developer_platform`

## Run PostgreSQL with Podman

```bash
podman pull docker.io/library/postgres:16-alpine

podman run -d \
  --name postgres-dev-platform \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=developer_platform \
  -p 5432:5432 \
  -v postgres-dev-platform:/var/lib/postgresql/data \
  docker.io/library/postgres:16-alpine
```

Verify readiness:

```bash
podman exec postgres-dev-platform pg_isready -U postgres -d developer_platform
```

## Run Locally
From this folder, run:

```bash
npm install
npm run dev
```

Or use Makefile targets (recommended):

```bash
make dev
```

`make dev` and `make start` always run `db-up` first, which ensures the Podman PostgreSQL container is created/started and ready.

Other useful commands:

```bash
npm run build
npm run start
npm run typecheck
```

Database workflow commands:

```bash
npm run db:validate
npm run db:migrate:run
npm run db:seed
npm run db:reset
```

Makefile database helpers:

```bash
make db-up
make db-status
make db-down
```

## API Info
- Base URL: http://localhost:5000
- API Prefix: /api
- Swagger Docs: http://localhost:5000/docs

## Notes
- Swagger is enabled in bootstrap and documents current backend endpoints.
- Protected endpoints use Bearer token authentication.
