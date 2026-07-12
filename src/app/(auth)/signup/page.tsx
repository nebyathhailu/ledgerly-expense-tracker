import type { Metadata } from "next";
import { SignupForm } from "@/components/auth/signup-form";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = { title: "Create your account" };

export default function SignupPage() {
  return (
    <Card className="animate-fade-in-up">
      <div className="mb-6 text-center">
        <h1 className="font-display text-2xl text-text-primary">Create your account</h1>
        <p className="mt-1 text-sm text-text-secondary">Free to start. Takes about a minute.</p>
      </div>
      <SignupForm />
    </Card>
  );
}
