import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeftIcon } from "lucide-react"

import { PageHeader } from "@/components/content/page-header"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { getModule, statusLabel } from "@/lib/academy-data"

export async function ModuleDetail({ params }) {
  const { slug } = await params
  const currentModule = getModule(slug)
  if (!currentModule) notFound()

  return (
    <>
      <PageHeader
        title={currentModule.title}
        description={currentModule.summary}
        actions={
          <Button variant="outline" render={<Link href="/modul" />} nativeButton={false}>
            <ArrowLeftIcon /> Semua modul
          </Button>
        }
      />
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Topik</CardTitle>
          <Badge variant="outline">{statusLabel[currentModule.status]}</Badge>
        </CardHeader>
        <CardContent>
          <ol className="list-decimal space-y-2 pl-5">
            {currentModule.topics.map((topic) => (
              <li key={topic}>{topic}</li>
            ))}
          </ol>
        </CardContent>
      </Card>
    </>
  )
}
