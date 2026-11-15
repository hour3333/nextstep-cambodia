"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { LucideIcon } from "lucide-react";
import { Bookmark, Building2, Compass, Home, Sparkles } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { fmt } from "@/lib/i18n/config";
import { useStudent } from "@/lib/student/store";
import { cn } from "@/lib/utils";

/**
 * Phone/tablet tab bar: the five things a student does most, one thumb-tap
 * away. "Saved" opens the dashboard, which works for guests too (items are
 * kept on the device), so it is the only way guests find their saves.
 * Hidden at lg+, where the header shows the full navigation.
 */
export function BottomNav() {
  const { t } = useI18n();
  const pathname = usePathname();
  const s = useStudent();
  if (pathname.startsWith("/admin")) return null;

  const savedCount = s.ready ? s.savedUniversities.size + s.savedScholarships.size : 0;
  const tabs: { href: string; label: string; icon: LucideIcon; badge?: number }[] = [
    { href: "/", label: t.tabs.home, icon: Home },
    { href: "/universities", label: t.tabs.schools, icon: Building2 },
    { href: "/finder", label: t.tabs.find, icon: Compass },
    { href: "/dashboard", label: t.tabs.saved, icon: Bookmark, badge: savedCount },
    { href: "/assistant", label: t.tabs.ask, icon: Sparkles },
  ];
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <nav
      aria-label={t.tabs.label}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden"
    >
      <ul className="mx-auto grid h-16 max-w-xl grid-cols-5">
        {tabs.map(({ href, label, icon: Icon, badge }) => {
          const active = isActive(href);
          return (
            <li key={href} className="min-w-0">
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                aria-label={badge ? `${label} (${fmt(t.tabs.savedCount, { count: badge })})` : undefined}
                className={cn(
                  "flex h-full flex-col items-center justify-center gap-0.5 text-xs transition-colors",
                  active ? "font-semibold text-accent-ink" : "text-ink-muted hover:text-ink",
                )}
              >
                <span
                  className={cn(
                    "relative grid h-7 w-12 place-items-center rounded-full transition-colors",
                    active && "bg-accent-soft text-accent",
                  )}
                >
                  <Icon className="size-5" aria-hidden />
                  {badge ? (
                    <span
                      aria-hidden
                      className="absolute -top-1 right-1 grid min-w-5 place-items-center rounded-full border-2 border-surface bg-coral-ink px-1 text-[0.6875rem] font-bold leading-4 text-white tabular-nums"
                    >
                      {badge > 99 ? "99+" : badge}
                    </span>
                  ) : null}
                </span>
                <span className="max-w-full truncate px-1 leading-tight">{label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
