"use client";

import { useActionState } from "react";
import Link from "next/link";
import { MailCheck } from "lucide-react";
import { requestPasswordReset, type AuthActionState } from "@/lib/actions/auth";
import { Label, Input, FieldError } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const initialState: AuthActionState = {};

export function ForgotPasswordForm() {
  const [state, formAction, isPending] = useActionState(requestPasswordReset, initialState);

  if (state.success) {
    return (
      <div className="text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-accent/15 text-accent">
          <MailCheck className="h-6 w-6" strokeWidth={1.75} />
        </div>
        <p className="text-sm text-text-secondary">
          If an account exists for that email, we&rsquo;ve sent a link to reset your password. Check
          your inbox &mdash; the link expires shortly.
        </p>
        <Link href="/login" className="mt-6 block">
          <Button variant="secondary" className="w-full">
            Back to log in
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
        <FieldError>{state.fieldErrors?.email}</FieldError>
      </div>

      {state.error && (
        <div className="rounded-[var(--radius-md)] border border-danger/30 bg-danger-soft px-3 py-2 text-sm text-danger">
          {state.error}
        </div>
      )}

      <Button type="submit" className="w-full" loading={isPending}>
        Send reset link
      </Button>

      <p className="text-center text-sm text-text-secondary">
        Remembered it?{" "}
        <Link href="/login" className="font-medium text-accent hover:underline">
          Back to log in
        </Link>
      </p>
    </form>
  );
}
