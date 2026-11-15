import { Info, ShieldAlert } from "lucide-react";
import { cn } from "@/lib/utils";

export function PageHeader({
  title,
  subtitle,
  eyebrow,
  children,
  className,
}: {
  title: string;
  subtitle?: string;
  eyebrow?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <header className={cn("relative overflow-hidden border-b border-line bg-friendly", className)}>
      <Blobs />
      <div className="container-page relative py-10 sm:py-14">
        {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
        <h1 className="max-w-3xl text-3xl font-bold tracking-tight text-ink sm:text-4xl">{title}</h1>
        {subtitle && <p className="mt-3 max-w-2xl text-base text-ink-muted sm:text-lg">{subtitle}</p>}
        {children && <div className="mt-6">{children}</div>}
      </div>
    </header>
  );
}

/** Decorative soft shapes for headers. Purely visual. */
export function Blobs({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      <div className="bg-dots absolute -right-10 top-6 h-40 w-64 opacity-60 [mask-image:radial-gradient(closest-side,black,transparent)]" />
      <div className="absolute -right-16 -top-16 size-56 rounded-full bg-sun/25 blur-2xl" />
      <div className="absolute right-1/4 top-1/2 size-24 rounded-full bg-coral/15 blur-xl" />
      <div className="absolute -left-20 bottom-0 size-56 rounded-full bg-accent/10 blur-2xl" />
    </div>
  );
}

export function SectionHeading({
  title,
  subtitle,
  action,
  id,
  eyebrow,
}: {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  id?: string;
  eyebrow?: React.ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {eyebrow && <p className="mb-2 text-sm font-semibold text-accent">{eyebrow}</p>}
        <h2 id={id} className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
          {title}
        </h2>
        {subtitle && <p className="mt-2 max-w-2xl text-ink-muted">{subtitle}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function EmptyState({
  icon,
  title,
  body,
  action,
  className,
}: {
  icon?: React.ReactNode;
  title: string;
  body?: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center rounded-[var(--radius-card)] border border-dashed border-line-strong bg-surface-sunken px-6 py-12 text-center",
        className,
      )}
    >
      {icon && <div className="mb-4 grid size-14 place-items-center rounded-2xl bg-accent-soft text-accent">{icon}</div>}
      <p className="font-semibold text-ink">{title}</p>
      {body && <p className="mt-1 max-w-md text-sm text-ink-muted">{body}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

/** Small "Not available" placeholder used everywhere data is missing. */
export function NotAvailable({ label, className }: { label: string; className?: string }) {
  return <span className={cn("text-sm text-ink-subtle", className)}>{label}</span>;
}

export function Notice({
  tone = "info",
  children,
  className,
}: {
  tone?: "info" | "warning";
  children: React.ReactNode;
  className?: string;
}) {
  const Icon = tone === "warning" ? ShieldAlert : Info;
  return (
    <div
      role="note"
      className={cn(
        "flex items-start gap-3 rounded-2xl px-4 py-3 text-sm",
        tone === "warning" ? "bg-sun-soft text-sun-ink" : "bg-accent-soft text-accent-ink",
        className,
      )}
    >
      <Icon className="mt-0.5 size-4 shrink-0" aria-hidden />
      <div className="min-w-0">{children}</div>
    </div>
  );
}
