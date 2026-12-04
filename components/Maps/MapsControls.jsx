"use client";

import { useMemo, useState } from "react";
import { Menu, X, Search} from "lucide-react";

export default function MapsControls({cctvs=[], onSelectCctv, onToggle3D}) {
    const [isPanelOpen, setIsPanelOpen] = useState(false);
    const [search, setSearch] = useState("");
    const [selectedCCTV, setSelectedCCTV] = useState("");
    const [is3D, setIs3D] = useState(false);

    const filteredCCTVs = useMemo(() => {
        return [...cctvs].sort((a, b) => a.name.localeCompare(b.name)).filter(cctv => cctv.name.toLowerCase().includes(search.toLowerCase()));
}

