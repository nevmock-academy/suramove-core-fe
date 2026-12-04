import { STATUS_STYLE } from "@/lib/constants"

export const SURAKARTA_CENTER = [-7.5667, 110.8167]
export const OVERVIEW_ZOOM = 13
export const FOCUS_ZOOM = 17

const PLACEHOLDER_LAT = -7.5666
const PLACEHOLDER_LNG = 110.8167

export function hasRealCoordinate(cctv) {
  const { latitude, longitude } = cctv

  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) return false
  if (latitude === 0 && longitude === 0) return false
  if (latitude === PLACEHOLDER_LAT && longitude === PLACEHOLDER_LNG) return false

  return true
}

export function cctvLabel(code) {
  const words = code.toLowerCase().split(" ")
  const titleCase = words.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
  return `CCTV ${titleCase.join(" ")}`
}

export function isOnline(cctv) {
  return cctv.status === "ON" && cctv.isActive !== false
}

export function statusOf(cctv) {
  return STATUS_STYLE[cctv.currentStatus] ?? STATUS_STYLE.UNKNOWN
}

export function markerColorOf(cctv) {
  if (!isOnline(cctv)) return "gray"
  return cctv.statusColor ?? statusOf(cctv).color
}

export const MARKER_GROUPS = [
  { color: "green", label: "Lancar / Normal" },
  { color: "red", label: "Padat / Macet" },
  { color: "gray", label: "Offline / Tanpa data" },
]

export function boundsOf(cctvs) {
  if (cctvs.length === 0) return null

  const latitudes = cctvs.map((cctv) => cctv.latitude)
  const longitudes = cctvs.map((cctv) => cctv.longitude)

  return [
    [Math.min(...latitudes), Math.min(...longitudes)],
    [Math.max(...latitudes), Math.max(...longitudes)],
  ]
}
