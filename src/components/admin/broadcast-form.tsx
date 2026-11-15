"use client";
import { useActionState } from "react";
import { broadcastNotification, type SaveState } from "@/lib/admin/actions";
import { Button } from "@/components/ui/button";

export function BroadcastForm({ disabled }: { disabled: boolean }) {
  const [state, action, pending] = useActionState<SaveState, FormData>(broadcastNotification, null);
  return (
    <form action={action} className="grid gap-3">
      <input name="title" required minLength={3} maxLength={140} placeholder="Title (e.g. RUPP admission period announced)" className="input" disabled={disabled} />
      <textarea name="body" maxLength={1000} rows={2} placeholder="Message (optional)" className="input h-auto py-2" disabled={disabled} />
      <input name="link" maxLength={300} placeholder="Link on this site, e.g. /scholarships" className="input" disabled={disabled} />
      {state?.message && <p role="status" className="text-sm text-ink-muted">{state.message}</p>}
      <Button type="submit" size="sm" className="w-fit" disabled={disabled || pending}>Send to all students</Button>
    </form>
  );
}
