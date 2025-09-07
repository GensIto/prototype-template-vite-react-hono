# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a full-stack application built with React and Cloudflare Workers. It's an EC site prototype using:

- Frontend: React 19 + TanStack Router + Tailwind CSS + shadcn/ui
- Backend: Hono framework on Cloudflare Workers
- Database: Drizzle ORM with Cloudflare D1
- Dependency Injection: TSyringe
- Build: Vite

## Development Commands

**Environment Setup:**

```bash
cp .env.example .env
cp wrangler.example.json wrangler.json
npm install
npm run db:gen
npm run db:migrate
```

**Core Development:**

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run check` - Full check (TypeScript + build + deploy dry-run)

**Database Operations:**

- `npm run db:gen` - Generate migration files after schema changes
- `npm run db:migrate` - Apply migrations locally
- `npm run db:migrate:remote` - Apply migrations to production
- `npm run db:studio` - Open Drizzle Studio (local)
- `npm run db:studio:prod` - Open Drizzle Studio (production)

**Deployment:**

- `npm run deploy` - Deploy to Cloudflare Workers
- `npm run cf-typegen` - Generate Cloudflare types

## Architecture

### Backend Structure (Clean Architecture + DI)

- **Controllers** (`src/worker/controllers/`) - HTTP request handlers
- **Use Cases** (`src/worker/usecase/`) - Business logic layer
- **Domain** (`src/worker/domain/`) - Core business entities, repositories interfaces, value objects
- **Infrastructure** (`src/worker/infrastructure/`) - Database implementations, external services
- **Container** (`src/worker/container.ts`) - TSyringe dependency injection setup

### Frontend Structure

- **Routes** (`src/react-app/routes/`) - File-based routing with TanStack Router
- **Components** (`src/react-app/components/`) - Reusable UI components (shadcn/ui)
- **Lib** (`src/react-app/lib/`) - Utilities, query client, router setup

### Database Schema

Located in `src/worker/infrastructure/db/schema.ts`. After modifying:

1. Run `npm run db:gen` to generate migrations
2. Run `npm run db:migrate` to apply locally

### Dependency Injection Pattern

- Interfaces defined in `domain/` layer
- Implementations registered in `container.ts`
- Controllers resolve dependencies via constructor injection
- Use `container.resolve()` for manual resolution

## Key Configuration Files

- `wrangler.json` - Cloudflare Workers configuration (D1 database, AI binding)
- `drizzle.config.ts` - Production database config
- `drizzle.config.local.ts` - Local development database config
- `vite.config.ts` - Build configuration with TanStack Router plugin

## Environment Variables

Required in `.env`:

- `CLOUDFLARE_ACCOUNT_ID` - Cloudflare account ID
- `CLOUDFLARE_DATABASE_ID` - D1 database ID
- `CLOUDFLARE_D1_TOKEN` - D1 API token
- `APP_URL` - Application URL

## Development Workflow

1. Make schema changes in `src/worker/infrastructure/db/schema.ts`
2. Generate and apply migrations: `npm run db:gen && npm run db:migrate`
3. Update domain entities and interfaces as needed
4. Implement use cases and repository implementations
5. Create/update controllers
6. Register dependencies in `container.ts`
7. Run `npm run check` before deployment
