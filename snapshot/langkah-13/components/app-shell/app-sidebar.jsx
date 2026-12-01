import { NavMain } from "@/components/app-shell/nav-main"
import { SidebarBrand } from "@/components/app-shell/sidebar-brand"
import { Sidebar, SidebarContent, SidebarHeader } from "@/components/ui/sidebar"

export function AppSidebar() {
  return (
    <Sidebar>
      <SidebarHeader>
        <SidebarBrand />
      </SidebarHeader>
      <SidebarContent>
        <NavMain />
      </SidebarContent>
    </Sidebar>
  )
}
