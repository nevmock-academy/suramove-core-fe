import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export function StatCard({ label, value }) {
  return (
    <Card>
      <CardHeader>
        <CardDescription>{label}</CardDescription>
        <CardTitle className="font-mono text-3xl tabular-nums">{value}</CardTitle>
      </CardHeader>
    </Card>
  )
}
