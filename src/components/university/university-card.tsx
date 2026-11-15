import Link from "next/link";
import { ArrowRight, CalendarCheck, MapPin, Navigation, Wallet } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { TrustBadge } from "@/components/shared/trust-badge";
import { MajorIcon } from "@/components/shared/major-icon";
import type { Locale, UniversitySummary } from "@/lib/data/types";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { formatDate, formatUsd, localized } from "@/lib/utils";
import { isApplicationOpen, openUntil } from "@/lib/data/filters";
import { fmt } from "@/lib/i18n/config";
import { UniversityCover } from "./university-cover";
import { UniversityMonogram } from "./monogram";
import { CompareToggleButton, SaveUniversityButton } from "./save-compare-buttons";

export function UniversityCard({
  u,
  t,
  locale,
  priority,
  provinceFilter,
  distanceKm,
}: {
  u: UniversitySummary;
  t: Dictionary;
  locale: Locale;
  priority?: boolean;
  /** Active province filter: if this university matched through a branch campus, say so. */
  provinceFilter?: string;
  /** Distance to the nearest mapped campus when sorting by distance (null: not mapped). */
  distanceKm?: number | null;
}) {
  const applying = isApplicationOpen(u);
  const until = applying ? openUntil(u) : null;
  const name = localized(u, "name", locale)!;
  const province = u.province ? localized(u.province, "name", locale) : null;
  const otherProvinces = u.campus_provinces.filter((p) => p.id !== u.province_id).map((p) => localized(p, "name", locale));
  const branchMatch =
    provinceFilter && u.province?.slug !== provinceFilter ? u.campus_provinces.find((p) => p.slug === provinceFilter) : undefined;
  const visibleMajors = u.majors.slice(0, 3);
  return (
    <article className="card card-hover group relative flex flex-col overflow-hidden">
      {/* A real campus photo, only when an administrator uploaded one. */}
      {u.cover_url && (
        <UniversityCover name={name} abbreviation={u.abbreviation} coverUrl={u.cover_url} seed={u.slug} className="aspect-[16/7]" priority={priority} />
      )}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start gap-4">
          <UniversityMonogram seed={u.slug} name={name} abbreviation={u.abbreviation} logoUrl={u.logo_url} className="size-14" />
          <div className="min-w-0 flex-1">
            <h3 className="text-base font-semibold leading-snug text-ink sm:text-lg">
              {/* Stretched link: the whole card opens the profile. */}
              <Link
                href={`/universities/${u.slug}`}
                className="after:absolute after:inset-0 after:rounded-[var(--radius-card)] after:content-[''] group-hover:text-accent focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-accent"
                prefetch={false}
              >
                {name}
                {u.abbreviation && <span className="ml-1.5 text-sm font-normal text-ink-subtle">({u.abbreviation})</span>}
              </Link>
            </h3>
            <p className="mt-1 flex flex-wrap items-center gap-x-1 text-sm text-ink-muted">
              <MapPin className="size-4 shrink-0 text-coral" aria-hidden />
              {branchMatch ? (
                <span>
                  <strong className="font-medium text-ink">{fmt(t.university.branchIn, { province: localized(branchMatch, "name", locale)! })}</strong>
                  <span className="text-ink-subtle"> · {province}</span>
                </span>
              ) : (
                <span>{province ?? t.common.notAvailable}</span>
              )}
              {!branchMatch && otherProvinces.length > 0 && (
                <span className="text-ink-subtle" title={otherProvinces.join(", ")}>
                  · {fmt(t.university.moreCampuses, { count: u.campus_count - 1 })}
                </span>
              )}
            </p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-1.5">
          <Badge tone={u.type === "public" ? "accent" : "warm"}>
            {u.type === "public" ? t.common.public : t.common.private}
          </Badge>
          <TrustBadge status={u.verification_status} t={t} />
          {u.best_rank && (
            <Badge tone="success" title={`${u.best_rank.source} ${u.best_rank.year}`}>
              #{u.best_rank.rank} · {u.best_rank.source}
            </Badge>
          )}
        </div>

        {(applying || u.min_tuition_usd != null || u.fee_count > 0 || distanceKm != null) && (
          <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-xs font-medium">
            {distanceKm != null && (
              <li className="inline-flex items-center gap-1 text-accent-ink">
                <Navigation className="size-3.5" aria-hidden /> {fmt(t.map.kmAway, { km: distanceKm < 10 ? distanceKm.toFixed(1) : Math.round(distanceKm) })}
              </li>
            )}
            {applying && (
              <li className="inline-flex items-center gap-1 text-mint-ink">
                <CalendarCheck className="size-3.5" aria-hidden />
                {until ? fmt(t.directory.openUntil, { date: formatDate(until, locale) ?? until }) : t.directory.openBadge}
              </li>
            )}
            {u.min_tuition_usd != null ? (
              <li className="inline-flex items-center gap-1 text-ink-muted" title={t.directory.feesFromHint}>
                <Wallet className="size-3.5" aria-hidden /> {fmt(t.directory.feesFrom, { amount: formatUsd(u.min_tuition_usd)! })}
              </li>
            ) : u.fee_count > 0 ? (
              <li className="inline-flex items-center gap-1 text-ink-muted">
                <Wallet className="size-3.5" aria-hidden /> {t.directory.hasFees}
              </li>
            ) : null}
          </ul>
        )}

        <ul className="mt-3 flex flex-wrap gap-1.5" aria-label={t.common.majors}>
          {visibleMajors.length ? (
            <>
              {visibleMajors.map((m) => (
                <li key={m.id} className="inline-flex items-center gap-1.5 rounded-full bg-surface-sunken px-2.5 py-1 text-xs text-ink-muted">
                  <MajorIcon slug={m.slug} className="size-3.5 text-accent" />
                  {localized(m, "name", locale)}
                </li>
              ))}
              {u.majors.length > 3 && (
                <li className="rounded-full px-1.5 py-1 text-xs font-medium text-ink-subtle">+{u.majors.length - 3}</li>
              )}
            </>
          ) : (
            <li className="text-xs text-ink-subtle">{t.common.notAvailable}</li>
          )}
        </ul>

        <div className="mt-auto flex items-center justify-between gap-2 pt-5">
          <span aria-hidden className="inline-flex items-center gap-1 text-sm font-medium text-accent">
            {t.common.viewDetails}
            <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
          </span>
          {/* Above the stretched link so these stay clickable. */}
          <div className="relative z-10 flex items-center gap-1">
            <SaveUniversityButton id={u.id} compact />
            <CompareToggleButton id={u.id} compact />
          </div>
        </div>
      </div>
    </article>
  );
}
