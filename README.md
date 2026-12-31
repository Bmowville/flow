# SignalBoard

[![CI](https://github.com/Bmowville/flow/actions/workflows/ci.yml/badge.svg)](https://github.com/Bmowville/flow/actions/workflows/ci.yml)

SignalBoard is a live, full-stack productivity dashboard with database-backed workspaces, tasks, activity, and integration-status controls. It uses Next.js, Prisma, and automated build and browser checks.

**Tech Stack:** Next.js App Router, TypeScript, Node.js 22, Prisma, SQLite (local) / Postgres (prod), NextAuth, Tailwind, Vitest, Playwright

**Live deployment:** https://flow-azure-beta.vercel.app

## Workspace totals

The home page counts open tasks and pipeline roles and adds up scheduled focus minutes in the selected workspace. The totals include all saved records, even when a search narrows the list below. Scheduled minutes measure planned time. The sample widgets are kept in a separate, collapsed section.

## Highlights
- Multi-tenant workspace UI with activity timeline and priority tasks
- Workspace switcher persisted per user
- Integration-status controls saved in the database
- Tasks CRUD with activity logging
- Theme toggle with persistent preference
- Credentials sign-in is the default; GitHub OAuth appears only if configured
- Prisma schema + seed data for v1 functionality
- Unit tests (Vitest) and E2E tests (Playwright)

## Technical review path
1. Open the live deployment and select **Open demo workspace**. The demo account is shared, so use only sample information.
2. Switch workspaces to confirm preferences and workspace state persist.
3. Add or update a task, then review the activity timeline.
4. Change an integration's saved status, then reload to confirm that the setting persists.
5. Review the Prisma schema, seed script, Vitest tests, and Playwright smoke flow.

## Integration controls

The integration page stores a Connected or Disconnected status for each listed service. Changing it saves the new status in the application's database and updates or clears the associated timestamp. The timestamp records the status change, not a completed data sync. These controls do not sign in to an outside service or transfer data to it.

## Quality signals
- CI runs lint, typecheck, unit tests, Prisma generation, and production build.
- Playwright coverage exercises the browser-level signed-in path.
- Local SQLite and production Postgres schemas are split for realistic deployment setup.
- CI checks that local SQLite and production Postgres Prisma model definitions stay in sync.

## Quick Start (Local)
Use Node.js 22 (see `.nvmrc`).

1) Install dependencies:
- `npm ci`

2) Create `.env.local` from `.env.example` and fill secrets.

3) Initialize SQLite and seed:
- `npm run db:generate:local`
- `npm run db:deploy:local`
- `npm run db:seed`

4) Start the dev server:
- `npm run dev`

5) Open:
- `http://localhost:3000`

## Environment
Create a `.env.local` file with:

```bash
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=replace-with-a-long-random-secret
DATABASE_URL="file:./dev.db"
```

Keep `NEXTAUTH_SECRET` stable between restarts (changing it will invalidate existing sessions and require clearing auth cookies).

Seeded account credentials:
- Email: `ops@signalboard.local`
- Password: `signalboard`

Optional:
- `GITHUB_CLIENT_ID` + `GITHUB_CLIENT_SECRET` (enables GitHub OAuth)

## Database
SignalBoard uses Prisma + SQLite for local development. Production should use Postgres (Neon/Supabase).

The model definitions are duplicated in `prisma/schema.prisma` and `prisma/postgres/schema.prisma` so each environment can use the correct datasource provider. Keep them aligned with:

```
npm run validate:schema
```

```
npm run db:generate
npm run db:migrate
npm run db:seed
```

## Tests
```
npm run test
npm run test:e2e:setup
npm run test:e2e
```

## Scripts
- `npm run dev` — start development server
- `npm run build` — production build
- `npm run start` — run production server
- `npm run lint` — lint code
- `npm run db:generate` — generate Prisma client
- `npm run db:migrate` — create SQLite migration
- `npm run db:deploy` — run migrations in production
- `npm run db:seed` — seed local data

## Deploy to Vercel (Postgres)
1. Create a Postgres database (Neon recommended) and copy the connection string.
2. Import this repo into Vercel.
3. Set the required environment variables in Vercel:
	- `DATABASE_URL` (Postgres)
	- `NEXTAUTH_URL` (your Vercel production URL)
	- `NEXTAUTH_SECRET` (long random string)
	- `PRISMA_SCHEMA=prisma/postgres/schema.prisma`
	- `GITHUB_CLIENT_ID` + `GITHUB_CLIENT_SECRET` (optional)
4. Deploy. Vercel runs `vercel-build`, which executes `npm run db:generate && npm run db:deploy && next build`.
5. First login auto-seeds sample workspace data if the database is empty.

Prisma production verification:
- `vercel-build` runs `prisma migrate deploy --schema prisma/postgres/schema.prisma` via `npm run db:deploy`.
- `DATABASE_URL` in Vercel must start with `postgresql://` or `postgres://`.

## Seeded Login
- Go to https://flow-azure-beta.vercel.app/signin
- Use the seeded credentials shown on the sign-in page.

## Production Note
In Vercel production, authentication uses the project's stable production domain
from `VERCEL_PROJECT_PRODUCTION_URL`. `NEXTAUTH_URL` remains the local and preview
override and must match the URL used for those environments.

## Health Check
`/api/health` is publicly accessible and returns JSON confirming DB connectivity.

## Deployment Protection (Vercel)
If Vercel Deployment Protection (Vercel Authentication) is enabled, public requests to `/api/health` may be blocked. To allow public health checks:
1. Vercel Project → Settings → Deployment Protection.
2. Disable “Vercel Authentication” for Production (or create a Shareable Link if keeping protection on).
3. Redeploy after changing protection, then verify `/api/health` is publicly reachable.

## Resetting Sample Data
Use the Settings page reset action (POST `/api/reset`) to rebuild both sample workspaces.

## Personalization
SignalBoard stores a sample display name in localStorage. The first-run prompt lets you set it, and the Settings reset action clears it so the onboarding prompt appears again.

## Guided Tour + Personalization
The Overview page includes a skippable quick tour. Restart it from Settings, and use “Clear personalization” to return to the default sample user.

## Workflow Storyline
- Click “Load sample workspace data” on Overview to load sample data.
- Use the command palette (Press `/` or Cmd/Ctrl+K) to jump between pages.
- Open the “?” icon in the header for notes on workspace data, integration behavior, and the application stack.

## What to try in 2 minutes
1. Sign in and set a display name.
2. Switch between “SignalBoard HQ” and “Operations Hub”.
3. Open Pipeline or Momentum and load sample data if needed.
4. Change an integration's saved status, or add a task and check the activity history.

## Architecture
- Next.js App Router + TypeScript UI
- Prisma ORM with Postgres in production, SQLite locally
- NextAuth credentials for seeded account authentication
- Vitest + Playwright for tests

See `docs/architecture.md` for the data model, route boundaries, and deployment split.

## Troubleshooting
- **OAuth/session cookie loops:** Ensure `NEXTAUTH_URL` exactly matches the deployed URL (no trailing slash) and redeploy after changing it.
- **Invalid session/CSRF errors:** Set a strong `NEXTAUTH_SECRET`, then clear cookies for the domain and try again.
- **Preview deployments:** If preview URLs are used, set `NEXTAUTH_URL` to the preview URL or use a separate Vercel Environment Variable for Preview.

## Screenshots

![Login](https://github.com/user-attachments/assets/7905c71e-c732-4342-9081-520ce5323c0d)
![Dashboard](https://github.com/user-attachments/assets/8cf30223-0788-4229-a484-38d504d3d24a)
