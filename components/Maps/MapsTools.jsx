"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Map, ScaleControl, Layer, Source } from "react-map-gl/mapbox";
import mapboxgl from "mapbox-gl";
import { AlertTriangle, Eye, Globe, List, Minus, Plus, Satellite } from "lucide-react";

import { DEFAULT_CENTER, DEFAULT_ZOOM, MAPBOX_TOKEN } from "@/lib/mapbox";
import { cn } from "@/lib/utils";
import { MapInstanceContext } from "@/hooks/useMapInstance";
import { useFilterStore } from "@/store/filters";
import { useAuthStore } from "@/store/auth";
import { useDrillStore } from "@/store/drill";
import { useSidebar } from "@/components/ui/sidebar";
import { petaService } from "@/services/peta.service";
import Toolbar from "@/components/shared/Toolbar";
import { LayerControl } from "@/components/map/LayerControl";
import { Legend } from "@/components/map/Legend";

mapboxgl.accessToken = MAPBOX_TOKEN;

Basemap = "standard" | "satellite";
const MAP_STYLE = "mapbox://styles/mapbox/standard";
const SATELLITE_SOURCE_ID = "satellite-imagery";
const SATELLITE_LAYER_ID = "satellite-imagery-layer";
const SOLO_CENTER = [110.8249932, -7.5754887];

const BASEMAP_OPTIONS = [
  { key: "standard" as Basemap, label: "3D", description: "Peta 3D dengan bangunan & medan", Icon: Globe },
  { key: "satellite" as Basemap, label: "Satelit", description: "Citra satelit + label", Icon: Satellite },
];

const EMPTY_FC: GeoJSON.FeatureCollection = {
  type: "FeatureCollection",
  features: [],
};

const MOVEEND_DEBOUNCE_MS = 300;



// Hitung bounding box gabungan dari 4 layer Rencana.
function unionBbox(meta: PetaMeta): BBox {
  const all = [meta.app.bbox, meta.tiang.bbox, meta.lampu.bbox, meta.kabel.bbox];
  return [
    Math.min(...all.map((b) => b[0])),
    Math.min(...all.map((b) => b[1])),
    Math.max(...all.map((b) => b[2])),
    Math.max(...all.map((b) => b[3])),
  ];
}


  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const collectFC = (fc?: GeoJSON.FeatureCollection<GeoJSON.Point, any> | null) => {
    if (!fc?.features) return;
    for (const f of fc.features) {
      if (f.geometry?.coordinates?.length >= 2) {
        const [lng, lat] = f.geometry.coordinates;
        if (
          typeof lng === "number" &&
          typeof lat === "number" &&
          !isNaN(lng) &&
          !isNaN(lat) &&
          (lng !== 0 || lat !== 0)
        ) {
          lngs.push(lng);
          lats.push(lat);
        }
      }
    }
  };
  collectFC(appFC);
  collectFC(tiangFC);
  collectFC(lampuFC);

  if (lngs.length === 0 || lats.length === 0) return null;

  return [
    Math.min(...lngs),
    Math.min(...lats),
    Math.max(...lngs),
    Math.max(...lats),
  ];
}

function bboxFromMap(map: mapboxgl.Map): BBox {
  const b = map.getBounds();
  if (!b) return [0, 0, 0, 0];
  return [b.getWest(), b.getSouth(), b.getEast(), b.getNorth()];
}

export default function MapContainer({ mapRef: propMapRef }: { mapRef?: RefObject<MapRef | null> }) {
  const fallbackMapRef = useRef<MapRef | null>(null);
  const mapRef = propMapRef || fallbackMapRef;
  const hasFlownToMetaRef = useRef(false);
  const hasFlownToRealisasiMetaRef = useRef(false);

  const [basemap, setBasemap] = useState<Basemap>("standard");
  const [tilted, setTilted] = useState(false);
  const [mapReady, setMapReady] = useState(false);
  const [showListMobile, setShowListMobile] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined" && window.innerWidth >= 768) {
      setShowListMobile(true);
    }
  }, []);

  const tab = useFilterStore((s) => s.rencanaRealisasi);
  const hasAuth = useAuthStore((s) => Boolean(s.accessToken && s.activeRole));
  const rencanaLayers = useActiveLayers("rencana");
  const realisasiLayers = useActiveLayers("realisasi");
  const { state: sidebarState } = useSidebar();
  const selectInduk = useDrillStore((s) => s.selectInduk);
  const selectTitik = useDrillStore((s) => s.selectTitik);

  // ── Tab Transition Animation State (Rencana <-> Realisasi) ─────────────
  const [displayedTab, setDisplayedTab] = useState(tab);
  const [isExiting, setIsExiting] = useState(false);
  const [isEntering, setIsEntering] = useState(false);
  const prevTabRef = useRef(tab);

  useEffect(() => {
    if (prevTabRef.current !== tab) {
      prevTabRef.current = tab;

      if (showListMobile) {
        setIsExiting(true);
        setIsEntering(false);

        const exitTimer = setTimeout(() => {
          setDisplayedTab(tab);
          setIsExiting(false);
          setIsEntering(true);

          const enterTimer = setTimeout(() => {
            setIsEntering(false);
          }, 250);

          return () => clearTimeout(enterTimer);
        }, 200);

        return () => clearTimeout(exitTimer);
      } else {
        setDisplayedTab(tab);
        setIsExiting(false);
        setIsEntering(false);
      }
    }
  }, [tab, showListMobile]);

  // Resize Mapbox canvas saat sidebar collapse/expand.
  useEffect(() => {
    const map = mapRef.current?.getMap();
    if (!map) return;
    const timers = [50, 120, 220].map((delay) =>
      setTimeout(() => map.resize(), delay),
    );
    return () => timers.forEach(clearTimeout);
  }, [sidebarState]);

  // ── Rencana state ──────────────────────────────────────────────────
  const [meta, setMeta] = useState<PetaMeta | null>(null);
  const [appFC, setAppFC] = useState<RencanaAppFC | null>(null);
  const [tiangFC, setTiangFC] = useState<RencanaTiangFC | null>(null);
  const [lampuFC, setLampuFC] = useState<RencanaLampuFC | null>(null);
  const [kabelFC, setKabelFC] = useState<RencanaKabelFC | null>(null);
  const [popup, setPopup] = useState<RencanaFeatureInfo | null>(null);
  const selectedAppId = popup?.layer === "app"
    ? String(popup.properties.id ?? "")
    : null;

  // ── Realisasi state ────────────────────────────────────────────────
  const [realisasiMeta, setRealisasiMeta] = useState<RealisasiMeta | null>(null);
  const [realisasiAppFC, setRealisasiAppFC] = useState<RealisasiAppFC | null>(null);
  const [realisasiTiangFC, setRealisasiTiangFC] = useState<RealisasiTiangFC | null>(null);
  const [realisasiLampuFC, setRealisasiLampuFC] = useState<RealisasiLampuFC | null>(null);
  const [realisasiPopup, setRealisasiPopup] = useState<RealisasiFeatureInfo | null>(null);
  const [realisasiForbidden, setRealisasiForbidden] = useState(false);

  // Fetch meta + 3 layer full saat tab rencana + auth siap.
  useEffect(() => {
    if (tab !== "rencana" || !hasAuth) return;
    const ac = new AbortController();
    const run = async () => {
      try {
        const [m, a, t, k] = await Promise.all([
          petaService.fetchRencanaMeta(ac.signal),
          petaService.fetchRencanaApp({ signal: ac.signal }),
          petaService.fetchRencanaTiang({ signal: ac.signal }),
          petaService.fetchRencanaKabel({ signal: ac.signal }),
        ]);
        if (ac.signal.aborted) return;
        setMeta(m);
        setAppFC(a);
        setTiangFC(t);
        setKabelFC(k);
      } catch (err) {
        if (!ac.signal.aborted) console.error("[peta/rencana] fetch error:", err);
      }
    };
    run();
    return () => ac.abort();
  }, [tab, hasAuth]);

  // Fetch realisasi meta + layers (app/tiang/lampu) saat tab realisasi + auth siap.
  useEffect(() => {
    if (tab !== "realisasi" || !hasAuth) return;
    const ac = new AbortController();
    const run = async () => {
      try {
        setRealisasiForbidden(false);
        const [mRes, aRes, tRes, lRes] = await Promise.allSettled([
          petaService.fetchRealisasiMeta({ signal: ac.signal }),
          petaService.fetchRealisasiApp({ signal: ac.signal }),
          petaService.fetchRealisasiTiang({ signal: ac.signal }),
          petaService.fetchRealisasiLampu({ signal: ac.signal }),
        ]);

        if (ac.signal.aborted) return;

        if (mRes.status === "fulfilled") setRealisasiMeta(mRes.value);
        if (aRes.status === "fulfilled") setRealisasiAppFC(aRes.value);
        if (tRes.status === "fulfilled") setRealisasiTiangFC(tRes.value);
        if (lRes.status === "fulfilled") setRealisasiLampuFC(lRes.value);

        const rejections = [mRes, aRes, tRes, lRes]
          .filter((r) => r.status === "rejected")
          .map((r) => String(r.reason ?? ""));

        if (rejections.some((e) => e.includes("403"))) {
          setRealisasiForbidden(true);
        }
      } catch {
        if (ac.signal.aborted) return;
        console.error("[peta/realisasi] fetch error:", err);
      }
    };
    run();
    return () => ac.abort();
  }, [tab, hasAuth]);

  // Reset fly flag saat perpindahan tab sehingga animasi zoom-to-fit selalu berjalan saat tab dipilih
  const lastTabRef = useRef(tab);
  useEffect(() => {
    if (lastTabRef.current !== tab) {
      hasFlownToRealisasiMetaRef.current = false;
      hasFlownToMetaRef.current = false;
      lastTabRef.current = tab;
    }
  }, [tab]);

  // Auto fitBounds ke union bbox Rencana.
  useEffect(() => {
    if (tab !== "rencana" || !mapReady || !meta || hasFlownToMetaRef.current) return;
    const map = mapRef.current?.getMap();
    if (!map) return;
    const b = unionBbox(meta);
    const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
    map.stop();
    map.fitBounds(
      [
        [b[0], b[1]],
        [b[2], b[3]],
      ],
      {
        padding: { top: 80, bottom: 80, left: 80, right: isMobile ? 80 : 360 },
        maxZoom: 16,
        duration: 1600,
        essential: true,
      },
    );
    hasFlownToMetaRef.current = true;
  }, [tab, mapReady, meta]);

  // Auto fitBounds ke union bbox Realisasi.
  useEffect(() => {
    if (tab !== "realisasi" || !mapReady || hasFlownToRealisasiMetaRef.current) return;
    const map = mapRef.current?.getMap();
    if (!map) return;
    const b = unionRealisasiBbox(realisasiMeta, realisasiAppFC, realisasiTiangFC, realisasiLampuFC);
    if (!b) return;

    const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
    map.stop();
    map.fitBounds(
      [
        [b[0], b[1]],
        [b[2], b[3]],
      ],
      {
        padding: {
          top: 80,
          bottom: 80,
          left: 80,
          right: isMobile ? 80 : 360,
        },
        maxZoom: 16,
        duration: 1600,
        pitch: 0,
        bearing: 0,
        essential: true,
      },
    );
    hasFlownToRealisasiMetaRef.current = true;
  }, [tab, mapReady, realisasiMeta, realisasiAppFC, realisasiTiangFC, realisasiLampuFC]);

  // Lampu Rencana: refetch berdasarkan bbox viewport (debounced moveend).
  useEffect(() => {
    if (tab !== "rencana" || !hasAuth || !mapReady) return;
    const map = mapRef.current?.getMap();
    if (!map) return;
    let timer: ReturnType<typeof setTimeout> | null = null;
    let ac: AbortController | null = null;

    const refetch = () => {
      ac?.abort();
      const localAc = new AbortController();
      ac = localAc;
      const bbox = selectedAppId && meta
        ? meta.lampu.bbox
        : bboxFromMap(map);
      petaService
        .fetchRencanaLampu({ bbox, signal: localAc.signal })
        .then((fc) => {
          if (!localAc.signal.aborted) setLampuFC(fc);
        })
        .catch((err) => {
          if (localAc.signal.aborted) return;
          console.error("[peta/rencana/lampu] fetch error:", err);
        });
    };

    const onMoveEnd = () => {
      if (selectedAppId && meta) return;
      if (timer) clearTimeout(timer);
      timer = setTimeout(refetch, MOVEEND_DEBOUNCE_MS);
    };

    refetch();
    map.on("moveend", onMoveEnd);
    return () => {
      map.off("moveend", onMoveEnd);
      if (timer) clearTimeout(timer);
      ac?.abort();
    };
  }, [tab, hasAuth, mapReady, meta, selectedAppId]);

  // Cursor pointer saat hover di layer Rencana.
  useEffect(() => {
    if (tab !== "rencana" || !mapReady) return;
    const map = mapRef.current?.getMap();
    if (!map) return;
    const pointLayers = (["app", "tiang", "lampu"] as RencanaLayerKey[]).map(
      (k) => `${RENCANA_KEY_TO_LAYER_ID[k]}-layer`,
    );
    const onEnter = () => { map.getCanvas().style.cursor = "pointer"; };
    const onLeave = () => { map.getCanvas().style.cursor = ""; };
    pointLayers.forEach((id) => {
      map.on("mouseenter", id, onEnter);
      map.on("mouseleave", id, onLeave);
    });
    return () => {
      pointLayers.forEach((id) => {
        map.off("mouseenter", id, onEnter);
        map.off("mouseleave", id, onLeave);
      });
      map.getCanvas().style.cursor = "";
    };
  }, [tab, mapReady]);

  // Cursor pointer saat hover di layer Realisasi.
  useEffect(() => {
    if (tab !== "realisasi" || !mapReady) return;
    const map = mapRef.current?.getMap();
    if (!map) return;
    const pointLayers = (["app", "tiang", "lampu"] as RealisasiLayerKey[]).map(
      (k) => `${REALISASI_KEY_TO_LAYER_ID[k]}-layer`,
    );
    const onEnter = () => { map.getCanvas().style.cursor = "pointer"; };
    const onLeave = () => { map.getCanvas().style.cursor = ""; };
    pointLayers.forEach((id) => {
      map.on("mouseenter", id, onEnter);
      map.on("mouseleave", id, onLeave);
    });
    return () => {
      pointLayers.forEach((id) => {
        map.off("mouseenter", id, onEnter);
        map.off("mouseleave", id, onLeave);
      });
      map.getCanvas().style.cursor = "";
    };
  }, [tab, mapReady]);

  // ── Satellite overlay ──────────────────────────────────────────────
  useEffect(() => {
    const map = mapRef.current?.getMap();
    if (!map) return;
    const addSatelliteOverlay = () => {
      if (!map.getSource(SATELLITE_SOURCE_ID)) {
        map.addSource(SATELLITE_SOURCE_ID, {
          type: "raster",
          tiles: [`https://api.mapbox.com/styles/v1/mapbox/satellite-v9/tiles/256/{z}/{x}/{y}?access_token=${MAPBOX_TOKEN}`],
          tileSize: 256,
          maxzoom: 22,
        });
      }
      if (!map.getLayer(SATELLITE_LAYER_ID)) {
        map.addLayer({ id: SATELLITE_LAYER_ID, type: "raster", source: SATELLITE_SOURCE_ID, paint: { "raster-opacity": 1, "raster-fade-duration": 300 } });
      }
    };
    const ensureBelowLayers = () => {
      if (!map.getLayer(SATELLITE_LAYER_ID)) return;
      const allLayerIds = [...RENCANA_LAYER_IDS, ...REALISASI_LAYER_IDS];
      const firstLayer = allLayerIds.find((id) => map.getLayer(id));
      if (firstLayer) map.moveLayer(SATELLITE_LAYER_ID, firstLayer);
    };
    const applyVisibility = () => {
      if (!map.getLayer(SATELLITE_LAYER_ID)) return;
      map.setLayoutProperty(SATELLITE_LAYER_ID, "visibility", basemap === "satellite" ? "visible" : "none");
    };
    const run = () => { addSatelliteOverlay(); applyVisibility(); ensureBelowLayers(); };
    if (map.isStyleLoaded()) run();
    else map.once("style.load", run);
    const onStyleLoad = () => run();
    map.on("style.load", onStyleLoad);
    return () => { map.off("style.load", onStyleLoad); };
  }, [basemap]);

  const onLoad = useCallback(() => {
    const map = mapRef.current?.getMap();
    if (!map) return;
    setMapReady(true);
    map.on("pitchend", () => setTilted(map.getPitch() > 5));
  }, []);

  const onError = useCallback((err: unknown) => { console.error("Mapbox error:", err); }, []);

  // Klik feature Rencana atau Realisasi → popup properties.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleMapClick = useCallback((e: any) => {
    const features = e.features;
    if (!features?.length) {
      setPopup(null);
      setRealisasiPopup(null);
      return;
    }
    const f = features[0];
    const layerId: string = f.layer.id;

    if (tab === "rencana") {
      const key = (["app", "tiang", "lampu", "kabel"] as RencanaLayerKey[]).find(
        (k) => `${RENCANA_KEY_TO_LAYER_ID[k]}-layer` === layerId,
      );
      if (!key) return;
      let coord: [number, number];
      if (f.geometry.type === "Point") {
        coord = f.geometry.coordinates as [number, number];
      } else if (f.geometry.type === "LineString") {
        const coords = f.geometry.coordinates as [number, number][];
        coord = coords[Math.floor(coords.length / 2)];
      } else {
        coord = [e.lngLat.lng, e.lngLat.lat];
      }
      setPopup({ layer: key, coordinate: coord, properties: f.properties ?? {} });
      const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
      mapRef.current?.easeTo({
        center: coord,
        padding: { right: isMobile ? 0 : 320, top: 0, bottom: 0, left: 0 },
        duration: 600,
      });
    } else if (tab === "realisasi") {
      const key = (["app", "tiang", "lampu"] as RealisasiLayerKey[]).find(
        (k) => `${REALISASI_KEY_TO_LAYER_ID[k]}-layer` === layerId,
      );
      if (!key) return;
      const coord = f.geometry.coordinates as [number, number];
      setRealisasiPopup({ layer: key, coordinate: coord, properties: f.properties ?? {} });
      const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
      mapRef.current?.easeTo({
        center: coord,
        padding: { right: isMobile ? 0 : 320, top: 0, bottom: 0, left: 0 },
        duration: 600,
      });
    }
  }, [tab, mapRef]);

  // Fitbounds tombol "mata": kembali ke union bbox meta Rencana / Realisasi atau Solo.
  const fitToData = useCallback(() => {
    const map = mapRef.current?.getMap();
    if (!map) return;
    setTilted(false);
    const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
    const rightPadding = isMobile ? 80 : 360;

    if (tab === "rencana" && meta) {
      const b = unionBbox(meta);
      map.fitBounds(
        [[b[0], b[1]], [b[2], b[3]]],
        {
          padding: { top: 80, bottom: 80, left: 80, right: rightPadding },
          maxZoom: 16,
          duration: 1500,
          pitch: 0,
          bearing: 0,
          essential: true,
        },
      );
    } else if (tab === "realisasi") {
      const b = unionRealisasiBbox(realisasiMeta, realisasiAppFC, realisasiTiangFC, realisasiLampuFC);
      if (b) {
        map.fitBounds(
          [[b[0], b[1]], [b[2], b[3]]],
          {
            padding: { top: 80, bottom: 80, left: 80, right: rightPadding },
            maxZoom: 15,
            duration: 1500,
            pitch: 0,
            bearing: 0,
            essential: true,
          },
        );
      } else {
        map.flyTo({ center: SOLO_CENTER, zoom: 11, pitch: 0, bearing: 0, duration: 1500, essential: true });
      }
    } else {
      map.flyTo({ center: SOLO_CENTER, zoom: 11, pitch: 0, bearing: 0, duration: 1500, essential: true });
    }
  }, [tab, meta, realisasiMeta, realisasiAppFC, realisasiTiangFC, realisasiLampuFC]);

  const toggle3D = useCallback(() => {
    const map = mapRef.current?.getMap();
    if (!map) return;
    const next = map.getPitch() <= 5;
    map.easeTo({ pitch: next ? 60 : 0, duration: 1000, essential: true });
    setTilted(next);
  }, []);

  const layerConfigByKey = useMemo(() => {
    const map: Record<RencanaLayerKey, { visible: boolean; opacity: number }> = {
      app: { visible: true, opacity: 1 },
      tiang: { visible: true, opacity: 1 },
      lampu: { visible: true, opacity: 1 },
      kabel: { visible: true, opacity: 1 },
    };
    rencanaLayers.forEach((l) => {
      const key = (Object.keys(RENCANA_KEY_TO_LAYER_ID) as RencanaLayerKey[]).find(
        (k) => RENCANA_KEY_TO_LAYER_ID[k] === l.id,
      );
      if (key) map[key] = { visible: l.visible, opacity: l.opacity };
    });
    return map;
  }, [rencanaLayers]);

  const realisasiLayerConfigByKey = useMemo(() => {
    const map: Record<RealisasiLayerKey, { visible: boolean; opacity: number }> = {
      app: { visible: true, opacity: 1 },
      tiang: { visible: true, opacity: 1 },
      lampu: { visible: true, opacity: 1 },
    };
    realisasiLayers.forEach((l) => {
      const key = (Object.keys(REALISASI_KEY_TO_LAYER_ID) as RealisasiLayerKey[]).find(
        (k) => REALISASI_KEY_TO_LAYER_ID[k] === l.id,
      );
      if (key) map[key] = { visible: l.visible, opacity: l.opacity };
    });
    return map;
  }, [realisasiLayers]);

  const getDynamicOpacity = useCallback(
    (key: RencanaLayerKey) => {
      const baseOpacity = layerConfigByKey[key].opacity;
      if (!popup) return baseOpacity;

      const activeAppName = (popup.properties.nama_app as string) || "";
      if (!activeAppName) {
        return [
          "case",
          ["==", ["get", "id"], popup.properties.id || ""],
          baseOpacity,
          baseOpacity * 0.5,
        ] as any;
      }

      const matchCondition = key === "lampu"
        ? ["any", ["==", ["get", "nama_app"], activeAppName], ["==", ["get", "group_app"], activeAppName]]
        : ["==", ["get", "nama_app"], activeAppName];

      return [
        "case",
        matchCondition,
        baseOpacity,
        baseOpacity * 0.5,
      ] as any;
    },
    [popup, layerConfigByKey],
  );

  const getDynamicColor = useCallback(
    (key: RencanaLayerKey) => {
      const baseColor = RENCANA_LAYER_COLORS[key];
      if (!popup) return baseColor;

      const activeAppName = (popup.properties.nama_app as string) || "";
      if (!activeAppName) {
        return [
          "case",
          ["==", ["get", "id"], popup.properties.id || ""],
          baseColor,
          "#9ca3af",
        ] as any;
      }

      const matchCondition = key === "lampu"
        ? ["any", ["==", ["get", "nama_app"], activeAppName], ["==", ["get", "group_app"], activeAppName]]
        : ["==", ["get", "nama_app"], activeAppName];

      return [
        "case",
        matchCondition,
        baseColor,
        "#9ca3af",
      ] as any;
    },
    [popup],
  );

  return (
    <MapInstanceContext.Provider value={mapRef}>
      <Map
        ref={mapRef}
        mapStyle={MAP_STYLE}
        initialViewState={{ longitude: DEFAULT_CENTER[0], latitude: DEFAULT_CENTER[1], zoom: DEFAULT_ZOOM, pitch: 0, bearing: 0 }}
        maxPitch={85}
        antialias
        style={{ width: "100%", height: "100%" }}
        onLoad={onLoad}
        onError={onError}
        interactiveLayerIds={tab === "rencana" ? RENCANA_LAYER_IDS : tab === "realisasi" ? REALISASI_LAYER_IDS : []}
        onClick={handleMapClick}
      >
        <ScaleControl />

        {/* Layer Rencana */}
        {tab === "rencana" && (
          <>
            <Source id="rencana-kabel" type="geojson" data={kabelFC ?? EMPTY_FC}>
              <Layer
                id={`${RENCANA_KEY_TO_LAYER_ID.kabel}-layer`}
                type="line"
                source="rencana-kabel"
                layout={{
                  visibility: layerConfigByKey.kabel.visible ? "visible" : "none",
                  "line-cap": "round",
                  "line-join": "round",
                }}
                paint={{
                  "line-color": getDynamicColor("kabel"),
                  "line-opacity": getDynamicOpacity("kabel"),
                  "line-width": ["interpolate", ["linear"], ["zoom"], 10, 0.5, 14, 1.5, 18, 3],
                }}
              />
            </Source>

            <Source id="rencana-app" type="geojson" data={appFC ?? EMPTY_FC}>
              <Layer
                id={`${RENCANA_KEY_TO_LAYER_ID.app}-layer`}
                type="circle"
                source="rencana-app"
                layout={{ visibility: layerConfigByKey.app.visible ? "visible" : "none" }}
                paint={{
                  "circle-radius": ["interpolate", ["linear"], ["zoom"], 8, 4, 14, 6, 18, 10],
                  "circle-color": getDynamicColor("app"),
                  "circle-opacity": getDynamicOpacity("app"),
                  "circle-stroke-width": 0,
                }}
              />
            </Source>

            <Source id="rencana-tiang" type="geojson" data={tiangFC ?? EMPTY_FC}>
              <Layer
                id={`${RENCANA_KEY_TO_LAYER_ID.tiang}-layer`}
                type="circle"
                source="rencana-tiang"
                minzoom={12}
                layout={{ visibility: layerConfigByKey.tiang.visible ? "visible" : "none" }}
                paint={{
                  "circle-radius": ["interpolate", ["linear"], ["zoom"], 12, 2.5, 16, 5, 20, 8],
                  "circle-color": getDynamicColor("tiang"),
                  "circle-opacity": getDynamicOpacity("tiang"),
                  "circle-stroke-width": 0,
                }}
              />
            </Source>

            <Source id="rencana-lampu" type="geojson" data={lampuFC ?? EMPTY_FC}>
              <Layer
                id={`${RENCANA_KEY_TO_LAYER_ID.lampu}-layer`}
                type="circle"
                source="rencana-lampu"
                minzoom={13}
                layout={{ visibility: layerConfigByKey.lampu.visible ? "visible" : "none" }}
                paint={{
                  "circle-radius": ["interpolate", ["linear"], ["zoom"], 13, 2.5, 16, 4.5, 20, 7],
                  "circle-color": getDynamicColor("lampu"),
                  "circle-opacity": getDynamicOpacity("lampu"),
                  "circle-stroke-width": 0,
                }}
              />
            </Source>
          </>
        )}

        {/* Layer Realisasi */}
        {tab === "realisasi" && (
          <>
            <Source id="realisasi-app" type="geojson" data={realisasiAppFC ?? EMPTY_FC}>
              <Layer
                id={`${REALISASI_KEY_TO_LAYER_ID.app}-layer`}
                type="circle"
                source="realisasi-app"
                layout={{ visibility: realisasiLayerConfigByKey.app.visible ? "visible" : "none" }}
                paint={{
                  "circle-radius": ["interpolate", ["linear"], ["zoom"], 8, 4, 14, 6.5, 18, 11],
                  "circle-color": REALISASI_LAYER_COLORS.app,
                  "circle-opacity": realisasiLayerConfigByKey.app.opacity,
                  "circle-stroke-width": 1.5,
                  "circle-stroke-color": "#ffffff",
                }}
              />
            </Source>

            <Source id="realisasi-tiang" type="geojson" data={realisasiTiangFC ?? EMPTY_FC}>
              <Layer
                id={`${REALISASI_KEY_TO_LAYER_ID.tiang}-layer`}
                type="circle"
                source="realisasi-tiang"
                layout={{ visibility: realisasiLayerConfigByKey.tiang.visible ? "visible" : "none" }}
                paint={{
                  "circle-radius": ["interpolate", ["linear"], ["zoom"], 8, 2.5, 14, 5, 20, 8.5],
                  "circle-color": REALISASI_LAYER_COLORS.tiang,
                  "circle-opacity": realisasiLayerConfigByKey.tiang.opacity,
                  "circle-stroke-width": 0.5,
                  "circle-stroke-color": "#ffffff",
                }}
              />
            </Source>

            <Source id="realisasi-lampu" type="geojson" data={realisasiLampuFC ?? EMPTY_FC}>
              <Layer
                id={`${REALISASI_KEY_TO_LAYER_ID.lampu}-layer`}
                type="circle"
                source="realisasi-lampu"
                layout={{ visibility: realisasiLayerConfigByKey.lampu.visible ? "visible" : "none" }}
                paint={{
                  "circle-radius": ["interpolate", ["linear"], ["zoom"], 8, 2, 14, 4.5, 20, 7.5],
                  "circle-color": REALISASI_LAYER_COLORS.lampu,
                  "circle-opacity": realisasiLayerConfigByKey.lampu.opacity,
                  "circle-stroke-width": 0.5,
                  "circle-stroke-color": "#ffffff",
                }}
              />
            </Source>
          </>
        )}

        {/* Popup feature Rencana */}
        {tab === "rencana" && popup && (
          <RencanaFeaturePopup
            key={`${popup.coordinate[0]},${popup.coordinate[1]}`}
            feature={popup}
            onClose={() => setPopup(null)}
          />
        )}

        {/* Popup feature Realisasi */}
        {tab === "realisasi" && realisasiPopup && (
          <RealisasiFeaturePopup
            key={`${realisasiPopup.coordinate[0]},${realisasiPopup.coordinate[1]}`}
            feature={realisasiPopup}
            onClose={() => setRealisasiPopup(null)}
          />
        )}

        {/* Banner 403 Forbidden Peta Realisasi */}
        {tab === "realisasi" && realisasiForbidden && (
          <div className="pointer-events-none absolute inset-x-4 top-16 z-30 flex justify-center md:top-4">
            <div className="pointer-events-auto flex items-center gap-3 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 shadow-lg backdrop-blur-md text-amber-900 dark:text-amber-200">
              <AlertTriangle className="size-5 shrink-0 text-amber-600 dark:text-amber-400" />
              <div>
                <p className="text-xs font-semibold">Akses Peta Realisasi Dibatasi</p>
                <p className="text-[11px] opacity-90">Peta realisasi khusus untuk role PM (Project Manager) pada project terdaftar.</p>
              </div>
            </div>
          </div>
        )}

        {/* Toolbar (top-left) */}
        <Toolbar />

        {/* Legend (bottom-left) */}
        <Legend />

        {/* Custom controls (bottom-right, di samping AppList) */}
        <div className={cn(
          "absolute bottom-6 z-50 flex flex-col gap-3 transition-all duration-300 ease-out",
          showListMobile 
            ? "right-4 md:right-[22rem]" 
            : "right-4 md:right-4"
        )}>
          <button
            onClick={() => setShowListMobile(!showListMobile)}
            className={cn(
              "flex h-11 w-11 items-center justify-center rounded-xl border shadow-lg backdrop-blur-sm transition-colors cursor-pointer",
              showListMobile
                ? "border-primary bg-primary text-primary-foreground md:hidden"
                : "border-gray-200 bg-white/95 text-gray-900 hover:bg-gray-100",
            )}
            aria-label="Tampilkan Daftar APP"
            aria-pressed={showListMobile}
            title="Tampilkan Daftar APP"
          >
            <List className="size-5" />
          </button>
          <LayerControl />
          <button
            onClick={toggle3D}
            className={cn(
              "flex h-11 w-11 items-center justify-center rounded-xl border shadow-lg backdrop-blur-sm transition-colors",
              tilted
                ? "border-primary bg-primary text-primary-foreground"
                : "border-gray-200 bg-white/95 text-gray-900 hover:bg-gray-100",
            )}
            aria-label="Miringkan peta 3D"
            aria-pressed={tilted}
          >
            <span className="text-sm font-bold">3D</span>
          </button>
          <button
            onClick={fitToData}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-gray-200 bg-white/95 shadow-lg backdrop-blur-sm text-gray-700 transition-colors hover:bg-gray-100"
            aria-label="Tampilkan semua data"
          >
            <Eye className="size-5" />
          </button>
          <div className="flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white/95 shadow-lg backdrop-blur-sm">
            <button onClick={() => mapRef.current?.zoomIn()} className="flex h-11 w-11 items-center justify-center text-gray-700 transition-colors hover:bg-gray-100" aria-label="Zoom in"><Plus className="size-5" /></button>
            <div className="h-px bg-gray-200" />
            <button onClick={() => mapRef.current?.zoomOut()} className="flex h-11 w-11 items-center justify-center text-gray-700 transition-colors hover:bg-gray-100" aria-label="Zoom out"><Minus className="size-5" /></button>
          </div>
          <div className="relative flex flex-col rounded-xl border border-gray-200 bg-white/95 shadow-lg backdrop-blur-sm">
            {BASEMAP_OPTIONS.map(({ key, label, description, Icon }) => {
              const isActive = key === basemap;
              return (
                <div key={key} className="group relative">
                  <button onClick={() => setBasemap(key)} className={`flex h-11 w-11 items-center justify-center rounded-xl transition-colors ${isActive ? "bg-primary text-primary-foreground" : "text-gray-900 hover:bg-gray-100"}`} aria-label={label} aria-pressed={isActive}>
                    <Icon className="size-5" />
                  </button>
                  <div className="pointer-events-none absolute right-full top-1/2 -translate-y-1/2 mr-2 flex h-11 items-center overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg whitespace-nowrap transition-all duration-300 ease-out opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 z-10">
                    <div className="flex items-center gap-2 pl-3 pr-4">
                      <Icon className={`size-4 ${isActive ? "text-primary" : "text-gray-700"}`} />
                      <div className="flex flex-col">
                        <span className="text-sm font-medium text-gray-900 leading-tight">{label}</span>
                        <span className="text-[10px] text-gray-500 leading-tight">{description}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Map>
      {displayedTab === "rencana" ? (
        <AppListRencana
          data={appFC}
          selectedId={(popup?.properties?.id as string) || null}
          onSelectApp={(feature) => {
            if (!feature) {
              setPopup(null);
            } else {
              setPopup({
                layer: "app",
                coordinate: feature.geometry.coordinates as [number, number],
                properties: feature.properties as any,
              });
            }
          }}
          showMobile={showListMobile}
          onCloseMobile={() => setShowListMobile(false)}
          isExiting={isExiting}
          isEntering={isEntering}
        />
      ) : (
        <AppListRealisasi
          data={realisasiAppFC}
          selectedId={(realisasiPopup?.properties?.id as string) || null}
          onSelectApp={(feature) => {
            if (!feature) {
              setRealisasiPopup(null);
            } else {
              setRealisasiPopup({
                layer: "app",
                coordinate: feature.geometry.coordinates as [number, number],
                properties: feature.properties as any,
              });
            }
          }}
          showMobile={showListMobile}
          onCloseMobile={() => setShowListMobile(false)}
          isExiting={isExiting}
          isEntering={isEntering}
        />
      )}
    </MapInstanceContext.Provider>
  );
}