import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export function StatCard({ label, value }) {
  return (
    <Card>
      <CardHeader className="items-center text-center">
        <CardDescription className="text-[#05085e]/90 font-medium">{label}</CardDescription>
        <CardTitle className="font-mono text-3xl tabular-nums text-blue-900 font-semibold">{value}</CardTitle>
      </CardHeader>
    </Card>
  )
}
