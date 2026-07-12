import type { Metadata } from "next";
import Link from "next/link";
import { MailCheck } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "Check your email" };

export default function CheckEmailPage() {
  return (
    <Card className="animate-fade-in-up text-center">
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-accent/15 text-accent">
        <MailCheck className="h-6 w-6" strokeWidth={1.75} />
      </div>
      <h1 className="font-display text-2xl text-text-primary">Check your inbox</h1>
      <p className="mt-2 text-sm text-text-secondary">
        We sent you a confirmation link. Click it to activate your account, then come back and log in.
      </p>
      <Link href="/login" className="mt-6 block">
        <Button variant="secondary" className="w-full">
          Back to log in
        </Button>
      </Link>
    </Card>
  );
}
