import Image from "next/image";
import { cn } from "@/lib/utils";
import { monogramText, tintFor } from "./monogram";

/**
 * Campus image when an administrator has uploaded one; otherwise a colourful
 * abstract cover in the university's tint. We never substitute stock photos
 * of other campuses.
 */
export function UniversityCover({
  name,
  abbreviation,
  coverUrl,
  seed,
  className,
  priority,
  hideText,
}: {
  name: string;
  abbreviation: string | null;
  coverUrl: string | null;
  /** Stable key for the colour (the slug). */
  seed?: string;
  /** Kept for API compatibility; colour now comes from `seed`. */
  type?: "public" | "private";
  className?: string;
  priority?: boolean;
  /** Banner use: the monogram is shown separately. */
  hideText?: boolean;
}) {
  if (coverUrl) {
    return (
      <div className={cn("relative overflow-hidden bg-surface-muted", className)}>
        <Image src={coverUrl} alt={name} fill sizes="(max-width: 768px) 100vw, 400px" className="object-cover" priority={priority} />
      </div>
    );
  }
  const tint = tintFor(seed ?? name);
  return (
    <div
      aria-hidden
      className={cn("relative flex items-center justify-center overflow-hidden", className)}
      style={{ backgroundImage: `linear-gradient(135deg, ${tint.from}, ${tint.to})` }}
    >
      <div className="bg-dots absolute inset-0 opacity-40 invert" />
      <div className="absolute -right-10 -top-10 size-40 rounded-full bg-white/15" />
      <div className="absolute -bottom-14 -left-6 size-44 rounded-full bg-white/10" />
      <div className="absolute bottom-6 right-10 size-6 rounded-full bg-sun/90" />
      {!hideText && <span className="relative text-4xl font-bold tracking-tight text-white/95 drop-shadow-sm" style={{ fontFamily: "var(--font-display)" }}>
        {monogramText(name, abbreviation)}
      </span>}
    </div>
  );
}
