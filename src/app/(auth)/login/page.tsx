import type { Metadata } from "next";
import { LoginForm } from "@/components/auth/login-form";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = { title: "Log in" };

export default function LoginPage() {
  return (
    <Card className="animate-fade-in-up">
      <div className="mb-6 text-center">
        <h1 className="font-display text-2xl text-text-primary">Welcome back</h1>
        <p className="mt-1 text-sm text-text-secondary">Log in to see where your money&rsquo;s been.</p>
      </div>
      <LoginForm />
    </Card>
  );
}
