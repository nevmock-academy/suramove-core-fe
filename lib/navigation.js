import { CctvIcon, CarFrontIcon, LayoutDashboardIcon, FileTextIcon } from "lucide-react"

export const navGroups = [
  {
    label: "Menu",
    items: [
      { title: "Beranda", url: "/dashboard", icon: LayoutDashboardIcon },
      { title: "Pantau CCTV", url: "/PantauCCTV", icon: CctvIcon },
      { title: "Contraflow", url: "/Contraflow", icon: CarFrontIcon },
      { title: "Laporan", url: "/Laporan", icon: FileTextIcon },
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
    crumbs.push({ title: slug, href: pathname })
  }
  return crumbs
}
