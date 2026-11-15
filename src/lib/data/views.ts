import type { Locale, Province, UniversitySummary } from "./types";
import type { Dataset } from "./dataset";
import type { MapProvince, MapUniversity } from "@/components/map/university-map-explorer";
import { localized } from "@/lib/utils";

/**
 * Serializable props for the client map explorer: one marker per campus that
 * has a citable location. Campuses without coordinates are never guessed.
 */
export function toMapItems(list: UniversitySummary[], ds: Pick<Dataset, "campuses" | "provinces">, locale: Locale): MapUniversity[] {
  const byUni = new Map(list.map((u) => [u.id, u]));
  const provinceById = new Map(ds.provinces.map((p) => [p.id, p]));
  return ds.campuses
    .filter((c) => c.lat != null && c.lng != null && byUni.has(c.university_id))
    .map((c) => {
      const u = byUni.get(c.university_id)!;
      const province = provinceById.get(c.province_id ?? u.province_id) ?? null;
      return {
        id: c.id,
        universityId: u.id,
        slug: u.slug,
        name: localized(u, "name", locale)!,
        campusName: c.is_main && u.campus_count === 1 ? null : localized(c, "name", locale),
        abbreviation: u.abbreviation,
        logoUrl: u.logo_url,
        type: u.type,
        provinceSlug: province?.slug ?? null,
        provinceName: province ? localized(province, "name", locale) : null,
        address: localized(c, "address", locale),
        lat: c.lat!,
        lng: c.lng!,
        approximate: c.coordinate_accuracy === "approximate",
      };
    });
}

export function toMapProvinces(provinces: Province[], locale: Locale): MapProvince[] {
  return provinces.map((p) => ({ slug: p.slug, name: localized(p, "name", locale)!, lat: p.lat, lng: p.lng }));
}
