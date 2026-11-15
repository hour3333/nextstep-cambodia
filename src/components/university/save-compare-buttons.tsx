"use client";
import { useState } from "react";
import { Bookmark, BookmarkCheck, Check, Scale } from "lucide-react";
import { useStudent } from "@/lib/student/store";
import { useI18n } from "@/lib/i18n/client";
import { cn } from "@/lib/utils";
import { buttonClasses } from "@/components/ui/button";

export function SaveUniversityButton({ id, compact }: { id: string; compact?: boolean }) {
  const { t } = useI18n();
  const s = useStudent();
  const saved = s.savedUniversities.has(id);
  return (
    <button
      type="button"
      onClick={() => s.toggleSavedUniversity(id)}
      aria-pressed={saved}
      // A fixed name plus aria-pressed: screen readers announce "Save, pressed".
      aria-label={t.common.save}
      title={saved ? t.common.saved : t.common.save}
      className={buttonClasses("secondary", "sm", cn(saved && "border-accent/40 bg-accent-soft text-accent-ink", compact && "size-11 px-0"))}
    >
      {saved ? <BookmarkCheck className="size-4" aria-hidden /> : <Bookmark className="size-4" aria-hidden />}
      {!compact && <span>{saved ? t.common.saved : t.common.save}</span>}
    </button>
  );
}

export function CompareToggleButton({ id, compact }: { id: string; compact?: boolean }) {
  const { t } = useI18n();
  const s = useStudent();
  const [full, setFull] = useState(false);
  const active = s.compare.includes(id);
  return (
    <span className="relative inline-flex">
      <button
        type="button"
        aria-pressed={active}
        onClick={() => {
          const ok = s.toggleCompare(id);
          setFull(!ok);
          if (!ok) setTimeout(() => setFull(false), 2500);
        }}
        title={active ? t.common.inCompare : t.common.addToCompare}
        aria-label={t.common.addToCompare}
        className={buttonClasses("secondary", "sm", cn(active && "border-accent/40 bg-accent-soft text-accent-ink", compact && "size-11 px-0"))}
      >
        {active ? <Check className="size-4" aria-hidden /> : <Scale className="size-4" aria-hidden />}
        {!compact && <span>{active ? t.common.inCompare : t.common.compare}</span>}
      </button>
      {full && (
        <span role="status" className="absolute right-0 top-full z-20 mt-1 w-56 rounded-md bg-ink px-2 py-1.5 text-xs text-white shadow-lg">
          {t.compare.max}
        </span>
      )}
    </span>
  );
}
