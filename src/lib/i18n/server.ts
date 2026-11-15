import "server-only";
import { cookies, headers } from "next/headers";
import { cache } from "react";
import type { Locale } from "@/lib/data/types";
import { DEFAULT_LOCALE, LOCALE_COOKIE, isLocale } from "./config";
import { dictionaries } from "./dictionaries";

/**
 * Locale resolution: explicit cookie (set by the language switch) → Khmer.
 * Khmer is the default for every visitor, as required; `?lang=en` is
 * honoured by the proxy which writes the cookie.
 */
export const getLocale = cache(async (): Promise<Locale> => {
  const c = (await cookies()).get(LOCALE_COOKIE)?.value;
  if (isLocale(c)) return c;
  const h = (await headers()).get("x-locale");
  return isLocale(h) ? h : DEFAULT_LOCALE;
});

export async function getI18n() {
  const locale = await getLocale();
  return { locale, t: dictionaries[locale] };
}
