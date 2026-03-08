import { createFileRoute } from '@tanstack/react-router'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'

export const Route = createFileRoute('/_authenticated/users/')({
  component: Users,
})

function Users() {
  return (
    <>
      <Header fixed>
        <h1 className='text-lg font-semibold'>Users</h1>
      </Header>
      <Main>
        <div className='rounded-lg border bg-card p-6'>
          <h2 className='text-xl font-semibold'>User Management</h2>
          <p className='mt-2 text-muted-foreground'>
            Manage users, approve sign-ups, and assign roles. Use the
            admin-users Edge Function prompt to set up server-side user
            management.
          </p>
        </div>
      </Main>
    </>
  )
}
