import { PieChart, ShieldCheck, Smartphone, Wallet2 } from "lucide-react";
import { THEMES } from "@/lib/constants";

const FEATURES = [
  {
    icon: Wallet2,
    title: "Every dollar, categorized",
    description: "Log income and expenses in seconds, with categories and payment methods that fit how you actually spend.",
  },
  {
    icon: PieChart,
    title: "Reports that explain themselves",
    description: "Trends, breakdowns, and month-over-month comparisons — so you know where your money went without digging.",
  },
  {
    icon: Smartphone,
    title: "Install it like an app",
    description: "Ledgerly works offline and installs to your home screen — no app store required.",
  },
  {
    icon: ShieldCheck,
    title: "Your data, protected",
    description: "Row-level security means your records are only ever visible to you, enforced at the database.",
  },
];

export function LandingFeatures() {
  return (
    <section className="border-t border-border px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="font-display text-3xl text-text-primary">Built like a private bank, not a spreadsheet</h2>
          <p className="mt-3 text-text-secondary">
            Every detail — from the type to the transitions — is tuned to make tracking money feel calm instead of tedious.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map(({ icon: Icon, title, description }) => (
            <div key={title} className="ledger-card p-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/15 text-accent">
                <Icon className="h-5 w-5" strokeWidth={1.75} />
              </span>
              <h3 className="mt-4 font-display text-lg text-text-primary">{title}</h3>
              <p className="mt-1.5 text-sm text-text-secondary">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LandingThemeShowcase() {
  return (
    <section className="border-t border-border px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="font-display text-3xl text-text-primary">Four moods, one ledger</h2>
          <p className="mt-3 text-text-secondary">Switch instantly from Settings — your whole dashboard re-themes in place.</p>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {THEMES.map((theme) => (
            <div key={theme.id} className="overflow-hidden rounded-[var(--radius-lg)] border border-border">
              <div className="grid grid-cols-2 grid-rows-2 h-28">
                {theme.swatch.map((color, i) => (
                  <div key={i} style={{ backgroundColor: color }} />
                ))}
              </div>
              <div className="bg-surface p-3">
                <p className="text-sm font-medium text-text-primary">{theme.name}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
