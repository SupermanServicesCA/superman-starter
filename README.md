# Supabase + shadcn/ui Starter

A production-ready starter template for building full-stack apps with **Supabase**, **shadcn/ui**, and **Claude Code**. Ships with auth, RBAC, sidebar layout, dark mode, and a prompt playbook to build features fast.

## What's Included

- **Auth system** — Sign up, sign in, forgot password, pending approval, RBAC (guest/client/user/admin)
- **Sidebar layout** — Collapsible sidebar, header, command menu (Ctrl+K), responsive
- **31 shadcn/ui components** — Pre-installed and ready to use
- **Dark mode** — System/light/dark with cookie persistence
- **File-based routing** — TanStack Router with auto code-splitting
- **Server state** — TanStack Query with error handling and cache invalidation
- **Form handling** — react-hook-form + Zod validation
- **Strict linting** — ESLint with 10 plugins, Prettier, TypeScript strict mode
- **Claude Code ready** — CLAUDE.md + prompt playbook for AI-assisted development

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 19 + TypeScript 5.9 + Vite 7 |
| Routing | TanStack Router (file-based) |
| Server State | TanStack Query |
| Client State | Zustand |
| UI | Tailwind CSS v4 + shadcn/ui (Radix) |
| Forms | react-hook-form + Zod |
| Backend | Supabase (Postgres, Auth, Edge Functions, Real-time) |
| Hosting | Vercel |

## Quick Start

### 1. Clone and install

```bash
git clone <this-repo>
cd supabase-shadcn-starter
npm install
```

### 2. Create a Supabase project

Go to [supabase.com](https://supabase.com), create a new project, then grab:
- **Project URL** (Settings → API → Project URL)
- **Anon Key** (Settings → API → anon/public key)

### 3. Configure environment

```bash
cp .env.example .env.local
```

Edit `.env.local` with your Supabase URL and anon key.

### 4. Set up the database

Open Claude Code in this project and paste the prompt from:

```
docs/prompts/01-supabase-database-setup.md
```

This creates the profiles table, auth triggers, RLS policies, and admin functions.

### 5. Run the app

```bash
npm run dev
```

Sign up at `http://localhost:5173/sign-up`, then promote yourself to admin:

```sql
-- Run in Supabase SQL Editor
UPDATE profiles SET role = 'admin' WHERE email = 'your-email@example.com';
```

### 6. Deploy to Vercel

Import the repo in [Vercel](https://vercel.com), add your env vars, and deploy.

## Prompt Playbook

The `docs/prompts/` directory contains ready-to-paste prompts for Claude Code:

| Prompt | What it does |
|--------|-------------|
| `01-supabase-database-setup.md` | Creates profiles table, triggers, RLS, admin functions |
| `02-add-first-feature.md` | Template for adding a new CRUD feature with data table |
| `03-add-edge-function.md` | Template for server-side logic (admin ops, webhooks) |
| `04-add-realtime.md` | Adds live updates via Supabase real-time subscriptions |
| `05-deployment-checklist.md` | Pre-launch security and config checklist |

## Project Structure

```
src/
├── components/
│   ├── layout/          # Sidebar, header, nav components
│   │   └── data/        # sidebar-data.ts — edit this to add nav items
│   └── ui/              # 31 shadcn/ui components
├── context/             # Auth, theme, font, direction, layout, search providers
├── features/            # Feature-level page components
├── hooks/               # Shared hooks
├── lib/                 # Supabase client, auth functions, utilities
│   └── api/             # API modules (create one per feature)
├── routes/              # TanStack Router file-based routes
│   ├── (auth)/          # Public auth pages (sign-in, sign-up, forgot-password)
│   └── _authenticated/  # Protected pages (requires sign-in)
├── stores/              # Zustand stores
├── styles/              # Tailwind CSS + theme variables
└── types/               # TypeScript type definitions
docs/
├── prompts/             # Claude Code prompt playbook
├── prd.md               # Product requirements (edit for your app)
└── sessionnotes.md      # Session notes for AI context continuity
```

## Adding Features

1. Add a route in `src/routes/_authenticated/<name>/index.tsx`
2. Add a sidebar entry in `src/components/layout/data/sidebar-data.ts`
3. Create an API module in `src/lib/api/<name>.ts`
4. Build components in `src/features/<name>/`

Or just paste the prompt from `docs/prompts/02-add-first-feature.md` into Claude Code.

## Services Needed

| Service | Free Tier | Purpose |
|---------|-----------|---------|
| [Supabase](https://supabase.com) | 2 free projects | Database, Auth, Edge Functions |
| [Vercel](https://vercel.com) | Hobby (free) | Frontend hosting |
| [GitHub](https://github.com) | Free | Git hosting |

## License

MIT
