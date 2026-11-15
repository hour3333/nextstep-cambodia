import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Locale } from "@/lib/data/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

type Bilingual<K extends string> = { [P in `${K}_en` | `${K}_km`]?: unknown };

/**
 * Read a bilingual field for the active locale, falling back to English
 * (and then to null) when the Khmer text is missing.
 */
export function localized<K extends string, T extends Bilingual<K>>(
  record: T,
  key: K,
  locale: Locale,
): string | null {
  const r = record as Record<string, unknown>;
  const primary = r[`${key}_${locale}`];
  if (typeof primary === "string" && primary.trim()) return primary;
  const fallback = r[`${key}_en`];
  return typeof fallback === "string" && fallback.trim() ? fallback : null;
}

/** Same as localized() but for string-array fields. */
export function localizedList<K extends string, T extends Bilingual<K>>(
  record: T,
  key: K,
  locale: Locale,
): string[] {
  const r = record as Record<string, unknown>;
  const primary = r[`${key}_${locale}`];
  if (Array.isArray(primary) && primary.length) return primary as string[];
  const fallback = r[`${key}_en`];
  return Array.isArray(fallback) ? (fallback as string[]) : [];
}

const MONTHS: Record<Locale, string[]> = {
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  km: ["មករា", "កុម្ភៈ", "មីនា", "មេសា", "ឧសភា", "មិថុនា", "កក្កដា", "សីហា", "កញ្ញា", "តុលា", "វិច្ឆិកា", "ធ្នូ"],
};

/**
 * "31 Jan 2027" / "31 មករា 2027" in Phnom Penh time.
 * Month names are not taken from Intl because many browsers ship without
 * Khmer locale data (they fall back to English), which would also cause
 * server/client hydration mismatches.
 */
export function formatDate(iso: string | null | undefined, locale: Locale): string | null {
  if (!iso) return null;
  // Date-only values are calendar dates; don't shift them through time zones.
  const ymd = /^\d{4}-\d{2}-\d{2}$/.test(iso)
    ? iso
    : (() => {
        const d = new Date(iso);
        return Number.isNaN(d.getTime()) ? null : new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Phnom_Penh" }).format(d);
      })();
  if (!ymd) return null;
  const [y, m, d] = ymd.split("-").map(Number);
  return `${d} ${MONTHS[locale][m - 1]} ${y}`;
}

export function formatUsd(amount: number | null | undefined): string | null {
  if (amount == null) return null;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

/** Days from today (Phnom Penh) until an ISO date; negative if past. */
export function daysUntil(iso: string, now: Date = new Date()): number {
  const target = new Date(`${iso.slice(0, 10)}T00:00:00+07:00`).getTime();
  const today = new Date(
    `${new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Phnom_Penh" }).format(now)}T00:00:00+07:00`,
  ).getTime();
  return Math.round((target - today) / 86_400_000);
}

/**
 * Deterministic UUID-shaped id from a string key (cyrb128 hash).
 * Used so that the bundled seed data and the generated SQL seed share ids.
 */
export function seedId(key: string): string {
  let h1 = 1779033703,
    h2 = 3144134277,
    h3 = 1013904242,
    h4 = 2773480762;
  for (let i = 0; i < key.length; i++) {
    const k = key.charCodeAt(i);
    h1 = h2 ^ Math.imul(h1 ^ k, 597399067);
    h2 = h3 ^ Math.imul(h2 ^ k, 2869860233);
    h3 = h4 ^ Math.imul(h3 ^ k, 951274213);
    h4 = h1 ^ Math.imul(h4 ^ k, 2716044179);
  }
  h1 = Math.imul(h3 ^ (h1 >>> 18), 597399067);
  h2 = Math.imul(h4 ^ (h2 >>> 22), 2869860233);
  h3 = Math.imul(h1 ^ (h3 >>> 17), 951274213);
  h4 = Math.imul(h2 ^ (h4 >>> 19), 2716044179);
  const hex = [h1 ^ h2 ^ h3 ^ h4, h2 ^ h1, h3 ^ h1, h4 ^ h1]
    .map((n) => (n >>> 0).toString(16).padStart(8, "0"))
    .join("");
  // Format as a version-4-shaped UUID so Postgres `uuid` accepts it.
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-4${hex.slice(13, 16)}-a${hex.slice(17, 20)}-${hex.slice(20, 32)}`;
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/[\s_-]+/g, "-");
}

export function initials(name: string, max = 3): string {
  return name
    .split(/\s+/)
    .filter((w) => /^[A-Z]/.test(w))
    .map((w) => w[0])
    .join("")
    .slice(0, max);
}

export function siteUrl(): string {
  return process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "http://localhost:3000";
}
