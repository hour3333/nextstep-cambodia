import { ShieldCheck, ShieldAlert, FlaskConical } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Locale, TrustFields, VerificationStatus } from "@/lib/data/types";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { formatDate } from "@/lib/utils";

export function TrustBadge({ status, t }: { status: VerificationStatus; t: Dictionary }) {
  if (status === "verified")
    return (
      <Badge tone="success">
        <ShieldCheck className="size-3.5" aria-hidden /> {t.trust.verified}
      </Badge>
    );
  if (status === "demo")
    return (
      <Badge tone="warning">
        <FlaskConical className="size-3.5" aria-hidden /> {t.trust.demo}
      </Badge>
    );
  return (
    <Badge tone="neutral" title={t.trust.starterNotice}>
      <ShieldAlert className="size-3.5" aria-hidden /> {t.trust.unverified}
    </Badge>
  );
}

/** Footer line for any record: status, source link, verified date, academic year. */
export function TrustLine({ record, t, locale }: { record: TrustFields; t: Dictionary; locale: Locale }) {
  const verified = formatDate(record.last_verified_at, locale);
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-subtle">
      <TrustBadge status={record.verification_status} t={t} />
      {record.source_url ? (
        <a href={record.source_url} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">
          {t.trust.sourceLabel}
        </a>
      ) : (
        <span>{t.trust.noSource}</span>
      )}
      {verified && (
        <span>
          {t.common.lastVerified}: {verified}
          {record.verified_by ? ` · ${record.verified_by}` : ""}
        </span>
      )}
      {record.academic_year && (
        <span>
          {t.common.academicYear}: {record.academic_year}
        </span>
      )}
    </div>
  );
}
