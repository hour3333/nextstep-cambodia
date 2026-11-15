"use client";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Sticky in-page navigation for the university profile. Highlights the
 * section currently in view and keeps the active pill scrolled into view.
 * Plain anchor links, so it works without JavaScript too.
 */
export function SectionTabs({ tabs, label }: { tabs: [id: string, label: string][]; label: string }) {
  const [active, setActive] = useState(tabs[0]?.[0]);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const els = tabs.map(([id]) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    if (!els.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      // A band just below the sticky header + tabs.
      { rootMargin: "-130px 0px -60% 0px" },
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [tabs]);

  useEffect(() => {
    const el = listRef.current?.querySelector<HTMLElement>(`[data-tab="${active}"]`);
    el?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }, [active]);

  return (
    <nav aria-label={label} className="sticky top-16 z-30 border-b border-line bg-surface/90 backdrop-blur-md">
      <ul ref={listRef} className="container-page flex gap-1.5 overflow-x-auto py-2.5 [scrollbar-width:none]">
        {tabs.map(([id, text]) => (
          <li key={id} className="shrink-0">
            <a
              href={`#${id}`}
              data-tab={id}
              aria-current={active === id ? "location" : undefined}
              onClick={() => setActive(id)}
              className={cn(
                "flex min-h-9 items-center whitespace-nowrap rounded-full px-4 text-sm transition-colors pointer-coarse:min-h-11",
                active === id ? "bg-accent font-semibold text-white shadow-[var(--shadow-button)]" : "text-ink-muted hover:bg-accent-soft hover:text-accent-ink",
              )}
            >
              {text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
