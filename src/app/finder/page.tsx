import type { Metadata } from "next";
import { Compass } from "lucide-react";
import { getI18n } from "@/lib/i18n/server";
import { getDataset, getUniversitySummaries } from "@/lib/data/repository";
import type { FilterableUniversity } from "@/lib/data/filters";
import { localized } from "@/lib/utils";
import { PageHeader } from "@/components/ui/section";
import { FinderWizard } from "@/components/finder/finder-wizard";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.finder.title, description: t.finder.subtitle };
}

export default async function FinderPage() {
  const [{ t, locale }, ds, all] = await Promise.all([getI18n(), getDataset(), getUniversitySummaries()]);

  // Only the fields the filters read go to the browser.
  const items: FilterableUniversity[] = all.map((u) => ({
    name_en: u.name_en,
    name_km: u.name_km,
    abbreviation: u.abbreviation,
    type: u.type,
    supervising_ministry: u.supervising_ministry,
    founded_year: u.founded_year,
    campus_provinces: u.campus_provinces.map(({ slug, name_en, name_km }) => ({ slug, name_en, name_km })),
    majors: u.majors.map(({ slug, name_en, name_km }) => ({ slug, name_en, name_km })),
    min_tuition_usd: u.min_tuition_usd,
    scholarship_count: u.scholarship_count,
    best_rank: u.best_rank ? { rank: u.best_rank.rank } : null,
    admission_windows: u.admission_windows,
    fee_count: u.fee_count,
    campus_coords: [],
  }));

  const counts = new Map<string, number>();
  all.forEach((u) => u.campus_provinces.forEach((p) => counts.set(p.slug, (counts.get(p.slug) ?? 0) + 1)));
  const provinces = ds.provinces
    .filter((p) => counts.has(p.slug))
    .sort((a, b) => (counts.get(b.slug) ?? 0) - (counts.get(a.slug) ?? 0))
    .map((p) => ({ value: p.slug, label: localized(p, "name", locale)! }));
  const majors = ds.majors.map((m) => ({ value: m.slug, label: localized(m, "name", locale)! }));

  return (
    <>
      <PageHeader
        title={t.finder.title}
        subtitle={t.finder.subtitle}
        eyebrow={<><Compass className="size-4" aria-hidden /> {t.nav.finder}</>}
      />
      <div className="container-page py-10">
        <FinderWizard items={items} majors={majors} provinces={provinces} pricedCount={all.filter((u) => u.min_tuition_usd != null).length} />
      </div>
    </>
  );
}
