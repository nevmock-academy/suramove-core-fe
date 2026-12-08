
import { StatCard } from "@/components/content/stat-card"
import { currentUser } from "@/lib/academy-data"
import Link from "next/link"
import { UserRound } from "lucide-react"

export const metadata = { title: "Beranda" }
export const instant = false

export default function DashboardPage() {
  return (
    <>
      {/* HEADER DASHBOARD */}
      <div className="flex items-start justify-between gap-3 mb-6">

        <div className="flex-1 min-w-0">

          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 leading-tight">

            <span className="block sm:inline">
              Selamat Datang,
            </span>{" "}

            <span className="block sm:inline break-words">
              {currentUser.name} !
            </span>

          </h1>

          <p className="mt-2 text-sm sm:text-lg font-medium text-[#0505a6]">
            Sekarang, anda berada di{" "}
            <span className="font-semibold">
              Kota Surakarta
            </span>
          </p>

        </div>

        {/* TOMBOL PROFIL */}
        <Link
          href="/profil"
          className="
            shrink-0 inline-flex items-center gap-1.5
            rounded-md border border-slate-300
            bg-white px-3 sm:px-7 py-2
            text-xs font-medium text-slate-700
            hover:bg-blue-50 transition
          "
        >
          <UserRound size={20} />
          Profil
        </Link>

      </div>

      <section className="grid grid-cols-4 gap-2 sm:gap-4">
        <StatCard label="CCTV Aktif" />
        <StatCard label="Total Pelanggaran" />
        <StatCard label="Rata-rata pelanggaran" />
        <StatCard label="Tanggal hari ini" />
      </section>

      <section className="grid grid-cols-2 gap-2 sm:gap-4">
        <StatCard label="Notifikasi Peringatan" />
        <StatCard label="Titik Pelanggaran Terbanyak" />
        <StatCard label="Jenis kendaraan Pelanggar" />
        <StatCard label="Kategori Pelanggaran" />
      </section>
    </>
  )
}
