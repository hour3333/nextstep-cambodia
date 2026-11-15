"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Bookmark, Link2, Trash2, X } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { MAX_COMPARE, useStudent } from "@/lib/student/store";
import { Button } from "@/components/ui/button";

/**
 * Keeps the URL (?ids=) and the device compare list in sync, and offers
 * add / remove / save / share actions.
 */
export function CompareControls({ options, ids }: { options: { id: string; name: string }[]; ids: string[] }) {
  const { t } = useI18n();
  const s = useStudent();
  const router = useRouter();
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);

  // Empty URL → hydrate from the compare tray selection.
  useEffect(() => {
    if (!s.ready) return;
    if (ids.length === 0 && s.compare.length > 0) router.replace(`/compare?ids=${s.compare.join(",")}`);
    else if (ids.length > 0 && ids.join() !== s.compare.join()) s.setCompare(ids);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [s.ready, ids.join()]);

  const go = (next: string[]) => {
    s.setCompare(next);
    router.replace(next.length ? `/compare?ids=${next.join(",")}` : "/compare", { scroll: false });
  };

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-wrap items-center gap-2">
        {ids.length < MAX_COMPARE ? (
          <select
            className="input w-72"
            aria-label={t.compare.addPlaceholder}
            value=""
            onChange={(e) => e.target.value && go([...ids, e.target.value])}
          >
            <option value="">{t.compare.addPlaceholder}</option>
            {options.filter((o) => !ids.includes(o.id)).map((o) => <option key={o.id} value={o.id}>{o.name}</option>)}
          </select>
        ) : (
          <p className="text-sm text-ink-muted">{t.compare.max}</p>
        )}
        {ids.map((id) => (
          <span key={id} className="flex items-center gap-1 rounded-full bg-surface-muted py-1 pl-3 pr-1 text-sm">
            {options.find((o) => o.id === id)?.name ?? id}
            <button type="button" onClick={() => go(ids.filter((x) => x !== id))} className="rounded-full p-0.5 hover:bg-line" aria-label={`${t.common.remove}: ${options.find((o) => o.id === id)?.name ?? id}`}>
              <X className="size-3.5" aria-hidden />
            </button>
          </span>
        ))}
      </div>
      {ids.length > 0 && (
        <div className="flex flex-wrap gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={async () => {
              await navigator.clipboard?.writeText(window.location.href).catch(() => undefined);
              setCopied(true);
              setTimeout(() => setCopied(false), 2000);
            }}
          >
            <Link2 className="size-4" aria-hidden /> {copied ? t.compare.copied : t.compare.copyLink}
          </Button>
          {ids.length > 1 && (
            <Button
              variant="secondary"
              size="sm"
              disabled={saved}
              onClick={async () => {
                const name = ids.map((id) => options.find((o) => o.id === id)?.name.split(" (")[0] ?? id).join(" vs ");
                await s.saveComparison(name, ids);
                setSaved(true);
              }}
            >
              <Bookmark className="size-4" aria-hidden /> {saved ? t.compare.savedToast : t.compare.saveComparison}
            </Button>
          )}
          <Button variant="ghost" size="sm" onClick={() => go([])}>
            <Trash2 className="size-4" aria-hidden /> {t.compare.clear}
          </Button>
        </div>
      )}
    </div>
  );
}
