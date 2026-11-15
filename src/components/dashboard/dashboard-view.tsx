"use client";

import Link from "next/link";
import { useActionState, useMemo, useState } from "react";
import { Bell, Bookmark, CalendarClock, ClipboardList, Pencil, Plus, Scale, Trash2, UserRound } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { fmt } from "@/lib/i18n/config";
import { useStudent } from "@/lib/student/store";
import { updateProfile, type ProfileState } from "@/lib/profile/actions";
import type { ApplicationStatus, StudentApplication } from "@/lib/data/types";
import { cn, daysUntil, formatDate } from "@/lib/utils";
import { Button, ButtonLink } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Notice } from "@/components/ui/section";
import { DeadlineBadge } from "@/components/shared/deadline-badge";
import { todayAsDate, useToday } from "@/lib/hooks/use-today";

export interface DashboardRefs {
  universities: { id: string; slug: string; name: string; province: string | null }[];
  scholarships: { id: string; slug: string; name: string; deadline: string | null; demo: boolean }[];
  provinces: { id: string; name: string }[];
}

export interface DashboardProfile {
  name: string | null;
  email: string | null;
  province_id: string | null;
  bac_year: number | null;
}

const STATUSES: ApplicationStatus[] = ["planning", "preparing", "submitted", "accepted", "rejected", "enrolled"];
const statusTone: Record<ApplicationStatus, "neutral" | "accent" | "warning" | "success" | "danger" | "dark"> = {
  planning: "neutral",
  preparing: "warning",
  submitted: "accent",
  accepted: "success",
  rejected: "danger",
  enrolled: "dark",
};

function Panel({ icon: Icon, title, count, children, className, id }: { icon: React.ElementType; title: string; count?: number; children: React.ReactNode; className?: string; id?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className={cn("card p-5", className)}>
      <h2 id={`${id}-h`} className="mb-4 flex items-center gap-2 font-semibold">
        <Icon className="size-5 text-accent" aria-hidden /> {title}
        {count != null && count > 0 && <span className="rounded-full bg-surface-muted px-2 text-xs text-ink-muted">{count}</span>}
      </h2>
      {children}
    </section>
  );
}

function ApplicationForm({ refs, initial, onDone }: { refs: DashboardRefs; initial?: StudentApplication; onDone: () => void }) {
  const { t } = useI18n();
  const s = useStudent();
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  return (
    <form
      className="grid gap-3 rounded-lg border border-line bg-surface-sunken p-4 sm:grid-cols-2"
      onSubmit={async (e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const university_id = String(f.get("university_id") ?? "");
        const program_label = String(f.get("program_label") ?? "").trim();
        if (!university_id || !program_label) {
          setError(t.common.required);
          return;
        }
        setBusy(true);
        try {
          await s.saveApplication({
            id: initial?.id,
            university_id,
            program_label: program_label.slice(0, 120),
            status: (f.get("status") as ApplicationStatus) ?? "planning",
            deadline: (f.get("deadline") as string) || null,
            notes: String(f.get("notes") ?? "").slice(0, 1000) || null,
          });
          onDone();
        } catch (err) {
          setError(err instanceof Error ? err.message : String(err));
        } finally {
          setBusy(false);
        }
      }}
    >
      <div className="sm:col-span-2">
        <label className="label" htmlFor="app-uni">{t.dashboard.university} *</label>
        <select id="app-uni" name="university_id" required defaultValue={initial?.university_id ?? ""} className="input">
          <option value="" disabled>—</option>
          {refs.universities.map((u) => <option key={u.id} value={u.id}>{u.name}</option>)}
        </select>
      </div>
      <div>
        <label className="label" htmlFor="app-prog">{t.dashboard.programLabel} *</label>
        <input id="app-prog" name="program_label" required maxLength={120} defaultValue={initial?.program_label} className="input" />
      </div>
      <div>
        <label className="label" htmlFor="app-status">{t.common.status}</label>
        <select id="app-status" name="status" defaultValue={initial?.status ?? "planning"} className="input">
          {STATUSES.map((st) => <option key={st} value={st}>{t.dashboard.statuses[st]}</option>)}
        </select>
      </div>
      <div>
        <label className="label" htmlFor="app-deadline">{t.dashboard.deadline}</label>
        <input id="app-deadline" name="deadline" type="date" defaultValue={initial?.deadline ?? ""} className="input" />
      </div>
      <div>
        <label className="label" htmlFor="app-notes">{t.dashboard.notes}</label>
        <input id="app-notes" name="notes" maxLength={1000} defaultValue={initial?.notes ?? ""} className="input" />
      </div>
      {error && <p role="alert" className="text-sm text-danger sm:col-span-2">{error}</p>}
      <div className="flex gap-2 sm:col-span-2">
        <Button type="submit" size="sm" disabled={busy}>{busy ? t.common.loading : t.common.save}</Button>
        <Button variant="ghost" size="sm" onClick={onDone}>{t.common.cancel}</Button>
      </div>
    </form>
  );
}

function ProfileForm({ profile, refs }: { profile: DashboardProfile; refs: DashboardRefs }) {
  const { t } = useI18n();
  const [state, action, pending] = useActionState<ProfileState, FormData>(updateProfile, null);
  return (
    <form action={action} className="grid gap-3">
      <div>
        <label className="label" htmlFor="pf-name">{t.auth.fullName}</label>
        <input id="pf-name" name="full_name" required minLength={2} maxLength={120} defaultValue={profile.name ?? ""} className="input" />
      </div>
      <p className="text-sm text-ink-muted">{t.auth.email}: {profile.email}</p>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="label" htmlFor="pf-prov">{t.dashboard.province}</label>
          <select id="pf-prov" name="province_id" defaultValue={profile.province_id ?? ""} className="input">
            <option value="">—</option>
            {refs.provinces.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
        </div>
        <div>
          <label className="label" htmlFor="pf-bac">{t.dashboard.bacYear}</label>
          <input id="pf-bac" name="bac_year" type="number" min={1990} max={2100} defaultValue={profile.bac_year ?? ""} className="input" />
        </div>
      </div>
      {state?.error && <p role="alert" className="text-sm text-danger">{state.error}</p>}
      {state?.ok && <p role="status" className="text-sm text-success">{t.dashboard.profileSaved}</p>}
      <Button type="submit" size="sm" disabled={pending} className="w-fit">{t.dashboard.saveProfile}</Button>
    </form>
  );
}

export function DashboardView({ refs, profile }: { refs: DashboardRefs; profile: DashboardProfile | null }) {
  const { t, locale } = useI18n();
  const s = useStudent();
  const [editing, setEditing] = useState<StudentApplication | "new" | null>(null);
  const today = useToday();

  const uniById = useMemo(() => new Map(refs.universities.map((u) => [u.id, u])), [refs]);
  const savedUnis = refs.universities.filter((u) => s.savedUniversities.has(u.id));
  const savedSch = refs.scholarships.filter((x) => s.savedScholarships.has(x.id));

  const deadlines = useMemo(() => {
    if (!today) return [];
    const now = todayAsDate(today);
    const items = [
      ...s.applications.filter((a) => a.deadline && !["accepted", "rejected", "enrolled"].includes(a.status)).map((a) => ({
        key: `a-${a.id}`,
        date: a.deadline!,
        label: `${uniById.get(a.university_id)?.name ?? "—"} · ${a.program_label}`,
        href: "#applications",
      })),
      ...savedSch.filter((x) => x.deadline).map((x) => ({ key: `s-${x.id}`, date: x.deadline!, label: x.name, href: `/scholarships#${x.slug}` })),
    ];
    return items.filter((d) => daysUntil(d.date, now) >= 0).sort((a, b) => a.date.localeCompare(b.date));
  }, [today, s.applications, savedSch, uniById]);

  if (!s.ready) return <div className="h-96 animate-pulse rounded-[var(--radius-card)] bg-surface-muted" aria-busy />;

  return (
    <div className="space-y-6">
      {s.mode === "device" && (
        <Notice tone="warning">
          {t.dashboard.localNotice}{" "}
          <Link href="/login?next=/dashboard" className="font-medium underline">{t.nav.login}</Link>
        </Notice>
      )}
      {s.error && <Notice tone="warning">{s.error}</Notice>}

      <div className="grid gap-6 lg:grid-cols-3">
        <Panel id="deadlines" icon={CalendarClock} title={t.dashboard.deadlines} count={deadlines.length} className="lg:col-span-2">
          {deadlines.length ? (
            <ul className="divide-y divide-line">
              {deadlines.slice(0, 8).map((d) => (
                <li key={d.key} className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-sm">
                  <Link href={d.href} className="hover:text-accent">{d.label}</Link>
                  <DeadlineBadge deadline={d.date} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-ink-muted">{t.dashboard.noDeadlines}</p>
          )}
        </Panel>

        <Panel id="notifications" icon={Bell} title={t.dashboard.notifications} count={s.notifications.filter((n) => !n.read_at).length}>
          {s.notifications.length ? (
            <ul className="space-y-3">
              {s.notifications.slice(0, 6).map((n) => (
                <li key={n.id} className={cn("rounded-lg border p-3 text-sm", n.read_at ? "border-line" : "border-accent/30 bg-accent-soft/50")}>
                  <p className="font-medium">{n.link ? <Link href={n.link} className="hover:text-accent">{n.title}</Link> : n.title}</p>
                  {n.body && <p className="mt-0.5 text-ink-muted">{n.body}</p>}
                  <div className="mt-1 flex items-center justify-between text-xs text-ink-subtle">
                    <span>{formatDate(n.created_at, locale)}</span>
                    {!n.read_at && <button type="button" onClick={() => s.markNotificationRead(n.id)} className="text-accent hover:underline">{t.dashboard.markRead}</button>}
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-ink-muted">{t.dashboard.noNotifications}</p>
          )}
        </Panel>
      </div>

      <Panel id="applications" icon={ClipboardList} title={t.dashboard.applications} count={s.applications.length}>
        <div className="mb-4">
          {editing === "new" ? (
            <ApplicationForm refs={refs} onDone={() => setEditing(null)} />
          ) : (
            <Button size="sm" onClick={() => setEditing("new")}><Plus className="size-4" aria-hidden /> {t.dashboard.addApplication}</Button>
          )}
        </div>
        {s.applications.length ? (
          <ul className="space-y-3">
            {s.applications.map((a) =>
              editing !== "new" && editing?.id === a.id ? (
                <li key={a.id}><ApplicationForm refs={refs} initial={a} onDone={() => setEditing(null)} /></li>
              ) : (
                <li key={a.id} className="flex flex-col gap-3 rounded-lg border border-line p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <p className="font-medium">
                      {uniById.get(a.university_id) ? <Link href={`/universities/${uniById.get(a.university_id)!.slug}`} className="hover:text-accent">{uniById.get(a.university_id)!.name}</Link> : "—"}
                    </p>
                    <p className="text-sm text-ink-muted">{a.program_label}{a.notes ? ` · ${a.notes}` : ""}</p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      <Badge tone={statusTone[a.status]}>{t.dashboard.statuses[a.status]}</Badge>
                      {a.deadline && <DeadlineBadge deadline={a.deadline} />}
                    </div>
                  </div>
                  <div className="flex shrink-0 gap-1">
                    <Button variant="ghost" size="sm" onClick={() => setEditing(a)} aria-label={t.common.edit}><Pencil className="size-4" aria-hidden /></Button>
                    <Button variant="ghost" size="sm" onClick={() => s.deleteApplication(a.id)} aria-label={t.common.delete}><Trash2 className="size-4" aria-hidden /></Button>
                  </div>
                </li>
              ),
            )}
          </ul>
        ) : (
          editing !== "new" && <p className="text-sm text-ink-muted">{t.dashboard.noApplications}</p>
        )}
      </Panel>

      <div className="grid gap-6 lg:grid-cols-3">
        <Panel id="saved-unis" icon={Bookmark} title={t.dashboard.savedUniversities} count={savedUnis.length}>
          {savedUnis.length ? (
            <ul className="space-y-2">
              {savedUnis.map((u) => (
                <li key={u.id} className="flex items-center justify-between gap-2 text-sm">
                  <Link href={`/universities/${u.slug}`} className="min-w-0 truncate hover:text-accent">{u.name}</Link>
                  <button type="button" onClick={() => s.toggleSavedUniversity(u.id)} className="shrink-0 text-xs text-ink-subtle hover:text-danger">{t.common.remove}</button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="text-sm text-ink-muted">{t.dashboard.noSavedUniversities} <Link href="/universities" className="text-accent hover:underline">{t.dashboard.browse} →</Link></div>
          )}
        </Panel>
        <Panel id="saved-sch" icon={Bookmark} title={t.dashboard.savedScholarships} count={savedSch.length}>
          {savedSch.length ? (
            <ul className="space-y-2">
              {savedSch.map((x) => (
                <li key={x.id} className="flex items-center justify-between gap-2 text-sm">
                  <Link href={`/scholarships#${x.slug}`} className="min-w-0 truncate hover:text-accent">{x.name}{x.demo ? ` (${t.trust.demo})` : ""}</Link>
                  <button type="button" onClick={() => s.toggleSavedScholarship(x.id)} className="shrink-0 text-xs text-ink-subtle hover:text-danger">{t.common.remove}</button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="text-sm text-ink-muted">{t.dashboard.noSavedScholarships} <Link href="/scholarships" className="text-accent hover:underline">{t.dashboard.browse} →</Link></div>
          )}
        </Panel>
        <Panel id="comparisons" icon={Scale} title={t.dashboard.comparisons} count={s.comparisons.length}>
          {s.comparisons.length ? (
            <ul className="space-y-2">
              {s.comparisons.map((c) => (
                <li key={c.id} className="flex items-center justify-between gap-2 text-sm">
                  <Link href={`/compare?ids=${c.university_ids.join(",")}`} className="min-w-0 truncate hover:text-accent">{c.name}</Link>
                  <button type="button" onClick={() => s.deleteComparison(c.id)} className="shrink-0 text-xs text-ink-subtle hover:text-danger">{t.common.remove}</button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="text-sm text-ink-muted">{t.dashboard.noComparisons} <Link href="/compare" className="text-accent hover:underline">{t.nav.compare} →</Link></div>
          )}
        </Panel>
      </div>

      {profile && s.mode === "account" && (
        <Panel id="profile" icon={UserRound} title={t.dashboard.profile} className="max-w-xl">
          <ProfileForm profile={profile} refs={refs} />
        </Panel>
      )}
      {s.mode === "device" && (
        <div className="flex gap-2">
          <ButtonLink href="/register">{t.nav.register}</ButtonLink>
          <ButtonLink href="/login?next=/dashboard" variant="secondary">{t.nav.login}</ButtonLink>
        </div>
      )}
      <p className="sr-only" aria-live="polite">{fmt(t.common.results, { count: s.applications.length })}</p>
    </div>
  );
}
