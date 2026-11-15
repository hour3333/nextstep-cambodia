"use server";
import { z } from "zod";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export type ReviewState = { ok?: boolean; error?: "auth" | "validation" | "notConfigured" | "generic"; message?: string } | null;

const schema = z.object({
  universityId: z.string().uuid(),
  rating: z.coerce.number().int().min(1).max(5),
  title: z.string().trim().max(120).optional().transform((v) => v || null),
  comment: z.string().trim().min(20).max(2000),
});

/** Reviews are inserted with status "pending" (enforced by RLS) for moderation. */
export async function submitReview(_: ReviewState, form: FormData): Promise<ReviewState> {
  const sb = await createSupabaseServerClient();
  if (!sb) return { error: "notConfigured" };
  const { data } = await sb.auth.getUser();
  if (!data.user) return { error: "auth" };
  const parsed = schema.safeParse({
    universityId: form.get("universityId"),
    rating: form.get("rating"),
    title: form.get("title") ?? undefined,
    comment: form.get("comment"),
  });
  if (!parsed.success) return { error: "validation", message: parsed.error.issues[0]?.message };
  const { error } = await sb.from("student_reviews").insert({
    university_id: parsed.data.universityId,
    user_id: data.user.id,
    rating: parsed.data.rating,
    title: parsed.data.title,
    comment: parsed.data.comment,
    status: "pending",
  });
  if (error) return { error: "generic", message: error.message };
  return { ok: true };
}
