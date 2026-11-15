import type { Metadata } from "next";
import { adminContext } from "@/lib/admin/data";
import { resources } from "@/lib/admin/resources";
import { AdminNav } from "@/components/admin/admin-nav";
import { Notice } from "@/components/ui/section";

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };

/** Admin UI is English-only (internal tool). Access: editors and admins. */
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const ctx = await adminContext();
  const groups = [
    { title: "Overview", links: [{ href: "/admin", label: "Statistics" }] },
    { title: "Content", links: resources.map((r) => ({ href: `/admin/${r.key}`, label: r.label })) },
    {
      title: "Community",
      links: [
        { href: "/admin/reviews", label: "Review moderation" },
        { href: "/admin/users", label: "Users & roles" },
      ],
    },
  ];
  return (
    <div className="container-page grid gap-8 py-8 lg:grid-cols-[14rem_1fr]" lang="en">
      <aside className="lg:sticky lg:top-32 lg:max-h-[calc(100dvh-9rem)] lg:self-start lg:overflow-y-auto">
        <p className="mb-4 px-3 text-lg font-semibold">Admin</p>
        <AdminNav groups={groups} />
      </aside>
      <div className="min-w-0 space-y-6">
        {ctx.mode === "local" ? (
          <Notice tone="warning">
            <strong>Read-only preview.</strong> Supabase is not configured, so you are viewing the bundled seed data. Set
            NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY, run the migrations, and promote your account with
            <code className="mx-1 rounded bg-white/60 px-1">update profiles set role = &apos;admin&apos; where id = &apos;…&apos;</code>
            to edit content.
          </Notice>
        ) : (
          <p className="text-sm text-ink-muted">
            Signed in as <strong>{ctx.user.profile?.full_name || ctx.user.email}</strong> · role: {ctx.user.profile?.role}
          </p>
        )}
        {children}
      </div>
    </div>
  );
}
