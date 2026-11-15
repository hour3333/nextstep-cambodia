"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { getSupabaseBrowserClient } from "@/lib/supabase/browser";
import type { AppNotification, SavedComparison, StudentApplication } from "@/lib/data/types";

/**
 * Student-owned data with two backends:
 *  - "account": Supabase tables protected by RLS (user_id = auth.uid()).
 *  - "device":  localStorage, used for guests and when Supabase isn't configured.
 * When a guest logs in, their device items are merged into the account once.
 * The compare list is always device-local (it is a short-lived selection).
 */

const STORAGE_KEY = "nextstep:v1";
export const MAX_COMPARE = 3;

interface DeviceState {
  savedUniversities: string[];
  savedScholarships: string[];
  compare: string[];
  applications: StudentApplication[];
  comparisons: SavedComparison[];
}

const emptyDevice: DeviceState = {
  savedUniversities: [],
  savedScholarships: [],
  compare: [],
  applications: [],
  comparisons: [],
};

function readDevice(): DeviceState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyDevice;
    const parsed = JSON.parse(raw) as Partial<DeviceState>;
    return {
      savedUniversities: Array.isArray(parsed.savedUniversities) ? parsed.savedUniversities : [],
      savedScholarships: Array.isArray(parsed.savedScholarships) ? parsed.savedScholarships : [],
      compare: Array.isArray(parsed.compare) ? parsed.compare.slice(0, MAX_COMPARE) : [],
      applications: Array.isArray(parsed.applications) ? parsed.applications : [],
      comparisons: Array.isArray(parsed.comparisons) ? parsed.comparisons : [],
    };
  } catch {
    return emptyDevice;
  }
}

function writeDevice(state: DeviceState) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* storage may be unavailable (private mode); the UI still works in-memory */
  }
}

/**
 * localStorage-backed external store, read with useSyncExternalStore so the
 * server render (empty) and the hydrated client render reconcile cleanly,
 * and other tabs stay in sync via the "storage" event.
 */
const deviceStore = (() => {
  let state: DeviceState | null = null;
  const listeners = new Set<() => void>();
  const emit = () => listeners.forEach((l) => l());
  return {
    get(): DeviceState {
      state ??= readDevice();
      return state;
    },
    set(update: (d: DeviceState) => DeviceState) {
      state = update(deviceStore.get());
      writeDevice(state);
      emit();
    },
    subscribe(listener: () => void) {
      listeners.add(listener);
      const onStorage = (e: StorageEvent) => {
        if (e.key === STORAGE_KEY) {
          state = readDevice();
          emit();
        }
      };
      window.addEventListener("storage", onStorage);
      return () => {
        listeners.delete(listener);
        window.removeEventListener("storage", onStorage);
      };
    },
  };
})();

const getServerDevice = () => emptyDevice;
const setDevice = deviceStore.set;
const noopSubscribe = () => () => {};

const uid = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(16).slice(2)}`;

export type ApplicationInput = Omit<StudentApplication, "id" | "updated_at"> & { id?: string };

interface StudentStore {
  ready: boolean;
  mode: "account" | "device";
  userId: string | null;
  savedUniversities: Set<string>;
  savedScholarships: Set<string>;
  compare: string[];
  applications: StudentApplication[];
  comparisons: SavedComparison[];
  notifications: AppNotification[];
  error: string | null;
  toggleSavedUniversity: (id: string) => Promise<void>;
  toggleSavedScholarship: (id: string) => Promise<void>;
  toggleCompare: (id: string) => boolean;
  setCompare: (ids: string[]) => void;
  saveApplication: (input: ApplicationInput) => Promise<void>;
  deleteApplication: (id: string) => Promise<void>;
  saveComparison: (name: string, ids: string[]) => Promise<void>;
  deleteComparison: (id: string) => Promise<void>;
  markNotificationRead: (id: string) => Promise<void>;
}

const Ctx = createContext<StudentStore | null>(null);

async function loadAccount(sb: SupabaseClient, userId: string) {
  const [su, ss, ap, cp, nt] = await Promise.all([
    sb.from("saved_universities").select("university_id").eq("user_id", userId),
    sb.from("saved_scholarships").select("scholarship_id").eq("user_id", userId),
    sb.from("applications").select("*").eq("user_id", userId).order("updated_at", { ascending: false }),
    sb.from("saved_comparisons").select("*").eq("user_id", userId).order("created_at", { ascending: false }),
    sb.from("notifications").select("*").eq("user_id", userId).order("created_at", { ascending: false }).limit(50),
  ]);
  const err = [su, ss, ap, cp, nt].find((r) => r.error)?.error;
  if (err) throw new Error(err.message);
  return {
    savedUniversities: (su.data ?? []).map((r) => r.university_id as string),
    savedScholarships: (ss.data ?? []).map((r) => r.scholarship_id as string),
    applications: (ap.data ?? []) as StudentApplication[],
    comparisons: (cp.data ?? []) as SavedComparison[],
    notifications: (nt.data ?? []) as AppNotification[],
  };
}

export function StudentDataProvider({ children }: { children: React.ReactNode }) {
  const sb = useMemo(() => getSupabaseBrowserClient(), []);
  const hydrated = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const [accountReady, setAccountReady] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);
  const device = useSyncExternalStore(deviceStore.subscribe, deviceStore.get, getServerDevice);
  // Without Supabase there is nothing to wait for beyond hydration.
  const ready = hydrated && (!sb || accountReady);
  const [account, setAccount] = useState<Omit<DeviceState, "compare"> & { notifications: AppNotification[] }>({
    ...emptyDevice,
    notifications: [],
  });
  const [error, setError] = useState<string | null>(null);
  const merged = useRef(false);

  // Account state follows the Supabase auth session.
  useEffect(() => {
    if (!sb) return;
    let cancelled = false;
    const sync = async (id: string | null) => {
      setUserId(id);
      if (!id) {
        setAccountReady(true);
        return;
      }
      try {
        // One-time merge of guest items into the account.
        const local = readDevice();
        if (!merged.current && (local.savedUniversities.length || local.savedScholarships.length)) {
          merged.current = true;
          await Promise.all([
            local.savedUniversities.length &&
              sb.from("saved_universities").upsert(
                local.savedUniversities.map((university_id) => ({ user_id: id, university_id })),
                { onConflict: "user_id,university_id", ignoreDuplicates: true },
              ),
            local.savedScholarships.length &&
              sb.from("saved_scholarships").upsert(
                local.savedScholarships.map((scholarship_id) => ({ user_id: id, scholarship_id })),
                { onConflict: "user_id,scholarship_id", ignoreDuplicates: true },
              ),
          ]);
        }
        const data = await loadAccount(sb, id);
        if (!cancelled) setAccount(data);
      } catch (e) {
        if (!cancelled) setError(e instanceof Error ? e.message : String(e));
      } finally {
        if (!cancelled) setAccountReady(true);
      }
    };
    sb.auth.getUser().then(({ data }) => sync(data.user?.id ?? null));
    const { data: sub } = sb.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_IN" || event === "SIGNED_OUT") sync(session?.user?.id ?? null);
    });
    return () => {
      cancelled = true;
      sub.subscription.unsubscribe();
    };
  }, [sb]);

  const mode: "account" | "device" = sb && userId ? "account" : "device";
  const source = mode === "account" ? account : device;

  const run = useCallback(async (op: PromiseLike<{ error: { message: string } | null }>) => {
    const { error: e } = await op;
    if (e) {
      setError(e.message);
      throw new Error(e.message);
    }
  }, []);

  const toggleSaved = useCallback(
    async (kind: "savedUniversities" | "savedScholarships", id: string) => {
      const has = source[kind].includes(id);
      if (mode === "device") {
        setDevice((d) => ({ ...d, [kind]: has ? d[kind].filter((x) => x !== id) : [...d[kind], id] }));
        return;
      }
      const table = kind === "savedUniversities" ? "saved_universities" : "saved_scholarships";
      const col = kind === "savedUniversities" ? "university_id" : "scholarship_id";
      // Optimistic update, rolled back on failure.
      setAccount((a) => ({ ...a, [kind]: has ? a[kind].filter((x) => x !== id) : [...a[kind], id] }));
      try {
        await run(
          has
            ? sb!.from(table).delete().eq("user_id", userId!).eq(col, id)
            : sb!.from(table).insert({ user_id: userId, [col]: id }),
        );
      } catch {
        setAccount((a) => ({ ...a, [kind]: has ? [...a[kind], id] : a[kind].filter((x) => x !== id) }));
      }
    },
    [mode, run, sb, source, userId],
  );

  const store: StudentStore = {
    ready,
    mode,
    userId,
    savedUniversities: new Set(source.savedUniversities),
    savedScholarships: new Set(source.savedScholarships),
    compare: device.compare,
    applications: source.applications,
    comparisons: source.comparisons,
    notifications: mode === "account" ? account.notifications : [],
    error,
    toggleSavedUniversity: (id) => toggleSaved("savedUniversities", id),
    toggleSavedScholarship: (id) => toggleSaved("savedScholarships", id),
    toggleCompare: (id) => {
      if (device.compare.includes(id)) {
        setDevice((d) => ({ ...d, compare: d.compare.filter((x) => x !== id) }));
        return true;
      }
      if (device.compare.length >= MAX_COMPARE) return false;
      setDevice((d) => ({ ...d, compare: [...d.compare, id] }));
      return true;
    },
    setCompare: (ids) => setDevice((d) => ({ ...d, compare: ids.slice(0, MAX_COMPARE) })),
    saveApplication: async (input) => {
      const row: StudentApplication = {
        id: input.id ?? uid(),
        university_id: input.university_id,
        program_label: input.program_label,
        status: input.status,
        deadline: input.deadline || null,
        notes: input.notes || null,
        updated_at: new Date().toISOString(),
      };
      if (mode === "device") {
        setDevice((d) => ({ ...d, applications: [row, ...d.applications.filter((a) => a.id !== row.id)] }));
        return;
      }
      await run(sb!.from("applications").upsert({ ...row, user_id: userId }));
      setAccount((a) => ({ ...a, applications: [row, ...a.applications.filter((x) => x.id !== row.id)] }));
    },
    deleteApplication: async (id) => {
      if (mode === "device") {
        setDevice((d) => ({ ...d, applications: d.applications.filter((a) => a.id !== id) }));
        return;
      }
      await run(sb!.from("applications").delete().eq("id", id).eq("user_id", userId!));
      setAccount((a) => ({ ...a, applications: a.applications.filter((x) => x.id !== id) }));
    },
    saveComparison: async (name, ids) => {
      const row: SavedComparison = { id: uid(), name, university_ids: ids, created_at: new Date().toISOString() };
      if (mode === "device") {
        setDevice((d) => ({ ...d, comparisons: [row, ...d.comparisons] }));
        return;
      }
      await run(sb!.from("saved_comparisons").insert({ ...row, user_id: userId }));
      setAccount((a) => ({ ...a, comparisons: [row, ...a.comparisons] }));
    },
    deleteComparison: async (id) => {
      if (mode === "device") {
        setDevice((d) => ({ ...d, comparisons: d.comparisons.filter((c) => c.id !== id) }));
        return;
      }
      await run(sb!.from("saved_comparisons").delete().eq("id", id).eq("user_id", userId!));
      setAccount((a) => ({ ...a, comparisons: a.comparisons.filter((c) => c.id !== id) }));
    },
    markNotificationRead: async (id) => {
      if (mode !== "account") return;
      const read_at = new Date().toISOString();
      await run(sb!.from("notifications").update({ read_at }).eq("id", id).eq("user_id", userId!));
      setAccount((a) => ({
        ...a,
        notifications: a.notifications.map((n) => (n.id === id ? { ...n, read_at } : n)),
      }));
    },
  };

  return <Ctx.Provider value={store}>{children}</Ctx.Provider>;
}

export function useStudent() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useStudent must be used inside <StudentDataProvider>");
  return ctx;
}
