"use client";

import map from "react-map-gl/mapbok";
import { useRef, useEffect } from "react";
import dynamic from "next/dynamic";
import { handleMapClick } from "@/hooks/useMapInstance";

const MapTools = dynamic(() => import("@/components/Maps/MapsTools"), {
  ssr: false,
  loading: () => (
    <div className="flex flex-1 items-center justify-center">Loading maps…</div>
  ),
});

export default function MapsContainerLazy({ onSelectInduk }) {
  const mapRef = useRef<MapRef>(null);

  useEffect(() => {
    if (mapRef.current) {
      handleMapClick(mapRef, onSelectInduk);
    }
  }, [mapRef, onSelectInduk]);

  return <MapTools mapRef={mapRef} />;
}