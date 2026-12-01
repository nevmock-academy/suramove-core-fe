import { BookOpenIcon, ClipboardCheckIcon, LayoutDashboardIcon, SettingsIcon } from "lucide-react"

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
