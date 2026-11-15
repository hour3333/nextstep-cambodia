import type { Metadata } from "next";
import Link from "next/link";
import { Globe2, Trophy } from "lucide-react";

/** Source for the "Cambodia in global rankings" card (t.rankings.world). */
const WORLD_STATUS_SOURCE =
  "https://www.iseas.edu.sg/articles-commentaries/iseas-perspective/2025-66-cambodian-universities-need-to-increase-global-visibility-through-world-university-rankings-by-kimkong-heng/";
import { getI18n } from "@/lib/i18n/server";
import { fmt } from "@/lib/i18n/config";
import { getDataset, getUniversitySummaries } from "@/lib/data/repository";
import type { RankingSourceKind } from "@/lib/data/types";
import { localized } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { EmptyState, PageHeader, SectionHeading } from "@/components/ui/section";
import { RankingChart } from "@/components/charts/ranking-chart";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.rankings.title, description: t.rankings.subtitle };
}

export default async function RankingsPage() {
  const [{ t, locale }, ds, unis] = await Promise.all([getI18n(), getDataset(), getUniversitySummaries()]);
  const uniById = new Map(unis.map((u) => [u.id, u]));
  const sourceById = new Map(ds.rankingSources.map((s) => [s.id, s]));
  const overall = ds.rankings.filter((r) => !r.subject);
  const bySubject = ds.rankings.filter((r) => r.subject);

  // Group overall rankings by (source, year) so different publishers are never mixed.
  const groups = new Map<string, typeof overall>();
  [...overall]
    .sort((a, b) => b.year - a.year) // newest edition first, matching the rank shown on cards
    .forEach((r) => {
      const key = `${r.source_id}:${r.year}`;
      groups.set(key, [...(groups.get(key) ?? []), r]);
    });
  const groupList = [...groups.values()];

  // Side-by-side view: every directory institution any publisher ranks, one column per publisher.
  // Numbers are shown as published, never combined; rows are alphabetical so no order is implied.
  const rankedIds = new Set(overall.map((r) => r.university_id));
  const sideBySide = unis
    .filter((u) => rankedIds.has(u.id))
    .sort((a, b) => (localized(a, "name", locale) ?? "").localeCompare(localized(b, "name", locale) ?? "", locale))
    .map((u) => ({ u, cells: groupList.map((rows) => rows.find((r) => r.university_id === u.id) ?? null) }));

  // Platform comparison: counts of records, explicitly not a quality ranking.
  const stats = (["public", "private"] as const).map((type) => {
    const list = unis.filter((u) => u.type === type);
    return {
      type: type === "public" ? t.common.public : t.common.private,
      universities: list.length,
      programs: list.reduce((n, u) => n + u.majors.length, 0),
      withWebsite: list.filter((u) => u.website).length,
    };
  });

  const kinds: RankingSourceKind[] = ["official", "third_party", "platform"];

  return (
    <>
      <PageHeader title={t.rankings.title} subtitle={t.rankings.subtitle} />
      <div className="container-page space-y-16 py-10">
        <section className="grid gap-4 md:grid-cols-3">
          {kinds.map((k) => (
            <div key={k} className="card p-5">
              <Badge tone={k === "official" ? "success" : k === "third_party" ? "accent" : "neutral"}>{t.rankings.kinds[k]}</Badge>
              <p className="mt-3 text-sm text-ink-muted">{t.rankings.kindHelp[k]}</p>
            </div>
          ))}
        </section>

        <section aria-labelledby="world" className="card p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent">
              <Globe2 className="size-5" aria-hidden />
            </span>
            <h2 id="world" className="text-xl font-semibold">{t.rankings.world.title}</h2>
            <Badge>{t.rankings.kinds.third_party}</Badge>
          </div>
          <ul className="mt-4 max-w-3xl list-disc space-y-2 pl-5 text-ink-muted marker:text-accent">
            {t.rankings.world.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <p className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-sm text-ink-subtle">
            <a href={WORLD_STATUS_SOURCE} target="_blank" rel="noopener noreferrer" className="text-accent underline">
              {t.rankings.world.source}
            </a>
            <span>{t.rankings.world.checked}</span>
          </p>
        </section>

        <section aria-labelledby="overall">
          <SectionHeading id="overall" title={t.rankings.title} />
          {groups.size === 0 ? (
            <EmptyState icon={<Trophy className="size-8" />} title={t.rankings.noData} body={t.rankings.noDataBody} />
          ) : (
            <div className="space-y-8">
              {[...groups.entries()].map(([key, rows]) => {
                const source = sourceById.get(rows[0].source_id);
                const sorted = [...rows].sort((a, b) => (a.rank ?? 1e9) - (b.rank ?? 1e9));
                return (
                  <div key={key}>
                    <div className="mb-3 flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold">{source?.name} · {rows[0].year}</h3>
                      {source && <Badge>{t.rankings.kinds[source.kind]}</Badge>}
                      {source?.url && <a href={source.url} target="_blank" rel="noopener noreferrer" className="text-sm text-accent underline">{t.common.source}</a>}
                    </div>
                    {source && localized(source, "methodology", locale) && (
                      <p className="mb-3 text-sm text-ink-muted">{localized(source, "methodology", locale)}</p>
                    )}
                    <div className="overflow-x-auto rounded-[var(--radius-card)] border border-line">
                      <table className="w-full min-w-[32rem] text-left text-sm">
                        <thead className="bg-surface-sunken text-ink-muted">
                          <tr>
                            <th scope="col" className="w-24 px-4 py-3 font-medium">{t.rankings.rank}</th>
                            <th scope="col" className="px-4 py-3 font-medium">{t.rankings.university}</th>
                            <th scope="col" className="px-4 py-3 font-medium">{t.common.type}</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-line">
                          {sorted.map((r) => {
                            const u = uniById.get(r.university_id);
                            return (
                              <tr key={r.id}>
                                <td className="px-4 py-3 font-semibold">{r.rank_label ?? (r.rank != null ? `#${r.rank}` : t.rankings.notRanked)}</td>
                                <td className="px-4 py-3">{u ? <Link href={`/universities/${u.slug}`} className="hover:text-accent">{localized(u, "name", locale)}</Link> : "—"}</td>
                                <td className="px-4 py-3">{u ? (u.type === "public" ? t.common.public : t.common.private) : "—"}</td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                    {(() => {
                      // Every directory institution stays visible: those this publisher doesn't rank are listed, not dropped.
                      const ranked = new Set(rows.map((r) => r.university_id));
                      const rest = unis
                        .filter((u) => !ranked.has(u.id))
                        .sort((a, b) => (localized(a, "name", locale) ?? "").localeCompare(localized(b, "name", locale) ?? "", locale));
                      if (!rest.length) return null;
                      return (
                        <details className="mt-3 rounded-[var(--radius-card)] border border-line bg-surface-sunken px-4">
                          <summary className="flex min-h-11 cursor-pointer items-center font-medium text-ink">
                            {fmt(t.rankings.notInList, { count: rest.length })}
                          </summary>
                          <p className="text-sm text-ink-muted">{t.rankings.notInListHelp}</p>
                          <ul className="flex flex-wrap gap-2 py-4">
                            {rest.map((u) => (
                              <li key={u.id}>
                                <Link href={`/universities/${u.slug}`} className="chip">
                                  {localized(u, "name", locale)}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </details>
                      );
                    })()}
                  </div>
                );
              })}
              {groupList.length > 1 && (
                <details className="rounded-[var(--radius-card)] border border-line">
                  <summary className="flex min-h-11 cursor-pointer items-center px-4 font-semibold">{t.rankings.sideBySide}</summary>
                  <p className="px-4 text-sm text-ink-muted">{t.rankings.sideBySideHelp}</p>
                  <div className="mt-3 overflow-x-auto border-t border-line">
                    <table className="w-full min-w-[32rem] text-left text-sm">
                      <thead className="bg-surface-sunken text-ink-muted">
                        <tr>
                          <th scope="col" className="px-4 py-3 font-medium">{t.rankings.university}</th>
                          {groupList.map((rows) => {
                            const s = sourceById.get(rows[0].source_id);
                            return (
                              <th key={`${rows[0].source_id}:${rows[0].year}`} scope="col" className="w-36 px-4 py-3 font-medium">
                                {s?.name} {rows[0].year}
                              </th>
                            );
                          })}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-line">
                        {sideBySide.map(({ u, cells }) => (
                          <tr key={u.id}>
                            <th scope="row" className="px-4 py-3 font-normal">
                              <Link href={`/universities/${u.slug}`} className="hover:text-accent">{localized(u, "name", locale)}</Link>
                            </th>
                            {cells.map((r, i) =>
                              r ? (
                                <td key={i} className="px-4 py-3 font-semibold">{r.rank_label ?? `#${r.rank}`}</td>
                              ) : (
                                <td key={i} className="px-4 py-3 text-ink-subtle">{t.rankings.notListed}</td>
                              ),
                            )}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </details>
              )}
            </div>
          )}
        </section>

        <section aria-labelledby="subject">
          <SectionHeading id="subject" title={t.rankings.bySubject} />
          {bySubject.length ? (
            <ul className="divide-y divide-line rounded-[var(--radius-card)] border border-line">
              {bySubject.map((r) => {
                const u = uniById.get(r.university_id);
                const s = sourceById.get(r.source_id);
                return (
                  <li key={r.id} className="flex flex-wrap items-center gap-3 px-4 py-3 text-sm">
                    <span className="font-semibold">{r.rank_label ?? `#${r.rank}`}</span>
                    <span>{r.subject}</span>
                    <span className="text-ink-muted">{u ? localized(u, "name", locale) : ""}</span>
                    <span className="ml-auto text-xs text-ink-subtle">{s?.name} {r.year}</span>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="text-sm text-ink-muted">{t.rankings.noSubject}</p>
          )}
        </section>

        <section aria-labelledby="pvp">
          <SectionHeading id="pvp" title={t.rankings.publicVsPrivate} subtitle={t.rankings.platformNote} />
          <div className="card p-4">
            <RankingChart
              data={stats}
              labels={{ universities: t.rankings.universities, programs: t.rankings.programs, withWebsite: t.rankings.withWebsite }}
            />
          </div>
        </section>

        <section id="methodology" aria-labelledby="method" className="scroll-mt-24">
          <SectionHeading id="method" title={t.rankings.methodologyTitle} />
          <ul className="grid gap-3 md:grid-cols-2">
            {t.rankings.methodology.map((m) => (
              <li key={m} className="card p-4 text-sm text-ink-muted">{m}</li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
