"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { siteUrl } from "@/lib/utils";

export type AuthState = { error?: "invalid" | "generic" | "validation" | "notConfigured"; message?: string; ok?: "checkEmail" } | null;

const credentials = z.object({
  email: z.string().trim().email().max(254),
  password: z.string().min(8).max(128),
});

/** Only allow same-site relative redirects after login. */
function safeNext(next: FormDataEntryValue | null): string {
  const n = typeof next === "string" ? next : "";
  return n.startsWith("/") && !n.startsWith("//") ? n : "/dashboard";
}

export async function loginAction(_: AuthState, form: FormData): Promise<AuthState> {
  const sb = await createSupabaseServerClient();
  if (!sb) return { error: "notConfigured" };
  const parsed = credentials.safeParse({ email: form.get("email"), password: form.get("password") });
  if (!parsed.success) return { error: "validation", message: parsed.error.issues[0]?.message };
  const { error } = await sb.auth.signInWithPassword(parsed.data);
  if (error) return { error: error.status === 400 ? "invalid" : "generic" };
  revalidatePath("/", "layout");
  redirect(safeNext(form.get("next")));
}

const registration = credentials.extend({ fullName: z.string().trim().min(2).max(120) });

export async function registerAction(_: AuthState, form: FormData): Promise<AuthState> {
  const sb = await createSupabaseServerClient();
  if (!sb) return { error: "notConfigured" };
  const parsed = registration.safeParse({
    email: form.get("email"),
    password: form.get("password"),
    fullName: form.get("fullName"),
  });
  if (!parsed.success) return { error: "validation", message: parsed.error.issues[0]?.message };
  const { data, error } = await sb.auth.signUp({
    email: parsed.data.email,
    password: parsed.data.password,
    options: {
      // Stored in auth.users.raw_user_meta_data; the handle_new_user trigger copies it to profiles.
      data: { full_name: parsed.data.fullName },
      emailRedirectTo: `${siteUrl()}/auth/callback`,
    },
  });
  if (error) return { error: "generic", message: error.message };
  if (!data.session) return { ok: "checkEmail" };
  revalidatePath("/", "layout");
  redirect("/dashboard");
}

export async function logoutAction() {
  const sb = await createSupabaseServerClient();
  await sb?.auth.signOut();
  revalidatePath("/", "layout");
  redirect("/");
}
