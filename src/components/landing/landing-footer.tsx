import Link from "next/link";
import { ArrowRight, Wallet } from "lucide-react";
import { APP_NAME } from "@/lib/constants";
import { Button } from "@/components/ui/button";

export function LandingCta() {
  return (
    <section className="px-4 py-20">
      <div className="ledger-card ledger-card--hero mx-auto max-w-4xl px-8 py-14 text-center">
        <h2 className="font-display text-3xl text-text-primary sm:text-4xl">Start your ledger today</h2>
        <p className="mx-auto mt-3 max-w-md text-text-secondary">
          Free to use. Your data lives in your own database, protected by row-level security.
        </p>
        <Link href="/signup" className="mt-7 inline-block">
          <Button size="lg">
            Create your account
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </div>
    </section>
  );
}

export function LandingFooter() {
  return (
    <footer className="border-t border-border px-4 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-[var(--radius-sm)] bg-accent text-accent-foreground">
            <Wallet className="h-3.5 w-3.5" strokeWidth={2} />
          </div>
          <span className="font-display text-sm text-text-primary">{APP_NAME}</span>
        </div>
        <p className="text-xs text-text-muted">© {new Date().getFullYear()} {APP_NAME}. All rights reserved.</p>
      </div>
    </footer>
  );
}
