"use client"

import { ArrowLeftIcon, VideoOffIcon } from "lucide-react"

import { StatusPill } from "@/components/cctv/status-pill"
import { MARKER_HEX } from "@/lib/constants"
import { cctvLabel, isOnline, markerColorOf, statusOf } from "@/lib/cctv"

export function CctvDetail({ cctv, onBack }) {
  const online = isOnline(cctv)
  const condition = online ? statusOf(cctv).label : "Tidak ada data"

  return (
    <div className="min-h-0 flex-1 overflow-y-auto">
      <div className="border-b px-3 py-2">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-1.5 text-[11px] font-medium tracking-wider text-muted-foreground uppercase hover:text-foreground"
        >
          <ArrowLeftIcon className="size-3.5" />
          Semua CCTV
          <kbd className="ml-1 rounded border bg-muted px-1 font-mono text-[9px] normal-case">esc</kbd>
        </button>
      </div>

      <div className="space-y-4 p-4">
        <div>
          <p className="text-[10px] font-semibold tracking-widest text-muted-foreground uppercase">
            Titik CCTV
          </p>
          <p className="text-base leading-tight font-bold">{cctvLabel(cctv.code)}</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            <StatusPill color={MARKER_HEX[markerColorOf(cctv)]} label={condition} />
            <StatusPill
              color={online ? MARKER_HEX.green : MARKER_HEX.gray}
              label={online ? "Kamera online" : "Kamera offline"}
            />
          </div>
        </div>

        <div className="flex aspect-video flex-col items-center justify-center gap-1.5 rounded-lg border border-dashed bg-muted text-muted-foreground">
          <VideoOffIcon className="size-5" />
          <p className="text-xs font-medium">Live stream belum tersedia</p>
        </div>

        <dl className="space-y-2 rounded-lg border bg-muted/40 px-3 py-3 text-xs">
          <DetailRow label="Kondisi" value={condition} />
          <DetailRow label="Pemilik" value={cctv.owner} />
          <DetailRow
            label="Koordinat"
            value={`${cctv.latitude.toFixed(4)}, ${cctv.longitude.toFixed(4)}`}
          />
          <DetailRow label="Analisis AI" value={cctv.aiEnabled ? "Aktif" : "Nonaktif"} />
          <DetailRow label="Diperbarui" value={formatDateTime(cctv.statusUpdatedAt)} />
        </dl>
      </div>
    </div>
  )
}

function DetailRow({ label, value }) {
  return (
    <div className="flex items-baseline gap-3">
      <dt className="w-20 shrink-0 text-[11px] text-muted-foreground uppercase">{label}</dt>
      <dd className="min-w-0 flex-1">{value}</dd>
    </div>
  )
}

function formatDateTime(isoString) {
  if (!isoString) return "-"

  const text = new Date(isoString).toLocaleString("id-ID", {
    timeZone: "Asia/Jakarta",
    dateStyle: "long",
    timeStyle: "short",
  })
  return `${text} WIB`
}
