import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ExternalLink, FileText } from "lucide-react";
import { getI18n } from "@/lib/i18n/server";
import { getUniversityDetailsByIds, getUniversitySummaries } from "@/lib/data/repository";
import { admissionSteps, typicalDocuments } from "@/lib/content/guides";
import { localized } from "@/lib/utils";
import { PageHeader, SectionHeading, Notice } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.admissions.title, description: t.admissions.subtitle };
}

export default async function AdmissionsPage() {
  const [{ t, locale }, summaries] = await Promise.all([getI18n(), getUniversitySummaries()]);
  const details = await getUniversityDetailsByIds(summaries.map((u) => u.id));
  const sorted = details.sort((a, b) => a.name_en.localeCompare(b.name_en));

  return (
    <>
      <PageHeader title={t.admissions.title} subtitle={t.admissions.subtitle} />
      <div className="container-page space-y-16 py-10">
        <section aria-labelledby="steps">
          <SectionHeading id="steps" title={t.admissions.stepsTitle} />
          <ol className="relative space-y-4 before:absolute before:bottom-4 before:left-5 before:top-4 before:w-px before:bg-line">
            {admissionSteps.map((s, i) => (
              <li key={i} className="relative flex gap-4">
                <span className="z-10 grid size-10 shrink-0 place-items-center rounded-full border-4 border-surface bg-accent font-semibold text-white">{i + 1}</span>
                <div className="card flex-1 p-5">
                  <h3 className="font-semibold">{s.title[locale]}</h3>
                  <p className="mt-1.5 text-ink-muted">{s.body[locale]}</p>
                  {s.href && <Link href={s.href} className="mt-2 inline-block text-sm font-medium text-accent hover:underline">{t.common.learnMore} →</Link>}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="docs" className="card p-6">
          <h2 id="docs" className="flex items-center gap-2 text-xl font-semibold"><FileText className="size-5 text-accent" aria-hidden />{t.admissions.documentsTitle}</h2>
          <p className="mt-1 text-sm text-ink-subtle">{t.admissions.documentsNote}</p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {typicalDocuments.map((d) => (
              <li key={d.en} className="flex gap-2 text-sm"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" aria-hidden />{d[locale]}</li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="uni">
          <SectionHeading id="uni" title={t.admissions.uniTitle} subtitle={t.admissions.uniSubtitle} />
          <Notice tone="warning" className="mb-4">{t.trust.starterNotice}</Notice>
          <div className="overflow-x-auto rounded-[var(--radius-card)] border border-line">
            <table className="w-full min-w-[40rem] text-left text-sm">
              <thead className="bg-surface-sunken text-ink-muted">
                <tr>
                  <th scope="col" className="px-4 py-3 font-medium">{t.rankings.university}</th>
                  <th scope="col" className="px-4 py-3 font-medium">{t.common.type}</th>
                  <th scope="col" className="px-4 py-3 font-medium">{t.university.tabs.admission}</th>
                  <th scope="col" className="px-4 py-3 font-medium">{t.common.officialWebsite}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {sorted.map((u) => {
                  const applyUrl = u.admissions.find((a) => a.application_url)?.application_url ?? u.website;
                  return (
                    <tr key={u.id}>
                      <td className="px-4 py-3"><Link href={`/universities/${u.slug}#admission`} className="font-medium hover:text-accent">{localized(u, "name", locale)}</Link></td>
                      <td className="px-4 py-3">{u.type === "public" ? t.common.public : t.common.private}</td>
                      <td className="px-4 py-3">
                        {u.admissions.length ? <Badge tone="success">{t.admissions.hasInfo}</Badge> : <span className="text-ink-subtle">{t.admissions.noInfo}</span>}
                      </td>
                      <td className="px-4 py-3">
                        {applyUrl ? (
                          <a href={applyUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-accent hover:underline">
                            {applyUrl.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")} <ExternalLink className="size-3" aria-hidden />
                          </a>
                        ) : (
                          <span className="text-ink-subtle">{t.common.notAvailable}</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </>
  );
}
