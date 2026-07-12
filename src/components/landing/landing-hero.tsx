import Link from "next/link";
import { ArrowRight, Landmark, TrendingDown, PiggyBank } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";

export function LandingHero() {
  return (
    <section className="relative overflow-hidden px-4 pb-20 pt-16 sm:pt-24">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[36rem]"
        style={{
          background:
            "radial-gradient(55% 45% at 50% 0%, color-mix(in srgb, var(--accent) 18%, transparent) 0%, transparent 70%)",
        }}
      />
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-2 px-3 py-1 text-xs font-medium text-text-secondary">
            Now with four hand-tuned themes
          </span>
          <h1 className="mt-5 font-display text-4xl leading-[1.08] text-text-primary sm:text-5xl lg:text-[3.4rem]">
            Personal finance,
            <br />
            <span className="text-accent">refined.</span>
          </h1>
          <p className="mt-5 max-w-md text-lg text-text-secondary">
            Ledgerly turns income and expense tracking into something you actually enjoy opening —
            precise numbers, calm design, and reports that make sense of your month at a glance.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/signup">
              <Button size="lg" className="w-full sm:w-auto">
                Get started free
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                Log in
              </Button>
            </Link>
          </div>
          <p className="mt-4 text-xs text-text-muted">No credit card required · Install as an app on any device</p>
        </div>

        <div className="relative mx-auto w-full max-w-sm">
          <div className="ledger-card ledger-card--hero p-6" style={{ transform: "rotate(-2deg)" }}>
            <p className="text-sm font-medium text-text-secondary">Remaining balance</p>
            <p className="mt-2 font-display text-4xl tabular-nums text-text-primary">
              {formatCurrency(4218.5, "USD")}
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-[var(--radius-md)] bg-surface-2 p-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-success-soft text-success">
                  <Landmark className="h-3.5 w-3.5" />
                </span>
                <p className="mt-2 text-xs text-text-muted">Income</p>
                <p className="font-numeric text-sm font-medium text-text-primary">
                  {formatCurrency(6800, "USD")}
                </p>
              </div>
              <div className="rounded-[var(--radius-md)] bg-surface-2 p-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-danger-soft text-danger">
                  <TrendingDown className="h-3.5 w-3.5" />
                </span>
                <p className="mt-2 text-xs text-text-muted">Expenses</p>
                <p className="font-numeric text-sm font-medium text-text-primary">
                  {formatCurrency(2581.5, "USD")}
                </p>
              </div>
            </div>
          </div>
          <div
            className="ledger-card absolute -bottom-8 -right-6 hidden w-48 p-4 sm:block"
            style={{ transform: "rotate(4deg)" }}
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/15 text-accent">
              <PiggyBank className="h-4 w-4" />
            </span>
            <p className="mt-2 text-xs text-text-muted">Savings rate</p>
            <p className="font-display text-xl text-text-primary">38.4%</p>
          </div>
        </div>
      </div>
    </section>
  );
}
