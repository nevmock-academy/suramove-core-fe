"use client"

import { PanelRightCloseIcon, MenuIcon } from "lucide-react"

import { CctvDetail } from "@/components/cctv/cctv-detail"
import { CctvList } from "@/components/cctv/cctv-list"

export const PANEL_WIDTH = 364

export function CctvPanel({
  open,
  onOpenChange,
  selectedCctv,
  onClearSelection,
  is3D,
  can3D,
  onToggle3D,
  ...listProps
}) {
  if (!open) {
    return (
      <div className="absolute right-3 bottom-8 z-[1000] flex flex-col items-end gap-2">
        <button
          type="button"
          title={can3D ? (is3D ? "Ganti ke peta 2D" : "Ganti ke peta 3D") : "Mode 3D butuh NEXT_PUBLIC_MAPBOX_TOKEN di .env.local"}
          aria-label={can3D ? (is3D ? "Ganti ke peta 2D" : "Ganti ke peta 3D") : "Mode 3D butuh token Mapbox"}
          onClick={onToggle3D}
          disabled={!can3D}
          className="flex items-center justify-center rounded-lg border border-border bg-white px-4 py-4 text-xs font-medium text-foreground shadow-md transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:opacity-100"
        >
          <span className="text-[15px] font-bold">{is3D ? "2D" : "3D"}</span>
        </button>

        <button
          type="button"
          onClick={() => onOpenChange(true)}
          aria-label="Buka panel CCTV"
          className="flex items-center gap-2 rounded-lg border border-border bg-white px-3 py-2 text-xs font-medium text-foreground shadow-md transition-colors hover:bg-muted"
        >
          <MenuIcon className="size-7" />
        </button>
      </div>
    )
  }

  return (
    <aside className="absolute top-3 right-3 bottom-8 z-[1000] flex w-[340px] max-w-[calc(100%-1.5rem)] flex-col overflow-hidden rounded-xl border bg-background/95 shadow-xl backdrop-blur">
      <div className="flex items-center justify-between border-b px-3 py-2.5">
        <div>
          <p className="text-[10px] font-semibold tracking-widest text-muted-foreground uppercase">
            Pantau CCTV
          </p>
          <p className="text-sm font-semibold">Kota Surakarta</p>
        </div>
        <button
          type="button"
          title="Tutup panel"
          aria-label="Tutup panel"
          onClick={() => onOpenChange(false)}
          className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
        >
          <PanelRightCloseIcon className="size-4" />
        </button>
      </div>

      {selectedCctv ? (
        <CctvDetail cctv={selectedCctv} onBack={onClearSelection} />
      ) : (
        <CctvList {...listProps} />
      )}
    </aside>
  )
}
