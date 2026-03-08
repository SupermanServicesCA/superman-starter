# PRD — [Your App Name]

## Vision & Goal
[Describe what your app does in 1-2 sentences]

## Current Production State

### Auth & User Management
- Supabase Auth with RBAC (guest/client/user/admin roles)
- Profiles table with auto-creation trigger on sign-up
- Pending approval workflow — new users require admin approval

### Infrastructure
- **Frontend**: React 19 + Vite 7 on Vercel
- **Backend**: Supabase Postgres with RLS, Edge Functions
- **UI**: shadcn/ui + Tailwind CSS v4
- **Routing**: TanStack Router (file-based)

## Feature Roadmap
1. [Your first feature]
2. [Your second feature]
3. [Your third feature]

## Environment / Endpoints
- **App**: [your-app.vercel.app]
- **Supabase URL**: [your-project.supabase.co]
- **Env (frontend)**: VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY
