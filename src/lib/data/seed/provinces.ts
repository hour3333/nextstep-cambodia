import type { Province } from "@/lib/data/types";
import { seedId } from "@/lib/utils";

/**
 * Cambodia's 24 provinces and the capital, Phnom Penh.
 * lat/lng are approximate provincial-capital coordinates used only to
 * centre the map when a province filter is selected.
 */
const raw: [slug: string, en: string, km: string, lat: number, lng: number][] = [
  ["phnom-penh", "Phnom Penh", "ភ្នំពេញ", 11.5564, 104.9282],
  ["banteay-meanchey", "Banteay Meanchey", "បន្ទាយមានជ័យ", 13.5859, 102.9737],
  ["battambang", "Battambang", "បាត់ដំបង", 13.0957, 103.2022],
  ["kampong-cham", "Kampong Cham", "កំពង់ចាម", 11.9934, 105.4635],
  ["kampong-chhnang", "Kampong Chhnang", "កំពង់ឆ្នាំង", 12.2505, 104.6656],
  ["kampong-speu", "Kampong Speu", "កំពង់ស្ពឺ", 11.4533, 104.5209],
  ["kampong-thom", "Kampong Thom", "កំពង់ធំ", 12.7111, 104.8887],
  ["kampot", "Kampot", "កំពត", 10.6104, 104.1815],
  ["kandal", "Kandal", "កណ្ដាល", 11.4823, 104.9474],
  ["kep", "Kep", "កែប", 10.4829, 104.3167],
  ["koh-kong", "Koh Kong", "កោះកុង", 11.6153, 102.9838],
  ["kratie", "Kratie", "ក្រចេះ", 12.4881, 106.0188],
  ["mondulkiri", "Mondulkiri", "មណ្ឌលគិរី", 12.4558, 107.1881],
  ["oddar-meanchey", "Oddar Meanchey", "ឧត្ដរមានជ័យ", 14.1818, 103.5100],
  ["pailin", "Pailin", "ប៉ៃលិន", 12.8489, 102.6093],
  ["preah-sihanouk", "Preah Sihanouk", "ព្រះសីហនុ", 10.6253, 103.5234],
  ["preah-vihear", "Preah Vihear", "ព្រះវិហារ", 13.8077, 104.9800],
  ["prey-veng", "Prey Veng", "ព្រៃវែង", 11.4868, 105.3253],
  ["pursat", "Pursat", "ពោធិ៍សាត់", 12.5388, 103.9192],
  ["ratanakiri", "Ratanakiri", "រតនគិរី", 13.7394, 106.9873],
  ["siem-reap", "Siem Reap", "សៀមរាប", 13.3633, 103.8564],
  ["stung-treng", "Stung Treng", "ស្ទឹងត្រែង", 13.5259, 105.9683],
  ["svay-rieng", "Svay Rieng", "ស្វាយរៀង", 11.0879, 105.7993],
  ["takeo", "Takeo", "តាកែវ", 10.9908, 104.7850],
  ["tbong-khmum", "Tbong Khmum", "ត្បូងឃ្មុំ", 11.9154, 105.6514],
];

export const provinces: Province[] = raw.map(([slug, name_en, name_km, lat, lng]) => ({
  id: seedId(`province:${slug}`),
  slug,
  name_en,
  name_km,
  lat,
  lng,
}));

export const provinceId = (slug: string) => seedId(`province:${slug}`);
