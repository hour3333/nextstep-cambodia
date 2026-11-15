import type { Locale } from "@/lib/data/types";

export const LOCALES: Locale[] = ["km", "en"];
export const DEFAULT_LOCALE: Locale = "km";
export const LOCALE_COOKIE = "NEXT_LOCALE";

export const isLocale = (v: unknown): v is Locale => v === "km" || v === "en";

/** Replace {placeholders} in a dictionary string. */
export function fmt(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));
}
