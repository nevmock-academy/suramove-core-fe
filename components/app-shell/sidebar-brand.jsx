import Image from "next/image"
import Link from "next/link"

import { SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar"

export function SidebarBrand() {
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <SidebarMenuButton size="lg" render={<Link href="/" />} className="h-auto py-2.5 group-data-[collapsible=icon]:justify-center">
          <Image src="/nevmock-logogram.png" alt="Suralogo" width={32} height={40} priority className="h-8 w-auto shrink-0 object-contain" />
          <div className="grid flex-1 text-left text-sm leading-tight">
            <span className="truncate text-xs text-white font-bold text-slate-800" >SURAMOVE</span>
            <span className="truncate text-xs text-white-foreground">Pemantauan arus dan pelanggaran lalu lintas kota surakarta</span>
          </div>
        </SidebarMenuButton>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}
