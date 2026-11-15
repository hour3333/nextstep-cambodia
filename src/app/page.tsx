import Link from "next/link";
import { Compass, ArrowRight, Award, BookOpen, Building2, GraduationCap, MapPin, Scale, Sparkles } from "lucide-react";
import { getI18n } from "@/lib/i18n/server";
import { fmt } from "@/lib/i18n/config";
import { getDataset, getUniversitySummaries } from "@/lib/data/repository";
import { toMapItems, toMapProvinces } from "@/lib/data/views";
import { admissionSteps } from "@/lib/content/guides";
import { cn, formatDate, localized } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Blobs, SectionHeading, Notice } from "@/components/ui/section";
import { HeroSearch } from "@/components/home/hero-search";
import { UniversityCard } from "@/components/university/university-card";
import { UniversityMonogram } from "@/components/university/monogram";
import { MajorIcon } from "@/components/shared/major-icon";
import { TrustBadge } from "@/components/shared/trust-badge";
import { DeadlineBadge } from "@/components/shared/deadline-badge";
import { UniversityMapExplorer } from "@/components/map/university-map-explorer";

/** Rotating soft tones for icon tiles. */
const TONES = [
  "bg-accent-soft text-accent",
  "bg-grape-soft text-grape-ink",
  "bg-mint-soft text-mint-ink",
  "bg-sun-soft text-sun-ink",
  "bg-coral-soft text-coral-ink",
];
const STEP_TONES = ["bg-accent", "bg-grape", "bg-mint-ink", "bg-coral-ink"];

export default async function HomePage() {
  const [{ t, locale }, ds, universities] = await Promise.all([getI18n(), getDataset(), getUniversitySummaries()]);

  const featured = (universities.some((u) => u.is_featured) ? universities.filter((u) => u.is_featured) : universities).slice(0, 6);
  const provincesWithUnis = new Set(universities.map((u) => u.province_id));
  const provinceOptions = ds.provinces
    .filter((p) => provincesWithUnis.has(p.id))
    .map((p) => ({ slug: p.slug, name: localized(p, "name", locale)! }));
  const majorOptions = ds.majors.map((m) => ({ slug: m.slug, name: localized(m, "name", locale)! }));
  const majorCounts = new Map(ds.majors.map((m) => [m.id, universities.filter((u) => u.majors.some((x) => x.id === m.id)).length]));
  const provinceCounts = new Map<string, number>();
  universities.forEach((u) => provinceCounts.set(u.province_id, (provinceCounts.get(u.province_id) ?? 0) + 1));

  // Popular shortcuts are computed from the data, not hand-picked.
  const popularMajors = [...ds.majors].sort((a, b) => (majorCounts.get(b.id) ?? 0) - (majorCounts.get(a.id) ?? 0)).slice(0, 3);
  const popularProvinces = ds.provinces
    .filter((p) => provinceCounts.has(p.id))
    .sort((a, b) => (provinceCounts.get(b.id) ?? 0) - (provinceCounts.get(a.id) ?? 0))
    .slice(0, 3);

  const scholarships = [...ds.scholarships]
    .sort((a, b) => (a.deadline ?? "9999").localeCompare(b.deadline ?? "9999"))
    .slice(0, 3);
  const news = [...ds.news].sort((a, b) => b.published_at.localeCompare(a.published_at)).slice(0, 3);
  const unverified = universities.some((u) => u.verification_status !== "verified");
  const showcase = featured.slice(0, 3);

  const quickPaths = [
    { href: "/universities", icon: Building2, title: t.home.exploreUniversities, body: fmt(t.common.universitiesCount, { count: universities.length }), tone: TONES[0] },
    { href: "/majors", icon: BookOpen, title: t.nav.majors, body: t.home.byMajorSubtitle, tone: TONES[1] },
    { href: "/bac-ii", icon: GraduationCap, title: t.nav.bacHub, body: t.home.admissionSubtitle, tone: TONES[3] },
    { href: "/scholarships", icon: Award, title: t.nav.scholarships, body: t.home.scholarshipsSubtitle, tone: TONES[4] },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line bg-friendly">
        <Blobs />
        <div className="container-page relative grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.25fr_1fr]">
          <div>
            <p className="eyebrow">
              <Sparkles className="size-4" aria-hidden /> {t.home.heroEyebrow}
            </p>
            <h1 className="mt-5 max-w-3xl text-4xl font-bold tracking-tight text-ink sm:text-5xl lg:text-[3.5rem] lg:leading-[1.15]">
              {t.home.heroTitle}
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-ink-muted">{t.home.heroSubtitle}</p>
          </div>

          {/* Visual: real featured universities, floating. Decorative duplicate of the list below. */}
          <div aria-hidden className="relative hidden h-80 lg:block">
            <div className="absolute inset-6 rounded-[2rem] bg-gradient-to-br from-accent to-grape opacity-90 shadow-[var(--shadow-pop)]" />
            <div className="bg-dots absolute inset-6 rounded-[2rem] opacity-30 invert" />
            <div className="absolute -right-2 top-0 size-20 rounded-full bg-sun shadow-lg" />
            <div className="absolute bottom-2 left-0 size-12 rounded-full bg-coral shadow-lg" />
            {showcase.map((u, i) => (
              <div
                key={u.id}
                className={cn(
                  "absolute flex w-64 items-center gap-3 rounded-2xl bg-surface p-3 shadow-[var(--shadow-pop)] animate-float",
                  i === 0 && "left-0 top-10",
                  i === 1 && "right-0 top-32 [animation-delay:1.5s]",
                  i === 2 && "bottom-6 left-12 [animation-delay:3s]",
                )}
              >
                <UniversityMonogram seed={u.slug} name={localized(u, "name", locale)!} abbreviation={u.abbreviation} logoUrl={u.logo_url} className="size-11" />
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{localized(u, "name", locale)}</p>
                  <p className="flex items-center gap-1 text-xs text-ink-subtle">
                    <MapPin className="size-3 text-coral" />
                    {u.province ? localized(u.province, "name", locale) : ""}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-2 lg:-mt-4">
            <div className="max-w-4xl">
              <HeroSearch t={t} provinces={provinceOptions} majors={majorOptions} />
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="mr-1 text-sm font-medium text-ink-subtle">{t.home.popular}</span>
              {popularMajors.map((m) => (
                <Link key={m.id} href={`/universities?major=${m.slug}`} className="chip">
                  <MajorIcon slug={m.slug} className="size-4 text-grape" />
                  {localized(m, "name", locale)}
                </Link>
              ))}
              {popularProvinces.map((p) => (
                <Link key={p.id} href={`/universities?province=${p.slug}`} className="chip">
                  <MapPin className="size-4 text-coral" aria-hidden />
                  {localized(p, "name", locale)}
                </Link>
              ))}
            </div>
            <Link
              href="/finder"
              className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-sun-soft px-4 text-sm font-semibold text-sun-ink transition-colors hover:bg-sun hover:text-ink"
            >
              <Compass className="size-4" aria-hidden /> {t.directory.finderCta} {t.directory.finderButton}
              <ArrowRight className="size-4" aria-hidden />
            </Link>
            <dl className="mt-10 grid max-w-xl grid-cols-3 gap-3">
              {[
                [universities.length, t.home.statUniversities, "text-accent"],
                [provincesWithUnis.size, t.home.statProvinces, "text-coral-ink"],
                [ds.majors.length, t.home.statMajors, "text-mint-ink"],
              ].map(([n, label, color]) => (
                <div key={String(label)} className="flex flex-col-reverse rounded-2xl border border-line/80 bg-surface/70 p-4 backdrop-blur">
                  <dt className="text-xs text-ink-muted sm:text-sm">{label}</dt>
                  <dd className={cn("text-3xl font-bold tracking-tight", String(color))} style={{ fontFamily: "var(--font-display)" }}>{n}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Quick paths */}
      <section className="container-page py-14" aria-labelledby="quick">
        <h2 id="quick" className="mb-6 text-xl font-bold tracking-tight sm:text-2xl">{t.home.quickTitle}</h2>
        <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {quickPaths.map((q) => (
            <li key={q.href}>
              <Link href={q.href} className="card card-hover group flex h-full flex-col p-4 sm:p-5">
                <span className={cn("grid size-11 place-items-center rounded-2xl transition-transform duration-200 group-hover:-rotate-6 group-hover:scale-105 sm:size-12", q.tone)}>
                  <q.icon className="size-5 sm:size-6" aria-hidden />
                </span>
                <span className="mt-3 flex items-center justify-between gap-2 text-sm font-semibold text-ink sm:mt-4 sm:text-base" style={{ fontFamily: "var(--font-display)" }}>
                  {q.title}
                  <ArrowRight className="hidden size-4 shrink-0 text-accent transition-transform duration-200 group-hover:translate-x-1 sm:block" aria-hidden />
                </span>
                <span className="mt-1 hidden text-sm text-ink-muted sm:line-clamp-2">{q.body}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Featured universities */}
      <section className="container-page pb-16" aria-labelledby="featured">
        <SectionHeading
          id="featured"
          title={t.home.featuredTitle}
          subtitle={t.home.featuredSubtitle}
          action={<ButtonLink href="/universities" variant="secondary" size="sm">{t.common.seeAll} <ArrowRight className="size-4" aria-hidden /></ButtonLink>}
        />
        {unverified && <Notice tone="warning" className="mb-6">{t.trust.starterNotice}</Notice>}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((u, i) => (
            <UniversityCard key={u.id} u={u} t={t} locale={locale} priority={i < 3} />
          ))}
        </div>
      </section>

      {/* Explore by major */}
      <section className="bg-surface-sunken py-16" aria-labelledby="by-major">
        <div className="container-page">
          <SectionHeading
            id="by-major"
            title={t.home.byMajorTitle}
            subtitle={t.home.byMajorSubtitle}
            action={<ButtonLink href="/majors" variant="secondary" size="sm">{t.nav.majors} <ArrowRight className="size-4" aria-hidden /></ButtonLink>}
          />
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {ds.majors.map((m, i) => (
              <li key={m.id}>
                <Link href={`/majors/${m.slug}`} className="card card-hover group flex h-full flex-col items-start gap-3 p-4 sm:flex-row sm:items-center">
                  <span className={cn("grid size-11 shrink-0 place-items-center rounded-xl transition-transform duration-200 group-hover:scale-110", TONES[i % TONES.length])}>
                    <MajorIcon slug={m.slug} className="size-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold leading-snug text-ink">{localized(m, "name", locale)}</span>
                    <span className="text-xs text-ink-subtle">{fmt(t.common.universitiesCount, { count: majorCounts.get(m.id) ?? 0 })}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Explore by location */}
      <section className="container-page py-16" aria-labelledby="by-location">
        <SectionHeading
          id="by-location"
          title={t.home.byLocationTitle}
          subtitle={t.home.byLocationSubtitle}
          action={<ButtonLink href="/map" variant="secondary" size="sm">{t.home.openMap} <ArrowRight className="size-4" aria-hidden /></ButtonLink>}
        />
        <UniversityMapExplorer compact items={toMapItems(universities, ds, locale)} provinces={toMapProvinces(ds.provinces, locale)} />
      </section>

      {/* Admission guide */}
      <section className="bg-surface-sunken py-16" aria-labelledby="admission">
        <div className="container-page">
          <SectionHeading
            id="admission"
            title={t.home.admissionTitle}
            subtitle={t.home.admissionSubtitle}
            action={<ButtonLink href="/admissions" variant="secondary" size="sm">{t.home.readGuide} <ArrowRight className="size-4" aria-hidden /></ButtonLink>}
          />
          {/* Swipeable row on phones, grid from sm up. */}
          <ol className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
            {admissionSteps.map((s, i) => (
              <li key={i} className="card relative w-[80%] shrink-0 snap-start p-5 sm:w-auto">
                <span
                  className={cn("grid size-10 place-items-center rounded-2xl text-base font-bold text-white", STEP_TONES[i % STEP_TONES.length])}
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {i + 1}
                </span>
                <h3 className="mt-4 font-semibold">
                  {s.href ? <Link href={s.href} className="hover:text-accent">{s.title[locale]}</Link> : s.title[locale]}
                </h3>
                <p className="mt-1.5 line-clamp-3 text-sm text-ink-muted">{s.body[locale]}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Scholarships */}
      <section className="container-page py-16" aria-labelledby="scholarships">
        <SectionHeading
          id="scholarships"
          title={t.home.scholarshipsTitle}
          subtitle={t.home.scholarshipsSubtitle}
          action={<ButtonLink href="/scholarships" variant="secondary" size="sm">{t.home.viewScholarships} <ArrowRight className="size-4" aria-hidden /></ButtonLink>}
        />
        <div className="grid gap-5 md:grid-cols-3">
          {scholarships.map((s) => (
            <article key={s.id} className="card card-hover group relative flex flex-col p-5">
              <span className="grid size-11 place-items-center rounded-xl bg-coral-soft text-coral-ink">
                <Award className="size-5" aria-hidden />
              </span>
              <div className="mt-4 flex flex-wrap gap-1.5">
                <TrustBadge status={s.verification_status} t={t} />
                <DeadlineBadge deadline={s.deadline} />
              </div>
              <h3 className="mt-3 font-semibold leading-snug">
                <Link href={`/scholarships#${s.slug}`} className="after:absolute after:inset-0 after:content-[''] group-hover:text-accent">
                  {localized(s, "name", locale)}
                </Link>
              </h3>
              <p className="mt-1 text-sm text-ink-muted">{localized(s, "provider", locale)}</p>
              <p className="mt-3 line-clamp-3 text-sm text-ink-muted">{localized(s, "eligibility", locale) ?? t.common.notAvailable}</p>
              <span aria-hidden className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-medium text-accent">
                {t.common.viewDetails} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </article>
          ))}
        </div>
      </section>

      {/* Compare + assistant */}
      <section className="container-page grid gap-5 pb-16 md:grid-cols-2">
        <div className="relative flex flex-col overflow-hidden rounded-[var(--radius-card)] bg-gradient-to-br from-accent to-accent-ink p-8 text-white shadow-[var(--shadow-pop)]">
          <div aria-hidden className="absolute -right-10 -top-10 size-40 rounded-full bg-white/10" />
          <div aria-hidden className="absolute -bottom-8 right-16 size-16 rounded-full bg-sun/80" />
          <span className="relative grid size-12 place-items-center rounded-2xl bg-white/15">
            <Scale className="size-6" aria-hidden />
          </span>
          <h2 className="relative mt-5 text-2xl font-bold tracking-tight">{t.home.compareTitle}</h2>
          <p className="relative mt-2 text-white/80">{t.home.compareSubtitle}</p>
          <div className="relative mt-auto pt-6">
            <ButtonLink href="/compare" className="bg-white text-accent-ink shadow-none hover:bg-sun-soft">
              {t.home.startComparing} <ArrowRight className="size-4" aria-hidden />
            </ButtonLink>
          </div>
        </div>
        <div className="relative flex flex-col overflow-hidden rounded-[var(--radius-card)] border border-grape/15 bg-grape-soft p-8">
          <div aria-hidden className="absolute -right-8 -top-8 size-32 rounded-full bg-grape/10" />
          <span className="relative grid size-12 place-items-center rounded-2xl bg-grape text-white">
            <Sparkles className="size-6" aria-hidden />
          </span>
          <h2 className="relative mt-5 text-2xl font-bold tracking-tight">{t.home.assistantTitle}</h2>
          <p className="relative mt-2 text-ink-muted">{t.home.assistantSubtitle}</p>
          <div className="relative mt-auto pt-6">
            <ButtonLink href="/assistant" variant="secondary">
              {t.home.askAssistant} <ArrowRight className="size-4" aria-hidden />
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* News */}
      <section className="bg-surface-sunken py-16" aria-labelledby="news">
        <div className="container-page">
          <SectionHeading
            id="news"
            title={t.home.newsTitle}
            subtitle={t.home.newsSubtitle}
            action={<ButtonLink href="/news" variant="secondary" size="sm">{t.home.allNews} <ArrowRight className="size-4" aria-hidden /></ButtonLink>}
          />
          <div className="grid gap-5 md:grid-cols-3">
            {news.map((n) => (
              <article key={n.id} className="card card-hover group relative flex flex-col p-5">
                <div className="flex flex-wrap items-center gap-1.5 text-xs text-ink-subtle">
                  <Badge tone="accent">{t.news.categories[n.category]}</Badge>
                  {n.is_demo && <Badge tone="warning">{t.trust.demo}</Badge>}
                  <time dateTime={n.published_at}>{formatDate(n.published_at, locale)}</time>
                </div>
                <h3 className="mt-3 font-semibold leading-snug">
                  <Link href={`/news/${n.slug}`} className="after:absolute after:inset-0 after:content-[''] group-hover:text-accent">
                    {localized(n, "title", locale)}
                  </Link>
                </h3>
                <p className="mt-2 line-clamp-3 text-sm text-ink-muted">{localized(n, "summary", locale)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
