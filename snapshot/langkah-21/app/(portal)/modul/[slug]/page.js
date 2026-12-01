import { Suspense } from "react"

import { getModule, getModules } from "@/lib/academy-data"
import { ModuleDetail } from "./module-detail"
import { ModuleDetailSkeleton } from "./module-detail-skeleton"

export function generateStaticParams() {
  return getModules().map((item) => ({ slug: item.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  return { title: getModule(slug)?.title ?? "Modul" }
}

export default function ModuleDetailPage({ params }) {
  return (
    <Suspense fallback={<ModuleDetailSkeleton />}>
      <ModuleDetail params={params} />
    </Suspense>
  )
}
