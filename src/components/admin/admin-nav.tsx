"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export function AdminNav({ groups }: { groups: { title: string; links: { href: string; label: string }[] }[] }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Admin" className="space-y-5">
      {groups.map((g) => (
        <div key={g.title}>
          <p className="px-3 text-xs font-semibold uppercase tracking-wide text-ink-subtle">{g.title}</p>
          <ul className="mt-1.5 space-y-0.5">
            {g.links.map((l) => {
              const active = l.href === "/admin" ? pathname === "/admin" : pathname.startsWith(l.href);
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={active ? "page" : undefined}
                    className={cn("block rounded-md px-3 py-1.5 text-sm", active ? "bg-accent-soft font-medium text-accent" : "text-ink-muted hover:bg-surface-muted hover:text-ink")}
                  >
                    {l.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}
