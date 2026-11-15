"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";
import { Loader2, LocateFixed, Search, SlidersHorizontal, X } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { cn } from "@/lib/utils";
import { MINISTRIES } from "@/lib/data/types";
import { roundCoord } from "@/lib/data/filters";

interface Option {
  value: string;
  label: string;
}

/**
 * Filters live in the URL so results are shareable and the server does the
 * filtering. Text search is debounced; selects apply immediately.
 */
export function DirectoryFilters({ provinces, majors }: { provinces: Option[]; majors: Option[] }) {
  const { t } = useI18n();
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [pending, start] = useTransition();
  const [q, setQ] = useState(params.get("q") ?? "");
  const [open, setOpen] = useState(false);
  const [locating, setLocating] = useState(false);
  const [locError, setLocError] = useState(false);
  const first = useRef(true);

  const locate = () => {
    if (!("geolocation" in navigator)) return setLocError(true);
    setLocating(true);
    setLocError(false);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocating(false);
        update({ near: `${roundCoord(pos.coords.latitude)},${roundCoord(pos.coords.longitude)}`, sort: "distance" });
      },
      () => {
        setLocating(false);
        setLocError(true);
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 },
    );
  };

  const update = (patch: Record<string, string | null>) => {
    const next = new URLSearchParams(params.toString());
    Object.entries(patch).forEach(([k, v]) => (v ? next.set(k, v) : next.delete(k)));
    next.delete("page");
    const qs = next.toString();
    start(() => router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false }));
  };

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const id = setTimeout(() => update({ q: q.trim() || null }), 300);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q]);

  const activeCount = ["province", "type", "major", "maxTuition", "scholarship", "ministry", "open", "fees", "near"].filter((k) => params.get(k)).length;
  const check = (key: string, label: string) => (
    <label className="flex min-h-9 cursor-pointer items-center gap-2 text-sm">
      <input
        type="checkbox"
        className="size-4 rounded border-line-strong accent-accent"
        checked={params.get(key) === "1"}
        onChange={(e) => update({ [key]: e.target.checked ? "1" : null })}
      />
      {label}
    </label>
  );

  const fields = (
    <div className="grid gap-4">
      <div>
        <label className="label" htmlFor="f-province">{t.common.province}</label>
        <select id="f-province" className="input" value={params.get("province") ?? ""} onChange={(e) => update({ province: e.target.value || null })}>
          <option value="">{t.common.allProvinces}</option>
          {provinces.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      </div>
      <fieldset>
        <legend className="label">{t.common.type}</legend>
        <div className="grid grid-cols-3 gap-1 rounded-full bg-surface-muted p-1">
          {[
            ["", t.common.all],
            ["public", t.common.public],
            ["private", t.common.private],
          ].map(([v, label]) => (
            <button
              key={v}
              type="button"
              aria-pressed={(params.get("type") ?? "") === v}
              onClick={() => update({ type: v || null })}
              className={cn(
                "min-h-9 rounded-full px-2 py-1.5 text-sm transition-colors",
                (params.get("type") ?? "") === v ? "bg-accent font-semibold text-white shadow-[var(--shadow-button)]" : "text-ink-muted hover:text-ink",
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </fieldset>
      <div>
        <label className="label" htmlFor="f-major">{t.common.major}</label>
        <select id="f-major" className="input" value={params.get("major") ?? ""} onChange={(e) => update({ major: e.target.value || null })}>
          <option value="">{t.common.allMajors}</option>
          {majors.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      </div>
      <div>
        <label className="label" htmlFor="f-tuition">{t.directory.maxTuition}</label>
        <select id="f-tuition" className="input" value={params.get("maxTuition") ?? ""} onChange={(e) => update({ maxTuition: e.target.value || null })}>
          <option value="">{t.common.any}</option>
          {[500, 1000, 1500, 2000, 3000, 5000].map((n) => <option key={n} value={n}>≤ ${n.toLocaleString("en-US")}</option>)}
        </select>
        <p className="mt-1 text-xs text-ink-subtle">{t.directory.tuitionHint}</p>
      </div>
      <div>
        <label className="label" htmlFor="f-ministry">{t.directory.ministry}</label>
        <select id="f-ministry" className="input" value={params.get("ministry") ?? ""} onChange={(e) => update({ ministry: e.target.value || null })}>
          <option value="">{t.common.any}</option>
          {MINISTRIES.map((m) => <option key={m} value={m}>{t.directory.ministryShort[m]}</option>)}
        </select>
      </div>
      <div className="grid gap-1">
        {check("open", t.directory.openNow)}
        {check("fees", t.directory.hasFees)}
        {check("scholarship", t.directory.withScholarships)}
      </div>
      <div>
        <label className="label" htmlFor="f-sort">{t.common.sortBy}</label>
        <select
          id="f-sort"
          className="input"
          value={params.get("sort") ?? "name"}
          onChange={(e) => {
            const v = e.target.value;
            if (v === "distance" && !params.get("near")) return locate();
            update({ sort: v === "name" ? null : v });
          }}
        >
          <option value="name">{t.common.sortName}</option>
          <option value="tuition">{t.directory.sortTuition}</option>
          <option value="distance">{t.directory.sortDistance}</option>
          <option value="majors">{t.directory.sortMajors}</option>
          <option value="oldest">{t.directory.sortOldest}</option>
          <option value="ranking">{t.common.sortRanking}</option>
        </select>
        <p className="mt-1 text-xs text-ink-subtle">
          {params.get("sort") === "ranking" ? t.directory.rankingHint : params.get("sort") === "distance" ? t.directory.distanceHint : null}
        </p>
      </div>
      <div className="rounded-2xl bg-surface-sunken p-3">
        {params.get("near") ? (
          <div className="flex items-center justify-between gap-2 text-sm">
            <span className="flex items-center gap-1.5 font-medium text-accent-ink">
              <LocateFixed className="size-4" aria-hidden /> {t.directory.nearOn}
            </span>
            <button
              type="button"
              onClick={() => update({ near: null, sort: params.get("sort") === "distance" ? null : params.get("sort") })}
              className="grid size-9 place-items-center rounded-full text-ink-muted hover:bg-surface hover:text-ink"
              aria-label={t.common.clearFilters}
            >
              <X className="size-4" aria-hidden />
            </button>
          </div>
        ) : (
          <button type="button" onClick={locate} disabled={locating} className="flex min-h-9 w-full items-center gap-2 text-sm font-medium text-accent hover:underline disabled:opacity-60">
            {locating ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <LocateFixed className="size-4" aria-hidden />}
            {locating ? t.map.locating : t.directory.nearMe}
          </button>
        )}
        <p className="mt-1 text-xs text-ink-subtle" role={locError ? "alert" : undefined}>{locError ? t.map.locationError : t.directory.nearPrivacy}</p>
      </div>
      {(activeCount > 0 || params.get("q")) && (
        <button
          type="button"
          onClick={() => {
            setQ("");
            start(() => router.replace(pathname, { scroll: false }));
          }}
          className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline"
        >
          <X className="size-4" aria-hidden /> {t.common.clearFilters}
        </button>
      )}
    </div>
  );

  return (
    <div className={cn("space-y-4", pending && "opacity-70 transition-opacity")} aria-busy={pending}>
      <div className="relative">
        <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-accent" aria-hidden />
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={t.directory.searchPlaceholder}
          aria-label={t.directory.searchPlaceholder}
          className="input h-12 rounded-full pl-10 shadow-[var(--shadow-card)]"
        />
      </div>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex h-11 w-full items-center justify-between rounded-full border border-line bg-surface px-4 text-sm font-medium lg:hidden"
      >
        <span className="flex items-center gap-2">
          <SlidersHorizontal className="size-4" aria-hidden /> {t.common.filters}
          {activeCount > 0 && <span className="rounded-full bg-accent px-1.5 text-xs text-white">{activeCount}</span>}
        </span>
      </button>
      <div className={cn("card p-5 lg:block", open ? "block animate-fade-in" : "hidden")}>{fields}</div>
    </div>
  );
}
