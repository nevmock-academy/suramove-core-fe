import { NavMain } from "@/components/app-shell/nav-main"
import { Sidebar, SidebarContent } from "@/components/ui/sidebar"

export function AppSidebar() {
  return (
    <Sidebar>
      <SidebarContent>
        <NavMain />
      </SidebarContent>
    </Sidebar>
  )
}
