"use client";

import Link from "next/link";
import { useState } from "react";
import { RotateCcw, Sparkles } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { fmt } from "@/lib/i18n/config";
import { quiz, recommendMajors } from "@/lib/content/quiz";
import type { InterestTag, Major } from "@/lib/data/types";
import { Button } from "@/components/ui/button";
import { MajorIcon } from "@/components/shared/major-icon";
import { cn, localized } from "@/lib/utils";

export function MajorQuiz({ majors }: { majors: Major[] }) {
  const { t, locale } = useI18n();
  const [started, setStarted] = useState(false);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const done = step >= quiz.length;

  const reset = () => {
    setAnswers({});
    setStep(0);
  };

  if (!started) {
    return (
      <div className="card flex flex-col items-start gap-4 bg-ink p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div>
          <h2 className="flex items-center gap-2 text-xl font-semibold"><Sparkles className="size-5 text-blue-300" aria-hidden />{t.majors.quizTitle}</h2>
          <p className="mt-1 text-gray-300">{t.majors.quizSubtitle}</p>
        </div>
        <Button onClick={() => setStarted(true)} className="bg-white text-ink hover:bg-gray-100" size="lg">{t.majors.startQuiz}</Button>
      </div>
    );
  }

  if (done) {
    const tags = Object.entries(answers).flatMap(([qid, idx]) => quiz.find((q) => q.id === qid)!.options[idx].tags) as InterestTag[];
    const results = recommendMajors(majors, tags);
    return (
      <section className="card p-6 sm:p-8" aria-live="polite">
        <h2 className="text-xl font-semibold">{t.majors.resultsTitle}</h2>
        <p className="mt-1 text-sm text-ink-muted">{t.majors.resultsNote}</p>
        <ol className="mt-5 grid gap-3 md:grid-cols-3">
          {results.map(({ major }, i) => (
            <li key={major.id}>
              <Link href={`/majors/${major.slug}`} className="flex h-full flex-col rounded-xl border border-line p-4 hover:border-accent hover:bg-accent-soft/40">
                <span className="text-xs font-medium text-accent">#{i + 1}</span>
                <span className="mt-1 flex items-center gap-2 font-semibold"><MajorIcon slug={major.slug} className="size-5 text-accent" />{localized(major, "name", locale)}</span>
                <span className="mt-2 line-clamp-3 text-sm text-ink-muted">{localized(major, "description", locale)}</span>
              </Link>
            </li>
          ))}
        </ol>
        <Button variant="secondary" className="mt-5" onClick={reset}><RotateCcw className="size-4" aria-hidden /> {t.majors.retake}</Button>
      </section>
    );
  }

  const q = quiz[step];
  return (
    <section className="card p-6 sm:p-8">
      <div className="mb-1 h-1.5 overflow-hidden rounded-full bg-surface-muted" aria-hidden>
        <div className="h-full rounded-full bg-accent transition-all" style={{ width: `${(step / quiz.length) * 100}%` }} />
      </div>
      <p className="mt-3 text-sm text-ink-subtle">{fmt(t.majors.questionOf, { n: step + 1, total: quiz.length })}</p>
      <fieldset className="mt-2">
        <legend className="text-xl font-semibold">{q.prompt[locale]}</legend>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {q.options.map((o, i) => (
            <label
              key={i}
              className={cn(
                "flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent",
                answers[q.id] === i ? "border-accent bg-accent-soft" : "border-line hover:bg-surface-muted",
              )}
            >
              <input type="radio" name={q.id} className="sr-only" checked={answers[q.id] === i} onChange={() => setAnswers((a) => ({ ...a, [q.id]: i }))} />
              <span className={cn("size-4 shrink-0 rounded-full border-2", answers[q.id] === i ? "border-accent bg-accent" : "border-line-strong")} aria-hidden />
              {o.label[locale]}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="mt-6 flex justify-between">
        <Button variant="ghost" onClick={() => (step === 0 ? setStarted(false) : setStep(step - 1))}>← {t.common.back}</Button>
        <Button disabled={answers[q.id] == null} onClick={() => setStep(step + 1)}>
          {step === quiz.length - 1 ? t.majors.seeResults : t.common.next} →
        </Button>
      </div>
    </section>
  );
}
