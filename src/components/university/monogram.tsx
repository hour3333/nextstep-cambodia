import { cn, initials } from "@/lib/utils";

/**
 * Friendly colour pairs for monogram tiles. Every pair keeps white text at
 * >= 3:1 (large bold text) against the darker gradient stop.
 */
const TINTS = [
  { from: "#3046d9", to: "#5b6cf0", soft: "#eef0ff" }, // indigo
  { from: "#5135c4", to: "#7a5af8", soft: "#f1edff" }, // grape
  { from: "#0f7f63", to: "#2bb98a", soft: "#e5f8f0" }, // mint
  { from: "#b4321f", to: "#ff6f61", soft: "#ffeeec" }, // coral
  { from: "#0b6aa6", to: "#2fa3e6", soft: "#e6f4fd" }, // sky
  { from: "#a8400a", to: "#f08c2e", soft: "#fff1e3" }, // orange
  { from: "#a3245c", to: "#e0558f", soft: "#fdeef4" }, // berry
] as const;

export type Tint = (typeof TINTS)[number];

/** Stable tint for a university (same slug → same colour on every page). */
export function tintFor(seed: string): Tint {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  return TINTS[h % TINTS.length];
}

export function monogramText(name: string, abbreviation: string | null) {
  return (abbreviation || initials(name) || name.slice(0, 2)).slice(0, 6);
}

export function UniversityMonogram({
  seed,
  name,
  abbreviation,
  logoUrl,
  large,
  className,
}: {
  seed: string;
  name: string;
  abbreviation: string | null;
  logoUrl?: string | null;
  /** Bigger type for profile headers. */
  large?: boolean;
  className?: string;
}) {
  if (logoUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={logoUrl}
        alt=""
        loading="lazy"
        decoding="async"
        className={cn("relative shrink-0 rounded-2xl border border-line bg-white object-contain p-1.5", large && "p-2.5", className)}
      />
    );
  }
  const tint = tintFor(seed);
  const text = monogramText(name, abbreviation);
  return (
    <span
      aria-hidden
      className={cn(
        "relative grid shrink-0 place-items-center overflow-hidden rounded-2xl font-bold tracking-tight text-white shadow-sm",
        large ? (text.length > 4 ? "text-lg" : "text-2xl") : text.length > 4 ? "text-[0.7rem]" : "text-sm",
        className,
      )}
      style={{ backgroundImage: `linear-gradient(135deg, ${tint.from}, ${tint.to})`, fontFamily: "var(--font-display)" }}
    >
      <span className="absolute -right-3 -top-3 size-8 rounded-full bg-white/15" />
      <span className="relative">{text}</span>
    </span>
  );
}
