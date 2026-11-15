import Link from "next/link";
import { notFound } from "next/navigation";
import { Pencil, Plus } from "lucide-react";
import { adminContext, listRows, refOptions } from "@/lib/admin/data";
import { getResource, type RefTable } from "@/lib/admin/resources";
import { buttonClasses } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Notice } from "@/components/ui/section";
import { DeleteButton } from "@/components/admin/delete-button";

type Props = { params: Promise<{ resource: string }>; searchParams: Promise<{ q?: string; saved?: string; deleted?: string }> };

export default async function ResourceList({ params, searchParams }: Props) {
  const [{ resource: key }, sp] = await Promise.all([params, searchParams]);
  const resource = getResource(key);
  if (!resource) notFound();
  const ctx = await adminContext();
  const rows = await listRows(ctx, resource.table);
  const refFields = resource.fields.filter((f): f is Extract<typeof f, { type: "ref" }> => f.type === "ref");
  const refs = await refOptions(ctx, refFields.map((f) => f.table as RefTable));
  const refLabel = (field: string, value: unknown) => {
    const f = refFields.find((x) => x.name === field);
    return f ? refs[f.table]?.find((o) => o.id === value)?.label ?? "—" : null;
  };
  const q = sp.q?.toLowerCase().trim();
  const filtered = rows
    .filter((r) => !q || JSON.stringify(r).toLowerCase().includes(q))
    .sort((a, b) => String(refLabel(resource.titleField, a[resource.titleField]) ?? a[resource.titleField] ?? "").localeCompare(String(refLabel(resource.titleField, b[resource.titleField]) ?? b[resource.titleField] ?? "")));

  const fmtCell = (field: string, v: unknown) => {
    const ref = refLabel(field, v);
    if (ref !== null) return ref;
    if (typeof v === "boolean") return v ? "Yes" : "No";
    if (field === "verification_status") return <Badge tone={v === "verified" ? "success" : v === "demo" ? "warning" : "neutral"}>{String(v)}</Badge>;
    if (v == null || v === "") return <span className="text-ink-subtle">—</span>;
    return String(v).slice(0, 60);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold tracking-tight">{resource.label} <span className="text-base font-normal text-ink-subtle">({rows.length})</span></h1>
        {ctx.mode === "supabase" && (
          <Link href={`/admin/${resource.key}/new`} className={buttonClasses("primary", "sm")}><Plus className="size-4" aria-hidden /> New</Link>
        )}
      </div>
      {sp.saved && <Notice>Saved.</Notice>}
      {sp.deleted && <Notice>Deleted.</Notice>}
      <form className="max-w-sm" role="search">
        <label htmlFor="admin-q" className="sr-only">Search</label>
        <input id="admin-q" name="q" defaultValue={sp.q} placeholder={`Search ${resource.label.toLowerCase()}…`} className="input" />
      </form>
      <div className="overflow-x-auto rounded-[var(--radius-card)] border border-line">
        <table className="w-full min-w-[40rem] text-left text-sm">
          <thead className="bg-surface-sunken text-ink-muted">
            <tr>
              <th scope="col" className="px-4 py-3 font-medium">{resource.titleField}</th>
              {resource.listFields.map((f) => <th key={f} scope="col" className="px-4 py-3 font-medium">{f}</th>)}
              <th scope="col" className="w-28 px-4 py-3"><span className="sr-only">Actions</span></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {filtered.map((r) => (
              <tr key={r.id}>
                <td className="px-4 py-2.5 font-medium">{fmtCell(resource.titleField, r[resource.titleField])}</td>
                {resource.listFields.map((f) => <td key={f} className="px-4 py-2.5">{fmtCell(f, r[f])}</td>)}
                <td className="px-4 py-2.5">
                  <div className="flex justify-end gap-1">
                    <Link href={`/admin/${resource.key}/${r.id}`} className={buttonClasses("ghost", "sm")} aria-label="Edit"><Pencil className="size-4" aria-hidden /></Link>
                    <DeleteButton resourceKey={resource.key} id={r.id} disabled={ctx.mode === "local"} />
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={resource.listFields.length + 2} className="px-4 py-10 text-center text-ink-muted">No records yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
