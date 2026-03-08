# Prompt 01 — Supabase Database Setup

> Paste this into Claude Code after you've created your Supabase project and added your URL + anon key to `.env.local`

---

I just set up a new Supabase project and connected it to this app. The `.env.local` file has `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` set.

Please set up the foundational database schema using the Supabase dashboard SQL editor or CLI. Create:

## 1. Profiles table
Create a `profiles` table that stores user metadata:
- `id` (uuid, primary key, references auth.users)
- `email` (text, not null)
- `full_name` (text, nullable)
- `avatar_url` (text, nullable)
- `role` (text, not null, default 'guest') — valid values: guest, client, user, admin
- `client_id` (uuid, nullable) — for future client assignment
- `approved_at` (timestamptz, nullable)
- `approved_by` (uuid, nullable)
- `created_at` (timestamptz, default now())
- `updated_at` (timestamptz, default now())

## 2. Auto-create profile trigger
Create a trigger function `handle_new_user()` that fires AFTER INSERT on `auth.users` and creates a profile row with the user's id, email, and any metadata (full_name from raw_user_meta_data).

## 3. Updated_at trigger
Create a generic `update_updated_at_column()` trigger function and apply it to the profiles table so `updated_at` auto-updates on any row change.

## 4. RLS policies
Enable RLS on profiles with these policies:
- Users can read their own profile
- Users can update their own profile (full_name, avatar_url only)
- Admin-role users can read all profiles
- Admin-role users can update any profile's role

## 5. Approve user RPC
Create an `approve_user(target_user_id uuid, new_role text)` function that:
- Checks the calling user is an admin (via auth.uid() → profiles.role)
- Updates the target user's role and sets approved_at/approved_by
- Returns boolean success

## 6. First admin user
After creating the schema, tell me how to manually set the first user as admin (since no admin exists yet to approve anyone). The typical approach is:
```sql
UPDATE profiles SET role = 'admin' WHERE email = 'your-email@example.com';
```

Run all SQL via `npx supabase db push` or the Supabase SQL editor. Verify by checking the tables exist in the dashboard.
