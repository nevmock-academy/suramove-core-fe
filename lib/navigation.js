import { BookOpenIcon, ClipboardCheckIcon, LayoutDashboardIcon, SettingsIcon } from "lucide-react"

import { getModule } from "@/lib/academy-data"

export const navGroups = [
  {
    label: "Belajar",
    items: [
      { title: "Beranda", url: "/dashboard", icon: LayoutDashboardIcon },
      { title: "Pantau CCTV", url: "/Pantau CCTV", icon: BookOpenIcon },
      { title: "Contraflow", url: "/tugas", icon: ClipboardCheckIcon },
      { title: "Laporan", url: "/tugas", icon: ClipboardCheckIcon },
    ],
  },
]

export function isActivePath(pathname, url) {
  if (url === "/") return pathname === "/"
  return pathname === url || pathname.startsWith(`${url}/`)
}

const navItems = navGroups.flatMap((group) => group.items)

export function getBreadcrumbs(pathname) {
  const item = navItems.find((navItem) => isActivePath(pathname, navItem.url))
  if (!item) return []

  const crumbs = [{ title: item.title, href: item.url }]
  if (pathname !== item.url) {
    const slug = pathname.slice(item.url.length + 1)
    crumbs.push({ title: childTitle[item.url]?.(slug) ?? slug, href: pathname })
  }
  return crumbs
}
