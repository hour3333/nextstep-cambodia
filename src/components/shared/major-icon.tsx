import { Briefcase, Calculator, Cpu, Gavel, Languages, Laptop, Palette, Plane, School, Sprout, Stethoscope, Wrench } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const bySlug: Record<string, LucideIcon> = {
  "computer-science": Cpu,
  "information-technology": Laptop,
  engineering: Wrench,
  "business-administration": Briefcase,
  "accounting-finance": Calculator,
  medicine: Stethoscope,
  law: Gavel,
  education: School,
  architecture: Palette,
  "tourism-hospitality": Plane,
  agriculture: Sprout,
  "english-languages": Languages,
};

export function MajorIcon({ slug, className }: { slug: string; className?: string }) {
  const Icon = bySlug[slug] ?? Briefcase;
  return <Icon className={className} aria-hidden />;
}
