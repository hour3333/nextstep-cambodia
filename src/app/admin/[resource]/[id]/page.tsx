import Link from "next/link";
import { notFound } from "next/navigation";
import { adminContext, getRow, refOptions } from "@/lib/admin/data";
import { allFields, getResource, type RefTable } from "@/lib/admin/resources";
import { ResourceForm } from "@/components/admin/resource-form";

type Props = { params: Promise<{ resource: string; id: string }> };

export default async function ResourceEdit({ params }: Props) {
  const { resource: key, id } = await params;
  const resource = getResource(key);
  if (!resource) notFound();
  const ctx = await adminContext();
  const isNew = id === "new";
  const row = isNew ? null : await getRow(ctx, resource.table, id);
  if (!isNew && !row) notFound();
  const fields = allFields(resource);
  const refs = await refOptions(ctx, fields.flatMap((f) => (f.type === "ref" ? [f.table as RefTable] : [])));
  return (
    <div className="space-y-4">
      <nav className="text-sm text-ink-subtle"><Link href={`/admin/${resource.key}`} className="hover:text-accent">{resource.label}</Link> / {isNew ? "New" : "Edit"}</nav>
      <h1 className="text-2xl font-semibold tracking-tight">{isNew ? `New ${resource.label.toLowerCase()}` : String(row?.[resource.titleField] ?? "Edit")}</h1>
      {resource.trust && (
        <p className="max-w-3xl text-sm text-ink-muted">
          Only mark a record <strong>verified</strong> after checking it against the official source. Verified records require a source URL; the date and your name are recorded automatically.
        </p>
      )}
      <ResourceForm
        resourceKey={resource.key}
        id={isNew ? null : id}
        fields={fields}
        values={row ?? { verification_status: "unverified" }}
        refs={refs}
        readOnly={ctx.mode === "local"}
      />
    </div>
  );
}
