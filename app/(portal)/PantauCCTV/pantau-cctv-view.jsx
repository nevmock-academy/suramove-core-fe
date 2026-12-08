"use client"

import { useCallback, useEffect, useRef, useState } from "react"

import { CctvPanel, PANEL_WIDTH } from "@/components/cctv/cctv-panel"
import { CctvSummary } from "@/components/cctv/cctv-summary"
import { CAN_USE_3D, CctvMap } from "@/components/map/cctv-map"
import { useCctvList } from "@/features/cctv/hooks"
import { useMap3D } from "@/hooks/use-map-3d"
import { cctvLabel, hasRealCoordinate, markerColorOf } from "@/lib/cctv"

export function PantauCctvView() {
  const { data: allCctv = [], isLoading, isError } = useCctvList()
  const { is3D, toggle3D } = useMap3D()

  const [selectedId, setSelectedId] = useState(null)
  const [search, setSearch] = useState("")
  const [colorFilter, setColorFilter] = useState("all")
  const [panelOpen, setPanelOpen] = useState(false)
  const searchRef = useRef(null)

  const keyword = search.trim().toLowerCase()
  const filteredCctv = allCctv
    .filter((cctv) => colorFilter === "all" || markerColorOf(cctv) === colorFilter)
    .filter((cctv) => cctvLabel(cctv.code).toLowerCase().includes(keyword))
    .sort((a, b) => a.code.localeCompare(b.code))
  const cctvOnMap = filteredCctv.filter(hasRealCoordinate)

  const allCctvOnMap = allCctv.filter(hasRealCoordinate)
  const countByColor = { green: 0, red: 0, gray: 0 }
  allCctvOnMap.forEach((cctv) => {
    countByColor[markerColorOf(cctv)] += 1
  })

  const selectedCctv = allCctv.find((cctv) => cctv.id === selectedId) ?? null

  const selectCctv = useCallback((id) => {
    setSelectedId(id)
    setPanelOpen(true)
  }, [])
  const clearSelection = useCallback(() => setSelectedId(null), [])

  useEffect(() => {
    function handleKeyDown(event) {
      const isTyping = ["INPUT", "TEXTAREA", "SELECT"].includes(event.target.tagName)
      if (isTyping || event.ctrlKey || event.metaKey || event.altKey) return

      if (event.key === "Escape") {
        setSelectedId(null)
      }
      if (event.key === "/") {
        event.preventDefault()
        setSelectedId(null)
        setPanelOpen(true)
        setTimeout(() => searchRef.current?.focus())
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  return (
    <section className="relative isolate h-[calc(100svh-3.5rem)] min-h-[520px] overflow-hidden bg-muted">
      <h1 className="sr-only">Pantau CCTV</h1>

      <CctvMap
        cctvs={cctvOnMap}
        selectedCctv={selectedCctv && hasRealCoordinate(selectedCctv) ? selectedCctv : null}
        onSelect={selectCctv}
        onClearSelection={clearSelection}
        panelWidth={panelOpen ? PANEL_WIDTH : 0}
        is3D={is3D}
        onToggle3D={toggle3D}
      />

      <CctvSummary
        mappedCount={allCctvOnMap.length}
        unmappedCount={allCctv.length - allCctvOnMap.length}
        countByColor={countByColor}
        colorFilter={colorFilter}
        onColorFilterChange={setColorFilter}
        isLoading={isLoading}
      />

      <CctvPanel
        open={panelOpen}
        onOpenChange={setPanelOpen}
        selectedCctv={selectedCctv}
        onClearSelection={clearSelection}
        cctvs={filteredCctv}
        totalCount={allCctv.length}
        isLoading={isLoading}
        search={search}
        onSearchChange={setSearch}
        colorFilter={colorFilter}
        onColorFilterChange={setColorFilter}
        onSelect={selectCctv}
        searchRef={searchRef}
        is3D={is3D}
        can3D={CAN_USE_3D}
        onToggle3D={toggle3D}
      />

      {isError && (
        <p className="absolute top-3 left-1/2 z-[1000] -translate-x-1/2 rounded-md border bg-background px-3 py-1.5 text-sm text-destructive shadow-sm">
          Gagal memuat data CCTV. Peta tetap bisa anda geser.
        </p>
      )}
    </section>
  )
}

