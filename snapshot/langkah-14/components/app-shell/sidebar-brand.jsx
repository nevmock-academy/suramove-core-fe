import Image from "next/image"
import Link from "next/link"

import { SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar"

export function SidebarBrand() {
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <SidebarMenuButton size="lg" render={<Link href="/" />}>
          <Image src="/nevmock-logogram.png" alt="" width={24} height={32} priority />
          <div className="grid flex-1 text-left text-sm leading-tight">
            <span className="truncate font-semibold">Nevmock</span>
            <span className="truncate text-xs text-muted-foreground">Academy</span>
          </div>
        </SidebarMenuButton>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}
