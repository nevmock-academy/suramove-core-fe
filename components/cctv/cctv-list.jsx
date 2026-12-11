"use client"

import { MapPinOffIcon, SearchIcon, XIcon } from "lucide-react"

import { StatusPill } from "@/components/cctv/status-pill"
import { MARKER_HEX } from "@/lib/constants"
import { cctvLabel, hasRealCoordinate, isOnline, markerColorOf, statusOf } from "@/lib/cctv"

const FILTERS = [

  { color: "all", label: "Semua" },
  { color: "green", label: "Lancar" },
  { color: "red", label: "Padat" },
  { color: "gray", label: "Offline" },
]


export function CctvList({
  cctvs,
  totalCount,
  isLoading,
  search,
  onSearchChange,
  colorFilter,
  onColorFilterChange,
  onSelect,
  searchRef,
}) {
  function handleSearchKeyDown(event) {
    if (event.key !== "Escape") return
    event.stopPropagation()
    if (search) {
      onSearchChange("")
    } else {
      event.currentTarget.blur()
    }
  }

  return (
    <>
      <div className="bg-[#16048c]/100 space-y-2 border-b px-3 py-2.5 ">
        <div className="relative">
          <SearchIcon className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 " />
          <input
            ref={searchRef}
            type="search"
            aria-label="Cari CCTV"
            placeholder="Cari nama CCTV ( / )"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            onKeyDown={handleSearchKeyDown}
            className="h-8 w-full rounded-md border bg-background pr-8 pl-8 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
          />
          {search && (
            <button
              type="button"
              aria-label="Hapus pencarian"
              onClick={() => onSearchChange("")}
              className="absolute top-1/2 right-1.5 -translate-y-1/2 rounded p-1 text-[#ffffff] hover:text-foreground"
            >
              <XIcon className="size-3.5" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1 ">
          {FILTERS.map((filter) => (
            <FilterChip
              key={filter.color}
              color={filter.color}
              label={filter.label}
              active={colorFilter === filter.color}
              onClick={() => onColorFilterChange(filter.color)}
            />
          ))}
          {cctvs.length !== totalCount && (
            <span className="ml-auto font-mono text-[10px] text-[#ffffff]">
              {cctvs.length}/{totalCount}
            </span>
          )}
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto bg-[#16048c]/100">
        {isLoading && <p className="p-6 text-center text-xs text-[#ffffff]">Memuat data CCTV...</p>}

        {!isLoading && cctvs.length === 0 && (
          <p className="p-6 text-center text-xs text-[#ffffff]">Data tidak ditemukan.</p>
        )}

        <ul className="space-y-1.5 p-2">
          {cctvs.map((cctv) => (
            <li key={cctv.id}>
              <CctvListItem cctv={cctv} onSelect={onSelect} />
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}

function FilterChip({ color, label, active, onClick }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      style={{
        color: "#ffffff",
        WebkitTextFillColor: "#ffffff",
      }}
      className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] transition-colors ${
        active
          ? "border-white/20 bg-white/15"
          : "border-transparent hover:bg-white/10"
      }`}
    >
      {color !== "all" && (
        <span
          className="size-2 shrink-0 rounded-full"
          style={{ backgroundColor: MARKER_HEX[color] }}
        />
      )}

      {label}
    </button>
  )
}


function CctvListItem({ cctv, onSelect }) {
  const online = isOnline(cctv)
  const hasLocation = hasRealCoordinate(cctv)

  return (
    <button
      type="button"
      disabled={!hasLocation}
      title={hasLocation ? undefined : "Koordinat belum ada, belum bisa ditampilkan di peta"}
      onClick={() => onSelect(cctv.id)}
      className="w-full rounded-lg border bg-card px-3 py-2.5 text-left hover:bg-muted/60 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:bg-card"
    >
      <div className="flex items-start justify-between gap-2">
        <p className="text-sm leading-snug font-semibold">{cctvLabel(cctv.code)}</p>
        <StatusPill
          color={MARKER_HEX[markerColorOf(cctv)]}
          label={online ? statusOf(cctv).label : "Offline"}
        />
      </div>

      <div className="mt-1 flex items-center justify-between gap-2 text-xs text-muted-foreground">
        <span className="truncate">{cctv.owner}</span>
        {hasLocation ? (
          <span className="shrink-0 text-[10px]">{online ? "Online" : "Offline"}</span>
        ) : (
          <span className="flex shrink-0 items-center gap-1 text-[10px]">
            <MapPinOffIcon className="size-3" />
            Tanpa koordinat
          </span>
        )}
      </div>
    </button>
  )
}
