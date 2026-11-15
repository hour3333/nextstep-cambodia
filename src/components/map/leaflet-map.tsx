"use client";

import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useEffect, useMemo, useState } from "react";
import { MapContainer, Marker, Popup, TileLayer, useMap, useMapEvents } from "react-leaflet";

export interface MapMarker {
  id: string;
  lat: number;
  lng: number;
  /** Short text inside the pin (e.g. abbreviation). */
  label?: string;
  variant: "public" | "private" | "point";
  title: string;
  popup?: React.ReactNode;
}

export interface LatLng {
  lat: number;
  lng: number;
}

const CAMBODIA_CENTER: [number, number] = [12.5657, 104.991];
/** Markers closer than this many screen pixels are grouped. */
const CLUSTER_RADIUS = 46;

const esc = (s: string) => s.replace(/[<>&"]/g, "");

/** Label-style pin: a rounded tag with a pointer, anchored at its tip. */
function pinIcon(m: MapMarker, active: boolean) {
  if (m.variant === "point") {
    return L.divIcon({
      className: "",
      html: `<div class="ns-dot${active ? " ns-dot--active" : ""}"></div>`,
      iconSize: [16, 16],
      iconAnchor: [8, 8],
      popupAnchor: [0, -8],
    });
  }
  const label = m.label ? esc(m.label.slice(0, 6)) : "";
  return L.divIcon({
    className: "",
    // Zero-size anchor; the pin positions itself above the point with CSS.
    html: `<div class="ns-pin ns-pin--${m.variant}${active ? " ns-pin--active" : ""}${label ? "" : " ns-pin--empty"}"><span>${label}</span></div>`,
    iconSize: [0, 0],
    iconAnchor: [0, 0],
    popupAnchor: [0, -34],
  });
}

function clusterIcon(count: number, mix: "public" | "private" | "mixed") {
  const size = count < 5 ? 38 : count < 15 ? 44 : 52;
  return L.divIcon({
    className: "",
    html: `<div class="ns-cluster ns-cluster--${mix}" style="width:${size}px;height:${size}px"><span>${count}</span></div>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
  });
}

const userIcon = L.divIcon({
  className: "",
  html: `<div class="ns-user"><span></span></div>`,
  iconSize: [20, 20],
  iconAnchor: [10, 10],
});

/** Keeps the view in sync with markers / focus without remounting the map. */
function ViewController({ markers, focus }: { markers: MapMarker[]; focus?: { lat: number; lng: number; zoom: number } | null }) {
  const map = useMap();
  useEffect(() => {
    if (focus) {
      map.flyTo([focus.lat, focus.lng], focus.zoom, { duration: 0.6 });
      return;
    }
    if (markers.length === 1) map.setView([markers[0].lat, markers[0].lng], 15);
    else if (markers.length > 1) map.fitBounds(L.latLngBounds(markers.map((m) => [m.lat, m.lng])), { padding: [48, 48], maxZoom: 14 });
    else map.setView(CAMBODIA_CENTER, 7);
  }, [map, markers, focus]);
  return null;
}

type Group = { key: string; members: MapMarker[]; lat: number; lng: number };

/** Greedy screen-space clustering, recomputed on zoom. The active marker is never hidden in a group. */
function useClusters(markers: MapMarker[], enabled: boolean, activeId?: string | null) {
  const map = useMap();
  const [zoom, setZoom] = useState(() => map.getZoom());
  useMapEvents({ zoomend: () => setZoom(map.getZoom()) });
  return useMemo<Group[]>(() => {
    if (!enabled) return markers.map((m) => ({ key: m.id, members: [m], lat: m.lat, lng: m.lng }));
    const groups: (Group & { x: number; y: number })[] = [];
    for (const m of markers) {
      const p = map.project([m.lat, m.lng], zoom);
      const solo = m.id === activeId || m.variant === "point";
      const g = solo ? undefined : groups.find((g) => g.members[0].id !== activeId && Math.hypot(g.x - p.x, g.y - p.y) < CLUSTER_RADIUS);
      if (g) {
        g.members.push(m);
      } else {
        groups.push({ key: m.id, members: [m], lat: m.lat, lng: m.lng, x: p.x, y: p.y });
      }
    }
    return groups.map((g) => {
      if (g.members.length === 1) return g;
      const lat = g.members.reduce((s, m) => s + m.lat, 0) / g.members.length;
      const lng = g.members.reduce((s, m) => s + m.lng, 0) / g.members.length;
      return { ...g, key: `c:${g.members.map((m) => m.id).join("|")}`, lat, lng };
    });
  }, [map, markers, enabled, activeId, zoom]);
}

function Markers({
  markers,
  activeId,
  onSelect,
  cluster,
  clusterTitle,
}: {
  markers: MapMarker[];
  activeId?: string | null;
  onSelect?: (id: string) => void;
  cluster: boolean;
  clusterTitle?: (count: number) => string;
}) {
  const map = useMap();
  const groups = useClusters(markers, cluster, activeId);
  return (
    <>
      {groups.map((g) => {
        if (g.members.length === 1) {
          const m = g.members[0];
          const active = m.id === activeId;
          return (
            <Marker
              key={g.key}
              position={[m.lat, m.lng]}
              icon={pinIcon(m, active)}
              title={m.title}
              alt={m.title}
              keyboard
              zIndexOffset={active ? 1000 : 0}
              eventHandlers={{ click: () => onSelect?.(m.id) }}
            >
              {m.popup && <Popup>{m.popup}</Popup>}
            </Marker>
          );
        }
        const kinds = new Set(g.members.map((m) => m.variant));
        const mix = kinds.size > 1 ? "mixed" : kinds.has("private") ? "private" : "public";
        const title = clusterTitle ? clusterTitle(g.members.length) : String(g.members.length);
        return (
          <Marker
            key={g.key}
            position={[g.lat, g.lng]}
            icon={clusterIcon(g.members.length, mix)}
            title={title}
            alt={title}
            keyboard
            zIndexOffset={500}
            eventHandlers={{
              click: () => {
                const bounds = L.latLngBounds(g.members.map((m) => [m.lat, m.lng]));
                const target = map.getBoundsZoom(bounds, false, L.point(80, 80));
                // Points that share a spot: zoom in a lot so they separate.
                if (target <= map.getZoom()) map.flyTo(bounds.getCenter(), Math.min(map.getZoom() + 3, 18), { duration: 0.5 });
                else map.flyToBounds(bounds, { padding: [80, 80], duration: 0.5, maxZoom: 17 });
              },
            }}
          />
        );
      })}
    </>
  );
}

export default function LeafletMap({
  markers,
  activeId,
  onSelect,
  focus,
  className,
  ariaLabel,
  cluster = false,
  clusterTitle,
  userPos,
  userTitle,
}: {
  markers: MapMarker[];
  activeId?: string | null;
  onSelect?: (id: string) => void;
  focus?: { lat: number; lng: number; zoom: number } | null;
  className?: string;
  ariaLabel: string;
  /** Group nearby markers into numbered bubbles. */
  cluster?: boolean;
  clusterTitle?: (count: number) => string;
  /** The visitor's location (never sent anywhere). */
  userPos?: LatLng | null;
  userTitle?: string;
}) {
  return (
    <div className={className} role="region" aria-label={ariaLabel}>
      <MapContainer center={CAMBODIA_CENTER} zoom={7} scrollWheelZoom className="ns-map h-full w-full rounded-[inherit]">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          maxZoom={19}
        />
        <ViewController markers={markers} focus={focus} />
        <Markers markers={markers} activeId={activeId} onSelect={onSelect} cluster={cluster} clusterTitle={clusterTitle} />
        {userPos && <Marker position={[userPos.lat, userPos.lng]} icon={userIcon} title={userTitle} alt={userTitle} zIndexOffset={2000} />}
      </MapContainer>
    </div>
  );
}
