"use client"

import dynamic from "next/dynamic"

const CctvMap2D = dynamic(
  () => import("@/components/map/cctv-map-2d").then((module) => module.CctvMap2D),
  { ssr: false, loading: MapLoading }
)
const CctvMap3D = dynamic(
  () => import("@/components/map/cctv-map-3d").then((module) => module.CctvMap3D),
  { ssr: false, loading: MapLoading }
)

export const CAN_USE_3D = Boolean(process.env.NEXT_PUBLIC_MAPBOX_TOKEN)

export function CctvMap({ is3D, ...props }) {
  if (is3D && CAN_USE_3D) {
    return <CctvMap3D is3D can3D {...props} />
  }
  return <CctvMap2D is3D={false} can3D={CAN_USE_3D} {...props} />
}

function MapLoading() {
  return (
    <div className="absolute inset-0 flex animate-pulse items-center justify-center bg-muted">
      <p className="text-xs tracking-widest text-muted-foreground uppercase">Memuat peta...</p>
    </div>
  )
}
