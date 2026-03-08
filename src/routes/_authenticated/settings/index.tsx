import { createFileRoute } from '@tanstack/react-router'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'

export const Route = createFileRoute('/_authenticated/settings/')({
  component: Settings,
})

function Settings() {
  return (
    <>
      <Header fixed>
        <h1 className='text-lg font-semibold'>Settings</h1>
      </Header>
      <Main>
        <div className='rounded-lg border bg-card p-6'>
          <h2 className='text-xl font-semibold'>Settings</h2>
          <p className='mt-2 text-muted-foreground'>
            Add your app settings here. Use the sidebar-data.ts to add new
            navigation items as you build features.
          </p>
        </div>
      </Main>
    </>
  )
}
