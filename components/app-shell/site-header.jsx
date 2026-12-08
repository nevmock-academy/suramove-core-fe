"use client"
import { AppBreadcrumb } from "@/components/app-shell/app-breadcrumb"
import { Separator } from "@/components/ui/separator"
import { SidebarTrigger, useSidebar } from "@/components/ui/sidebar"

export function SiteHeader() {
  const { state, isMobile, openMobile } = useSidebar()
  const sidebarOpen = isMobile ? openMobile : state ==="expanded"
  return (
    <header className="sticky top-0 z-10 flex h-14 items-center gap-2 border-b bg-background px-4">
      {!sidebarOpen && (
        <>
        <SidebarTrigger className="-ml-1 bg-white text-foreground hover:bg-muted border border-border shadow-sm" />
      <Separator
        orientation="vertical"
        className="mr-2 data-vertical:h-4 data-vertical:self-auto"
      />
      </>
      )}
      <AppBreadcrumb />
    </header>
  )
}
