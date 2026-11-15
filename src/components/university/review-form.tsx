"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useActionState, useState } from "react";
import { Star } from "lucide-react";
import { submitReview, type ReviewState } from "@/lib/reviews/actions";
import { useI18n } from "@/lib/i18n/client";
import { useStudent } from "@/lib/student/store";
import { Button } from "@/components/ui/button";
import { Notice } from "@/components/ui/section";
import { cn } from "@/lib/utils";

export function ReviewForm({ universityId, supabaseEnabled }: { universityId: string; supabaseEnabled: boolean }) {
  const { t } = useI18n();
  const s = useStudent();
  const pathname = usePathname();
  const [state, action, pending] = useActionState<ReviewState, FormData>(submitReview, null);
  const [rating, setRating] = useState(0);

  if (!supabaseEnabled) return <Notice>{t.auth.notConfigured}</Notice>;
  if (!s.userId)
    return (
      <p className="text-sm text-ink-muted">
        <Link href={`/login?next=${encodeURIComponent(pathname)}`} className="font-medium text-accent hover:underline">
          {t.nav.login}
        </Link>{" "}
        — {t.university.loginToReview}
      </p>
    );
  if (state?.ok) return <Notice>{t.university.reviewSubmitted}</Notice>;

  return (
    <form action={action} className="card space-y-4 p-5">
      <h3 className="font-semibold">{t.university.writeReview}</h3>
      <input type="hidden" name="universityId" value={universityId} />
      <fieldset>
        <legend className="label">{t.university.rating}</legend>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((n) => (
            <label key={n} className="cursor-pointer">
              <input type="radio" name="rating" value={n} required className="peer sr-only" onChange={() => setRating(n)} />
              <Star
                aria-label={`${n}/5`}
                className={cn("size-7 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-accent", n <= rating ? "fill-amber-400 text-amber-400" : "text-line-strong")}
              />
            </label>
          ))}
        </div>
      </fieldset>
      <div>
        <label className="label" htmlFor="r-title">{t.university.reviewTitle}</label>
        <input id="r-title" name="title" maxLength={120} className="input" />
      </div>
      <div>
        <label className="label" htmlFor="r-comment">{t.university.comment}</label>
        <textarea id="r-comment" name="comment" required minLength={20} maxLength={2000} rows={4} className="input h-auto py-2" />
      </div>
      {state?.error && (
        <p role="alert" className="text-sm text-danger">
          {state.error === "auth" ? t.university.loginToReview : state.message ?? t.auth.genericError}
        </p>
      )}
      <div className="flex items-center justify-between gap-4">
        <p className="text-xs text-ink-subtle">{t.university.moderationNote}</p>
        <Button type="submit" disabled={pending}>{pending ? t.common.loading : t.common.submit}</Button>
      </div>
    </form>
  );
}
