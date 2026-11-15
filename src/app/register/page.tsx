import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getI18n } from "@/lib/i18n/server";
import { getSessionUser } from "@/lib/auth/session";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { AuthForm } from "@/components/auth/auth-form";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.nav.register, robots: { index: false } };
}

export default async function Page({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const [{ t }, user, sp] = await Promise.all([getI18n(), getSessionUser(), searchParams]);
  if (user) redirect("/dashboard");
  return (
    <div className="container-page flex justify-center py-16">
      <div className="card w-full max-w-md p-8">
        <h1 className="text-2xl font-semibold tracking-tight">{t.auth.registerTitle}</h1>
        <p className="mt-2 text-sm text-ink-muted">{t.auth.registerSubtitle}</p>
        <div className="mt-6">
          <AuthForm mode="register" enabled={isSupabaseConfigured()} next={typeof sp.next === "string" ? sp.next : undefined} />
        </div>
      </div>
    </div>
  );
}
