"use server";

import { revalidatePath, revalidateTag } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireStaff } from "@/lib/auth/session";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { getResource } from "./resources";
import { parseRecord, type FieldErrors } from "./validation";

export type SaveState = { errors?: FieldErrors; message?: string } | null;

function refreshCatalogue() {
  revalidateTag("catalogue", "max");
  revalidatePath("/", "layout");
}

/**
 * Create or update a record. Authorisation is enforced twice: requireStaff()
 * here, and Row Level Security in the database (is_staff()).
 */
export async function saveRecord(resourceKey: string, id: string | null, _: SaveState, form: FormData): Promise<SaveState> {
  const staff = await requireStaff();
  const resource = getResource(resourceKey);
  if (!resource) return { message: "Unknown resource" };
  if (resource.adminOnly && staff.profile?.role !== "admin") return { message: "Admins only" };

  const { data, errors } = parseRecord(resource, form, staff.profile?.full_name || staff.email || "admin");
  if (Object.keys(errors).length) return { errors, message: "Please fix the highlighted fields." };

  const sb = (await createSupabaseServerClient())!;
  const query = id ? sb.from(resource.table).update(data).eq("id", id) : sb.from(resource.table).insert(data);
  const { error } = await query;
  if (error) return { message: error.code === "23505" ? "A record with this slug already exists." : error.message };

  refreshCatalogue();
  redirect(`/admin/${resource.key}?saved=1`);
}

export async function deleteRecord(resourceKey: string, id: string) {
  const staff = await requireStaff();
  const resource = getResource(resourceKey);
  if (!resource || (resource.adminOnly && staff.profile?.role !== "admin")) return;
  if (!z.string().uuid().safeParse(id).success) return;
  const sb = (await createSupabaseServerClient())!;
  const { error } = await sb.from(resource.table).delete().eq("id", id);
  if (error) throw new Error(error.message);
  refreshCatalogue();
  redirect(`/admin/${resource.key}?deleted=1`);
}

export async function moderateReview(id: string, status: "approved" | "rejected" | "pending") {
  await requireStaff();
  if (!z.string().uuid().safeParse(id).success || !["approved", "rejected", "pending"].includes(status)) return;
  const sb = (await createSupabaseServerClient())!;
  const { error } = await sb.from("student_reviews").update({ status, moderated_at: new Date().toISOString() }).eq("id", id);
  if (error) throw new Error(error.message);
  refreshCatalogue();
  revalidatePath("/admin/reviews");
}

export async function setUserRole(id: string, role: "student" | "editor" | "admin") {
  const staff = await requireStaff();
  if (staff.profile?.role !== "admin") throw new Error("Admins only");
  if (!z.string().uuid().safeParse(id).success || !["student", "editor", "admin"].includes(role)) return;
  if (id === staff.id && role !== "admin") throw new Error("You cannot remove your own admin role");
  const sb = (await createSupabaseServerClient())!;
  const { error } = await sb.from("profiles").update({ role }).eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/admin/users");
}

const notification = z.object({
  title: z.string().trim().min(3).max(140),
  body: z.string().trim().max(1000).optional(),
  link: z.string().trim().max(300).optional(),
});

/** Broadcast a notification to every student (inserted via a SECURITY DEFINER function). */
export async function broadcastNotification(_: SaveState, form: FormData): Promise<SaveState> {
  await requireStaff();
  const parsed = notification.safeParse({
    title: form.get("title"),
    body: form.get("body") || undefined,
    link: form.get("link") || undefined,
  });
  if (!parsed.success) return { message: parsed.error.issues[0]?.message };
  if (parsed.data.link && !parsed.data.link.startsWith("/")) return { message: "Link must be a site path starting with /" };
  const sb = (await createSupabaseServerClient())!;
  const { error } = await sb.rpc("broadcast_notification", {
    p_title: parsed.data.title,
    p_body: parsed.data.body ?? null,
    p_link: parsed.data.link ?? null,
  });
  if (error) return { message: error.message };
  return { message: "Notification sent." };
}
