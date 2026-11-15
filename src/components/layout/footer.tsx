import Link from "next/link";
import { GraduationCap } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { fmt } from "@/lib/i18n/config";

export function Footer({ t, mode }: { t: Dictionary; mode: "supabase" | "local" }) {
  const cols = [
    {
      title: t.footer.explore,
      links: [
        ["/universities", t.nav.universities],
        ["/map", t.nav.map],
        ["/rankings", t.nav.rankings],
        ["/compare", t.nav.compare],
      ],
    },
    {
      title: t.footer.students,
      links: [
        ["/bac-ii", t.nav.bacHub],
        ["/majors", t.nav.majors],
        ["/admissions", t.nav.admissions],
        ["/scholarships", t.nav.scholarships],
      ],
    },
    {
      title: t.footer.platform,
      links: [
        ["/news", t.nav.news],
        ["/assistant", t.nav.assistant],
        ["/dashboard", t.nav.dashboard],
        ["/rankings#methodology", t.footer.dataPolicy],
      ],
    },
  ];
  return (
    <footer className="relative mt-20 overflow-hidden bg-ink text-white">
      <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-accent/40 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -bottom-24 left-10 size-64 rounded-full bg-sun/15 blur-3xl" />
      <div className="container-page relative grid gap-10 py-14 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div>
          <Link href="/" className="inline-flex items-center gap-2 rounded-xl font-semibold">
            <span className="relative grid size-9 place-items-center rounded-xl bg-white text-accent">
              <GraduationCap className="size-5" aria-hidden />
              <span className="absolute -right-0.5 -top-0.5 size-2.5 rounded-full border-2 border-ink bg-sun" />
            </span>
            <span style={{ fontFamily: "var(--font-display)" }}>NextStep Cambodia</span>
          </Link>
          <p className="mt-4 text-lg font-semibold text-sun" style={{ fontFamily: "var(--font-display)" }}>{t.common.slogan}</p>
          <p className="mt-2 max-w-sm text-sm text-white/70">{t.footer.about}</p>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <h2 className="text-sm font-semibold text-white">{c.title}</h2>
            <ul className="mt-3 space-y-1">
              {c.links.map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="inline-block py-1 text-sm text-white/70 transition-colors hover:text-sun pointer-coarse:py-3">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="relative border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-6 text-xs text-white/60 sm:flex-row sm:justify-between">
          <p className="max-w-3xl">{t.footer.disclaimer}</p>
          <p className="shrink-0">
            {fmt(t.footer.rights, { year: new Date().getFullYear() })}
            {mode === "local" && <span className="ml-2 rounded-full bg-white/10 px-2 py-0.5">local data</span>}
          </p>
        </div>
      </div>
    </footer>
  );
}
