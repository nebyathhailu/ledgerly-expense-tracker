"use client";

import { useActionState, useEffect } from "react";
import { toast } from "sonner";
import { updatePassword, type ActionState } from "@/lib/actions/account";
import { Label, Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const initialState: ActionState = {};

export function PasswordForm() {
  const [state, formAction, isPending] = useActionState(updatePassword, initialState);

  useEffect(() => {
    if (state.success) toast.success("Password updated");
  }, [state.success]);

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <Label htmlFor="password">New password</Label>
        <Input id="password" name="password" type="password" placeholder="At least 8 characters" required minLength={8} />
      </div>
      <div>
        <Label htmlFor="confirmPassword">Confirm new password</Label>
        <Input id="confirmPassword" name="confirmPassword" type="password" required minLength={8} />
      </div>
      {state.error && <p className="text-sm text-danger">{state.error}</p>}
      <div className="flex justify-end">
        <Button type="submit" loading={isPending}>
          Update password
        </Button>
      </div>
    </form>
  );
}
