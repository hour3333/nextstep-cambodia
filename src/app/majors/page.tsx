import type { Metadata } from "next";
import Link from "next/link";
import { getI18n } from "@/lib/i18n/server";
import { fmt } from "@/lib/i18n/config";
import { getDataset, getUniversitySummaries } from "@/lib/data/repository";
import { localized } from "@/lib/utils";
import { PageHeader } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";
import { MajorIcon } from "@/components/shared/major-icon";
import { MajorQuiz } from "@/components/majors/major-quiz";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.majors.title, description: t.majors.subtitle };
}

export default async function MajorsPage() {
  const [{ t, locale }, ds, unis] = await Promise.all([getI18n(), getDataset(), getUniversitySummaries()]);
  return (
    <>
      <PageHeader title={t.majors.title} subtitle={t.majors.subtitle} />
      <div className="container-page space-y-10 py-10">
        <MajorQuiz majors={ds.majors} />
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ds.majors.map((m) => {
            const count = unis.filter((u) => u.majors.some((x) => x.id === m.id)).length;
            return (
              <li key={m.id}>
                <Link href={`/majors/${m.slug}`} className="card flex h-full flex-col p-5 transition-shadow hover:shadow-[var(--shadow-pop)]">
                  <div className="flex items-center gap-3">
                    <span className="grid size-11 place-items-center rounded-xl bg-accent-soft text-accent"><MajorIcon slug={m.slug} className="size-5" /></span>
                    <div>
                      <h2 className="font-semibold leading-snug">{localized(m, "name", locale)}</h2>
                      <Badge className="mt-1">{t.majors.categories[m.category]}</Badge>
                    </div>
                  </div>
                  <p className="mt-3 line-clamp-3 text-sm text-ink-muted">{localized(m, "description", locale)}</p>
                  <div className="mt-auto flex items-center justify-between pt-4 text-xs text-ink-subtle">
                    <span>{fmt(t.common.years, { count: m.typical_duration_years })}</span>
                    <span>{fmt(t.common.universitiesCount, { count })}</span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}
