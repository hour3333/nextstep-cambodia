import type { Metadata } from "next";
import { getI18n } from "@/lib/i18n/server";
import { fmt } from "@/lib/i18n/config";
import { getDataset } from "@/lib/data/repository";
import { getSessionUser } from "@/lib/auth/session";
import { localized } from "@/lib/utils";
import { Notice } from "@/components/ui/section";
import { DashboardView, type DashboardRefs } from "@/components/dashboard/dashboard-view";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.dashboard.title, robots: { index: false } };
}

export default async function DashboardPage({ searchParams }: { searchParams: Promise<{ denied?: string }> }) {
  const [{ t, locale }, ds, user, sp] = await Promise.all([getI18n(), getDataset(), getSessionUser(), searchParams]);
  const provinceById = new Map(ds.provinces.map((p) => [p.id, p]));
  const refs: DashboardRefs = {
    universities: ds.universities
      .map((u) => ({
        id: u.id,
        slug: u.slug,
        name: localized(u, "name", locale)!,
        province: provinceById.get(u.province_id) ? localized(provinceById.get(u.province_id)!, "name", locale) : null,
      }))
      .sort((a, b) => a.name.localeCompare(b.name)),
    scholarships: ds.scholarships.map((s) => ({ id: s.id, slug: s.slug, name: localized(s, "name", locale)!, deadline: s.deadline, demo: s.verification_status === "demo" })),
    provinces: ds.provinces.map((p) => ({ id: p.id, name: localized(p, "name", locale)! })),
  };
  const name = user?.profile?.full_name || user?.email || t.dashboard.guest;
  return (
    <div className="container-page py-10">
      <h1 className="text-3xl font-semibold tracking-tight">{fmt(t.dashboard.welcome, { name })}</h1>
      <p className="mt-1 text-ink-muted">{t.dashboard.title}</p>
      {sp.denied && <Notice tone="warning" className="mt-4">403 — {t.nav.admin}</Notice>}
      <div className="mt-8">
        <DashboardView
          refs={refs}
          profile={user ? { name: user.profile?.full_name ?? null, email: user.email, province_id: user.profile?.province_id ?? null, bac_year: user.profile?.bac_year ?? null } : null}
        />
      </div>
    </div>
  );
}
