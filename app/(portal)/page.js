import { ModuleCard } from "@/components/content/module-card"
import { PageHeader } from "@/components/content/page-header"
import { StatCard } from "@/components/content/stat-card"
import { currentUser, getModules, tasks } from "@/lib/academy-data"
import Link from "next/link"
import { UserRound } from "lucide-react"

export const metadata = { title: "Beranda" }

export default function HomePage() {
  const modules = getModules()
  const done = modules.filter((m) => m.status === "done").length
  const inProgress = modules.filter((m) => m.status === "in-progress")
  const openTasks = tasks.filter((t) => !t.done).length

  return (
    <>
      <PageHeader
        title={`Selamat Datang, ${currentUser.name} !`}
        description={
          <>
            Sekarang, anda berada di{" "}
            <span className="font-semibold text-foreground">Kota Surakarta</span>
          </>
        }
      />


      <section className="grid gap-4 sm:grid-cols-4 ">
        <StatCard label="CCTV Aktif" value={`${done}/${modules.length}`} />
        <StatCard label="Total Pelanggaran" value={inProgress.length} />
        <StatCard label="Rata-rata pelanggaran" value={openTasks} />
        <StatCard label="Tanggal hari ini" value={openTasks} />
      </section>
      
      <section className="grid gap-4 sm:grid-cols-2 ">
        <StatCard label="Notifikasi Peringatan" value={`${done}/${modules.length}`} />
        <StatCard label="Titik Pelanggaran Terbanyak" value={inProgress.length} />
        <StatCard label="Jenis kendaraan Pelanggar" value={openTasks} />
        <StatCard label="Kategori Pelanggaran" value={openTasks} />
      </section>
    
    </>

    
  )
}
