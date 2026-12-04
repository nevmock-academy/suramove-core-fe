"use client"

import { MARKER_HEX } from "@/lib/constants"
import { MARKER_GROUPS } from "@/lib/cctv"

export function CctvSummary({ mappedCount, unmappedCount, countByColor, colorFilter, onColorFilterChange, isLoading }) {
  return (
    <div className="absolute bottom-8 left-3 z-[1000] w-56 rounded-xl border bg-background/95 p-3 shadow-md backdrop-blur">
      <p className="text-[10px] font-semibold tracking-widest text-muted-foreground uppercase">
        Titik CCTV di peta
      </p>
      <p className="mt-0.5 text-2xl leading-none font-bold">{isLoading ? "..." : mappedCount}</p>
      {unmappedCount > 0 && (
        <p className="mt-1 text-[10px] text-muted-foreground">
          + {unmappedCount} belum punya koordinat
        </p>
      )}

      <ul className="mt-3 space-y-0.5 border-t pt-2">
        {MARKER_GROUPS.map((group) => {
          const active = colorFilter === group.color
          return (
            <li key={group.color}>
              <button
                type="button"
                aria-pressed={active}
                onClick={() => onColorFilterChange(active ? "all" : group.color)}
                className={`flex w-full items-center gap-2 rounded-md px-1.5 py-1 text-xs ${
                  active ? "bg-muted font-medium" : "hover:bg-muted/60"
                }`}
              >
                <span
                  className="size-2.5 rounded-full"
                  style={{ backgroundColor: MARKER_HEX[group.color] }}
                />
                <span className="flex-1 text-left">{group.label}</span>
                <span className="font-mono text-muted-foreground">{countByColor[group.color]}</span>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
