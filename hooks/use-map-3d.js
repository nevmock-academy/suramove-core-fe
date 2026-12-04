"use client"

import { useEffect, useState } from "react"

const STORAGE_KEY = "suramove.map3d"

export function useMap3D() {
  const [is3D, setIs3D] = useState(true)

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (saved !== null) setIs3D(saved === "true")
  }, [])

  function toggle3D() {
    const next = !is3D
    setIs3D(next)
    localStorage.setItem(STORAGE_KEY, String(next))
  }

  return { is3D, toggle3D }
}
