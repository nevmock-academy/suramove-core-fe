import Link from "next/link"

import { Badge } from "@/components/ui/badge"
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { statusLabel } from "@/lib/academy-data"

const statusVariant = { done: "secondary", "in-progress": "default", "not-started": "outline" }

export function ModuleCard({ item }) {
  return (
    <Link
      href={`/modul/${item.slug}`}
      className="rounded-xl focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <Card className="h-full transition-colors hover:bg-muted">
        <CardHeader>
          <span className="font-mono text-xs text-muted-foreground">Modul {item.order}</span>
          <CardTitle>{item.title}</CardTitle>
          <CardDescription>{item.summary}</CardDescription>
        </CardHeader>
        <CardFooter className="mt-auto">
          <Badge variant={statusVariant[item.status]}>{statusLabel[item.status]}</Badge>
        </CardFooter>
      </Card>
    </Link>
  )
}
