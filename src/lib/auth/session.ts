import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { Profile } from "@/lib/data/types";

export interface SessionUser {
  id: string;
  email: string | null;
  profile: Profile | null;
}

/** Current signed-in user (validated with Supabase Auth), or null. */
export const getSessionUser = cache(async (): Promise<SessionUser | null> => {
  const sb = await createSupabaseServerClient();
  if (!sb) return null;
  const { data, error } = await sb.auth.getUser();
  if (error || !data.user) return null;
  const { data: profile } = await sb.from("profiles").select("*").eq("id", data.user.id).maybeSingle();
  return { id: data.user.id, email: data.user.email ?? null, profile: (profile as Profile) ?? null };
});

export const isStaff = (u: SessionUser | null) =>
  u?.profile?.role === "admin" || u?.profile?.role === "editor";

/** Gate for /admin. Editors manage content; only admins manage users. */
export async function requireStaff(): Promise<SessionUser> {
  const user = await getSessionUser();
  if (!user) redirect("/login?next=/admin");
  if (!isStaff(user)) redirect("/dashboard?denied=1");
  return user;
}
