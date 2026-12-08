"use client"

export function MapControls({ is3D, can3D, onToggle3D }) {
  let toggleLabel = is3D ? "Ganti ke peta 2D" : "Ganti ke peta 3D"
  if (!can3D) {
    toggleLabel = "Mode 3D butuh NEXT_PUBLIC_MAPBOX_TOKEN di .env.local"
  }

  return (
    <div className="absolute z-[1000]">
      <button
        type="button"
        title={toggleLabel}
        aria-label={toggleLabel}
        onClick={onToggle3D}
        disabled={!can3D}
        className="flex size-9 items-center justify-center rounded-lg border border-border bg-white text-foreground shadow-md transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40"
      >
        <span className="text-[11px] font-bold">{is3D ? "2D" : "3D"}</span>
      </button>
    </div>
  )
}
