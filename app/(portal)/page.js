
import { ModuleCard } from "@/components/content/module-card"
import { PageHeader } from "@/components/content/page-header"
import { StatCard } from "@/components/content/stat-card"
import { currentUser, getModules, tasks } from "@/lib/academy-data"
import Link from "next/link"
import { UserRound } from "lucide-react"

export const metadata = { title: "Beranda" }

export default function DashboardPage() {
  return (
    <>
      <div className="flex items-start justify-between gap-4 mb-6">

        <div className="flex-1 min-w-0">
          <PageHeader
            title={`Selamat Datang, ${currentUser.name} !`}
            description={
              <>
                Sekarang, anda berada di{" "}
                <span className="font-semibold text-foreground">
                  Kota Surakarta
                </span>
              </>
            }
          />
        </div>

        <Link
          href="/profil"
          className="shrink-0 inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-7 py-2 text-xs font-medium text-slate-700 hover:bg-blue-50 transition"
        >
          <UserRound size={20} />
          Profil
        </Link>

      </div>

      <section className="grid gap-4 sm:grid-cols-4">
        <StatCard label="CCTV Aktif" />
        <StatCard label="Total Pelanggaran" />
        <StatCard label="Rata-rata pelanggaran" />
        <StatCard label="Tanggal hari ini" />
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        <StatCard label="Notifikasi Peringatan" />
        <StatCard label="Titik Pelanggaran Terbanyak" />
        <StatCard label="Jenis kendaraan Pelanggar" />
        <StatCard label="Kategori Pelanggaran" />
      </section>

    </>
  )
}
