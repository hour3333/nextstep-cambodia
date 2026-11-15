import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Scale } from "lucide-react";
import { getI18n } from "@/lib/i18n/server";
import { fmt } from "@/lib/i18n/config";
import { getUniversityDetailsByIds, getUniversitySummaries } from "@/lib/data/repository";
import { annualTuition } from "@/lib/data/dataset";
import type { UniversityDetail } from "@/lib/data/types";
import { formatUsd, localized, localizedList } from "@/lib/utils";
import { EmptyState, PageHeader } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";
import { TrustBadge } from "@/components/shared/trust-badge";
import { CompareControls } from "@/components/compare/compare-controls";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.compare.title, description: t.compare.subtitle };
}

export default async function ComparePage({ searchParams }: { searchParams: Promise<{ ids?: string }> }) {
  const [{ t, locale }, all, sp] = await Promise.all([getI18n(), getUniversitySummaries(), searchParams]);
  const requested = (typeof sp.ids === "string" ? sp.ids.split(",") : []).filter(Boolean).slice(0, 3);
  const unis = await getUniversityDetailsByIds(requested);
  const ids = unis.map((u) => u.id);
  const options = all
    .map((u) => ({ id: u.id, name: `${localized(u, "name", locale)}${u.abbreviation ? ` (${u.abbreviation})` : ""}` }))
    .sort((a, b) => a.name.localeCompare(b.name));
  const na = <span className="italic text-ink-subtle">{t.common.notAvailable}</span>;

  const rows: { label: string; render: (u: UniversityDetail) => React.ReactNode }[] = [
    { label: t.compare.rows.type, render: (u) => <Badge tone={u.type === "public" ? "accent" : "warm"}>{u.type === "public" ? t.common.public : t.common.private}</Badge> },
    { label: t.compare.rows.location, render: (u) => [u.province && localized(u.province, "name", locale), localized(u, "address", locale)].filter(Boolean).join(" · ") || na },
    {
      label: t.compare.rows.tuition,
      render: (u) => {
        const fees = u.tuition.map((f) => ({ f, annual: annualTuition(f) })).filter((x) => x.annual != null);
        if (!fees.length) return na;
        const min = Math.min(...fees.map((x) => x.annual!));
        const max = Math.max(...fees.map((x) => x.annual!));
        return <>{formatUsd(min)}{max > min ? ` – ${formatUsd(max)}` : ""} <span className="text-xs text-ink-subtle">{t.university.periods.year}</span></>;
      },
    },
    {
      label: t.compare.rows.majors,
      render: (u) =>
        u.majors.length ? (
          <ul className="flex flex-wrap gap-1">{u.majors.map((m) => <li key={m.id} className="rounded bg-surface-muted px-1.5 py-0.5 text-xs">{localized(m, "name", locale)}</li>)}</ul>
        ) : na,
    },
    {
      label: t.compare.rows.ranking,
      render: (u) => (u.best_rank ? <>#{u.best_rank.rank} <span className="text-xs text-ink-subtle">({u.best_rank.source} {u.best_rank.year})</span></> : <span className="text-ink-subtle">{t.rankings.notRanked}</span>),
    },
    { label: t.compare.rows.scholarships, render: (u) => (u.scholarships.length ? u.scholarships.map((s) => localized(s, "name", locale)).join(", ") : na) },
    { label: t.compare.rows.facilities, render: (u) => (u.facilities.length ? [...new Set(u.facilities.map((f) => t.university.facilityKinds[f.kind]))].join(", ") : na) },
    {
      label: t.compare.rows.admission,
      render: (u) => {
        const req = u.admissions.flatMap((a) => localizedList(a, "requirements", locale));
        return req.length ? <ul className="list-disc pl-4 text-xs">{req.slice(0, 4).map((r) => <li key={r}>{r}</li>)}</ul> : na;
      },
    },
    {
      label: t.compare.rows.duration,
      render: (u) => {
        const d = [...new Set(u.programs.map((p) => p.duration_years).filter((x): x is number => x != null))].sort();
        return d.length ? d.map((y) => fmt(t.common.years, { count: y })).join(", ") : na;
      },
    },
    {
      label: t.compare.rows.website,
      render: (u) => (u.website ? <a href={u.website} target="_blank" rel="noopener noreferrer" className="break-all text-accent hover:underline">{u.website.replace(/^https?:\/\/(www\.)?/, "")}</a> : na),
    },
  ];

  return (
    <>
      <PageHeader title={t.compare.title} subtitle={t.compare.subtitle} />
      <div className="container-page space-y-6 py-10">
        <Suspense>
          <CompareControls options={options} ids={ids} />
        </Suspense>
        {unis.length === 0 ? (
          <EmptyState icon={<Scale className="size-8" />} title={t.compare.empty} body={t.home.compareSubtitle} />
        ) : (
          <div className="overflow-x-auto rounded-[var(--radius-card)] border border-line">
            <table className="w-full min-w-[44rem] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-surface-sunken">
                  <th scope="col" className="w-44 px-4 py-4 font-medium text-ink-muted"><span className="sr-only">{t.common.compare}</span></th>
                  {unis.map((u) => (
                    <th key={u.id} scope="col" className="px-4 py-4 align-top">
                      <Link href={`/universities/${u.slug}`} className="text-base font-semibold leading-snug hover:text-accent">{localized(u, "name", locale)}</Link>
                      <div className="mt-1.5"><TrustBadge status={u.verification_status} t={t} /></div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {rows.map((row) => (
                  <tr key={row.label} className="align-top">
                    <th scope="row" className="bg-surface-sunken/60 px-4 py-3 font-medium text-ink-muted">{row.label}</th>
                    {unis.map((u) => <td key={u.id} className="px-4 py-3">{row.render(u)}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}
