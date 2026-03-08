# Project Name

## Session Start
Read these files before starting work:
1. `docs/prd.md` — current production state, gaps, roadmap
2. `docs/sessionnotes.md` — recent session context

## Tech Stack
- **Frontend**: React 19 + TypeScript + Vite 7 (SWC)
- **Routing**: TanStack Router (file-based, auto code-splitting)
- **State**: TanStack Query (server), Zustand (client)
- **UI**: Tailwind CSS v4 + shadcn/ui (Radix primitives)
- **Forms**: react-hook-form + Zod validation
- **Backend**: Supabase (Postgres, Auth, Edge Functions, Storage, Real-time)
- **Hosting**: Vercel (auto-deploys from main branch)

## Development Rules
- Auto-commit: changes are committed and pushed as they're made
- Supabase: all DB changes are made live via CLI (`npx supabase db push`)
- Edge functions: deploy via `npx supabase functions deploy <name>`
- Vercel: auto-deploys from main branch

## Key Patterns
- File-based routing in `src/routes/` — TanStack Router auto-generates route tree
- Auth guard: `_authenticated/route.tsx` redirects unauthenticated users
- Sidebar nav: edit `src/components/layout/data/sidebar-data.ts` to add pages
- API modules: create files in `src/lib/api/` for Supabase table operations
- Feature folders: `src/features/<name>/` for page-level components

## Adding a New Feature
1. Add route file in `src/routes/_authenticated/<name>/index.tsx`
2. Add sidebar entry in `src/components/layout/data/sidebar-data.ts`
3. Create API module in `src/lib/api/<name>.ts` if it needs Supabase
4. Build feature components in `src/features/<name>/`

## Session End
Add a compact session entry to `docs/sessionnotes.md` with:
- What was done (3-5 bullets)
- Gotchas / non-obvious decisions
- Migrations and edge functions deployed
