"use client"

import { useEffect, useRef, useState, useSyncExternalStore } from "react"
import { MapContainer, Marker, TileLayer, Tooltip, useMap, useMapEvents } from "react-leaflet"
import L from "leaflet"
import "leaflet/dist/leaflet.css"

import { MapControls } from "@/components/map/map-controls"
import { hoverCardHtml, markerHtml } from "@/components/map/cctv-marker"
import { FOCUS_ZOOM, OVERVIEW_ZOOM, SURAKARTA_CENTER, boundsOf, markerColorOf } from "@/lib/cctv"

const OSM_ATTRIBUTION =
  '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'

const iconCache = {}
const emptySubscribe = () => () => {}

function cctvIcon(cctv, isSelected) {
  const color = markerColorOf(cctv)
  const key = `${color}-${isSelected}`

  if (!iconCache[key]) {
    iconCache[key] = L.divIcon({
      className: isSelected ? "cctv-marker is-selected" : "cctv-marker",
      html: markerHtml(color),
      iconSize: [28, 28],
      iconAnchor: [14, 14],
      tooltipAnchor: [0, -14],
    })
  }
  return iconCache[key]
}

export function CctvMap2D(props) {
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false)

  if (!mounted) return <div className="h-full w-full bg-muted" />
  return <CctvMap2DInner {...props} />
}

function CctvMap2DInner({
  cctvs,
  selectedCctv,
  onSelect,
  onClearSelection,
  panelWidth,
  is3D,
  can3D,
  onToggle3D,
}) {
  const [map, setMap] = useState(null)

  useEffect(() => {
    return () => {
      map?.remove()
    }
  }, [map])

  function fitAllCctv() {
    const bounds = boundsOf(cctvs)
    if (!map || !bounds) return

    map.flyToBounds(bounds, {
      paddingTopLeft: [80, 60],
      paddingBottomRight: [panelWidth + 40, 60],
      maxZoom: FOCUS_ZOOM - 1,
    })
  }

  return (
    <div className="relative h-full w-full">
      <MapContainer
        ref={setMap}
        center={SURAKARTA_CENTER}
        zoom={OVERVIEW_ZOOM}
        zoomControl={false}
        className="cctv-map h-full w-full"
      >
        {map ? (
          <>
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution={OSM_ATTRIBUTION}
              maxZoom={19}
            />

            <FlyToSelected cctv={selectedCctv} panelWidth={panelWidth} />
            <ClickEmptyAreaToClear onClear={onClearSelection} />
            <ResizeWithContainer />

            {cctvs.map((cctv) => {
              const isSelected = cctv.id === selectedCctv?.id
              return (
                <Marker
                  key={cctv.id}
                  position={[cctv.latitude, cctv.longitude]}
                  icon={cctvIcon(cctv, isSelected)}
                  zIndexOffset={isSelected ? 1000 : 0}
                  eventHandlers={{ click: () => onSelect(cctv.id) }}
                >
                  <Tooltip direction="top" opacity={1} className="cctv-tooltip">
                    <div dangerouslySetInnerHTML={{ __html: hoverCardHtml(cctv) }} />
                  </Tooltip>
                </Marker>
              )
            })}
          </>
        ) : null}
      </MapContainer>

      <MapControls
        onFitBounds={fitAllCctv}
        onZoomIn={() => map?.zoomIn()}
        onZoomOut={() => map?.zoomOut()}
        is3D={is3D}
        can3D={can3D}
        onToggle3D={onToggle3D}
      />
    </div>
  )
}

function FlyToSelected({ cctv, panelWidth }) {
  const map = useMap()
  const hadSelection = useRef(false)

  const id = cctv?.id
  const lat = cctv?.latitude
  const lng = cctv?.longitude

  useEffect(() => {
    if (id != null) {
      hadSelection.current = true
      const point = map.project([lat, lng], FOCUS_ZOOM).add([panelWidth / 2, 0])
      map.flyTo(map.unproject(point, FOCUS_ZOOM), FOCUS_ZOOM, { duration: 1.1 })
    } else if (hadSelection.current) {
      hadSelection.current = false
      map.flyTo(SURAKARTA_CENTER, OVERVIEW_ZOOM, { duration: 0.9 })
    }
  }, [id, lat, lng, panelWidth, map])

  return null
}

function ClickEmptyAreaToClear({ onClear }) {
  useMapEvents({ click: onClear })
  return null
}

function ResizeWithContainer() {
  const map = useMap()

  useEffect(() => {
    const observer = new ResizeObserver(() => map.invalidateSize())
    observer.observe(map.getContainer())
    return () => observer.disconnect()
  }, [map])

  return null
}
