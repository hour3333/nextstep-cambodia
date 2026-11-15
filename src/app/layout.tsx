import type { Metadata, Viewport } from "next";
import { Inter, Kantumruy_Pro, Noto_Sans_Khmer } from "next/font/google";
import "./globals.css";
import { getI18n } from "@/lib/i18n/server";
import { I18nProvider } from "@/lib/i18n/client";
import { StudentDataProvider } from "@/lib/student/store";
import { getSessionUser, isStaff } from "@/lib/auth/session";
import { dataMode, getUniversitySummaries } from "@/lib/data/repository";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { BottomNav } from "@/components/layout/bottom-nav";
import { CompareTray } from "@/components/university/compare-tray";
import { localized, siteUrl } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const display = Kantumruy_Pro({ subsets: ["khmer", "latin"], variable: "--font-kantumruy", display: "swap", weight: ["500", "600", "700"] });
const khmer = Noto_Sans_Khmer({ subsets: ["khmer"], variable: "--font-noto-khmer", display: "swap", weight: ["400", "500", "600", "700"] });

export async function generateMetadata(): Promise<Metadata> {
  const { t, locale } = await getI18n();
  return {
    metadataBase: new URL(siteUrl()),
    title: { default: t.meta.title, template: `%s · NextStep Cambodia` },
    description: t.meta.description,
    openGraph: { siteName: "NextStep Cambodia", locale: locale === "km" ? "km_KH" : "en_US", type: "website" },
  };
}

export const viewport: Viewport = { themeColor: "#ffffff", width: "device-width", initialScale: 1 };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [{ t, locale }, user, universities] = await Promise.all([getI18n(), getSessionUser(), getUniversitySummaries()]);
  const names = Object.fromEntries(universities.map((u) => [u.id, localized(u, "name", locale)!]));
  const navUser = user
    ? { name: user.profile?.full_name || user.email || t.dashboard.guest, isStaff: isStaff(user) }
    : null;

  return (
    <html lang={locale} data-scroll-behavior="smooth" className={`${inter.variable} ${khmer.variable} ${display.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <I18nProvider locale={locale} t={t}>
          <StudentDataProvider>
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-accent focus:px-3 focus:py-2 focus:text-white"
            >
              {t.common.skipToContent}
            </a>
            <Navbar user={navUser} />
            <main id="main" className="flex-1">
              {children}
            </main>
            <Footer t={t} mode={dataMode()} />
            {/* Keeps the end of the footer clear of the phone tab bar. */}
            <div aria-hidden className="h-[calc(4rem+env(safe-area-inset-bottom))] shrink-0 bg-ink lg:hidden" />
            <CompareTray names={names} />
            <BottomNav />
          </StudentDataProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
