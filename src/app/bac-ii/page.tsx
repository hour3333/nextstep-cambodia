import type { Metadata } from "next";
import Link from "next/link";
import { CalendarDays, ChevronDown, ExternalLink, GraduationCap, HeartHandshake, Route } from "lucide-react";
import { getI18n } from "@/lib/i18n/server";
import { admissionSteps, afterGraduation, faqs, officialResources, parentTips } from "@/lib/content/guides";
import { PageHeader, SectionHeading, Notice } from "@/components/ui/section";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.hub.title, description: t.hub.subtitle };
}

export default async function BacHubPage() {
  const { t, locale } = await getI18n();
  const quickLinks = [
    { href: "/majors", label: t.nav.majors, icon: GraduationCap },
    { href: "/admissions", label: t.nav.admissions, icon: Route },
    { href: "/scholarships", label: t.nav.scholarships, icon: HeartHandshake },
    { href: "/universities", label: t.nav.universities, icon: CalendarDays },
  ];
  return (
    <>
      <PageHeader title={t.hub.title} subtitle={t.hub.subtitle} />
      <div className="container-page space-y-16 py-10">
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {quickLinks.map(({ href, label, icon: Icon }) => (
            <li key={href}>
              <Link href={href} className="card flex items-center gap-3 p-4 hover:border-accent/40">
                <Icon className="size-5 text-accent" aria-hidden /> <span className="font-medium">{label}</span>
              </Link>
            </li>
          ))}
        </ul>

        <section aria-labelledby="prep">
          <SectionHeading id="prep" title={t.home.admissionTitle} subtitle={t.home.admissionSubtitle} />
          <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {admissionSteps.map((s, i) => (
              <li key={i} className="card p-4">
                <span className="text-xs font-semibold text-accent">{i + 1}</span>
                <p className="mt-1 font-medium">{s.title[locale]}</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="dates">
          <SectionHeading id="dates" title={t.hub.datesTitle} />
          <Notice>{t.hub.datesNote}</Notice>
        </section>

        <section aria-labelledby="faq">
          <SectionHeading id="faq" title={t.hub.faqTitle} />
          <div className="divide-y divide-line rounded-[var(--radius-card)] border border-line">
            {faqs.map((f) => (
              <details key={f.q.en} className="group px-5 py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">
                  {f.q[locale]}
                  <ChevronDown className="size-4 shrink-0 transition-transform group-open:rotate-180" aria-hidden />
                </summary>
                <p className="mt-2 text-ink-muted">{f.a[locale]}</p>
              </details>
            ))}
          </div>
        </section>

        <div className="grid gap-6 md:grid-cols-2">
          <section aria-labelledby="parents" className="card p-6">
            <h2 id="parents" className="flex items-center gap-2 text-xl font-semibold"><HeartHandshake className="size-5 text-accent" aria-hidden />{t.hub.parentsTitle}</h2>
            <ul className="mt-4 space-y-2 text-ink-muted">
              {parentTips.map((p) => <li key={p.en} className="flex gap-2"><span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden />{p[locale]}</li>)}
            </ul>
          </section>
          <section aria-labelledby="after" className="card p-6">
            <h2 id="after" className="flex items-center gap-2 text-xl font-semibold"><Route className="size-5 text-accent" aria-hidden />{t.hub.afterTitle}</h2>
            <ul className="mt-4 space-y-2 text-ink-muted">
              {afterGraduation.map((p) => <li key={p.en} className="flex gap-2"><span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden />{p[locale]}</li>)}
            </ul>
          </section>
        </div>

        <section aria-labelledby="resources">
          <SectionHeading id="resources" title={t.hub.resourcesTitle} />
          <ul className="grid gap-3 md:grid-cols-2">
            {officialResources.map((r) => (
              <li key={r.url}>
                <a href={r.url} target="_blank" rel="noopener noreferrer" className="card flex items-center justify-between gap-3 p-4 hover:border-accent/40">
                  <span className="font-medium">{r.label[locale]}</span>
                  <ExternalLink className="size-4 text-ink-subtle" aria-hidden />
                </a>
              </li>
            ))}
            <li>
              <Link href="/news?category=guide" className="card flex items-center justify-between gap-3 p-4 hover:border-accent/40">
                <span className="font-medium">{t.news.categories.guide}</span>
                <span className="text-ink-subtle">→</span>
              </Link>
            </li>
          </ul>
        </section>
      </div>
    </>
  );
}
