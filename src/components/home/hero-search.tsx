import { BookOpen, ChevronDown, MapPin, Search } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/dictionaries";

const selectCls =
  "h-12 w-full appearance-none rounded-[var(--radius-field)] border border-transparent bg-surface-muted pl-10 pr-8 text-sm text-ink transition-colors hover:bg-accent-soft/60 focus:border-accent focus:bg-surface focus:outline-none focus:ring-4 focus:ring-accent/15 md:rounded-full";

/** Plain GET form → works without JavaScript. */
export function HeroSearch({
  t,
  provinces,
  majors,
}: {
  t: Dictionary;
  provinces: { slug: string; name: string }[];
  majors: { slug: string; name: string }[];
}) {
  return (
    <form
      action="/universities"
      method="get"
      role="search"
      className="grid gap-2 rounded-[1.5rem] border border-line bg-surface p-2 shadow-[var(--shadow-pop)] md:grid-cols-[1fr_11rem_11rem_auto] md:rounded-full"
    >
      <label className="relative">
        <span className="sr-only">{t.home.searchPlaceholder}</span>
        <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-accent" aria-hidden />
        <input
          name="q"
          type="search"
          placeholder={t.home.searchPlaceholder}
          className="h-12 w-full rounded-full border border-transparent bg-transparent pl-12 pr-3 text-base text-ink placeholder:text-ink-subtle focus:border-accent focus:outline-none focus:ring-4 focus:ring-accent/15"
        />
      </label>
      <label className="relative">
        <span className="sr-only">{t.common.province}</span>
        <MapPin className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-coral" aria-hidden />
        <select name="province" className={selectCls} defaultValue="">
          <option value="">{t.common.allProvinces}</option>
          {provinces.map((p) => (
            <option key={p.slug} value={p.slug}>{p.name}</option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-ink-subtle" aria-hidden />
      </label>
      <label className="relative">
        <span className="sr-only">{t.common.major}</span>
        <BookOpen className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-grape" aria-hidden />
        <select name="major" className={selectCls} defaultValue="">
          <option value="">{t.common.allMajors}</option>
          {majors.map((m) => (
            <option key={m.slug} value={m.slug}>{m.name}</option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-ink-subtle" aria-hidden />
      </label>
      <button
        type="submit"
        className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-accent px-7 font-semibold text-white shadow-[var(--shadow-button)] transition duration-200 hover:bg-accent-hover active:scale-[0.97]"
      >
        <Search className="size-4" aria-hidden /> {t.common.search}
      </button>
    </form>
  );
}
