import { Button } from "@/components/ui/button"

export default function HomePage() {
  return (
    <main className="flex flex-col items-start gap-4 p-8">
      <h1 className="text-2xl font-semibold">Halo, Nevmock Academy</h1>
      <p className="text-gray-600">Halaman ini dibuat dari file app/page.js</p>
      <div className="flex gap-2">
        <Button>Mulai belajar</Button>
        <Button variant="outline">Lihat modul</Button>
      </div>
    </main>
  )
}
