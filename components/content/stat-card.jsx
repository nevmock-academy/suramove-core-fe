import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export function StatCard({ label, value }) {
  return (
    <Card>
      <CardHeader className="items-center text-center">
        <CardDescription>{label}</CardDescription>
        <CardTitle className="font-mono text-3xl tabular-nums text-blue-900 ">{value}</CardTitle>
      </CardHeader>
    </Card>
  )
}
