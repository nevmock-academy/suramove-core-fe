"use client"

import { useEffect, useRef, useState } from "react"
import { CircleHelpIcon, CompassIcon, ScanIcon, ZoomInIcon, ZoomOutIcon } from "lucide-react"

export function MapControls({
  onFitBounds,
  onZoomIn,
  onZoomOut,
  onResetBearing,
  is3D,
  can3D,
  onToggle3D,
}) {
  let toggleLabel = is3D ? "Ganti ke peta 2D" : "Ganti ke peta 3D"
  if (!can3D) {
    toggleLabel = "Mode 3D butuh NEXT_PUBLIC_MAPBOX_TOKEN di .env.local"
  }

  return (
    <div className="absolute top-3 left-3 z-[1000] flex flex-col gap-2">
      <div className="flex flex-col gap-1 rounded-lg border bg-background/90 p-1 shadow-md backdrop-blur">
        <ControlButton label="Tampilkan semua titik CCTV" onClick={onFitBounds}>
          <ScanIcon />
        </ControlButton>

        <Divider />
        <ControlButton label="Perbesar" onClick={onZoomIn}>
          <ZoomInIcon />
        </ControlButton>
        <ControlButton label="Perkecil" onClick={onZoomOut}>
          <ZoomOutIcon />
        </ControlButton>

        {onResetBearing && (
          <>
            <Divider />
            <ControlButton label="Arahkan ke utara" onClick={onResetBearing}>
              <CompassIcon />
            </ControlButton>
          </>
        )}

        <Divider />
        <ControlButton label={toggleLabel} onClick={onToggle3D} disabled={!can3D} active={is3D}>
          <span className="text-[11px] font-bold">{is3D ? "2D" : "3D"}</span>
        </ControlButton>
      </div>

      <HelpButton is3D={is3D} />
    </div>
  )
}

function ControlButton({ label, onClick, disabled = false, active = false, children }) {
  const colors = active
    ? "bg-primary text-primary-foreground"
    : "text-muted-foreground hover:bg-muted hover:text-foreground"

  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      className={`flex size-9 items-center justify-center rounded-md transition-colors disabled:cursor-not-allowed disabled:opacity-40 [&_svg]:size-[17px] ${colors}`}
    >
      {children}
    </button>
  )
}

function Divider() {
  return <div className="mx-1 h-px bg-border" />
}

function HelpButton({ is3D }) {
  const [open, setOpen] = useState(false)
  const wrapperRef = useRef(null)

  useEffect(() => {
    if (!open) return

    function handleClickOutside(event) {
      if (!wrapperRef.current.contains(event.target)) setOpen(false)
    }
    function handleEscape(event) {
      if (event.key === "Escape") {
        event.stopPropagation()
        setOpen(false)
      }
    }

    document.addEventListener("pointerdown", handleClickOutside)
    document.addEventListener("keydown", handleEscape, true)
    return () => {
      document.removeEventListener("pointerdown", handleClickOutside)
      document.removeEventListener("keydown", handleEscape, true)
    }
  }, [open])

  return (
    <div ref={wrapperRef} className="relative">
      <button
        type="button"
        title="Cara memakai peta"
        aria-label="Cara memakai peta"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className={`flex size-11 items-center justify-center rounded-lg border shadow-md backdrop-blur ${
          open ? "bg-primary text-primary-foreground" : "bg-background/90 text-muted-foreground"
        }`}
      >
        <CircleHelpIcon className="size-[18px]" />
      </button>

      {open && (
        <div className="absolute top-0 left-full ml-2 w-72 rounded-lg border bg-popover p-3.5 text-popover-foreground shadow-lg">
          <p className="mb-2 text-[10px] font-semibold tracking-widest text-muted-foreground uppercase">
            Cara pakai peta {is3D ? "3D" : "2D"}
          </p>
          <ul className="space-y-2 text-xs">
            <Shortcut keys={["drag"]}>Geser peta</Shortcut>
            {is3D && <Shortcut keys={["shift", "drag"]}>Putar & miringkan peta</Shortcut>}
            {is3D && <Shortcut keys={["klik kanan", "drag"]}>Putar peta</Shortcut>}
            <Shortcut keys={["scroll"]}>Perbesar / perkecil</Shortcut>
            <Shortcut keys={["klik"]}>Lihat detail CCTV</Shortcut>
            <Shortcut keys={["/"]}>Cari CCTV</Shortcut>
            <Shortcut keys={["esc"]}>Batal pilih, kembali ke kota</Shortcut>
            <Shortcut keys={["ctrl/⌘", "b"]}>Buka / tutup menu samping</Shortcut>
          </ul>
        </div>
      )}
    </div>
  )
}

function Shortcut({ keys, children }) {
  return (
    <li className="flex items-start gap-2">
      <span className="flex shrink-0 items-center gap-1">
        {keys.map((key, index) => (
          <span key={key} className="flex items-center gap-1">
            {index > 0 && <span className="text-[10px] text-muted-foreground">+</span>}
            <kbd className="rounded border bg-muted px-1.5 py-0.5 font-mono text-[10px] leading-none">
              {key}
            </kbd>
          </span>
        ))}
      </span>
      <span className="leading-snug text-muted-foreground">{children}</span>
    </li>
  )
}
