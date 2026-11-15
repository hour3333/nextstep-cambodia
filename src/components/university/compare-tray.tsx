"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { useStudent } from "@/lib/student/store";
import { useI18n } from "@/lib/i18n/client";
import { fmt } from "@/lib/i18n/config";
import { buttonClasses } from "@/components/ui/button";

/** Floating bar listing universities picked for comparison. */
export function CompareTray({ names }: { names: Record<string, string> }) {
  const { t } = useI18n();
  const s = useStudent();
  const pathname = usePathname();
  if (!s.ready || s.compare.length === 0 || ["/compare", "/admin", "/assistant"].some((p) => pathname.startsWith(p))) return null;
  return (
    // Below lg it sits just above the phone tab bar (h-16 + safe area).
    <div className="fixed inset-x-0 bottom-[calc(4.5rem+env(safe-area-inset-bottom))] z-40 px-4 animate-fade-in lg:bottom-4">
      <div className="mx-auto flex max-w-3xl flex-col gap-3 rounded-2xl border border-line bg-surface/95 p-3 shadow-[var(--shadow-pop)] backdrop-blur sm:flex-row sm:items-center">
        <p className="shrink-0 px-1 text-sm font-medium">{fmt(t.compare.trayTitle, { count: s.compare.length })}</p>
        <ul className="flex flex-1 flex-wrap gap-1.5">
          {s.compare.map((id) => (
            <li key={id} className="flex items-center gap-1 rounded-full bg-surface-muted pl-3 pr-0.5 text-xs">
              <span className="max-w-[12rem] truncate">{names[id] ?? id}</span>
              <button
                type="button"
                onClick={() => s.toggleCompare(id)}
                className="grid size-8 place-items-center rounded-full text-ink-subtle hover:bg-line hover:text-ink pointer-coarse:size-11"
                aria-label={`${t.common.remove}: ${names[id] ?? id}`}
              >
                <X className="size-3.5" aria-hidden />
              </button>
            </li>
          ))}
        </ul>
        <Link href={`/compare?ids=${s.compare.join(",")}`} className={buttonClasses("primary", "sm")}>
          {t.compare.trayGo}
        </Link>
      </div>
    </div>
  );
}
