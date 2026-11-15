"use server";
import { z } from "zod";
import { revalidatePath } from "next/cache";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export type ProfileState = { ok?: boolean; error?: string } | null;

const schema = z.object({
  full_name: z.string().trim().min(2).max(120),
  province_id: z.string().uuid().nullable(),
  bac_year: z.coerce.number().int().min(1990).max(2100).nullable(),
});

/** Users may only update their own non-privileged profile fields (RLS + column grants). */
export async function updateProfile(_: ProfileState, form: FormData): Promise<ProfileState> {
  const sb = await createSupabaseServerClient();
  if (!sb) return { error: "notConfigured" };
  const { data } = await sb.auth.getUser();
  if (!data.user) return { error: "auth" };
  const parsed = schema.safeParse({
    full_name: form.get("full_name"),
    province_id: form.get("province_id") || null,
    bac_year: form.get("bac_year") || null,
  });
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "validation" };
  const { error } = await sb.from("profiles").update(parsed.data).eq("id", data.user.id);
  if (error) return { error: error.message };
  revalidatePath("/", "layout");
  return { ok: true };
}
