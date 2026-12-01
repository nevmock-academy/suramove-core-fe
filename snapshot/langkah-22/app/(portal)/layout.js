import { AppSidebar } from "@/components/app-shell/app-sidebar"
import { SiteHeader } from "@/components/app-shell/site-header"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"

export default function PortalLayout({ children }) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <SiteHeader />
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 p-6">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  )
}
