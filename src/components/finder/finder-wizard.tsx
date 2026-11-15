"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Building2, Check, Landmark, MapPin, RotateCcw, Sparkles, Wallet } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { fmt } from "@/lib/i18n/config";
import { cn } from "@/lib/utils";
import { filterUniversities, toQueryString, type DirectoryParams, type FilterableUniversity } from "@/lib/data/filters";
import { MajorIcon } from "@/components/shared/major-icon";
import { buttonClasses } from "@/components/ui/button";

interface Option {
  value: string;
  label: string;
}

interface Answers {
  major?: string;
  province?: string;
  maxTuition?: number;
  type?: "public" | "private";
  open?: boolean;
  scholarship?: boolean;
  fees?: boolean;
}

const BUDGETS = [500, 1000, 2000, 5000];
const TOTAL = 5;
const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

/**
 * "Find my school": five skippable questions that build ordinary directory
 * filters. The match count runs on the same filter code as the directory, so
 * the number shown here is the number of results the student will see.
 */
export function FinderWizard({
  items,
  majors,
  provinces,
  pricedCount,
}: {
  items: FilterableUniversity[];
  majors: Option[];
  provinces: Option[];
  /** How many schools publish an official fee (budget answers hide the rest). */
  pricedCount: number;
}) {
  const { t } = useI18n();
  const [step, setStep] = useState(1);
  const [a, setA] = useState<Answers>({});

  const params: DirectoryParams = useMemo(() => ({ ...a, sort: a.maxTuition ? "tuition" : "name" }), [a]);
  const count = useMemo(() => filterUniversities(items, params).length, [items, params]);
  const resultsHref = `/universities${toQueryString(params)}`;

  const choose = (patch: Partial<Answers>) => {
    setA((prev) => ({ ...prev, ...patch }));
    if (step < TOTAL) setStep(step + 1);
  };

  const pill = (selected: boolean) =>
    cn(
      "flex min-h-12 items-center gap-2 rounded-2xl border px-4 py-2.5 text-left text-sm font-medium transition-colors",
      selected ? "border-accent bg-accent-soft text-accent-ink" : "border-line bg-surface text-ink hover:border-accent",
    );

  const majorLabel = majors.find((m) => m.value === a.major)?.label;
  const provinceLabel = provinces.find((p) => p.value === a.province)?.label;
  const summary: { step: number; icon: typeof MapPin; label: string }[] = [
    majorLabel && { step: 1, icon: Sparkles, label: majorLabel },
    provinceLabel && { step: 2, icon: MapPin, label: provinceLabel },
    a.maxTuition && { step: 3, icon: Wallet, label: fmt(t.directory.under, { amount: usd(a.maxTuition) }) },
    a.type && { step: 4, icon: Landmark, label: a.type === "public" ? t.common.public : t.common.private },
  ].filter(Boolean) as { step: number; icon: typeof MapPin; label: string }[];

  return (
    <div className="mx-auto max-w-3xl">
      <div className="card overflow-hidden">
        {/* Progress */}
        <div className="border-b border-line p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3 text-sm">
            <span className="font-semibold text-accent-ink">{fmt(t.finder.stepOf, { step, total: TOTAL })}</span>
            {(summary.length > 0 || a.open || a.scholarship || a.fees) && (
              <button
                type="button"
                onClick={() => {
                  setA({});
                  setStep(1);
                }}
                className="inline-flex min-h-9 items-center gap-1 font-medium text-ink-muted hover:text-accent"
              >
                <RotateCcw className="size-4" aria-hidden /> {t.finder.startOver}
              </button>
            )}
          </div>
          <div className="mt-3 grid grid-cols-5 gap-1.5" aria-hidden>
            {Array.from({ length: TOTAL }, (_, i) => (
              <span key={i} className={cn("h-1.5 rounded-full transition-colors", i < step ? "bg-accent" : "bg-surface-sunken")} />
            ))}
          </div>
          {summary.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-2" aria-label={t.finder.yourAnswers}>
              {summary.map((s) => (
                <li key={s.step}>
                  <button type="button" onClick={() => setStep(s.step)} className="chip">
                    <s.icon className="size-3.5 text-accent" aria-hidden /> {s.label}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Question */}
        <div role="group" aria-labelledby="finder-question" className="p-5 sm:p-6" key={step}>
          {step === 1 && (
            <>
              <h2 id="finder-question" className="text-xl font-bold text-ink sm:text-2xl">{t.finder.qMajor}</h2>
              <div className="mt-5 grid gap-2 sm:grid-cols-2">
                {majors.map((m) => (
                  <button key={m.value} type="button" aria-pressed={a.major === m.value} onClick={() => choose({ major: m.value })} className={pill(a.major === m.value)}>
                    <MajorIcon slug={m.value} className="size-5 shrink-0 text-grape" />
                    {m.label}
                  </button>
                ))}
                <button type="button" aria-pressed={!a.major} onClick={() => choose({ major: undefined })} className={pill(false)}>
                  {t.finder.notSure}
                </button>
              </div>
              <Link href="/majors" className="mt-4 inline-block text-sm font-medium text-accent hover:underline">
                {t.finder.takeQuiz} →
              </Link>
            </>
          )}

          {step === 2 && (
            <>
              <h2 id="finder-question" className="text-xl font-bold text-ink sm:text-2xl">{t.finder.qWhere}</h2>
              <div className="mt-5 grid gap-2 sm:grid-cols-3">
                <button type="button" aria-pressed={!a.province} onClick={() => choose({ province: undefined })} className={pill(!a.province)}>
                  {t.finder.anywhere}
                </button>
                {provinces.map((p) => (
                  <button key={p.value} type="button" aria-pressed={a.province === p.value} onClick={() => choose({ province: p.value })} className={pill(a.province === p.value)}>
                    <MapPin className="size-4 shrink-0 text-coral" aria-hidden />
                    {p.label}
                  </button>
                ))}
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <h2 id="finder-question" className="text-xl font-bold text-ink sm:text-2xl">{t.finder.qBudget}</h2>
              <p className="mt-2 text-sm text-ink-muted">{fmt(t.finder.budgetHint, { count: pricedCount })}</p>
              <div className="mt-5 grid gap-2 sm:grid-cols-2">
                {BUDGETS.map((b) => (
                  <button key={b} type="button" aria-pressed={a.maxTuition === b} onClick={() => choose({ maxTuition: b })} className={pill(a.maxTuition === b)}>
                    <Wallet className="size-4 shrink-0 text-mint-ink" aria-hidden />
                    {fmt(t.directory.under, { amount: usd(b) })}
                  </button>
                ))}
                <button type="button" aria-pressed={!a.maxTuition} onClick={() => choose({ maxTuition: undefined })} className={pill(!a.maxTuition)}>
                  {t.finder.anyBudget}
                </button>
              </div>
            </>
          )}

          {step === 4 && (
            <>
              <h2 id="finder-question" className="text-xl font-bold text-ink sm:text-2xl">{t.finder.qType}</h2>
              <div className="mt-5 grid gap-2 sm:grid-cols-3">
                {(
                  [
                    ["public", t.common.public],
                    ["private", t.common.private],
                  ] as const
                ).map(([v, label]) => (
                  <button key={v} type="button" aria-pressed={a.type === v} onClick={() => choose({ type: v })} className={pill(a.type === v)}>
                    <Building2 className="size-4 shrink-0 text-accent" aria-hidden />
                    {label}
                  </button>
                ))}
                <button type="button" aria-pressed={!a.type} onClick={() => choose({ type: undefined })} className={pill(!a.type)}>
                  {t.finder.either}
                </button>
              </div>
            </>
          )}

          {step === 5 && (
            <>
              <h2 id="finder-question" className="text-xl font-bold text-ink sm:text-2xl">{t.finder.qExtras}</h2>
              <div className="mt-5 grid gap-2">
                {(
                  [
                    ["open", t.directory.openNow],
                    ["scholarship", t.finder.needScholarship],
                    ["fees", t.directory.hasFees],
                  ] as const
                ).map(([key, label]) => (
                  <button key={key} type="button" aria-pressed={!!a[key]} onClick={() => setA((prev) => ({ ...prev, [key]: !prev[key] || undefined }))} className={pill(!!a[key])}>
                    <span className={cn("grid size-5 shrink-0 place-items-center rounded-md border", a[key] ? "border-accent bg-accent text-white" : "border-line-strong")}>
                      {a[key] && <Check className="size-3.5" aria-hidden />}
                    </span>
                    {label}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Live result + navigation */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-surface-sunken p-4 sm:p-5">
          <div className="flex items-center gap-2">
            {step > 1 && (
              <button type="button" onClick={() => setStep(step - 1)} className={buttonClasses("ghost", "sm", "size-11 px-0")} aria-label={t.common.previous}>
                <ArrowLeft className="size-4" aria-hidden />
              </button>
            )}
            <p className="text-sm font-semibold text-ink" aria-live="polite">
              {count ? fmt(t.finder.matches, { count }) : <span className="font-medium text-coral-ink">{t.finder.noMatch}</span>}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {step < TOTAL && (
              <button type="button" onClick={() => setStep(step + 1)} className={buttonClasses("ghost", "sm")}>
                {t.finder.skip}
              </button>
            )}
            {count > 0 && (
              <Link href={resultsHref} className={buttonClasses(step === TOTAL ? "primary" : "secondary", "md")}>
                {fmt(t.finder.seeResults, { count })} <ArrowRight className="size-4" aria-hidden />
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
