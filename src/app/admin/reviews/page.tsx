import { adminContext } from "@/lib/admin/data";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { getDataset } from "@/lib/data/repository";
import { moderateReview } from "@/lib/admin/actions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/section";
import type { StudentReview } from "@/lib/data/types";

export default async function ReviewsAdmin({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const [ctx, ds, sp] = await Promise.all([adminContext(), getDataset(), searchParams]);
  const status = ["pending", "approved", "rejected"].includes(sp.status ?? "") ? sp.status! : "pending";
  let reviews: StudentReview[] = [];
  if (ctx.mode === "supabase") {
    const sb = (await createSupabaseServerClient())!;
    const { data, error } = await sb.from("student_reviews").select("*").eq("status", status).order("created_at", { ascending: false }).limit(200);
    if (error) throw new Error(error.message);
    reviews = (data ?? []) as StudentReview[];
  }
  const uniName = new Map(ds.universities.map((u) => [u.id, u.name_en]));
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold tracking-tight">Review moderation</h1>
      <nav className="flex gap-2">
        {["pending", "approved", "rejected"].map((s) => (
          <a key={s} href={`/admin/reviews?status=${s}`} aria-current={s === status ? "page" : undefined} className={`rounded-full border px-3 py-1 text-sm ${s === status ? "border-accent bg-accent-soft text-accent" : "border-line text-ink-muted"}`}>{s}</a>
        ))}
      </nav>
      {reviews.length === 0 ? (
        <EmptyState title={ctx.mode === "local" ? "Reviews require Supabase" : `No ${status} reviews`} />
      ) : (
        <ul className="space-y-3">
          {reviews.map((r) => (
            <li key={r.id} className="card p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-medium">{uniName.get(r.university_id) ?? r.university_id}</p>
                <Badge>{r.rating}/5</Badge>
              </div>
              {r.title && <p className="mt-2 font-medium">{r.title}</p>}
              <p className="mt-1 whitespace-pre-line text-sm text-ink-muted">{r.comment}</p>
              <p className="mt-2 text-xs text-ink-subtle">{r.author_name ?? "Anonymous"} · {new Date(r.created_at).toLocaleString("en-GB")}</p>
              <div className="mt-3 flex gap-2">
                {status !== "approved" && <form action={moderateReview.bind(null, r.id, "approved")}><Button type="submit" size="sm">Approve</Button></form>}
                {status !== "rejected" && <form action={moderateReview.bind(null, r.id, "rejected")}><Button type="submit" size="sm" variant="secondary">Reject</Button></form>}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
