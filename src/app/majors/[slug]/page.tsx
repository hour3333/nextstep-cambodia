import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Briefcase, Building2, Clock, GraduationCap, Lightbulb } from "lucide-react";
import { getI18n } from "@/lib/i18n/server";
import { fmt } from "@/lib/i18n/config";
import { getDataset, getUniversitySummaries } from "@/lib/data/repository";
import { localized, localizedList } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Notice } from "@/components/ui/section";
import { MajorIcon } from "@/components/shared/major-icon";
import { UniversityCard } from "@/components/university/university-card";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const [{ slug }, { locale }, ds] = await Promise.all([params, getI18n(), getDataset()]);
  const m = ds.majors.find((x) => x.slug === slug);
  return m ? { title: localized(m, "name", locale)!, description: localized(m, "description", locale)! } : {};
}

export default async function MajorPage({ params }: Props) {
  const [{ slug }, { t, locale }, ds, unis] = await Promise.all([params, getI18n(), getDataset(), getUniversitySummaries()]);
  const m = ds.majors.find((x) => x.slug === slug);
  if (!m) notFound();
  const offering = unis.filter((u) => u.majors.some((x) => x.id === m.id)).sort((a, b) => a.name_en.localeCompare(b.name_en));

  const lists = [
    { icon: GraduationCap, title: t.majors.whatYouLearn, items: localizedList(m, "learn", locale) },
    { icon: Lightbulb, title: t.majors.skills, items: localizedList(m, "skills", locale) },
    { icon: Briefcase, title: t.majors.careers, items: localizedList(m, "careers", locale) },
    { icon: Building2, title: t.majors.industries, items: localizedList(m, "industries", locale) },
  ];

  return (
    <>
      <header className="border-b border-line bg-surface-sunken">
        <div className="container-page py-10 sm:py-14">
          <nav aria-label="Breadcrumb" className="mb-4 text-sm text-ink-subtle">
            <Link href="/majors" className="hover:text-accent">{t.nav.majors}</Link>
          </nav>
          <div className="flex items-center gap-4">
            <span className="grid size-14 place-items-center rounded-2xl bg-accent text-white"><MajorIcon slug={m.slug} className="size-7" /></span>
            <div>
              <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{localized(m, "name", locale)}</h1>
              <Badge className="mt-2">{t.majors.categories[m.category]}</Badge>
            </div>
          </div>
          <p className="mt-6 max-w-3xl text-lg text-ink-muted">{localized(m, "description", locale)}</p>
          <p className="mt-4 flex items-center gap-2 text-sm text-ink-muted">
            <Clock className="size-4" aria-hidden />
            {t.majors.duration}: <strong className="text-ink">{fmt(t.common.years, { count: m.typical_duration_years })}</strong>
            <span className="text-ink-subtle">— {t.majors.durationNote}</span>
          </p>
        </div>
      </header>
      <div className="container-page space-y-12 py-10">
        <div className="grid gap-6 md:grid-cols-2">
          {lists.map(({ icon: Icon, title, items }) => (
            <section key={title} className="card p-6">
              <h2 className="flex items-center gap-2 font-semibold"><Icon className="size-5 text-accent" aria-hidden />{title}</h2>
              <ul className="mt-3 space-y-1.5 text-sm text-ink-muted">
                {items.map((x) => <li key={x} className="flex gap-2"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden />{x}</li>)}
              </ul>
            </section>
          ))}
        </div>
        <section aria-labelledby="offering">
          <h2 id="offering" className="mb-2 text-2xl font-semibold tracking-tight">{t.majors.universitiesOffering}</h2>
          {offering.length ? (
            <>
              <Notice tone="warning" className="mb-6">{t.university.reportedFieldsNote}</Notice>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {offering.map((u) => <UniversityCard key={u.id} u={u} t={t} locale={locale} />)}
              </div>
              <ButtonLink href={`/universities?major=${m.slug}`} variant="secondary" className="mt-6">{t.common.seeAll} →</ButtonLink>
            </>
          ) : (
            <p className="text-ink-muted">{t.majors.noUniversities}</p>
          )}
        </section>
      </div>
    </>
  );
}
