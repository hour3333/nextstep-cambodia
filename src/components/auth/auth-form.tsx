"use client";

import Link from "next/link";
import { useActionState } from "react";
import { loginAction, registerAction, type AuthState } from "@/lib/auth/actions";
import { useI18n } from "@/lib/i18n/client";
import { Button, ButtonLink } from "@/components/ui/button";
import { Notice } from "@/components/ui/section";

export function AuthForm({ mode, enabled, next }: { mode: "login" | "register"; enabled: boolean; next?: string }) {
  const { t } = useI18n();
  const [state, action, pending] = useActionState<AuthState, FormData>(mode === "login" ? loginAction : registerAction, null);

  if (!enabled) {
    return (
      <div className="space-y-4">
        <Notice tone="warning">{t.auth.notConfigured}</Notice>
        <ButtonLink href="/dashboard" className="w-full">{t.auth.useDashboard}</ButtonLink>
      </div>
    );
  }
  if (state?.ok === "checkEmail") return <Notice>{t.auth.checkEmail}</Notice>;

  const errorText =
    state?.error === "invalid" ? t.auth.invalidCredentials : state?.error ? state.message ?? t.auth.genericError : null;

  return (
    <form action={action} className="space-y-4" noValidate={false}>
      {next && <input type="hidden" name="next" value={next} />}
      {mode === "register" && (
        <div>
          <label htmlFor="fullName" className="label">{t.auth.fullName}</label>
          <input id="fullName" name="fullName" required minLength={2} maxLength={120} autoComplete="name" className="input" />
        </div>
      )}
      <div>
        <label htmlFor="email" className="label">{t.auth.email}</label>
        <input id="email" name="email" type="email" required autoComplete="email" className="input" />
      </div>
      <div>
        <label htmlFor="password" className="label">{t.auth.password}</label>
        <input
          id="password"
          name="password"
          type="password"
          required
          minLength={8}
          autoComplete={mode === "login" ? "current-password" : "new-password"}
          aria-describedby="pw-hint"
          className="input"
        />
        <p id="pw-hint" className="mt-1 text-xs text-ink-subtle">{t.auth.passwordHint}</p>
      </div>
      {errorText && <p role="alert" className="rounded-lg bg-danger-soft px-3 py-2 text-sm text-danger">{errorText}</p>}
      <Button type="submit" className="w-full" size="lg" disabled={pending}>
        {pending ? t.common.loading : mode === "login" ? t.auth.loginButton : t.auth.registerButton}
      </Button>
      <p className="text-center text-sm text-ink-muted">
        {mode === "login" ? t.auth.noAccount : t.auth.haveAccount}{" "}
        <Link href={mode === "login" ? "/register" : "/login"} className="font-medium text-accent hover:underline">
          {mode === "login" ? t.nav.register : t.nav.login}
        </Link>
      </p>
    </form>
  );
}
