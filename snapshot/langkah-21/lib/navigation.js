import { BookOpenIcon, ClipboardCheckIcon, LayoutDashboardIcon, SettingsIcon } from "lucide-react"

import { getModule } from "@/lib/academy-data"

export const navGroups = [
  {
    label: "Belajar",
    items: [
      { title: "Beranda", url: "/", icon: LayoutDashboardIcon },
      { title: "Modul", url: "/modul", icon: BookOpenIcon },
      { title: "Tugas", url: "/tugas", icon: ClipboardCheckIcon },
    ],
  },
  {
    label: "Akun",
    items: [{ title: "Pengaturan", url: "/pengaturan", icon: SettingsIcon }],
  },
]

export function isActivePath(pathname, url) {
  if (url === "/") return pathname === "/"
  return pathname === url || pathname.startsWith(`${url}/`)
}

const navItems = navGroups.flatMap((group) => group.items)
const childTitle = { "/modul": (slug) => getModule(slug)?.title }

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
