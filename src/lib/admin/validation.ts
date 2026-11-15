import { allFields, type Field, type Resource } from "./resources";

export type ParsedRecord = Record<string, string | number | boolean | string[] | null>;
export type FieldErrors = Record<string, string>;

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const DATE = /^\d{4}-\d{2}-\d{2}$/;

function parseField(f: Field, raw: FormDataEntryValue | null): { value: ParsedRecord[string]; error?: string } {
  const s = typeof raw === "string" ? raw.trim() : "";
  const required = "required" in f && f.required;
  switch (f.type) {
    case "boolean":
      return { value: raw === "on" || raw === "true" };
    case "list": {
      const items = s.split(/\r?\n/).map((x) => x.trim()).filter(Boolean);
      return { value: items };
    }
    case "number": {
      if (!s) return required ? { value: null, error: "Required" } : { value: null };
      const n = Number(s);
      if (!Number.isFinite(n)) return { value: null, error: "Must be a number" };
      if (f.min != null && n < f.min) return { value: null, error: `Must be ≥ ${f.min}` };
      if (f.max != null && n > f.max) return { value: null, error: `Must be ≤ ${f.max}` };
      return { value: n };
    }
    case "select":
      if (!s) return required ? { value: null, error: "Required" } : { value: null };
      return f.options.includes(s) ? { value: s } : { value: null, error: "Invalid option" };
    case "ref":
      if (!s) return required ? { value: null, error: "Required" } : { value: null };
      return UUID.test(s) ? { value: s } : { value: null, error: "Invalid reference" };
    case "date":
      if (!s) return required ? { value: null, error: "Required" } : { value: null };
      return DATE.test(s) ? { value: s } : { value: null, error: "Use YYYY-MM-DD" };
    case "url":
      if (!s) return required ? { value: null, error: "Required" } : { value: null };
      try {
        const u = new URL(s);
        if (!["http:", "https:"].includes(u.protocol)) throw new Error();
        return { value: s };
      } catch {
        return { value: null, error: "Must be a valid http(s) URL" };
      }
    default:
      if (!s) return required ? { value: null, error: "Required" } : { value: null };
      if (f.name === "slug" && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s)) return { value: null, error: "Use lowercase letters, numbers and dashes" };
      return { value: s.slice(0, f.type === "textarea" ? 20000 : 500) };
  }
}

/**
 * Validate a submitted admin form against the resource definition.
 * Only whitelisted fields are ever written to the database.
 */
export function parseRecord(resource: Resource, form: FormData, staffName: string, today = new Date()): { data: ParsedRecord; errors: FieldErrors } {
  const data: ParsedRecord = {};
  const errors: FieldErrors = {};
  for (const f of allFields(resource)) {
    const { value, error } = parseField(f, form.get(f.name));
    if (error) errors[f.name] = error;
    data[f.name] = value;
  }
  if (resource.trust) {
    if (data.verification_status === "verified") {
      if (!data.source_url) errors.source_url = "A source URL is required to mark a record verified";
      data.last_verified_at ??= today.toISOString().slice(0, 10);
      data.verified_by = staffName;
    }
  }
  if (resource.key === "campuses" && (data.lat == null) !== (data.lng == null)) {
    errors.lng = "Enter both latitude and longitude, or neither";
  }
  if (resource.key === "university_rankings" && data.rank == null && !data.rank_label) {
    errors.rank = "Enter a rank or a rank label";
  }
  return { data, errors };
}
