import { Sidebar, SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"

export default function PortalLayout({ children }) {
  return (
    <SidebarProvider>
      <Sidebar>
        <p className="p-4 text-sm">Menu akan muncul di sini.</p>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-14 items-center border-b px-4">
          <SidebarTrigger />
        </header>
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 p-6">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  )
}
