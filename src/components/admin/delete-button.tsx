"use client";
import { useTransition } from "react";
import { Trash2 } from "lucide-react";
import { deleteRecord } from "@/lib/admin/actions";
import { Button } from "@/components/ui/button";

export function DeleteButton({ resourceKey, id, disabled }: { resourceKey: string; id: string; disabled?: boolean }) {
  const [pending, start] = useTransition();
  return (
    <Button
      variant="ghost"
      size="sm"
      disabled={disabled || pending}
      aria-label="Delete"
      onClick={() => {
        if (confirm("Delete this record permanently? Related records may also be removed.")) start(() => deleteRecord(resourceKey, id));
      }}
    >
      <Trash2 className="size-4 text-danger" aria-hidden />
    </Button>
  );
}
