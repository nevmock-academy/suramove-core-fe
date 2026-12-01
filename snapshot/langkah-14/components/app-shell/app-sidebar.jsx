import { NavMain } from "@/components/app-shell/nav-main"
import { NavUser } from "@/components/app-shell/nav-user"
import { SidebarBrand } from "@/components/app-shell/sidebar-brand"
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader } from "@/components/ui/sidebar"
import { currentUser } from "@/lib/academy-data"

export function AppSidebar() {
  return (
    <Sidebar>
      <SidebarHeader>
        <SidebarBrand />
      </SidebarHeader>
      <SidebarContent>
        <NavMain />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={currentUser} />
      </SidebarFooter>
    </Sidebar>
  )
}
