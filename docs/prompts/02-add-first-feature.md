# Prompt 02 — Add Your First Feature

> Paste this into Claude Code when you're ready to build your first data-driven page

---

I want to add a new feature called `[FEATURE_NAME]` to this app. Here's what it needs:

## Database
Create a `[table_name]` table in Supabase with these columns:
- `id` (uuid, primary key, default gen_random_uuid())
- `[column1]` (text, not null)
- `[column2]` (text, nullable)
- `[column3]` (integer, default 0)
- `created_by` (uuid, references auth.users)
- `created_at` (timestamptz, default now())
- `updated_at` (timestamptz, default now())

Apply the `update_updated_at_column` trigger. Enable RLS with policies so authenticated users can CRUD their own rows.

## Frontend
1. Create an API module at `src/lib/api/[feature].ts` with functions for:
   - `getAll()` — fetch all rows (or scoped to current user)
   - `getById(id)` — fetch single row
   - `create(data)` — insert new row
   - `update(id, data)` — update row
   - `remove(id)` — delete row

2. Create the route at `src/routes/_authenticated/[feature]/index.tsx`

3. Add it to the sidebar in `src/components/layout/data/sidebar-data.ts`

4. Build the feature page with:
   - A data table showing all records (use TanStack Table)
   - An add/edit dialog with a form (use react-hook-form + Zod)
   - Delete confirmation dialog
   - Loading and empty states
   - Toast notifications for success/error

Follow the existing patterns in the codebase for API modules, route structure, and component layout (Header + Main wrapper).
