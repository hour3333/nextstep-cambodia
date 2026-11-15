import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { LucideIcon } from "lucide-react";
import { Award, BookOpen, Building2, CalendarDays, ClipboardList, ExternalLink, Globe, Info, Mail, MapPin, MapPinned, MessageCircle, Phone, Star, Wallet } from "lucide-react";
import { getI18n } from "@/lib/i18n/server";
import { fmt } from "@/lib/i18n/config";
import { getUniversityDetail } from "@/lib/data/repository";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import type { FacilityKind } from "@/lib/data/types";
import { formatDate, localized, localizedList } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { NotAvailable, Notice } from "@/components/ui/section";
import { TrustBadge, TrustLine } from "@/components/shared/trust-badge";
import { DeadlineBadge } from "@/components/shared/deadline-badge";
import { MajorIcon } from "@/components/shared/major-icon";
import { UniversityCover } from "@/components/university/university-cover";
import { UniversityMonogram } from "@/components/university/monogram";
import { SectionTabs } from "@/components/university/section-tabs";
import { TuitionTable } from "@/components/university/tuition-table";
import { CompareToggleButton, SaveUniversityButton } from "@/components/university/save-compare-buttons";
import { CampusMap } from "@/components/map/campus-map";
import { ReviewForm } from "@/components/university/review-form";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const [{ slug }, { locale, t }] = await Promise.all([params, getI18n()]);
  const u = await getUniversityDetail(slug);
  if (!u) return { title: t.common.notFoundTitle };
  return {
    title: localized(u, "name", locale)!,
    description: localized(u, "intro", locale) ?? `${localized(u, "name", locale)} — ${u.province ? localized(u.province, "name", locale) : ""}`,
  };
}

function Section({ id, title, icon: Icon, tone, children }: { id: string; title: string; icon: LucideIcon; tone: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-32">
      <h2 id={`${id}-h`} className="mb-6 flex items-center gap-3 text-2xl font-bold tracking-tight">
        <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${tone}`}>
          <Icon className="size-5" aria-hidden />
        </span>
        {title}
      </h2>
      {children}
    </section>
  );
}

/** Friendly "nothing here yet" panel used for missing sections. */
function Missing({ icon: Icon, text, children }: { icon: LucideIcon; text: string; children?: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-4 rounded-[var(--radius-card)] border border-dashed border-line-strong bg-surface-sunken p-5 sm:flex-row sm:items-center">
      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-surface text-ink-subtle shadow-[var(--shadow-card)]">
        <Icon className="size-5" aria-hidden />
      </span>
      <p className="flex-1 text-sm text-ink-muted">{text}</p>
      {children && <div className="flex flex-wrap gap-2">{children}</div>}
    </div>
  );
}

export default async function UniversityPage({ params }: Props) {
  const [{ slug }, { t, locale }] = await Promise.all([params, getI18n()]);
  const u = await getUniversityDetail(slug);
  if (!u) notFound();

  const name = localized(u, "name", locale)!;
  const province = u.province ? localized(u.province, "name", locale)! : t.common.notAvailable;
  const intro = localized(u, "intro", locale);
  const history = localized(u, "history", locale);
  const tabs = Object.entries(t.university.tabs) as [string, string][];
  const facilitiesByKind = new Map<FacilityKind, typeof u.facilities>();
  u.facilities.forEach((f) => facilitiesByKind.set(f.kind, [...(facilitiesByKind.get(f.kind) ?? []), f]));
  const avgRating = u.reviews.length ? u.reviews.reduce((s, r) => s + r.rating, 0) / u.reviews.length : null;

  return (
    <article>
      {/* Header */}
      <header className="border-b border-line bg-surface">
        <div className="relative h-32 sm:h-48">
          <UniversityCover name={name} abbreviation={u.abbreviation} coverUrl={u.cover_url} seed={u.slug} className="absolute inset-0" priority hideText />
          <nav aria-label="Breadcrumb" className="container-page relative pt-4">
            <ol className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-sm text-ink-muted shadow-sm backdrop-blur">
              <li><Link href="/universities" className="hover:text-accent">{t.nav.universities}</Link></li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="font-medium text-ink">{u.abbreviation ?? name}</li>
            </ol>
          </nav>
        </div>
        <div className="container-page pb-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-6">
            <UniversityMonogram
              seed={u.slug}
              name={name}
              abbreviation={u.abbreviation}
              logoUrl={u.logo_url}
              large
              className="-mt-10 size-20 ring-4 ring-surface sm:-mt-12 sm:size-24"
            />
            <div className="min-w-0 flex-1 sm:pt-4">
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{name}</h1>
              {locale === "km" && u.name_en !== name && <p className="mt-1 text-ink-muted">{u.name_en}</p>}
              {locale === "en" && u.name_km && <p className="mt-1 font-[family-name:var(--font-khmer)] text-ink-muted" lang="km">{u.name_km}</p>}
            </div>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <Badge tone={u.type === "public" ? "accent" : "warm"}>{u.type === "public" ? t.common.public : t.common.private}</Badge>
            <TrustBadge status={u.verification_status} t={t} />
            {avgRating && (
              <Badge tone="warning"><Star className="size-3.5 fill-current" aria-hidden /> {avgRating.toFixed(1)} ({u.reviews.length})</Badge>
            )}
          </div>
          <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              [MapPin, "bg-coral-soft text-coral-ink", t.common.province, province],
              [CalendarDays, "bg-sun-soft text-sun-ink", t.common.founded, u.founded_year ?? t.common.notAvailable],
              [Building2, "bg-mint-soft text-mint-ink", t.university.campuses, u.campus_count],
              [BookOpen, "bg-grape-soft text-grape-ink", t.common.majors, u.majors.length || t.common.notAvailable],
            ].map(([Icon, tone, label, value]) => {
              const I = Icon as LucideIcon;
              return (
                <div key={String(label)} className="flex items-center gap-3 rounded-2xl border border-line bg-surface p-3">
                  <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${tone}`}><I className="size-5" aria-hidden /></span>
                  <div className="min-w-0">
                    <dt className="text-xs leading-snug text-ink-subtle">{String(label)}</dt>
                    <dd className="truncate font-semibold text-ink">{String(value)}</dd>
                  </div>
                </div>
              );
            })}
          </dl>
          <div className="mt-6 flex flex-wrap gap-2">
            {u.website && (
              <ButtonLink href={u.website} external>
                <Globe className="size-4" aria-hidden /> {t.common.officialWebsite}
              </ButtonLink>
            )}
            <SaveUniversityButton id={u.id} />
            <CompareToggleButton id={u.id} />
          </div>
        </div>
      </header>

      <SectionTabs tabs={tabs} label={t.university.tabs.overview} />

      <div className="container-page space-y-14 py-10">
        {u.verification_status !== "verified" && <Notice tone="warning">{t.trust.starterNotice}</Notice>}

        {/* Overview */}
        <Section id="overview" title={t.university.tabs.overview} icon={Info} tone="bg-accent-soft text-accent">
          <div className="grid gap-8 lg:grid-cols-[1fr_22rem]">
            <div className="prose-plain text-ink-muted">
              <p>
                {intro ??
                  fmt(t.university.introFallback, {
                    name,
                    type: u.type === "public" ? t.university.typePublic : t.university.typePrivate,
                    province,
                  })}
              </p>
              {!intro && <p className="text-sm italic text-ink-subtle">{t.university.introMissing}</p>}
              <h3 className="mt-6 font-semibold text-ink">{t.university.history}</h3>
              {history ? <p>{history}</p> : <NotAvailable label={t.common.notAvailable} />}
              {u.gallery_urls.length > 0 && (
                <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {u.gallery_urls.map((src) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img key={src} src={src} alt={name} className="aspect-[4/3] rounded-lg object-cover" loading="lazy" />
                  ))}
                </div>
              )}
            </div>
            <aside className="card h-fit p-5">
              <h3 className="font-semibold">{t.university.keyFacts}</h3>
              <dl className="mt-3 space-y-3 text-sm">
                {[
                  [t.common.type, u.type === "public" ? t.common.public : t.common.private],
                  ...(u.type === "public"
                    ? [[t.university.supervisingMinistry, u.supervising_ministry ? t.university.ministries[u.supervising_ministry] : null] as const]
                    : []),
                  [t.common.province, province],
                  [t.common.founded, u.founded_year],
                  [t.common.address, localized(u, "address", locale)],
                ].map(([label, value]) => (
                  <div key={String(label)} className="grid grid-cols-[7rem_1fr] gap-2">
                    <dt className="text-ink-subtle">{label}</dt>
                    <dd>{value ?? <NotAvailable label={t.common.notAvailable} />}</dd>
                  </div>
                ))}
                <div className="grid grid-cols-[7rem_1fr] gap-2">
                  <dt className="text-ink-subtle">{t.common.website}</dt>
                  <dd className="min-w-0">
                    {u.website ? (
                      <a href={u.website} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 break-all text-accent hover:underline">
                        {u.website.replace(/^https?:\/\//, "")} <ExternalLink className="size-3 shrink-0" aria-hidden />
                      </a>
                    ) : (
                      <NotAvailable label={t.common.notAvailable} />
                    )}
                  </dd>
                </div>
                <div className="grid grid-cols-[7rem_1fr] gap-2">
                  <dt className="text-ink-subtle">{t.common.contact}</dt>
                  <dd className="space-y-1">
                    {u.email && <a href={`mailto:${u.email}`} className="flex items-center gap-1 text-accent hover:underline"><Mail className="size-3.5" aria-hidden />{u.email}</a>}
                    {u.phone && <a href={`tel:${u.phone}`} className="flex items-center gap-1 text-accent hover:underline"><Phone className="size-3.5" aria-hidden />{u.phone}</a>}
                    {!u.email && !u.phone && <NotAvailable label={t.common.notAvailable} />}
                  </dd>
                </div>
              </dl>
              <div className="mt-4 border-t border-line pt-3">
                <p className="mb-2 text-xs font-medium text-ink-subtle">{t.university.dataQuality}</p>
                <TrustLine record={u} t={t} locale={locale} />
              </div>
            </aside>
          </div>
        </Section>

        {/* Programs */}
        <Section id="programs" title={t.university.tabs.programs} icon={BookOpen} tone="bg-grape-soft text-grape-ink">
          <h3 className="font-semibold">{t.university.faculties}</h3>
          {u.faculties.length ? (
            <ul className="mt-3 grid gap-3 sm:grid-cols-2">
              {u.faculties.map((f) => (
                <li key={f.id} className="card p-4">
                  <p className="font-medium">{localized(f, "name", locale)}</p>
                  {f.departments.length > 0 && (
                    <ul className="mt-2 list-disc pl-5 text-sm text-ink-muted">
                      {f.departments.map((d) => <li key={d.id}>{localized(d, "name", locale)}</li>)}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-sm text-ink-muted">{t.university.noFaculties}</p>
          )}

          <h3 className="mt-8 font-semibold">{t.university.reportedFields}</h3>
          {u.programs.some((p) => p.verification_status !== "verified") && (
            <p className="mt-1 text-sm text-ink-subtle">{t.university.reportedFieldsNote}</p>
          )}
          {u.programs.length ? (
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {u.programs.map((p, i) => (
                <li key={p.id} className="card card-hover group relative flex items-start gap-3 p-4">
                  <span className={`grid size-11 shrink-0 place-items-center rounded-xl ${["bg-accent-soft text-accent", "bg-grape-soft text-grape-ink", "bg-mint-soft text-mint-ink", "bg-sun-soft text-sun-ink", "bg-coral-soft text-coral-ink"][i % 5]}`}>
                    {p.major ? <MajorIcon slug={p.major.slug} className="size-5" /> : <BookOpen className="size-5" aria-hidden />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold leading-snug">
                      {p.major ? (
                        <Link href={`/majors/${p.major.slug}`} className="after:absolute after:inset-0 after:content-[''] group-hover:text-accent">
                          {localized(p, "name", locale) ?? localized(p.major, "name", locale)}
                        </Link>
                      ) : (
                        localized(p, "name", locale) ?? t.common.notAvailable
                      )}
                    </p>
                    {localized(p, "description", locale) && <p className="mt-1 text-xs text-ink-muted">{localized(p, "description", locale)}</p>}
                    <p className="mt-1 text-sm text-ink-muted">
                      {t.university.degreeLevels[p.degree_level]}
                      {" · "}
                      {p.duration_years ? fmt(t.common.years, { count: p.duration_years }) : <span className="text-ink-subtle">{t.university.duration}: {t.common.notAvailable}</span>}
                    </p>
                    <div className="mt-2"><TrustBadge status={p.verification_status} t={t} /></div>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-sm text-ink-muted">{t.common.notAvailable}</p>
          )}
        </Section>

        {/* Tuition */}
        <Section id="tuition" title={t.university.tuitionTitle} icon={Wallet} tone="bg-mint-soft text-mint-ink">
          {u.tuition.length ? (
            <TuitionTable fees={u.tuition} t={t} locale={locale} />
          ) : (
            <Missing icon={Wallet} text={t.university.noTuition}>
              {u.website && <ButtonLink href={u.website} external variant="secondary" size="sm">{t.common.officialWebsite} <ExternalLink className="size-3.5" aria-hidden /></ButtonLink>}
            </Missing>
          )}
        </Section>

        {/* Admission */}
        <Section id="admission" title={t.university.tabs.admission} icon={ClipboardList} tone="bg-sun-soft text-sun-ink">
          {u.admissions.length || u.admission_periods.length ? (
            <div className="grid gap-6 md:grid-cols-2">
              {u.admissions.map((a) => (
                <div key={a.id} className="card space-y-4 p-5 md:col-span-2">
                  {[
                    [t.university.requirements, localizedList(a, "requirements", locale)],
                    [t.university.documents, localizedList(a, "documents", locale)],
                    [t.university.process, localizedList(a, "process", locale)],
                  ].map(([title, items]) => (
                    <div key={title as string}>
                      <h3 className="font-semibold">{title as string}</h3>
                      {(items as string[]).length ? (
                        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-ink-muted">
                          {(items as string[]).map((x) => <li key={x}>{x}</li>)}
                        </ul>
                      ) : (
                        <NotAvailable label={t.common.notAvailable} />
                      )}
                    </div>
                  ))}
                  <div>
                    <h3 className="font-semibold">{t.university.entranceExam}</h3>
                    <p className="mt-1 text-sm text-ink-muted">{localized(a, "entrance_exam", locale) ?? t.common.notAvailable}</p>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                    <TrustLine record={a} t={t} locale={locale} />
                    {a.application_url && <ButtonLink href={a.application_url} external size="sm">{t.university.applyOfficial} <ExternalLink className="size-3.5" aria-hidden /></ButtonLink>}
                  </div>
                </div>
              ))}
              {u.admission_periods.length > 0 && (
                <div className="card p-5 md:col-span-2">
                  <h3 className="font-semibold">{t.university.deadlines}</h3>
                  <ul className="mt-3 divide-y divide-line">
                    {u.admission_periods.map((p) => (
                      <li key={p.id} className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-sm">
                        <span>{localized(p, "label", locale)}{p.academic_year ? ` · ${p.academic_year}` : ""}</span>
                        <span className="flex items-center gap-2 text-ink-muted">
                          {formatDate(p.opens_on, locale) ?? "—"} → <DeadlineBadge deadline={p.closes_on} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ) : (
            <Missing icon={ClipboardList} text={t.university.noAdmission}>
              <ButtonLink href="/admissions" variant="secondary" size="sm">{t.university.generalGuide} →</ButtonLink>
              {u.website && <ButtonLink href={u.website} external size="sm">{t.common.officialWebsite} <ExternalLink className="size-3.5" aria-hidden /></ButtonLink>}
            </Missing>
          )}
        </Section>

        {/* Scholarships */}
        <Section id="scholarships" title={t.university.tabs.scholarships} icon={Award} tone="bg-coral-soft text-coral-ink">
          {u.scholarships.length ? (
            <ul className="grid gap-4 md:grid-cols-2">
              {u.scholarships.map((s) => (
                <li key={s.id} className="card p-5">
                  <div className="flex flex-wrap gap-1.5"><TrustBadge status={s.verification_status} t={t} /><DeadlineBadge deadline={s.deadline} /></div>
                  <h3 className="mt-2 font-semibold">{localized(s, "name", locale)}</h3>
                  <dl className="mt-3 space-y-2 text-sm">
                    <div><dt className="text-ink-subtle">{t.scholarships.eligibility}</dt><dd>{localized(s, "eligibility", locale) ?? t.common.notAvailable}</dd></div>
                    <div><dt className="text-ink-subtle">{t.scholarships.coverage}</dt><dd>{localized(s, "coverage", locale) ?? s.amount_text ?? t.common.notAvailable}</dd></div>
                  </dl>
                  <Link href={`/scholarships#${s.slug}`} className="mt-3 inline-block text-sm font-medium text-accent hover:underline">{t.common.viewDetails} →</Link>
                </li>
              ))}
            </ul>
          ) : (
            <Missing icon={Award} text={t.university.noScholarships}>
              <ButtonLink href="/scholarships" variant="secondary" size="sm">{t.university.seeAllScholarships} →</ButtonLink>
            </Missing>
          )}
        </Section>

        {/* Campus & facilities */}
        <Section id="campus" title={t.university.tabs.campus} icon={MapPinned} tone="bg-mint-soft text-mint-ink">
          <CampusMap campuses={u.campuses} universityName={name} type={u.type} />
          <h3 className="mt-10 text-lg font-semibold">{t.university.facilities}</h3>
          {u.facilities.length ? (
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[...facilitiesByKind.entries()].map(([kind, list]) => (
                <div key={kind} className="card p-4">
                  <p className="font-medium">{t.university.facilityKinds[kind]}</p>
                  <ul className="mt-2 space-y-1 text-sm text-ink-muted">
                    {list.map((f) => <li key={f.id}>{localized(f, "name", locale)}{localized(f, "description", locale) ? ` — ${localized(f, "description", locale)}` : ""}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-3">
              <Missing icon={Building2} text={t.university.noFacilities} />
            </div>
          )}
          <h3 className="mt-10 text-lg font-semibold">{t.university.rankings}</h3>
          {u.rankings.length ? (
            <ul className="mt-3 space-y-2 text-sm">
              {u.rankings.map((r) => (
                <li key={r.id} className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold">{r.rank_label ?? (r.rank != null ? `#${r.rank}` : t.rankings.notRanked)}</span>
                  <span>{r.source?.name} {r.year}{r.subject ? ` · ${r.subject}` : ""}</span>
                  {r.source && <Badge>{t.rankings.kinds[r.source.kind]}</Badge>}
                  {r.source_url && <a href={r.source_url} target="_blank" rel="noopener noreferrer" className="text-accent underline">{t.common.source}</a>}
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-sm text-ink-muted">{t.university.noRankings}</p>
          )}
        </Section>

        {/* Reviews */}
        <Section id="reviews" title={t.university.reviewsTitle} icon={MessageCircle} tone="bg-grape-soft text-grape-ink">
          <div className="grid gap-8 lg:grid-cols-[1fr_24rem]">
            <div>
              {u.reviews.length ? (
                <ul className="space-y-4">
                  {u.reviews.map((r) => (
                    <li key={r.id} className="card p-5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="flex" aria-label={`${r.rating}/5`}>
                          {[1, 2, 3, 4, 5].map((n) => <Star key={n} aria-hidden className={n <= r.rating ? "size-4 fill-amber-400 text-amber-400" : "size-4 text-line-strong"} />)}
                        </span>
                        <time className="text-xs text-ink-subtle" dateTime={r.created_at}>{formatDate(r.created_at, locale)}</time>
                      </div>
                      {r.title && <p className="mt-2 font-medium">{r.title}</p>}
                      <p className="mt-1 whitespace-pre-line text-sm text-ink-muted">{r.comment}</p>
                      <p className="mt-2 text-xs text-ink-subtle">— {r.author_name ?? t.dashboard.guest}</p>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-ink-muted">{t.university.noReviews}</p>
              )}
            </div>
            <ReviewForm universityId={u.id} supabaseEnabled={isSupabaseConfigured()} />
          </div>
        </Section>
      </div>
    </article>
  );
}
