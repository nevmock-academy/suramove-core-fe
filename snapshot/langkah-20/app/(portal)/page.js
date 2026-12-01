import { ModuleCard } from "@/components/content/module-card"
import { PageHeader } from "@/components/content/page-header"
import { StatCard } from "@/components/content/stat-card"
import { currentUser, getModules, tasks } from "@/lib/academy-data"

export const metadata = { title: "Beranda" }

export default function HomePage() {
  const modules = getModules()
  const done = modules.filter((m) => m.status === "done").length
  const inProgress = modules.filter((m) => m.status === "in-progress")
  const openTasks = tasks.filter((t) => !t.done).length

  return (
    <>
      <PageHeader
        title={`Halo, ${currentUser.name}`}
        description="Ini ringkasan perjalanan belajarmu di Nevmock Academy."
      />
      <section className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Modul selesai" value={`${done}/${modules.length}`} />
        <StatCard label="Modul berjalan" value={inProgress.length} />
        <StatCard label="Tugas terbuka" value={openTasks} />
      </section>
      <section className="flex flex-col gap-4">
        <h2 className="text-lg font-semibold">Lanjutkan belajar</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {inProgress.map((item) => (
            <ModuleCard key={item.slug} item={item} />
          ))}
        </div>
      </section>
    </>
  )
}
