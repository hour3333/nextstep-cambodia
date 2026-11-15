import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Building2, ChevronLeft, ChevronRight, Compass, SearchX } from "lucide-react";
import { getI18n } from "@/lib/i18n/server";
import { fmt } from "@/lib/i18n/config";
import { getDataset, getUniversitySummaries } from "@/lib/data/repository";
import { PAGE_SIZE, filterUniversities, nearestCampusKm, paginate, parseDirectoryParams, toQueryString } from "@/lib/data/filters";
import { cn, localized } from "@/lib/utils";
import { PageHeader, EmptyState, Notice } from "@/components/ui/section";
import { buttonClasses } from "@/components/ui/button";
import { UniversityCard } from "@/components/university/university-card";
import { DirectoryFilters } from "@/components/university/directory-filters";
import { ActiveFilters } from "@/components/university/active-filters";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.directory.title, description: t.directory.subtitle };
}

export default async function UniversitiesPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const [{ t, locale }, ds, all, raw] = await Promise.all([getI18n(), getDataset(), getUniversitySummaries(), searchParams]);
  const params = parseDirectoryParams(raw);
  const results = filterUniversities(all, params);
  const page = paginate(results, params.page ?? 1);

  const provinceIds = new Set(all.map((u) => u.province_id));
  const provinces = ds.provinces
    .filter((p) => provinceIds.has(p.id))
    .map((p) => ({ value: p.slug, label: localized(p, "name", locale)! }));
  const majors = ds.majors.map((m) => ({ value: m.slug, label: localized(m, "name", locale)! }));

  const provinceName = (slug?: string) => {
    const p = slug ? ds.provinces.find((x) => x.slug === slug) : undefined;
    return p ? localized(p, "name", locale) : null;
  };
  const majorName = params.major ? ds.majors.find((m) => m.slug === params.major) : undefined;

  const from = page.total ? (page.page - 1) * PAGE_SIZE + 1 : 0;
  const to = Math.min(page.page * PAGE_SIZE, page.total);

  return (
    <>
      <PageHeader
        title={t.directory.title}
        subtitle={t.directory.subtitle}
        eyebrow={<><Building2 className="size-4" aria-hidden /> {fmt(t.common.universitiesCount, { count: all.length })}</>}
      />
      <div className="container-page grid grid-cols-[minmax(0,1fr)] gap-6 py-6 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-8 lg:py-10">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <Suspense>
            <DirectoryFilters provinces={provinces} majors={majors} />
          </Suspense>
          {/* On phones "Find" is in the tab bar, so the results come first. */}
          <Link href="/finder" className="card card-hover mt-4 hidden items-center gap-3 p-4 lg:flex">
            <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-sun-soft text-sun-ink">
              <Compass className="size-5" aria-hidden />
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-semibold text-ink">{t.directory.finderCta}</span>
              <span className="block text-xs text-ink-muted">{t.directory.finderCtaBody}</span>
            </span>
          </Link>
        </aside>
        <section aria-live="polite" aria-label={t.common.results.replace("{count}", String(page.total))}>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-medium text-ink-muted">
              {fmt(t.directory.showing, { from, to, total: page.total })}
            </p>
          </div>
          <ActiveFilters
            params={params}
            t={t}
            provinceName={provinceName(params.province)}
            majorName={majorName ? localized(majorName, "name", locale) : null}
            capitalName={provinceName("phnom-penh") ?? "Phnom Penh"}
          />
          {page.items.length ? (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {page.items.map((u, i) => (
                <UniversityCard
                  key={u.id}
                  u={u}
                  t={t}
                  locale={locale}
                  priority={i < 3}
                  provinceFilter={params.province}
                  distanceKm={params.near ? nearestCampusKm(u, params.near) : undefined}
                />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={<SearchX className="size-7" />}
              title={t.common.noResults}
              body={t.common.tryDifferent}
              action={<Link href="/universities" className={buttonClasses("primary", "md")}>{t.common.clearFilters}</Link>}
            />
          )}
          {/* Every card already shows its own verification badge, so the general
              notice follows the results instead of pushing them off-screen. */}
          {all.some((u) => u.verification_status !== "verified") && (
            <Notice tone="warning" className="mt-6">{t.trust.starterNotice}</Notice>
          )}
          {page.totalPages > 1 && (
            <nav aria-label="Pagination" className="mt-10 flex flex-wrap items-center justify-center gap-2">
              {page.page > 1 ? (
                <Link
                  href={`/universities${toQueryString(params, { page: page.page - 1 })}`}
                  className={buttonClasses("secondary", "sm", "size-11 px-0")}
                  aria-label={t.common.previous}
                >
                  <ChevronLeft className="size-4" aria-hidden />
                </Link>
              ) : null}
              {Array.from({ length: page.totalPages }, (_, i) => i + 1).map((n) => (
                <Link
                  key={n}
                  href={`/universities${toQueryString(params, { page: n })}`}
                  aria-current={n === page.page ? "page" : undefined}
                  aria-label={fmt(t.common.pageOf, { page: n, total: page.totalPages })}
                  className={cn(
                    "grid size-11 place-items-center rounded-full text-sm font-semibold transition-colors",
                    n === page.page ? "bg-accent text-white shadow-[var(--shadow-button)]" : "text-ink-muted hover:bg-accent-soft hover:text-accent-ink",
                  )}
                >
                  {n}
                </Link>
              ))}
              {page.page < page.totalPages ? (
                <Link
                  href={`/universities${toQueryString(params, { page: page.page + 1 })}`}
                  className={buttonClasses("secondary", "sm", "size-11 px-0")}
                  aria-label={t.common.next}
                >
                  <ChevronRight className="size-4" aria-hidden />
                </Link>
              ) : null}
            </nav>
          )}
        </section>
      </div>
    </>
  );
}
