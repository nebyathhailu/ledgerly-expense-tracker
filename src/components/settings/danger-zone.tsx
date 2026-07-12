"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { deleteAccount } from "@/lib/actions/account";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { Button } from "@/components/ui/button";

export function DangerZone() {
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  function handleDelete() {
    startTransition(async () => {
      const result = await deleteAccount();
      if (result.error) {
        toast.error("Couldn't delete your account", { description: result.error });
        setOpen(false);
        return;
      }
      // Full reload clears all client-side state and cached data.
      window.location.href = "/";
    });
  }

  return (
    <div className="flex items-center justify-between rounded-[var(--radius-md)] border border-danger/30 bg-danger-soft px-4 py-3">
      <div>
        <p className="text-sm font-medium text-text-primary">Delete account</p>
        <p className="text-xs text-text-muted">Permanently removes your account and all income and expense data.</p>
      </div>
      <Button variant="danger" size="sm" onClick={() => setOpen(true)}>
        Delete account
      </Button>

      <ConfirmDialog
        open={open}
        onClose={() => setOpen(false)}
        onConfirm={handleDelete}
        title="Delete your account?"
        description="This permanently deletes your profile, every income entry, and every expense entry. This can't be undone."
        confirmLabel="Delete everything"
        loading={isPending}
      />
    </div>
  );
}
