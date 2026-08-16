import type { Metadata } from "next";
import { UpdatePasswordForm } from "@/components/auth/update-password-form";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = { title: "Reset password" };

// Landed on from the recovery email link, which first passes through
// /auth/confirm to establish a short-lived session. The form's server action
// verifies that session before allowing the password change.
export default function ResetPasswordPage() {
  return (
    <Card className="animate-fade-in-up">
      <div className="mb-6 text-center">
        <h1 className="font-display text-2xl text-text-primary">Set a new password</h1>
        <p className="mt-1 text-sm text-text-secondary">
          Choose a new password for your account. You&rsquo;ll be signed in once it&rsquo;s saved.
        </p>
      </div>
      <UpdatePasswordForm />
    </Card>
  );
}
