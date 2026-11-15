"use client";
import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const todayInPhnomPenh = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Phnom_Penh" }).format(new Date());

/**
 * Today's date (YYYY-MM-DD, Phnom Penh) on the client, null during SSR.
 * Relative labels like "5 days left" therefore never mismatch on hydration
 * and are always computed for the viewer's current day.
 */
export function useToday(): string | null {
  return useSyncExternalStore(subscribe, todayInPhnomPenh, () => null);
}

export const todayAsDate = (today: string) => new Date(`${today}T12:00:00+07:00`);
