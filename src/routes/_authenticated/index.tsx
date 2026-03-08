import { createFileRoute } from '@tanstack/react-router'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'

export const Route = createFileRoute('/_authenticated/')({
  component: Dashboard,
})

function Dashboard() {
  return (
    <>
      <Header fixed>
        <h1 className='text-lg font-semibold'>Dashboard</h1>
      </Header>
      <Main>
        <div className='grid gap-6'>
          <div className='rounded-lg border bg-card p-6'>
            <h2 className='text-xl font-semibold'>Welcome to your app</h2>
            <p className='mt-2 text-muted-foreground'>
              This is a starter template with Supabase auth, shadcn/ui, and
              TanStack Router. Start building your features from here.
            </p>
          </div>
          <div className='grid gap-4 md:grid-cols-3'>
            <div className='rounded-lg border bg-card p-6'>
              <h3 className='font-medium'>Auth</h3>
              <p className='mt-1 text-sm text-muted-foreground'>
                Sign up, sign in, RBAC roles, pending approval flow
              </p>
            </div>
            <div className='rounded-lg border bg-card p-6'>
              <h3 className='font-medium'>Layout</h3>
              <p className='mt-1 text-sm text-muted-foreground'>
                Sidebar, header, theming, dark mode, command menu (Ctrl+K)
              </p>
            </div>
            <div className='rounded-lg border bg-card p-6'>
              <h3 className='font-medium'>Database</h3>
              <p className='mt-1 text-sm text-muted-foreground'>
                Run the Supabase setup prompt in Claude Code to create tables
              </p>
            </div>
          </div>
        </div>
      </Main>
    </>
  )
}
