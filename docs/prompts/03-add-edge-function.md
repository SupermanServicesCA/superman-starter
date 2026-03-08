# Prompt 03 — Add a Supabase Edge Function

> Use this when you need server-side logic (API keys, admin operations, webhooks, cron jobs)

---

I need a Supabase Edge Function called `[function-name]` that does:

[Describe what the function should do]

## Requirements
- Create the function at `supabase/functions/[function-name]/index.ts`
- Use Deno runtime (Supabase Edge Functions use Deno, not Node)
- Include CORS headers for browser requests
- Authenticate requests using the `Authorization: Bearer <access_token>` header
- Use the Supabase service role key (from env) for admin database operations
- Return proper JSON responses with appropriate HTTP status codes
- Handle errors gracefully with descriptive error messages

## Common patterns
- **Auth check**: Verify the JWT from the Authorization header using Supabase client
- **Admin check**: After auth, query profiles table to verify user has admin role
- **Service role client**: Create a separate Supabase client with the service role key for operations that bypass RLS

## Deployment
After creating the function, deploy it with:
```bash
npx supabase functions deploy [function-name]
```

And set any secrets it needs:
```bash
npx supabase secrets set KEY=value
```

## Environment variables available in Edge Functions
- `SUPABASE_URL` — auto-set by Supabase
- `SUPABASE_ANON_KEY` — auto-set by Supabase
- `SUPABASE_SERVICE_ROLE_KEY` — auto-set by Supabase
- Any custom secrets set via `npx supabase secrets set`
