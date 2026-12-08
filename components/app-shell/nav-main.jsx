"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar"
import { isActivePath, navGroups } from "@/lib/navigation"

export function NavMain() {
  const pathname = usePathname()
  const { setOpenMobile } = useSidebar()

  return navGroups.map((group, index) => (
    <SidebarGroup key={group.label ?? `group-${index}`}>
      {group.label ? <SidebarGroupLabel>{group.label}</SidebarGroupLabel> : null}
      <SidebarMenu>
        {group.items.map((item) => (
          <SidebarMenuItem key={item.url}>
            <SidebarMenuButton
              render={<Link href={item.url} />}
              isActive={isActivePath(pathname, item.url)}
              tooltip={item.title}
              onClick={() => setOpenMobile(false)}
            >
              <item.icon />
              <span>{item.title}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  ))
}
