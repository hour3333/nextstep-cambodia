import Link from "next/link";
import { X } from "lucide-react";
import type { DirectoryParams } from "@/lib/data/filters";
import { toQueryString } from "@/lib/data/filters";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { fmt } from "@/lib/i18n/config";
import { cn } from "@/lib/utils";

interface Chip {
  key: string;
  label: string;
  href: string;
}

const usd = (n: number) => `$${n.toLocaleString("en-US")}`;
const CAPITAL = "phnom-penh";

/** One-tap quick filters, plus a removable chip for every active filter. */
export function ActiveFilters({
  params,
  t,
  provinceName,
  majorName,
  capitalName,
}: {
  params: DirectoryParams;
  t: Dictionary;
  /** Localised name of the active province filter. */
  provinceName: string | null;
  /** Localised name of the active major filter. */
  majorName: string | null;
  /** Localised "Phnom Penh", for the quick filter. */
  capitalName: string;
}) {
  const href = (patch: Partial<DirectoryParams>) => `/universities${toQueryString(params, { ...patch, page: 1 })}`;

  const chips: Chip[] = [];
  if (params.q) chips.push({ key: "q", label: `“${params.q}”`, href: href({ q: undefined }) });
  if (params.province) chips.push({ key: "province", label: provinceName ?? params.province, href: href({ province: undefined }) });
  if (params.type) chips.push({ key: "type", label: params.type === "public" ? t.common.public : t.common.private, href: href({ type: undefined }) });
  if (params.major) chips.push({ key: "major", label: majorName ?? params.major, href: href({ major: undefined }) });
  if (params.maxTuition) chips.push({ key: "maxTuition", label: fmt(t.directory.under, { amount: usd(params.maxTuition) }), href: href({ maxTuition: undefined }) });
  if (params.ministry) chips.push({ key: "ministry", label: t.directory.ministryShort[params.ministry], href: href({ ministry: undefined }) });
  if (params.open) chips.push({ key: "open", label: t.directory.openNow, href: href({ open: undefined }) });
  if (params.fees) chips.push({ key: "fees", label: t.directory.hasFees, href: href({ fees: undefined }) });
  if (params.scholarship) chips.push({ key: "scholarship", label: t.directory.withScholarships, href: href({ scholarship: undefined }) });
  if (params.near)
    chips.push({ key: "near", label: t.directory.nearOn, href: href({ near: undefined, sort: params.sort === "distance" ? "name" : params.sort }) });

  const quick = [
    { key: "capital", label: capitalName, on: params.province === CAPITAL, href: href({ province: params.province === CAPITAL ? undefined : CAPITAL }) },
    { key: "public", label: t.common.public, on: params.type === "public", href: href({ type: params.type === "public" ? undefined : "public" }) },
    { key: "under1000", label: fmt(t.directory.under, { amount: usd(1000) }), on: params.maxTuition === 1000, href: href({ maxTuition: params.maxTuition === 1000 ? undefined : 1000 }) },
    { key: "open", label: t.directory.openNow, on: !!params.open, href: href({ open: params.open ? undefined : true }) },
    { key: "fees", label: t.directory.hasFees, on: !!params.fees, href: href({ fees: params.fees ? undefined : true }) },
    { key: "scholarship", label: t.directory.withScholarships, on: !!params.scholarship, href: href({ scholarship: params.scholarship ? undefined : true }) },
  ];

  return (
    <div className="mb-5 space-y-3">
      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label={t.directory.quickFilters}>
        {quick.map((q) => (
          <Link
            key={q.key}
            href={q.href}
            scroll={false}
            aria-pressed={q.on}
            className={cn(
              "inline-flex min-h-10 shrink-0 items-center rounded-full border px-3.5 text-sm font-medium transition-colors",
              q.on ? "border-accent bg-accent text-white shadow-[var(--shadow-button)]" : "border-line bg-surface text-ink-muted hover:border-accent hover:text-accent",
            )}
          >
            {q.label}
          </Link>
        ))}
      </div>
      {chips.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-ink-subtle">{t.directory.activeFilters}</span>
          {chips.map((c) => (
            <Link
              key={c.key}
              href={c.href}
              scroll={false}
              aria-label={fmt(t.directory.removeFilter, { label: c.label })}
              className="inline-flex min-h-8 items-center gap-1 rounded-full bg-accent-soft py-1 pl-3 pr-2 text-sm font-medium text-accent-ink hover:bg-accent hover:text-white"
            >
              {c.label}
              <X className="size-3.5" aria-hidden />
            </Link>
          ))}
          <Link href="/universities" scroll={false} className="text-sm font-medium text-accent hover:underline">
            {t.common.clearFilters}
          </Link>
        </div>
      )}
    </div>
  );
}
