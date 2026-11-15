"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { LucideIcon } from "lucide-react";
import {
  Award,
  BookOpen,
  Building2,
  ChevronDown,
  ClipboardList,
  Compass,
  GraduationCap,
  Home,
  LayoutDashboard,
  LogOut,
  Map,
  Menu,
  Newspaper,
  Scale,
  ShieldCheck,
  Sparkles,
  Trophy,
  X,
} from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { logoutAction } from "@/lib/auth/actions";
import { cn } from "@/lib/utils";
import { buttonClasses } from "@/components/ui/button";
import { LanguageSwitch } from "./language-switch";

export interface NavUser {
  name: string;
  isStaff: boolean;
}

interface NavLink {
  href: string;
  label: string;
  icon: LucideIcon;
  /** Tile colour in the mobile menu. */
  tone: string;
}

export function Logo() {
  return (
    <span className="flex items-center gap-2 font-semibold tracking-tight text-ink">
      <span className="relative grid size-9 place-items-center rounded-xl bg-accent text-white shadow-[var(--shadow-button)]">
        <GraduationCap className="size-5" aria-hidden />
        <span className="absolute -right-0.5 -top-0.5 size-2.5 rounded-full border-2 border-white bg-sun" />
      </span>
      <span className="text-[1.05rem]" style={{ fontFamily: "var(--font-display)" }}>
        Next<span className="text-accent">Step</span>
      </span>
    </span>
  );
}

export function Navbar({ user }: { user: NavUser | null }) {
  const { t } = useI18n();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLLIElement>(null);

  // Close menus after navigation (state adjustment during render).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
    setMoreOpen(false);
  }
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);
  useEffect(() => {
    if (!moreOpen) return;
    const onDown = (e: MouseEvent) => {
      if (!moreRef.current?.contains(e.target as Node)) setMoreOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMoreOpen(false);
    document.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [moreOpen]);

  const primary: NavLink[] = [
    { href: "/universities", label: t.nav.universities, icon: Building2, tone: "bg-accent-soft text-accent" },
    { href: "/majors", label: t.nav.majors, icon: BookOpen, tone: "bg-grape-soft text-grape-ink" },
    { href: "/map", label: t.nav.map, icon: Map, tone: "bg-mint-soft text-mint-ink" },
    { href: "/admissions", label: t.nav.admissions, icon: ClipboardList, tone: "bg-sun-soft text-sun-ink" },
    { href: "/scholarships", label: t.nav.scholarships, icon: Award, tone: "bg-coral-soft text-coral-ink" },
  ];
  const secondary: NavLink[] = [
    { href: "/finder", label: t.nav.finder, icon: Compass, tone: "bg-sun-soft text-sun-ink" },
    { href: "/bac-ii", label: t.nav.bacHub, icon: GraduationCap, tone: "bg-accent-soft text-accent" },
    { href: "/compare", label: t.nav.compare, icon: Scale, tone: "bg-grape-soft text-grape-ink" },
    { href: "/rankings", label: t.nav.rankings, icon: Trophy, tone: "bg-sun-soft text-sun-ink" },
    { href: "/news", label: t.nav.news, icon: Newspaper, tone: "bg-mint-soft text-mint-ink" },
  ];
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const secondaryActive = secondary.some((l) => isActive(l.href));

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line/80 bg-surface/85 backdrop-blur-md">
        <div className="container-page flex h-16 items-center gap-3">
          <Link href="/" className="shrink-0 rounded-xl" aria-label={t.common.siteName}>
            <Logo />
          </Link>

          <nav aria-label="Main" className="ml-4 hidden xl:block">
            <ul className="flex items-center gap-0.5">
              {primary.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={isActive(l.href) ? "page" : undefined}
                    className={cn(
                      "block whitespace-nowrap rounded-full px-3.5 py-2 text-sm transition-colors",
                      isActive(l.href) ? "bg-accent-soft font-semibold text-accent-ink" : "text-ink-muted hover:bg-surface-muted hover:text-ink",
                    )}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
              <li ref={moreRef} className="relative">
                <button
                  type="button"
                  aria-expanded={moreOpen}
                  aria-controls="more-nav"
                  onClick={() => setMoreOpen((o) => !o)}
                  className={cn(
                    "inline-flex items-center gap-1 whitespace-nowrap rounded-full px-3.5 py-2 text-sm transition-colors",
                    secondaryActive || moreOpen ? "bg-accent-soft font-semibold text-accent-ink" : "text-ink-muted hover:bg-surface-muted hover:text-ink",
                  )}
                >
                  {t.nav.more}
                  <ChevronDown className={cn("size-4 transition-transform duration-200", moreOpen && "rotate-180")} aria-hidden />
                </button>
                {moreOpen && (
                  <ul id="more-nav" className="absolute left-0 top-full mt-2 grid w-64 gap-1 rounded-2xl border border-line bg-surface p-2 shadow-[var(--shadow-pop)] animate-fade-in">
                    {secondary.map((l) => (
                      <li key={l.href}>
                        <Link
                          href={l.href}
                          aria-current={isActive(l.href) ? "page" : undefined}
                          className={cn(
                            "flex items-center gap-3 rounded-xl px-2.5 py-2 text-sm transition-colors hover:bg-surface-muted",
                            isActive(l.href) && "bg-surface-muted font-semibold",
                          )}
                        >
                          <span className={cn("grid size-8 place-items-center rounded-lg", l.tone)}>
                            <l.icon className="size-4" aria-hidden />
                          </span>
                          {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <Link
              href="/assistant"
              className={cn(
                "hidden items-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-r from-grape-soft to-accent-soft px-3.5 py-2 text-sm font-medium text-grape-ink transition hover:brightness-95 md:inline-flex",
                isActive("/assistant") && "ring-2 ring-grape/30",
              )}
            >
              <Sparkles className="size-4" aria-hidden /> {t.nav.assistant}
            </Link>
            <LanguageSwitch className="hidden sm:inline-flex" />
            {user ? (
              <div className="hidden items-center gap-1 md:flex">
                {user.isStaff && (
                  <Link href="/admin" className={buttonClasses("ghost", "sm")}>
                    <ShieldCheck className="size-4" aria-hidden /> {t.nav.admin}
                  </Link>
                )}
                <Link href="/dashboard" className={buttonClasses("secondary", "sm")}>
                  <LayoutDashboard className="size-4" aria-hidden />
                  <span className="max-w-[8rem] truncate">{user.name}</span>
                </Link>
              </div>
            ) : (
              <div className="hidden items-center gap-1 md:flex">
                <Link href="/login" className={buttonClasses("ghost", "sm")}>
                  {t.nav.login}
                </Link>
                <Link href="/register" className={buttonClasses("primary", "sm")}>
                  {t.nav.register}
                </Link>
              </div>
            )}
            <button
              type="button"
              className={buttonClasses("secondary", "sm", "size-11 px-0 xl:hidden")}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={t.common.menu}
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
            </button>
          </div>
        </div>
      </header>

      {/* Rendered outside <header>: its backdrop-filter would otherwise become the
          containing block for this fixed panel and collapse it. */}
      {open && (
        <div id="mobile-nav" className="fixed inset-x-0 bottom-0 top-16 z-50 overflow-y-auto bg-surface-sunken xl:hidden animate-fade-in">
          <nav aria-label="Mobile" className="container-page py-5">
            <Link
              href="/"
              aria-current={isActive("/") ? "page" : undefined}
              className={cn(
                "mb-3 flex items-center gap-3 rounded-2xl px-3 py-3 text-base",
                isActive("/") ? "bg-surface font-semibold text-accent shadow-[var(--shadow-card)]" : "text-ink hover:bg-surface",
              )}
            >
              <Home className="size-5" aria-hidden /> {t.nav.home}
            </Link>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {[...primary, ...secondary].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={isActive(l.href) ? "page" : undefined}
                    className={cn(
                      "card flex h-full min-h-24 flex-col justify-between gap-3 p-3.5 text-sm font-medium",
                      isActive(l.href) && "border-accent/50 ring-2 ring-accent/15",
                    )}
                  >
                    <span className={cn("grid size-10 place-items-center rounded-xl", l.tone)}>
                      <l.icon className="size-5" aria-hidden />
                    </span>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/assistant"
              className="mt-3 flex items-center gap-3 rounded-2xl bg-gradient-to-r from-grape to-accent px-4 py-4 font-semibold text-white shadow-[var(--shadow-button)]"
            >
              <Sparkles className="size-5" aria-hidden /> {t.nav.assistant}
            </Link>
            <div className="mt-5 flex items-center justify-between border-t border-line pt-5">
              <LanguageSwitch />
            </div>
            <div className="mt-4 grid gap-2">
              {user ? (
                <>
                  <Link href="/dashboard" className={buttonClasses("secondary", "md")}>
                    <LayoutDashboard className="size-4" aria-hidden /> {t.nav.dashboard}
                  </Link>
                  {user.isStaff && (
                    <Link href="/admin" className={buttonClasses("secondary", "md")}>
                      <ShieldCheck className="size-4" aria-hidden /> {t.nav.admin}
                    </Link>
                  )}
                  <form action={logoutAction}>
                    <button type="submit" className={buttonClasses("ghost", "md", "w-full")}>
                      <LogOut className="size-4" aria-hidden /> {t.nav.logout}
                    </button>
                  </form>
                </>
              ) : (
                <>
                  <Link href="/register" className={buttonClasses("primary", "md")}>
                    {t.nav.register}
                  </Link>
                  <Link href="/login" className={buttonClasses("secondary", "md")}>
                    {t.nav.login}
                  </Link>
                  {/* Guests can save too (on this device); this is where they find it. */}
                  <Link href="/dashboard" className={buttonClasses("ghost", "md")}>
                    <LayoutDashboard className="size-4" aria-hidden /> {t.nav.dashboard}
                  </Link>
                </>
              )}
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
