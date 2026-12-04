"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"

import { SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar"

export function SidebarBrand() {
  const pathname = usePathname()
  const isActive = pathname === "/"

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <SidebarMenuButton
          size="lg"
          isActive={isActive}
          render={<Link href="/" />}
          className="h-auto py-2.5 text-white hover:text-[#06007a] active:text-[#06007a] data-active:text-[#06007a] group-data-[collapsible=icon]:justify-center"
        >
          <Image src="/nevmock-logogram.png" alt="Suralogo" width={32} height={40} priority className="h-8 w-auto shrink-0 object-contain" />
          <div className="grid flex-1 text-left text-sm leading-tight">
            <span className="truncate text-xs font-bold">SURAMOVE</span>
            <span className="truncate text-xs">Pemantauan arus dan pelanggaran lalu lintas kota surakarta</span>
          </div>
        </SidebarMenuButton>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}
