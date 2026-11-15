"use client";

import Link from "next/link";
import { useActionState } from "react";
import { saveRecord, type SaveState } from "@/lib/admin/actions";
import type { Field } from "@/lib/admin/resources";
import { Button, buttonClasses } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Value = unknown;

function toInput(f: Field, v: Value): string {
  if (v == null) return "";
  if (f.type === "list") return Array.isArray(v) ? v.join("\n") : String(v);
  if (f.type === "date") return String(v).slice(0, 10);
  return String(v);
}

export function ResourceForm({
  resourceKey,
  id,
  fields,
  values,
  refs,
  readOnly,
}: {
  resourceKey: string;
  id: string | null;
  fields: Field[];
  values: Record<string, Value>;
  refs: Record<string, { id: string; label: string }[]>;
  readOnly: boolean;
}) {
  const [state, action, pending] = useActionState<SaveState, FormData>(saveRecord.bind(null, resourceKey, id), null);
  const err = (name: string) => state?.errors?.[name];

  return (
    <form action={action} className="card grid gap-5 p-6 md:grid-cols-2" noValidate>
      {fields.map((f) => {
        const wide = f.type === "textarea" || f.type === "list";
        const fid = `f-${f.name}`;
        const describedBy = [f.help ? `${fid}-help` : null, err(f.name) ? `${fid}-err` : null].filter(Boolean).join(" ") || undefined;
        const common = { id: fid, name: f.name, disabled: readOnly, "aria-invalid": Boolean(err(f.name)), "aria-describedby": describedBy };
        const v = values[f.name];
        let control: React.ReactNode;
        switch (f.type) {
          case "boolean":
            control = (
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" {...common} defaultChecked={Boolean(v)} className="size-4 accent-accent" /> {f.label}
              </label>
            );
            break;
          case "textarea":
          case "list":
            control = <textarea {...common} rows={f.type === "list" ? 4 : 5} defaultValue={toInput(f, v)} className="input h-auto py-2" />;
            break;
          case "select":
            control = (
              <select {...common} defaultValue={toInput(f, v) || (f.required ? f.options[0] : "")} className="input">
                {!f.required && <option value="">—</option>}
                {f.options.map((o) => <option key={o} value={o}>{o}</option>)}
              </select>
            );
            break;
          case "ref":
            control = (
              <select {...common} defaultValue={toInput(f, v)} className="input">
                <option value="">{f.required ? "Select…" : "—"}</option>
                {(refs[f.table] ?? []).map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
              </select>
            );
            break;
          case "number":
            control = <input type="number" {...common} step={f.step ?? 1} min={f.min} max={f.max} defaultValue={toInput(f, v)} className="input" />;
            break;
          default:
            control = <input type={f.type === "url" ? "url" : f.type === "date" ? "date" : "text"} {...common} defaultValue={toInput(f, v)} className="input" />;
        }
        return (
          <div key={f.name} className={cn(wide && "md:col-span-2")}>
            {f.type !== "boolean" && (
              <label htmlFor={fid} className="label">
                {f.label} {"required" in f && f.required && <span className="text-danger">*</span>}
              </label>
            )}
            {control}
            {f.help && <p id={`${fid}-help`} className="mt-1 text-xs text-ink-subtle">{f.help}</p>}
            {err(f.name) && <p id={`${fid}-err`} role="alert" className="mt-1 text-xs text-danger">{err(f.name)}</p>}
          </div>
        );
      })}
      <div className="flex flex-wrap items-center gap-3 border-t border-line pt-5 md:col-span-2">
        <Button type="submit" disabled={readOnly || pending}>{pending ? "Saving…" : id ? "Save changes" : "Create"}</Button>
        <Link href={`/admin/${resourceKey}`} className={buttonClasses("ghost")}>Cancel</Link>
        {state?.message && <p role="alert" className="text-sm text-danger">{state.message}</p>}
      </div>
    </form>
  );
}
