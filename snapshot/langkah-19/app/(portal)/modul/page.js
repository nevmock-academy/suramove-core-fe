import { ModuleCard } from "@/components/content/module-card"
import { PageHeader } from "@/components/content/page-header"
import { getModules } from "@/lib/academy-data"

export const metadata = { title: "Modul" }

export default function ModulesPage() {
  return (
    <>
      <PageHeader
        title="Modul"
        description="Kurikulum web engineering, dari fondasi ke framework."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {getModules().map((item) => (
          <ModuleCard key={item.slug} item={item} />
        ))}
      </div>
    </>
  )
}
