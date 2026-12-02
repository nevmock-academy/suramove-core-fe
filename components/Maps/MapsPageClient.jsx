"use client";

import MapContainerLazy from "@/components/map/MapContainerLazy";
import { useDrillStore } from "@/store/drill";

export default function MapPageClient() {
  const selectInduk = useDrillStore((s) => s.selectInduk);

  return (
    <div className="relative w-full flex-1 min-h-0">
      <MapContainerLazy onSelectInduk={selectInduk} />
    </div>
  );
}