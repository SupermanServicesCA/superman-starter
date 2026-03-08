# Prompt 05 — Deployment Checklist

> Run through this before going live or sharing with others

---

## Vercel Setup
1. Import the GitHub repo in Vercel
2. Set environment variables in Vercel dashboard:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
   - (Add any other VITE_ prefixed vars your app needs)
3. Deploy — Vercel auto-builds on push to main

## Supabase Setup
1. Go to Authentication → URL Configuration
   - Set Site URL to your Vercel domain (e.g., `https://your-app.vercel.app`)
   - Add redirect URLs: `https://your-app.vercel.app/**`
2. Go to Authentication → Email Templates
   - Update the confirmation email template with your app name
3. Deploy all Edge Functions:
   ```bash
   npx supabase functions deploy --all
   ```
4. Set Edge Function secrets:
   ```bash
   npx supabase secrets set KEY=value
   ```

## Security Checklist
- [ ] RLS is enabled on all tables
- [ ] RLS policies are scoped (not allow-all)
- [ ] Service role key is ONLY in Edge Functions, never in frontend
- [ ] Anon key is the only key exposed to the browser
- [ ] Auth email confirmation is enabled (or intentionally disabled)
- [ ] No real API keys committed to git (check `.env.local` is in `.gitignore`)

## First Admin User
After deploying, sign up with your email, then run in Supabase SQL editor:
```sql
UPDATE profiles SET role = 'admin' WHERE email = 'your-email@example.com';
```
