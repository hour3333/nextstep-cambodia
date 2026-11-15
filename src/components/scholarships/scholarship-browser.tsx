"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Bookmark, BookmarkCheck, ExternalLink, Search } from "lucide-react";
import type { Scholarship } from "@/lib/data/types";
import { useI18n } from "@/lib/i18n/client";
import { fmt } from "@/lib/i18n/config";
import { useStudent } from "@/lib/student/store";
import { cn, daysUntil, localized, localizedList } from "@/lib/utils";
import { buttonClasses } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/section";
import { DeadlineBadge } from "@/components/shared/deadline-badge";

export interface ScholarshipRow extends Scholarship {
  university: { slug: string; name_en: string; name_km: string } | null;
}

export function ScholarshipBrowser({ items }: { items: ScholarshipRow[] }) {
  const { t, locale } = useI18n();
  const s = useStudent();
  const [q, setQ] = useState("");
  const [when, setWhen] = useState<"upcoming" | "all">("all");
  const [savedOnly, setSavedOnly] = useState(false);
  const [uni, setUni] = useState("");

  const universities = useMemo(() => {
    const m = new Map<string, string>();
    items.forEach((x) => x.university && m.set(x.university.slug, localized(x.university, "name", locale)!));
    return [...m.entries()];
  }, [items, locale]);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return items
      .filter((x) => !needle || [x.name_en, x.name_km, x.provider_en, x.provider_km, x.eligibility_en ?? "", x.eligibility_km ?? ""].join(" ").toLowerCase().includes(needle))
      .filter((x) => when === "all" || !x.deadline || daysUntil(x.deadline) >= 0)
      .filter((x) => !savedOnly || s.savedScholarships.has(x.id))
      .filter((x) => !uni || x.university?.slug === uni)
      .sort((a, b) => (a.deadline ?? "9999").localeCompare(b.deadline ?? "9999"));
  }, [items, q, when, savedOnly, uni, s.savedScholarships]);

  return (
    <div className="space-y-6">
      <div className="card grid gap-3 p-4 md:grid-cols-[1fr_12rem_14rem_auto] md:items-end">
        <div className="relative">
          <label className="label" htmlFor="sch-q">{t.common.search}</label>
          <Search className="pointer-events-none absolute bottom-3 left-3 size-4 text-ink-subtle" aria-hidden />
          <input id="sch-q" type="search" className="input pl-9" placeholder={t.scholarships.searchPlaceholder} value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        <div>
          <label className="label" htmlFor="sch-when">{t.scholarships.deadlineFilter}</label>
          <select id="sch-when" className="input" value={when} onChange={(e) => setWhen(e.target.value as typeof when)}>
            <option value="all">{t.scholarships.allDeadlines}</option>
            <option value="upcoming">{t.scholarships.upcoming}</option>
          </select>
        </div>
        <div>
          <label className="label" htmlFor="sch-uni">{t.scholarships.university}</label>
          <select id="sch-uni" className="input" value={uni} onChange={(e) => setUni(e.target.value)}>
            <option value="">{t.common.all}</option>
            {universities.map(([slug, name]) => <option key={slug} value={slug}>{name}</option>)}
          </select>
        </div>
        <label className="flex h-10 cursor-pointer items-center gap-2 text-sm">
          <input type="checkbox" className="size-4 accent-accent" checked={savedOnly} onChange={(e) => setSavedOnly(e.target.checked)} />
          {t.scholarships.onlySaved}
        </label>
      </div>

      <p className="text-sm text-ink-muted" aria-live="polite">{fmt(t.scholarships.count, { count: filtered.length })}</p>

      {filtered.length === 0 ? (
        <EmptyState title={t.common.noResults} body={t.common.tryDifferent} />
      ) : (
        <ul className="grid gap-6 lg:grid-cols-2">
          {filtered.map((x) => {
            const saved = s.savedScholarships.has(x.id);
            const docs = localizedList(x, "documents", locale);
            return (
              <li key={x.id} id={x.slug} className="card scroll-mt-24 p-6 target:ring-2 target:ring-accent">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {x.verification_status === "demo" ? <Badge tone="warning">{t.trust.demo}</Badge> : x.verification_status === "verified" ? <Badge tone="success">{t.trust.verified}</Badge> : <Badge>{t.trust.unverified}</Badge>}
                    <DeadlineBadge deadline={x.deadline} />
                  </div>
                  <button
                    type="button"
                    aria-pressed={saved}
                    onClick={() => s.toggleSavedScholarship(x.id)}
                    className={buttonClasses(saved ? "secondary" : "ghost", "sm", cn(saved && "border-accent/40 text-accent"))}
                  >
                    {saved ? <BookmarkCheck className="size-4" aria-hidden /> : <Bookmark className="size-4" aria-hidden />}
                    {saved ? t.common.saved : t.common.save}
                  </button>
                </div>
                <h2 className="mt-3 text-lg font-semibold leading-snug">{localized(x, "name", locale)}</h2>
                <p className="mt-1 text-sm text-ink-muted">
                  {t.scholarships.provider}: {localized(x, "provider", locale)}
                  {" · "}
                  {x.university ? (
                    <Link href={`/universities/${x.university.slug}`} className="text-accent hover:underline">{localized(x.university, "name", locale)}</Link>
                  ) : (
                    t.scholarships.platformWide
                  )}
                </p>
                <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                  {[
                    [t.scholarships.eligibility, localized(x, "eligibility", locale)],
                    [t.scholarships.academic, localized(x, "academic_requirement", locale)],
                    [t.scholarships.coverage, localized(x, "coverage", locale)],
                    [t.scholarships.amount, x.amount_text],
                  ].map(([label, value]) => (
                    <div key={label as string}>
                      <dt className="text-xs font-medium uppercase tracking-wide text-ink-subtle">{label}</dt>
                      <dd className={cn("mt-0.5", !value && "italic text-ink-subtle")}>{value ?? t.common.notAvailable}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-4">
                  <p className="text-xs font-medium uppercase tracking-wide text-ink-subtle">{t.scholarships.documents}</p>
                  {docs.length ? (
                    <ul className="mt-1 list-disc pl-5 text-sm">{docs.map((d) => <li key={d}>{d}</li>)}</ul>
                  ) : (
                    <p className="mt-0.5 text-sm italic text-ink-subtle">{t.common.notAvailable}</p>
                  )}
                </div>
                <div className="mt-5 border-t border-line pt-4">
                  {x.application_url ? (
                    <a href={x.application_url} target="_blank" rel="noopener noreferrer" className={buttonClasses("primary", "sm")}>
                      {t.scholarships.apply} <ExternalLink className="size-3.5" aria-hidden />
                    </a>
                  ) : (
                    <span className="text-sm italic text-ink-subtle">{t.scholarships.noLink}</span>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
