import type { Metadata } from "next";
import { getI18n } from "@/lib/i18n/server";
import { getDataset } from "@/lib/data/repository";
import { PageHeader, Notice } from "@/components/ui/section";
import { ScholarshipBrowser, type ScholarshipRow } from "@/components/scholarships/scholarship-browser";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.scholarships.title, description: t.scholarships.subtitle };
}

export default async function ScholarshipsPage() {
  const [{ t }, ds] = await Promise.all([getI18n(), getDataset()]);
  const uniById = new Map(ds.universities.map((u) => [u.id, u]));
  const rows: ScholarshipRow[] = ds.scholarships.map((s) => {
    const u = s.university_id ? uniById.get(s.university_id) : undefined;
    return { ...s, university: u ? { slug: u.slug, name_en: u.name_en, name_km: u.name_km } : null };
  });
  return (
    <>
      <PageHeader title={t.scholarships.title} subtitle={t.scholarships.subtitle} />
      <div className="container-page space-y-6 py-10">
        {rows.some((r) => r.verification_status === "demo") && <Notice tone="warning">{t.trust.demoNotice}</Notice>}
        <ScholarshipBrowser items={rows} />
      </div>
    </>
  );
}
