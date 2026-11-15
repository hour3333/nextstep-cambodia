"use client";
import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { setLocale } from "@/lib/i18n/actions";
import { useI18n } from "@/lib/i18n/client";
import { cn } from "@/lib/utils";

export function LanguageSwitch({ className }: { className?: string }) {
  const { locale, t } = useI18n();
  const router = useRouter();
  const [pending, start] = useTransition();
  const options = [
    { value: "km", label: "ខ្មែរ" },
    { value: "en", label: "EN" },
  ] as const;
  return (
    <div
      role="group"
      aria-label={t.common.language}
      className={cn("inline-flex rounded-full border border-line bg-surface-muted p-0.5 text-xs", pending && "opacity-60", className)}
    >
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          lang={o.value}
          aria-pressed={locale === o.value}
          disabled={pending}
          onClick={() =>
            start(async () => {
              await setLocale(o.value);
              router.refresh();
            })
          }
          className={cn(
            "min-h-8 rounded-full px-3 py-1 font-medium transition-colors",
            locale === o.value ? "bg-surface text-ink shadow-sm" : "text-ink-subtle hover:text-ink",
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
