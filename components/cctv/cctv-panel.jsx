"use client"

import { PanelRightCloseIcon, PanelRightOpenIcon } from "lucide-react"

import { CctvDetail } from "@/components/cctv/cctv-detail"
import { CctvList } from "@/components/cctv/cctv-list"

export const PANEL_WIDTH = 364

export function CctvPanel({ open, onOpenChange, selectedCctv, onClearSelection, ...listProps }) {
  if (!open) {
    return (
      <button
        type="button"
        onClick={() => onOpenChange(true)}
        className="absolute top-3 right-3 z-[1000] flex items-center gap-2 rounded-lg border bg-background/90 px-3 py-2 text-xs font-medium shadow-md backdrop-blur"
      >
        <PanelRightOpenIcon className="size-4" />
        Daftar CCTV
      </button>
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
