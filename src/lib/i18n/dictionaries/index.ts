import en, { type Dictionary } from "./en";
import km from "./km";
import type { Locale } from "@/lib/data/types";

export type { Dictionary };
export const dictionaries: Record<Locale, Dictionary> = { en, km };
