"use client";

import Link from "next/link";
import { distanceKm } from "@/lib/geo";
import { useMemo, useRef, useState } from "react";
import { ArrowRight, ChevronDown, LocateFixed, Loader2, MapPin, MapPinOff, Navigation, Search, X } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { fmt } from "@/lib/i18n/config";
import { Badge } from "@/components/ui/badge";
import { Notice } from "@/components/ui/section";
import { buttonClasses } from "@/components/ui/button";
import { UniversityMonogram } from "@/components/university/monogram";
import { cn } from "@/lib/utils";
import { DynamicLeafletMap } from "./dynamic-map";
import type { LatLng, MapMarker } from "./leaflet-map";

export interface MapUniversity {
  /** Campus id (one marker per mapped campus). */
  id: string;
  universityId: string;
  slug: string;
  name: string;
  /** Shown for branch campuses; null for single-campus universities. */
  campusName: string | null;
  abbreviation: string | null;
  logoUrl: string | null;
  type: "public" | "private";
  provinceSlug: string | null;
  provinceName: string | null;
  address: string | null;
  lat: number;
  lng: number;
  approximate: boolean;
}

export interface MapProvince {
  slug: string;
  name: string;
  lat: number;
  lng: number;
}

/** Great-circle distance in km. */
const googleDirections = (u: LatLng) => `https://www.google.com/maps/dir/?api=1&destination=${u.lat},${u.lng}`;

export function UniversityMapExplorer({
  items,
  provinces,
  initialProvince,
  compact,
  totalUniversities,
}: {
  items: MapUniversity[];
  provinces: MapProvince[];
  initialProvince?: string;
  /** Homepage preview: map + province chips only. */
  compact?: boolean;
  /** All universities in the directory, to say how many are not mapped. */
  totalUniversities?: number;
}) {
  const { t } = useI18n();
  const [q, setQ] = useState("");
  const [province, setProvince] = useState(initialProvince ?? "");
  const [type, setType] = useState<"" | "public" | "private">("");
  const [activeId, setActiveId] = useState<string | null>(null);
  const [userPos, setUserPos] = useState<LatLng | null>(null);
  const [geo, setGeo] = useState<"idle" | "locating" | "error">("idle");
  const mapRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const list = items.filter(
      (u) =>
        (!province || u.provinceSlug === province) &&
        (!type || u.type === type) &&
        (!needle || `${u.name} ${u.campusName ?? ""} ${u.abbreviation ?? ""} ${u.provinceName ?? ""}`.toLowerCase().includes(needle)),
    );
    if (!userPos) return list.map((u) => ({ ...u, km: null as number | null }));
    return list.map((u) => ({ ...u, km: distanceKm(userPos, u) })).sort((a, b) => a.km! - b.km!);
  }, [items, q, province, type, userPos]);

  const markers: MapMarker[] = useMemo(
    () =>
      filtered.map((u) => ({
        id: u.id,
        lat: u.lat,
        lng: u.lng,
        label: u.abbreviation ?? undefined,
        variant: u.type,
        title: u.campusName ? `${u.name} — ${u.campusName}` : u.name,
        // The full explorer shows a preview card instead of a Leaflet popup.
        popup: compact ? (
          <div className="min-w-48 max-w-64">
            <p className="text-sm font-semibold leading-snug text-ink">{u.name}</p>
            {u.campusName && <p className="text-xs font-medium text-accent">{u.campusName}</p>}
            <p className="mt-1 text-xs text-ink-muted">{u.address ?? u.provinceName}</p>
            <Link href={`/universities/${u.slug}`} className="mt-2 inline-block text-xs font-semibold text-accent hover:underline">
              {t.common.openProfile} →
            </Link>
          </div>
        ) : undefined,
      })),
    [filtered, t, compact],
  );

  const provinceCounts = useMemo(() => {
    const c = new Map<string, number>();
    items.forEach((u) => u.provinceSlug && c.set(u.provinceSlug, (c.get(u.provinceSlug) ?? 0) + 1));
    return c;
  }, [items]);
  const typeCounts = useMemo(
    () => ({ public: items.filter((u) => u.type === "public").length, private: items.filter((u) => u.type === "private").length }),
    [items],
  );
  const provincesWithUnis = provinces.filter((p) => provinceCounts.has(p.slug)).sort((a, b) => (provinceCounts.get(b.slug) ?? 0) - (provinceCounts.get(a.slug) ?? 0));
  const focusProvince = province ? provinces.find((p) => p.slug === province) : null;
  const active = activeId ? filtered.find((u) => u.id === activeId) ?? null : null;
  const focus = active
    ? { lat: active.lat, lng: active.lng, zoom: 15 }
    : focusProvince && filtered.length === 0
      ? { lat: focusProvince.lat, lng: focusProvince.lng, zoom: 10 }
      : null;
  const mappedUniversities = new Set(items.map((u) => u.universityId)).size;
  const notMapped = totalUniversities != null ? Math.max(0, totalUniversities - mappedUniversities) : 0;
  const clusterTitle = (count: number) => fmt(t.map.clusterTitle, { count });
  const km = (n: number) => fmt(t.map.kmAway, { km: n < 10 ? n.toFixed(1) : Math.round(n) });

  const select = (id: string, from: "map" | "list") => {
    setActiveId(id);
    const lg = window.matchMedia("(min-width: 1024px)").matches;
    if (from === "list" && !lg) mapRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    if (from === "map" && lg) listRef.current?.querySelector(`[data-id="${id}"]`)?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  };

  const locate = () => {
    if (!("geolocation" in navigator)) return setGeo("error");
    setGeo("locating");
    navigator.geolocation.getCurrentPosition(
      (p) => {
        setUserPos({ lat: p.coords.latitude, lng: p.coords.longitude });
        setProvince("");
        setActiveId(null);
        setGeo("idle");
      },
      () => setGeo("error"),
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 },
    );
  };

  if (compact) {
    return (
      <div className="grid gap-4 lg:grid-cols-[1fr_18rem]">
        <DynamicLeafletMap
          markers={markers}
          cluster
          clusterTitle={clusterTitle}
          className="h-80 overflow-hidden rounded-[var(--radius-card)] border border-line shadow-[var(--shadow-card)] sm:h-96"
          ariaLabel={t.map.title}
        />
        <div className="flex flex-wrap content-start gap-2">
          {provincesWithUnis.map((p) => (
            <button
              key={p.slug}
              type="button"
              aria-pressed={province === p.slug}
              onClick={() => setProvince(province === p.slug ? "" : p.slug)}
              className={cn("chip", province === p.slug && "border-accent bg-accent text-white hover:bg-accent-hover hover:text-white")}
            >
              {p.name} <span className={province === p.slug ? "text-white/80" : "text-ink-subtle"}>{provinceCounts.get(p.slug)}</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  const typeOptions = [
    { v: "" as const, label: t.common.all, dot: null, count: items.length },
    { v: "public" as const, label: t.common.public, dot: "bg-accent", count: typeCounts.public },
    { v: "private" as const, label: t.common.private, dot: "bg-coral-ink", count: typeCounts.private },
  ];

  return (
    <div className="grid gap-4 lg:grid-cols-[23rem_1fr] lg:grid-rows-[auto_1fr] lg:gap-x-6">
      {/* Filters (top-left on desktop, first on phones) */}
      <div className="space-y-3 lg:col-start-1 lg:row-start-1">
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-accent" aria-hidden />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t.map.searchPlaceholder}
            aria-label={t.map.searchPlaceholder}
            className="input h-12 rounded-full pl-10 shadow-[var(--shadow-card)]"
          />
        </div>
        <div className="flex gap-2">
          <label className="relative min-w-0 flex-1">
            <span className="sr-only">{t.common.province}</span>
            <MapPin className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-coral" aria-hidden />
            <select
              className="input appearance-none rounded-full pl-9 pr-8"
              value={province}
              onChange={(e) => {
                setProvince(e.target.value);
                setActiveId(null);
              }}
            >
              <option value="">{t.common.allProvinces}</option>
              {provincesWithUnis.map((p) => (
                <option key={p.slug} value={p.slug}>
                  {p.name} ({provinceCounts.get(p.slug)})
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-ink-subtle" aria-hidden />
          </label>
          <button
            type="button"
            onClick={locate}
            disabled={geo === "locating"}
            aria-pressed={!!userPos}
            className={buttonClasses(userPos ? "primary" : "secondary", "md", "shrink-0 px-4")}
          >
            {geo === "locating" ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <LocateFixed className="size-4" aria-hidden />}
            {t.map.nearMe}
          </button>
        </div>

        {/* Type filter doubles as the map legend (colour + text). */}
        <fieldset>
          <legend className="sr-only">{t.common.type}</legend>
          <div className="grid grid-cols-3 gap-1 rounded-full bg-surface-muted p-1">
            {typeOptions.map((o) => (
              <button
                key={o.v}
                type="button"
                aria-pressed={type === o.v}
                onClick={() => {
                  setType(o.v);
                  setActiveId(null);
                }}
                className={cn(
                  "flex min-h-10 items-center justify-center gap-1.5 rounded-full px-2 text-sm transition-colors",
                  type === o.v ? "bg-surface font-semibold text-ink shadow-[var(--shadow-card)]" : "text-ink-muted hover:text-ink",
                )}
              >
                {o.dot && <span className={cn("size-2.5 rounded-full ring-2 ring-white", o.dot)} aria-hidden />}
                {o.label}
                <span className="text-xs text-ink-subtle">{o.count}</span>
              </button>
            ))}
          </div>
        </fieldset>

        <div aria-live="polite" className="space-y-2">
          {geo === "locating" && <p className="text-sm text-ink-muted">{t.map.locating}</p>}
          {geo === "error" && <Notice tone="warning">{t.map.locationError}</Notice>}
          {userPos && geo === "idle" && (
            <p className="flex flex-wrap items-center gap-2 text-sm">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e8f0fe] px-2.5 py-1 font-medium text-[#174ea6]">
                <Navigation className="size-3.5" aria-hidden /> {t.map.sortedByDistance}
              </span>
              <button type="button" onClick={() => setUserPos(null)} className="text-ink-subtle underline hover:text-ink">
                {t.common.clearFilters}
              </button>
              <span className="w-full text-xs text-ink-subtle">{t.map.privacyNote}</span>
            </p>
          )}
        </div>
      </div>

      {/* Map (right on desktop, second on phones) */}
      <div ref={mapRef} className="scroll-mt-20 lg:sticky lg:top-20 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start">
        <div className="relative h-[58vh] min-h-80 overflow-hidden rounded-[var(--radius-card)] border border-line shadow-[var(--shadow-card)] lg:h-[calc(100dvh-7rem)]">
          <DynamicLeafletMap
            markers={markers}
            activeId={activeId}
            onSelect={(id) => select(id, "map")}
            focus={focus}
            cluster
            clusterTitle={clusterTitle}
            userPos={userPos}
            userTitle={t.map.yourLocation}
            className="h-full w-full"
            ariaLabel={t.map.title}
          />

          {/* Preview card over the map */}
          {active && (
            <div className="absolute inset-x-3 bottom-3 z-[1000] animate-fade-in sm:bottom-auto sm:left-auto sm:right-4 sm:top-4 sm:w-96">
              <div className="rounded-[var(--radius-card)] border border-line bg-surface p-4 shadow-[var(--shadow-pop)]">
                <div className="flex items-start gap-3">
                  <UniversityMonogram seed={active.slug} name={active.name} abbreviation={active.abbreviation} logoUrl={active.logoUrl} className="size-12" />
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold leading-snug" style={{ fontFamily: "var(--font-display)" }}>{active.name}</p>
                    {active.campusName && <p className="text-xs font-medium text-accent">{active.campusName}</p>}
                    <p className="mt-1 line-clamp-2 text-xs text-ink-muted">{active.address ?? active.provinceName}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveId(null)}
                    aria-label={t.common.close}
                    className="-mr-1 -mt-1 grid size-9 shrink-0 place-items-center rounded-full text-ink-subtle hover:bg-surface-muted hover:text-ink"
                  >
                    <X className="size-4" aria-hidden />
                  </button>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  <Badge tone={active.type === "public" ? "accent" : "warm"}>{active.type === "public" ? t.common.public : t.common.private}</Badge>
                  {active.km != null && <Badge><Navigation className="size-3" aria-hidden /> {km(active.km)}</Badge>}
                  {active.approximate && <Badge tone="warning">{t.trust.approximate}</Badge>}
                </div>
                <div className="mt-4 flex gap-2">
                  <Link href={`/universities/${active.slug}`} className={buttonClasses("primary", "md", "flex-1")}>
                    {t.common.openProfile} <ArrowRight className="size-4" aria-hidden />
                  </Link>
                  <a href={googleDirections(active)} target="_blank" rel="noopener noreferrer" className={buttonClasses("secondary", "md", "px-4")}>
                    <Navigation className="size-4" aria-hidden /> <span className="max-sm:sr-only">{t.common.directions}</span>
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
        {items.some((u) => u.approximate) && <p className="mt-2 px-1 text-xs text-ink-subtle">{t.trust.approxNotice}</p>}
      </div>

      {/* Results list (below filters on desktop, after the map on phones) */}
      <section aria-label={t.map.listTitle} className="flex min-h-0 flex-col lg:col-start-1 lg:row-start-2">
        <p className="mb-2 px-1 text-sm font-medium text-ink-muted">
          {fmt(t.common.universitiesCount, { count: new Set(filtered.map((u) => u.universityId)).size })}
          <span className="text-ink-subtle"> · {fmt(t.map.mapped, { count: filtered.length })}</span>
        </p>
        <ul ref={listRef} className="-mx-1 space-y-2 overflow-y-auto px-1 py-1 lg:max-h-[calc(100dvh-24rem)]">
          {filtered.map((u) => (
            <li key={u.id}>
              <button
                type="button"
                data-id={u.id}
                onClick={() => select(u.id, "list")}
                aria-current={activeId === u.id ? "true" : undefined}
                className={cn(
                  "flex w-full items-center gap-3 rounded-2xl border p-3 text-left transition duration-200",
                  activeId === u.id
                    ? "border-accent/50 bg-accent-soft ring-2 ring-accent/15"
                    : "border-line bg-surface hover:-translate-y-px hover:border-accent/30 hover:shadow-[var(--shadow-card)]",
                )}
              >
                <UniversityMonogram seed={u.slug} name={u.name} abbreviation={u.abbreviation} logoUrl={u.logoUrl} className="size-11" />
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold leading-snug text-ink">{u.name}</span>
                  {u.campusName && <span className="block text-xs font-medium text-accent">{u.campusName}</span>}
                  <span className="mt-0.5 flex items-center gap-1.5 text-xs text-ink-muted">
                    <span className={cn("size-2 shrink-0 rounded-full", u.type === "public" ? "bg-accent" : "bg-coral-ink")} aria-hidden />
                    {u.type === "public" ? t.common.public : t.common.private}
                    <span aria-hidden>·</span>
                    {u.provinceName}
                  </span>
                </span>
                {u.km != null && <span className="shrink-0 rounded-full bg-surface-muted px-2 py-0.5 text-xs font-semibold text-ink-muted">{km(u.km)}</span>}
              </button>
            </li>
          ))}
          {filtered.length === 0 && (
            <li className="rounded-2xl border border-dashed border-line-strong px-4 py-8 text-center text-sm text-ink-muted">
              {t.common.noResults}
              <br />
              <span className="text-ink-subtle">{t.common.tryDifferent}</span>
            </li>
          )}
        </ul>
        {notMapped > 0 && (
          <div className="mt-3 flex items-start gap-3 rounded-2xl bg-surface-sunken p-3 text-xs text-ink-muted">
            <MapPinOff className="mt-0.5 size-4 shrink-0 text-ink-subtle" aria-hidden />
            <p>
              {fmt(t.map.notMapped, { count: notMapped })}{" "}
              <Link href="/universities" className="font-semibold text-accent hover:underline">
                {t.map.seeDirectory} →
              </Link>
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
