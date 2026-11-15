import type { Dataset } from "@/lib/data/dataset";
import { buildSummaries, annualTuition } from "@/lib/data/dataset";
import type { Locale } from "@/lib/data/types";
import { admissionSteps, typicalDocuments } from "@/lib/content/guides";
import { formatUsd, localized } from "@/lib/utils";

/**
 * Grounded retrieval for the assistant. Everything the assistant may say must
 * come from these sections; each section carries the links it is based on.
 * Pure and synchronous so it can be unit-tested.
 */

export interface Source {
  title: string;
  url: string;
}

export interface Section {
  heading: string;
  lines: string[];
  sources: Source[];
}

const KM_INTENTS = {
  scholarship: ["អាហារូបករណ៍"],
  documents: ["ឯកសារ"],
  apply: ["ដាក់ពាក្យ", "ចូលរៀន", "ចុះឈ្មោះ", "បាក់ឌុប"],
  budget: ["ថ្លៃ", "តម្លៃ", "ថវិកា", "លុយ"],
  public: ["រដ្ឋ"],
  private: ["ឯកជន"],
};
const EN_INTENTS = {
  scholarship: ["scholarship", "funding", "financial aid", "grant"],
  documents: ["document", "paper", "certificate", "need to bring", "requirements"],
  apply: ["apply", "application", "admission", "enrol", "enroll", "register", "after bac", "bac ii", "bac 2"],
  budget: ["budget", "tuition", "fee", "cost", "cheap", "afford", "price", "expensive", "$"],
  public: ["public", "state"],
  private: ["private"],
};

/** Extra spellings that map to a major slug. */
const MAJOR_ALIASES: Record<string, string[]> = {
  "computer-science": ["computer science", "programming", "software", "coding", "កុំព្យូទ័រ"],
  "information-technology": ["information technology", "network", "networking", "cyber", "cybersecurity", "ព័ត៌មានវិទ្យា", "បច្ចេកវិទ្យាព័ត៌មាន"],
  engineering: ["engineer", "civil", "electrical", "mechanical", "វិស្វ"],
  "business-administration": ["business", "management", "marketing", "ពាណិជ្ជកម្ម", "គ្រប់គ្រង"],
  "accounting-finance": ["accounting", "finance", "bank", "គណនេយ្យ", "ហិរញ្ញវត្ថុ"],
  medicine: ["medicine", "medical", "doctor", "health", "វេជ្ជ", "សុខាភិបាល", "ពេទ្យ"],
  law: ["law", "legal", "lawyer", "ច្បាប់", "នីតិ"],
  education: ["education", "teacher", "teaching", "អប់រំ", "គ្រូ"],
  architecture: ["architecture", "architect", "design", "ស្ថាបត្យ"],
  "tourism-hospitality": ["tourism", "hotel", "hospitality", "ទេសចរណ៍", "សណ្ឋាគារ"],
  agriculture: ["agriculture", "farming", "agri", "កសិ"],
  "english-languages": ["english", "language", "translation", "ភាសា"],
};

const escape = (w: string) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/**
 * Latin terms must start at a word boundary (so "mba" never matches inside
 * "Battambang") but may be followed by a suffix ("scholarship" → "scholarships");
 * Khmer has no spaces between words, so Khmer terms match as substrings.
 */
function hasTerm(q: string, w: string): boolean {
  if (/[\u1780-\u17FF]/.test(w)) return q.includes(w);
  if (/^\W/.test(w)) return q.includes(w); // symbols such as "$"
  return new RegExp(`(^|[^a-z0-9])${escape(w)}`).test(q);
}
const has = (q: string, words: string[]) => words.some((w) => hasTerm(q, w));

/** Upper-case abbreviations are only trusted when typed in capitals. */
const ABBREVIATION_MAJORS: [RegExp, string][] = [
  [/\bCS\b/, "computer-science"],
  [/\bIT\b/, "information-technology"],
  [/\bMBA\b/, "business-administration"],
];

export function detectIntents(question: string) {
  const q = ` ${question.toLowerCase()} `;
  const pick = (k: keyof typeof EN_INTENTS) => has(q, EN_INTENTS[k]) || has(q, KM_INTENTS[k]);
  return {
    scholarship: pick("scholarship"),
    documents: pick("documents"),
    apply: pick("apply"),
    budget: pick("budget"),
    public: pick("public") && !pick("private"),
    private: pick("private") && !pick("public"),
  };
}

export function retrieve(ds: Dataset, question: string, locale: Locale, siteUrl = ""): Section[] {
  const q = ` ${question.toLowerCase().replace(/[?!.,]/g, " ")} `;
  const intents = detectIntents(question);
  const summaries = buildSummaries(ds);
  const uniUrl = (slug: string) => `${siteUrl}/universities/${slug}`;
  const sections: Section[] = [];
  const typeOk = (t: "public" | "private") => (intents.public ? t === "public" : intents.private ? t === "private" : true);

  // Universities named directly (by name or abbreviation).
  const named = summaries.filter((u) => {
    const abbr = u.abbreviation?.toLowerCase();
    // Guard empty Khmer names: "".includes("") would match every question.
    return q.includes(u.name_en.toLowerCase()) || (u.name_km !== "" && q.includes(u.name_km)) || (abbr && abbr.length >= 2 && q.includes(` ${abbr} `));
  });
  for (const u of named.slice(0, 3)) {
    const province = u.province ? localized(u.province, "name", locale) : null;
    sections.push({
      heading: localized(u, "name", locale)!,
      lines: [
        `${locale === "km" ? "ប្រភេទ" : "Type"}: ${u.type}`,
        `${locale === "km" ? "ទីតាំង" : "Location"}: ${province ?? "Not available"}`,
        `${locale === "km" ? "ជំនាញដែលបានរាយការណ៍" : "Reported fields of study"}: ${u.majors.map((m) => localized(m, "name", locale)).join(", ") || "Not available"}`,
        `${locale === "km" ? "គេហទំព័រផ្លូវការ" : "Official website"}: ${u.website ?? "Not available"}`,
        `${locale === "km" ? "ស្ថានភាពផ្ទៀងផ្ទាត់" : "Verification status"}: ${u.verification_status}`,
      ],
      sources: [{ title: localized(u, "name", locale)!, url: uniUrl(u.slug) }, ...(u.website ? [{ title: u.website, url: u.website }] : [])],
    });
  }

  // Majors.
  const abbrMajors = new Set(ABBREVIATION_MAJORS.filter(([re]) => re.test(question)).map(([, slug]) => slug));
  const majors = ds.majors.filter(
    (m) =>
      abbrMajors.has(m.slug) ||
      hasTerm(q, m.name_en.toLowerCase()) ||
      (m.name_km !== "" && q.includes(m.name_km)) ||
      has(q, MAJOR_ALIASES[m.slug] ?? []),
  );
  for (const m of majors.slice(0, 2)) {
    const offering = summaries.filter((u) => u.majors.some((x) => x.id === m.id) && typeOk(u.type));
    sections.push({
      heading: `${localized(m, "name", locale)}`,
      lines: [
        localized(m, "description", locale)!,
        offering.length
          ? `${locale === "km" ? "សាកលវិទ្យាល័យដែលរាយការណ៍ថាមានជំនាញនេះ (មិនទាន់ផ្ទៀងផ្ទាត់ទាំងអស់)" : "Universities reporting this field (not all verified)"}: ${offering
              .map((u) => `${localized(u, "name", locale)}${u.province ? ` (${localized(u.province, "name", locale)})` : ""}`)
              .join("; ")}`
          : locale === "km"
            ? "មិនទាន់មានសាកលវិទ្យាល័យក្នុងបញ្ជីរាយការណ៍ជំនាញនេះ។"
            : "No university in the directory reports this field yet.",
      ],
      sources: [
        { title: localized(m, "name", locale)!, url: `${siteUrl}/majors/${m.slug}` },
        ...offering.slice(0, 6).map((u) => ({ title: localized(u, "name", locale)!, url: uniUrl(u.slug) })),
      ],
    });
  }

  // Provinces.
  const provinces = ds.provinces.filter((p) => q.includes(p.name_en.toLowerCase()) || (p.name_km !== "" && q.includes(p.name_km)));
  for (const p of provinces.slice(0, 2)) {
    const list = summaries.filter((u) => u.campus_provinces.some((cp) => cp.id === p.id) && typeOk(u.type));
    sections.push({
      heading: localized(p, "name", locale)!,
      lines: [
        list.length
          ? `${locale === "km" ? "សាកលវិទ្យាល័យនៅទីនេះ" : "Universities here"}: ${list.map((u) => `${localized(u, "name", locale)} (${u.type})`).join("; ")}`
          : locale === "km"
            ? "មិនទាន់មានសាកលវិទ្យាល័យក្នុងបញ្ជីសម្រាប់ខេត្តនេះ។"
            : "No universities are listed for this province yet.",
      ],
      sources: [
        { title: localized(p, "name", locale)!, url: `${siteUrl}/universities?province=${p.slug}` },
        ...list.slice(0, 6).map((u) => ({ title: localized(u, "name", locale)!, url: uniUrl(u.slug) })),
      ],
    });
  }

  if (intents.budget) {
    const priced = summaries
      .filter((u) => u.min_tuition_usd != null && typeOk(u.type))
      .sort((a, b) => a.min_tuition_usd! - b.min_tuition_usd!);
    const shown = priced.slice(0, 8);
    // One official fee source per listed university (the row that sets its "from" price).
    const sourceFor = (uniId: string, min: number) =>
      ds.tuition.find((f) => f.university_id === uniId && annualTuition(f) === min)?.source_url ?? null;
    sections.push({
      heading: locale === "km" ? "ថ្លៃសិក្សា" : "Tuition",
      lines: priced.length
        ? [
            ...shown.map((u) => `${localized(u, "name", locale)}: ${locale === "km" ? "ចាប់ពី" : "from"} ${formatUsd(u.min_tuition_usd)} / ${locale === "km" ? "ឆ្នាំ" : "year"}`),
            locale === "km"
              ? `តម្លៃទាបបំផុតដែលបានប្រកាសជាផ្លូវការ (មិនទាន់ផ្ទៀងផ្ទាត់) ហើយអាចអាស្រ័យលើនិទ្ទេសបាក់ឌុប កម្មវិធី ឬឆ្នាំសិក្សា។ មានតែ ${priced.length} គ្រឹះស្ថានប៉ុណ្ណោះដែលប្រកាសថ្លៃសិក្សាជាដុល្លារ; សូមពិនិត្យប្រភពមុនសម្រេចចិត្ត។`
              : `Lowest officially published prices (not yet verified); many depend on Bac II grade, programme or year of study. Only ${priced.length} institutions publish a USD fee; check the source before deciding.`,
          ]
        : [
            locale === "km"
              ? "មិនទាន់មានទិន្នន័យថ្លៃសិក្សាដែលបានផ្ទៀងផ្ទាត់លើវេទិកានេះ។ សូមពិនិត្យគេហទំព័រផ្លូវការរបស់សាកលវិទ្យាល័យនីមួយៗ។"
              : "No verified tuition data is recorded on the platform yet. Please check each university's official website.",
          ],
      sources: [
        ...shown.flatMap((u) => {
          const url = sourceFor(u.id, u.min_tuition_usd!);
          return url ? [{ title: `${localized(u, "name", locale)} — ${locale === "km" ? "ប្រភពថ្លៃសិក្សា" : "tuition source"}`, url }] : [];
        }),
        { title: locale === "km" ? "បញ្ជីសាកលវិទ្យាល័យ" : "University directory", url: `${siteUrl}/universities` },
      ],
    });
  }

  if (intents.scholarship) {
    sections.push({
      heading: locale === "km" ? "អាហារូបករណ៍" : "Scholarships",
      lines: ds.scholarships.map((s) => {
        const tag = s.verification_status === "demo" ? (locale === "km" ? " [ទិន្នន័យសាកល្បង — មិនមែនពិត]" : " [DEMO — not a real offer]") : "";
        return `${localized(s, "name", locale)} — ${localized(s, "provider", locale)}${tag}. ${localized(s, "eligibility", locale) ?? ""} ${
          s.deadline ? `${locale === "km" ? "ថ្ងៃផុតកំណត់" : "Deadline"}: ${s.deadline}` : locale === "km" ? "មិនទាន់ប្រកាសថ្ងៃផុតកំណត់" : "Deadline not announced"
        }`;
      }),
      sources: [
        { title: locale === "km" ? "ទំព័រអាហារូបករណ៍" : "Scholarships page", url: `${siteUrl}/scholarships` },
        ...ds.scholarships.flatMap((s) => (s.application_url ? [{ title: localized(s, "name", locale)!, url: s.application_url }] : [])),
      ],
    });
  }

  if (intents.documents) {
    sections.push({
      heading: locale === "km" ? "ឯកសារទូទៅដែលត្រូវការ" : "Typical documents",
      lines: [
        ...typicalDocuments.map((d) => d[locale]),
        locale === "km"
          ? "បញ្ជីនេះជាបញ្ជីទូទៅ។ សាកលវិទ្យាល័យនីមួយៗផ្សព្វផ្សាយលក្ខខណ្ឌផ្ទាល់ខ្លួន។"
          : "This is a typical list. Each university publishes its own requirements.",
      ],
      sources: [{ title: locale === "km" ? "មគ្គុទ្ទេសក៍ចូលរៀន" : "Admission guide", url: `${siteUrl}/admissions` }],
    });
  }

  if (intents.apply || sections.length === 0) {
    sections.push({
      heading: locale === "km" ? "ជំហានដាក់ពាក្យក្រោយបាក់ឌុប" : "Steps to apply after Bac II",
      lines: admissionSteps.map((s, i) => `${i + 1}. ${s.title[locale]} — ${s.body[locale]}`),
      sources: [{ title: locale === "km" ? "មគ្គុទ្ទេសក៍ចូលរៀន" : "Admission guide", url: `${siteUrl}/admissions` }],
    });
  }

  return sections;
}

/** Deterministic answer used when no AI key is configured. */
export function composeSearchAnswer(sections: Section[]): string {
  return sections.map((s) => `**${s.heading}**\n${s.lines.map((l) => `- ${l}`).join("\n")}`).join("\n\n");
}

export function uniqueSources(sections: Section[]): Source[] {
  const seen = new Set<string>();
  return sections.flatMap((s) => s.sources).filter((s) => (seen.has(s.url) ? false : (seen.add(s.url), true)));
}
