import { adminContext } from "@/lib/admin/data";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { setUserRole } from "@/lib/admin/actions";
import { Button } from "@/components/ui/button";
import { EmptyState, Notice } from "@/components/ui/section";
import type { Profile, UserRole } from "@/lib/data/types";

/** Lists profiles only (names, roles). Emails and auth data stay in Supabase Auth. */
export default async function UsersAdmin() {
  const ctx = await adminContext();
  if (ctx.mode === "local") return <EmptyState title="User management requires Supabase" />;
  const isAdmin = ctx.user.profile?.role === "admin";
  const sb = (await createSupabaseServerClient())!;
  const { data, error } = await sb.from("profiles").select("id, full_name, role, created_at").order("created_at", { ascending: false }).limit(500);
  if (error) throw new Error(error.message);
  const users = (data ?? []) as Pick<Profile, "id" | "full_name" | "role" | "created_at">[];
  const roles: UserRole[] = ["student", "editor", "admin"];
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold tracking-tight">Users & roles <span className="text-base font-normal text-ink-subtle">({users.length})</span></h1>
      {!isAdmin && <Notice tone="warning">Only admins can change roles.</Notice>}
      <div className="overflow-x-auto rounded-[var(--radius-card)] border border-line">
        <table className="w-full min-w-[36rem] text-left text-sm">
          <thead className="bg-surface-sunken text-ink-muted">
            <tr><th className="px-4 py-3 font-medium">Name</th><th className="px-4 py-3 font-medium">Joined</th><th className="px-4 py-3 font-medium">Role</th></tr>
          </thead>
          <tbody className="divide-y divide-line">
            {users.map((u) => (
              <tr key={u.id}>
                <td className="px-4 py-2.5">{u.full_name ?? <span className="text-ink-subtle">—</span>}</td>
                <td className="px-4 py-2.5">{new Date(u.created_at).toLocaleDateString("en-GB")}</td>
                <td className="px-4 py-2.5">
                  <div className="flex flex-wrap gap-1">
                    {roles.map((role) => (
                      <form key={role} action={setUserRole.bind(null, u.id, role)}>
                        <Button type="submit" size="sm" variant={u.role === role ? "primary" : "ghost"} disabled={!isAdmin || u.role === role || u.id === ctx.user.id}>
                          {role}
                        </Button>
                      </form>
                    ))}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
