import { Info } from "lucide-react";
import type { Locale, TuitionFee } from "@/lib/data/types";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { formatUsd, localized } from "@/lib/utils";
import { NotAvailable } from "@/components/ui/section";
import { TrustLine } from "@/components/shared/trust-badge";

const SENTENCE_END = /[.។)]$/;

/**
 * The trailing sentence(s) that every note shares (e.g. "Priced by Bac II
 * grade … no academic year printed"), so it can be shown once instead of on
 * every row. Returns null unless at least two notes share whole sentences.
 */
export function sharedNoteSuffix(notes: string[]): string | null {
  if (notes.length < 2) return null;
  let suffix = notes[0];
  for (const n of notes.slice(1)) {
    let i = 0;
    while (i < suffix.length && i < n.length && suffix[suffix.length - 1 - i] === n[n.length - 1 - i]) i++;
    suffix = suffix.slice(suffix.length - i);
    if (!suffix) return null;
  }
  // Move the start forward until it begins a sentence in every note.
  for (let k = 0; k < suffix.length; k++) {
    const tail = suffix.slice(k);
    if (!tail.trim() || /^\s/.test(tail)) continue;
    const ok = notes.every((n) => {
      const before = n.slice(0, n.length - tail.length).trimEnd();
      return before === "" || SENTENCE_END.test(before);
    });
    if (ok) return tail.trim();
  }
  return null;
}

function Amount({ f, t }: { f: TuitionFee; t: Dictionary }) {
  if (f.amount_usd === 0) return <>{t.university.free}</>;
  if (f.amount_usd != null) return <>{`${formatUsd(f.amount_usd)} ${t.university.periods[f.period]}`}</>;
  if (f.notes_en) return <span className="font-normal text-ink-subtle">{t.university.seeDetails}</span>;
  return <NotAvailable label={t.common.notAvailable} />;
}

export function TuitionTable({ fees, t, locale }: { fees: TuitionFee[]; t: Dictionary; locale: Locale }) {
  const raw = fees.map((f) => localized(f, "notes", locale) ?? "");
  const shared = fees.length > 1 && raw.every(Boolean) ? sharedNoteSuffix(raw) : null;
  const rows = fees.map((f, i) => ({
    f,
    label: localized(f, "label", locale),
    note: (shared ? raw[i].slice(0, raw[i].length - shared.length).trim() : raw[i]) || null,
  }));

  return (
    <div className="space-y-4">
      {shared && (
        <p className="flex gap-2 rounded-2xl bg-surface-sunken p-3 text-sm text-ink-muted">
          <Info className="mt-0.5 size-4 shrink-0 text-ink-subtle" aria-hidden />
          <span>{shared}</span>
        </p>
      )}

      {/* Phones: one card per fee. */}
      <ul className="space-y-3 md:hidden">
        {rows.map(({ f, label, note }) => (
          <li key={f.id} className="card space-y-2 p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-semibold leading-snug">{label}</p>
                <p className="text-xs text-ink-subtle">{t.university.feeTypes[f.fee_type]}</p>
              </div>
              <p className="shrink-0 text-right font-semibold"><Amount f={f} t={t} /></p>
            </div>
            {note && <p className="text-sm text-ink-muted">{note}</p>}
            <TrustLine record={f} t={t} locale={locale} />
          </li>
        ))}
      </ul>

      {/* Tablet and up: a table. */}
      <div className="hidden overflow-x-auto rounded-[var(--radius-card)] border border-line md:block">
        <table className="w-full text-left text-sm">
          <thead className="bg-surface-sunken text-ink-muted">
            <tr>
              <th scope="col" className="px-4 py-3 font-medium">{t.common.type}</th>
              <th scope="col" className="px-4 py-3 font-medium">{t.university.feeDetails}</th>
              <th scope="col" className="px-4 py-3 font-medium">USD</th>
              <th scope="col" className="px-4 py-3 font-medium">{t.common.source}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map(({ f, label, note }) => (
              <tr key={f.id} className="align-top">
                <td className="w-1/4 px-4 py-3 font-medium">
                  {label}
                  <div className="text-xs font-normal text-ink-subtle">{t.university.feeTypes[f.fee_type]}</div>
                </td>
                <td className="px-4 py-3 text-ink-muted">{note ?? "—"}</td>
                <td className="whitespace-nowrap px-4 py-3 font-medium"><Amount f={f} t={t} /></td>
                <td className="px-4 py-3"><TrustLine record={f} t={t} locale={locale} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
