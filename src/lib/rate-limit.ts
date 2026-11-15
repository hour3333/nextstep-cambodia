/**
 * Small in-memory limits for the assistant API. Per server instance only: use a shared store
 * (e.g. Redis) if the assistant gets real traffic.
 */

/**
 * Client IP for rate limiting. `cf-connecting-ip` (Cloudflare) and `x-real-ip` (Vercel) are set by the
 * hosting proxy, so a client cannot choose them. The FIRST `x-forwarded-for` entry is client-controlled,
 * so only the LAST one (appended by the nearest proxy) is used as a fallback.
 */
export function clientIp(headers: Headers) {
  const real = (headers.get("cf-connecting-ip") ?? headers.get("x-real-ip"))?.trim();
  if (real) return real;
  const chain = headers
    .get("x-forwarded-for")
    ?.split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  return chain?.at(-1) ?? "local";
}

/** Sliding-window limiter: at most `limit` hits per key per `windowMs`. Expired keys are pruned. */
export function createLimiter(limit: number, windowMs: number, maxKeys = 5_000) {
  const hits = new Map<string, number[]>();
  return function limited(key: string, now = Date.now()) {
    if (hits.size > maxKeys) {
      for (const [k, v] of hits) if (!v.some((t) => now - t < windowMs)) hits.delete(k);
    }
    const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
    recent.push(now);
    hits.set(key, recent);
    return recent.length > limit;
  };
}

/** Cloudflare Workers Rate Limiting binding (see cloudflare.config.ts). */
type CfRateLimiter = { limit(options: { key: string }): Promise<{ success: boolean }> };

/**
 * Returns a Cloudflare rate-limit binding by name when running on Workers, else null.
 * In-memory limits do not work on Workers (requests are spread across many instances), so the
 * binding is preferred there; `next dev`, tests and other hosts fall back to `createLimiter`.
 */
export async function cfLimiter(name: string): Promise<CfRateLimiter | null> {
  try {
    const specifier = "cloudflare:workers";
    const mod = (await import(/* @vite-ignore */ /* webpackIgnore: true */ specifier)) as { env?: Record<string, unknown> };
    const binding = mod.env?.[name] as CfRateLimiter | undefined;
    return binding && typeof binding.limit === "function" ? binding : null;
  } catch {
    return null;
  }
}

/** True when `key` is over the limit: Cloudflare binding if present, else the in-memory fallback. */
export async function overLimit(bindingName: string, fallback: (key: string) => boolean, key: string) {
  const cf = await cfLimiter(bindingName);
  if (cf) return !(await cf.limit({ key })).success;
  return fallback(key);
}
