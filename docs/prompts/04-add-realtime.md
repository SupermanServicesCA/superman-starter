# Prompt 04 — Add Supabase Real-time Subscriptions

> Use this when you want live updates (chat, notifications, dashboards)

---

I want to add real-time updates to `[feature/table_name]` so the UI updates automatically when data changes in the database.

## What to build
1. **Enable real-time** on the `[table_name]` table in Supabase dashboard (Database → Replication → add table)

2. **Create a hook** at `src/hooks/use[FeatureName]Realtime.ts` that:
   - Subscribes to `postgres_changes` on the table using `supabase.channel()`
   - Listens for INSERT, UPDATE, and DELETE events
   - Invalidates the relevant TanStack Query cache on changes (so the UI re-fetches)
   - Cleans up the subscription on unmount
   - Returns the channel status

3. **Use the hook** in the feature's page component so the data table refreshes automatically

## Pattern to follow
```typescript
import { useEffect } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { supabase } from '@/lib/supabase'

export function useTableRealtime(queryKey: string[]) {
  const queryClient = useQueryClient()

  useEffect(() => {
    const channel = supabase
      .channel('table-changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'table_name' },
        () => {
          queryClient.invalidateQueries({ queryKey })
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [queryClient])
}
```

Make sure the table has real-time enabled in the Supabase dashboard before testing.
