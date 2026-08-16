import type { Metadata } from "next";
import { ForgotPasswordForm } from "@/components/auth/forgot-password-form";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = { title: "Forgot password" };

export default function ForgotPasswordPage() {
  return (
    <Card className="animate-fade-in-up">
      <div className="mb-6 text-center">
        <h1 className="font-display text-2xl text-text-primary">Forgot your password?</h1>
        <p className="mt-1 text-sm text-text-secondary">
          Enter your email and we&rsquo;ll send you a link to reset it.
        </p>
      </div>
      <ForgotPasswordForm />
    </Card>
  );
}
