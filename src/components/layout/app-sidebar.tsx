import { useLayout } from '@/context/layout-provider'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from '@/components/ui/sidebar'
import { sidebarData } from './data/sidebar-data'
import { NavGroup } from './nav-group'
import { NavUser } from './nav-user'

export function AppSidebar() {
  const { collapsible, variant } = useLayout()

  return (
    <Sidebar collapsible={collapsible} variant={variant}>
      <SidebarHeader>
        <BrandHeader />
      </SidebarHeader>
      <SidebarContent>
        {sidebarData.navGroups.map((props) => (
          <NavGroup key={props.title} {...props} />
        ))}
      </SidebarContent>
      <SidebarFooter>
        <NavUser />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}

function BrandHeader() {
  const primaryTeam = sidebarData.teams[0]
  return (
    <div className='mb-3 rounded-lg border bg-sidebar-accent/60 p-3'>
      <div className='text-sm font-semibold'>
        {primaryTeam?.name ?? 'My App'}
      </div>
      <div className='text-xs text-muted-foreground'>
        {primaryTeam?.plan ?? 'Starter'}
      </div>
    </div>
  )
}
