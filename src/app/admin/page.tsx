import { adminContext } from "@/lib/admin/data";
import { getDataset, getUniversitySummaries } from "@/lib/data/repository";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { Donut, HorizontalBars } from "@/components/charts/admin-charts";
import { BroadcastForm } from "@/components/admin/broadcast-form";

interface PlatformStats {
  users: number;
  pending_reviews: number;
  applications: number;
  saved_universities: number;
}

export default async function AdminHome() {
  const [ctx, ds, unis] = await Promise.all([adminContext(), getDataset(), getUniversitySummaries()]);
  let platform: PlatformStats | null = null;
  if (ctx.mode === "supabase") {
    const sb = (await createSupabaseServerClient())!;
    const { data } = await sb.rpc("admin_stats");
    platform = (data as PlatformStats) ?? null;
  }

  const byProvince = [...unis.reduce((m, u) => m.set(u.province?.name_en ?? "Unknown", (m.get(u.province?.name_en ?? "Unknown") ?? 0) + 1), new Map<string, number>())]
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
  const byType = [
    { name: "Public", value: unis.filter((u) => u.type === "public").length },
    { name: "Private", value: unis.filter((u) => u.type === "private").length },
  ];
  const trustRecords = [...ds.universities, ...ds.programs, ...ds.campuses, ...ds.tuition, ...ds.scholarships, ...ds.admissions];
  const byStatus = (["verified", "unverified", "demo"] as const).map((s) => ({ name: s, value: trustRecords.filter((r) => r.verification_status === s).length }));

  const cards = [
    ["Universities", ds.universities.length],
    ["Campuses", ds.campuses.length],
    ["Programs", ds.programs.length],
    ["Scholarships", ds.scholarships.length],
    ["Tuition records", ds.tuition.length],
    ["Rankings", ds.rankings.length],
    ["Registered users", platform?.users ?? "—"],
    ["Pending reviews", platform?.pending_reviews ?? "—"],
    ["Tracked applications", platform?.applications ?? "—"],
    ["Saved universities", platform?.saved_universities ?? "—"],
  ] as const;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold tracking-tight">Platform statistics</h1>
      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
        {cards.map(([label, value]) => (
          <div key={label} className="card p-4">
            <dt className="text-xs text-ink-subtle">{label}</dt>
            <dd className="mt-1 text-2xl font-semibold">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="grid gap-6 xl:grid-cols-2">
        <section className="card p-5">
          <h2 className="mb-3 font-semibold">Universities by province</h2>
          <HorizontalBars data={byProvince} label="Universities" />
        </section>
        <div className="grid gap-6">
          <section className="card p-5">
            <h2 className="mb-3 font-semibold">Public vs private</h2>
            <Donut data={byType} />
          </section>
          <section className="card p-5">
            <h2 className="mb-1 font-semibold">Data verification status</h2>
            <p className="mb-3 text-xs text-ink-subtle">Universities, programs, campuses, tuition, scholarships and admission records.</p>
            <HorizontalBars data={byStatus} label="Records" />
          </section>
        </div>
      </div>
      <section className="card max-w-2xl p-5">
        <h2 className="mb-3 font-semibold">Send a notification</h2>
        <BroadcastForm disabled={ctx.mode === "local"} />
      </section>
    </div>
  );
}
