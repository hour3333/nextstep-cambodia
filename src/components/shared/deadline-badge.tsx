"use client";
import { CalendarClock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useI18n } from "@/lib/i18n/client";
import { fmt } from "@/lib/i18n/config";
import { daysUntil, formatDate } from "@/lib/utils";
import { todayAsDate, useToday } from "@/lib/hooks/use-today";

/** Client-side so "days left" is computed for the viewer's current day. */
export function DeadlineBadge({ deadline }: { deadline: string | null }) {
  const { t, locale } = useI18n();
  const today = useToday();
  const days = deadline && today ? daysUntil(deadline, todayAsDate(today)) : null;
  if (!deadline) return <Badge tone="neutral">{t.scholarships.noDeadline}</Badge>;
  const date = formatDate(deadline, locale);
  if (days == null) return <Badge tone="neutral"><CalendarClock className="size-3.5" aria-hidden /> {date}</Badge>;
  if (days < 0) return <Badge tone="neutral">{t.common.closed} · {date}</Badge>;
  const tone = days <= 14 ? "danger" : days <= 45 ? "warning" : "accent";
  return (
    <Badge tone={tone}>
      <CalendarClock className="size-3.5" aria-hidden />
      {date} · {days === 0 ? t.common.dueToday : fmt(t.common.daysLeft, { count: days })}
    </Badge>
  );
}
