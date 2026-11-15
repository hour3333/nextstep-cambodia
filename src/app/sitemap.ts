import type { MetadataRoute } from "next";
import { getDataset } from "@/lib/data/repository";
import { siteUrl } from "@/lib/utils";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteUrl();
  const ds = await getDataset();
  const statics = ["", "/universities", "/map", "/rankings", "/majors", "/admissions", "/scholarships", "/compare", "/news", "/bac-ii", "/assistant"];
  return [
    ...statics.map((p) => ({ url: `${base}${p}` })),
    ...ds.universities.map((u) => ({ url: `${base}/universities/${u.slug}` })),
    ...ds.majors.map((m) => ({ url: `${base}/majors/${m.slug}` })),
    ...ds.news.map((n) => ({ url: `${base}/news/${n.slug}`, lastModified: n.published_at })),
  ];
}
