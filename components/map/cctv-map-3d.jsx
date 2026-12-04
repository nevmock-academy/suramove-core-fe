"use client"

import { useEffect, useRef, useState } from "react"
import mapboxgl from "mapbox-gl"
import "mapbox-gl/dist/mapbox-gl.css"

import { MapControls } from "@/components/map/map-controls"
import { hoverCardHtml, markerHtml } from "@/components/map/cctv-marker"
import {
  FOCUS_ZOOM,
  OVERVIEW_ZOOM,
  SURAKARTA_CENTER,
  boundsOf,
  markerColorOf,
} from "@/lib/cctv"

const CITY_CENTER = [SURAKARTA_CENTER[1], SURAKARTA_CENTER[0]]

const CITY_VIEW = { center: CITY_CENTER, zoom: OVERVIEW_ZOOM, pitch: 45, bearing: -12 }
const FOCUS_PITCH = 62
const FOCUS_BEARING = -20

export function CctvMap3D({
  cctvs,
  selectedCctv,
  onSelect,
  onClearSelection,
  panelWidth,
  is3D,
  can3D,
  onToggle3D,
}) {
  const containerRef = useRef(null)
  const [map, setMap] = useState(null)

  useEffect(() => {
    mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN

    const newMap = new mapboxgl.Map({
      container: containerRef.current,
      style: "mapbox://styles/mapbox/standard",
      ...CITY_VIEW,
      boxZoom: false,
    })

    newMap.on("style.load", () => {
      newMap.setConfigProperty("basemap", "show3dObjects", true)
      newMap.addSource("mapbox-dem", {
        type: "raster-dem",
        url: "mapbox://mapbox.mapbox-terrain-dem-v1",
        tileSize: 512,
      })
      newMap.setTerrain({ source: "mapbox-dem", exaggeration: 1.2 })
    })

    newMap.on("load", () => setMap(newMap))

    const stopShiftRotate = enableShiftDragRotate(newMap)

    const observer = new ResizeObserver(() => newMap.resize())
    observer.observe(containerRef.current)

    return () => {
      observer.disconnect()
      stopShiftRotate()
      newMap.remove()
    }
  }, [])

  useEffect(() => {
    if (!map) return
    map.on("click", onClearSelection)
    return () => map.off("click", onClearSelection)
  }, [map, onClearSelection])

  useEffect(() => {
    if (!map) return

    const popup = new mapboxgl.Popup({
      closeButton: false,
      closeOnClick: false,
      className: "cctv-popup",
      offset: 18,
      anchor: "bottom",
    })

    const markers = cctvs.map((cctv) => {
      const isSelected = cctv.id === selectedCctv?.id
      const position = [cctv.longitude, cctv.latitude]

      const element = document.createElement("button")
      element.type = "button"
      element.className = isSelected ? "cctv-marker is-selected" : "cctv-marker"
      element.style.zIndex = isSelected ? "1" : "0"
      element.setAttribute("aria-label", cctv.code)
      element.innerHTML = markerHtml(markerColorOf(cctv))

      element.addEventListener("click", (event) => {
        event.stopPropagation()
        onSelect(cctv.id)
      })
      element.addEventListener("mouseenter", () => {
        popup.setLngLat(position).setHTML(hoverCardHtml(cctv)).addTo(map)
      })
      element.addEventListener("mouseleave", () => popup.remove())

      return new mapboxgl.Marker({ element }).setLngLat(position).addTo(map)
    })

    return () => {
      popup.remove()
      markers.forEach((marker) => marker.remove())
    }
  }, [map, cctvs, selectedCctv?.id, onSelect])

  const hadSelection = useRef(false)
  const id = selectedCctv?.id
  const lat = selectedCctv?.latitude
  const lng = selectedCctv?.longitude

  useEffect(() => {
    if (!map) return

    if (id != null) {
      hadSelection.current = true
      map.flyTo({
        center: [lng, lat],
        zoom: FOCUS_ZOOM,
        pitch: FOCUS_PITCH,
        bearing: FOCUS_BEARING,
        padding: { top: 0, bottom: 0, left: 0, right: panelWidth },
        duration: 2000,
      })
    } else if (hadSelection.current) {
      hadSelection.current = false
      map.flyTo({ ...CITY_VIEW, padding: { top: 0, bottom: 0, left: 0, right: 0 }, duration: 1400 })
    }
  }, [map, id, lat, lng, panelWidth])

  function fitAllCctv() {
    const bounds = boundsOf(cctvs)
    if (!map || !bounds) return

    const [[south, west], [north, east]] = bounds
    map.fitBounds(
      [
        [west, south],
        [east, north],
      ],
      {
        padding: { top: 60, bottom: 60, left: 80, right: panelWidth + 40 },
        pitch: CITY_VIEW.pitch,
        bearing: CITY_VIEW.bearing,
        maxZoom: FOCUS_ZOOM - 1,
      }
    )
  }

  return (
    <div className="relative h-full w-full">
      <div ref={containerRef} className="cctv-map-3d h-full w-full" />

      <MapControls
        onFitBounds={fitAllCctv}
        onZoomIn={() => map?.zoomIn()}
        onZoomOut={() => map?.zoomOut()}
        onResetBearing={() => map?.easeTo({ bearing: 0, pitch: CITY_VIEW.pitch })}
        is3D={is3D}
        can3D={can3D}
        onToggle3D={onToggle3D}
      />
    </div>
  )
}

function enableShiftDragRotate(map) {
  const container = map.getContainer()
  let lastX = 0
  let lastY = 0

  function handleMouseMove(event) {
    const deltaX = event.clientX - lastX
    const deltaY = event.clientY - lastY
    lastX = event.clientX
    lastY = event.clientY

    const pitch = Math.min(85, Math.max(0, map.getPitch() - deltaY * 0.45))
    map.jumpTo({ bearing: map.getBearing() + deltaX * 0.45, pitch })
  }

  function handleMouseUp() {
    map.dragPan.enable()
    container.classList.remove("is-rotating")
    window.removeEventListener("mousemove", handleMouseMove)
    window.removeEventListener("mouseup", handleMouseUp)
  }

  function handleMouseDown(event) {
    if (!event.originalEvent.shiftKey) return

    lastX = event.originalEvent.clientX
    lastY = event.originalEvent.clientY
    map.dragPan.disable()
    container.classList.add("is-rotating")
    window.addEventListener("mousemove", handleMouseMove)
    window.addEventListener("mouseup", handleMouseUp)
  }

  map.on("mousedown", handleMouseDown)

  return () => {
    handleMouseUp()
    map.off("mousedown", handleMouseDown)
  }
}
