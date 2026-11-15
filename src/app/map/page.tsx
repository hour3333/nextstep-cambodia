import type { Metadata } from "next";
import { Map as MapIcon } from "lucide-react";
import { getI18n } from "@/lib/i18n/server";
import { fmt } from "@/lib/i18n/config";
import { getDataset, getUniversitySummaries } from "@/lib/data/repository";
import { toMapItems, toMapProvinces } from "@/lib/data/views";
import { UniversityMapExplorer } from "@/components/map/university-map-explorer";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.map.title, description: t.map.subtitle };
}

export default async function MapPage({ searchParams }: { searchParams: Promise<{ province?: string }> }) {
  const [{ t, locale }, ds, list, sp] = await Promise.all([getI18n(), getDataset(), getUniversitySummaries(), searchParams]);
  const items = toMapItems(list, ds, locale);
  return (
    <div className="relative">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-friendly [mask-image:linear-gradient(black_40%,transparent)]" />
      <div className="container-page relative py-8">
        <div className="mb-6">
          <p className="eyebrow mb-3">
            <MapIcon className="size-4" aria-hidden /> {fmt(t.map.mapped, { count: items.length })}
          </p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{t.map.title}</h1>
          <p className="mt-2 max-w-2xl text-ink-muted">{t.map.subtitle}</p>
        </div>
        <UniversityMapExplorer
          items={items}
          totalUniversities={list.length}
          provinces={toMapProvinces(ds.provinces, locale)}
          initialProvince={typeof sp.province === "string" ? sp.province : undefined}
        />
      </div>
    </div>
  );
}
