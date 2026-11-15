"use client";

import { useMemo, useState } from "react";
import { ExternalLink, MapPin, Navigation } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import type { Campus, CampusPoint } from "@/lib/data/types";
import { Badge } from "@/components/ui/badge";
import { Notice } from "@/components/ui/section";
import { buttonClasses } from "@/components/ui/button";
import { cn, localized } from "@/lib/utils";
import { DynamicLeafletMap } from "./dynamic-map";
import type { MapMarker } from "./leaflet-map";

const directionsUrl = (lat: number, lng: number) =>
  `https://www.openstreetmap.org/directions?to=${lat}%2C${lng}#map=16/${lat}/${lng}`;
const googleDirectionsUrl = (lat: number, lng: number) =>
  `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;

/**
 * Per-university map: every campus/branch plus verified layout points
 * (entrances, buildings, libraries, landmarks, transport). Unverified points
 * are filtered out server-side and never reach this component.
 */
export function CampusMap({
  campuses,
  universityName,
  type,
}: {
  campuses: (Campus & { points: CampusPoint[] })[];
  universityName: string;
  type: "public" | "private";
}) {
  const { t, locale } = useI18n();
  const [activeCampus, setActiveCampus] = useState(campuses[0]?.id ?? null);
  const current = campuses.find((c) => c.id === activeCampus) ?? campuses[0];

  const mapped = campuses.filter((c): c is typeof c & { lat: number; lng: number } => c.lat != null && c.lng != null);
  const markers: MapMarker[] = useMemo(() => {
    const campusMarkers = mapped.map((c) => ({
      id: c.id,
      lat: c.lat,
      lng: c.lng,
      variant: type,
      label: c.is_main ? "★" : undefined,
      title: `${universityName} — ${localized(c, "name", locale)}`,
      popup: (
        <div className="max-w-60">
          <p className="text-sm font-semibold">{localized(c, "name", locale)}</p>
          <p className="mt-1 text-xs text-ink-muted">{localized(c, "address", locale) ?? t.common.notAvailable}</p>
          <a href={directionsUrl(c.lat, c.lng)} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-xs font-medium text-accent hover:underline">
            {t.common.directions} →
          </a>
        </div>
      ),
    }));
    const pointMarkers = (current?.points ?? []).map((p) => ({
      id: p.id,
      lat: p.lat,
      lng: p.lng,
      variant: "point" as const,
      title: `${t.university.pointKinds[p.kind]}: ${localized(p, "name", locale)}`,
      popup: (
        <div>
          <p className="text-xs text-ink-subtle">{t.university.pointKinds[p.kind]}</p>
          <p className="text-sm font-medium">{localized(p, "name", locale)}</p>
        </div>
      ),
    }));
    return [...campusMarkers, ...pointMarkers];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [campuses, current, type, universityName, locale, t]);

  if (!current) {
    return <Notice tone="warning">{t.map.noLocation}</Notice>;
  }

  const layoutPoints = current.points.filter((p) => !["landmark", "transport"].includes(p.kind));
  const nearbyPoints = current.points.filter((p) => ["landmark", "transport"].includes(p.kind));

  return (
    <div className="space-y-4">
      {mapped.length > 0 ? (
        <DynamicLeafletMap
          markers={markers}
          activeId={current.id}
          onSelect={(id) => campuses.some((c) => c.id === id) && setActiveCampus(id)}
          focus={current.lat != null && current.lng != null ? { lat: current.lat, lng: current.lng, zoom: current.points.length ? 17 : 15 } : null}
          className="h-80 overflow-hidden rounded-[var(--radius-card)] border border-line sm:h-[28rem]"
          ariaLabel={`${t.university.campusMap}: ${universityName}`}
        />
      ) : (
        <Notice>{t.map.noLocation}</Notice>
      )}
      {current.lat == null && mapped.length > 0 && <Notice>{t.university.campusNotMapped}</Notice>}
      {mapped.some((c) => c.coordinate_accuracy === "approximate") && <Notice tone="warning">{t.trust.approxNotice}</Notice>}

      <div className="grid gap-4 md:grid-cols-2">
        <section className="card p-5">
          <h3 className="font-semibold">{t.university.campuses}</h3>
          <ul className="mt-3 space-y-2">
            {campuses.map((c) => (
              <li key={c.id}>
                <button
                  type="button"
                  onClick={() => setActiveCampus(c.id)}
                  aria-current={c.id === current.id}
                  className={cn(
                    "w-full rounded-2xl border px-3.5 py-3 text-left transition-colors",
                    c.id === current.id ? "border-accent bg-accent-soft" : "border-line hover:bg-surface-muted",
                  )}
                >
                  <span className="flex items-center gap-2 text-sm font-medium">
                    <MapPin className="size-4 text-accent" aria-hidden />
                    {localized(c, "name", locale)}
                    {c.is_main && <Badge tone="accent">{t.university.mainCampus}</Badge>}
                  </span>
                  <span className="mt-1 block text-xs text-ink-muted">{localized(c, "address", locale) ?? t.common.notAvailable}</span>
                </button>
              </li>
            ))}
          </ul>
          {current.lat != null && current.lng != null && (
          <div className="mt-4 flex flex-wrap gap-2">
            <a href={directionsUrl(current.lat, current.lng)} target="_blank" rel="noopener noreferrer" className={buttonClasses("primary", "sm")}>
              <Navigation className="size-4" aria-hidden /> {t.common.directions} (OpenStreetMap)
            </a>
            <a href={googleDirectionsUrl(current.lat, current.lng)} target="_blank" rel="noopener noreferrer" className={buttonClasses("secondary", "sm")}>
              Google Maps <ExternalLink className="size-3.5" aria-hidden />
            </a>
          </div>
          )}
        </section>

        <section className="card p-5">
          <h3 className="font-semibold">{t.university.layoutTitle}</h3>
          {layoutPoints.length ? (
            <ul className="mt-3 space-y-1.5 text-sm">
              {layoutPoints.map((p) => (
                <li key={p.id} className="flex justify-between gap-2">
                  <span>{localized(p, "name", locale)}</span>
                  <span className="text-ink-subtle">{t.university.pointKinds[p.kind]}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-sm text-ink-muted">{t.university.noLayout}</p>
          )}
          <h3 className="mt-5 font-semibold">{t.university.nearby}</h3>
          {nearbyPoints.length ? (
            <ul className="mt-3 space-y-1.5 text-sm">
              {nearbyPoints.map((p) => (
                <li key={p.id} className="flex justify-between gap-2">
                  <span>{localized(p, "name", locale)}</span>
                  <span className="text-ink-subtle">{t.university.pointKinds[p.kind]}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-sm text-ink-muted">{t.university.noNearby}</p>
          )}
        </section>
      </div>
    </div>
  );
}
