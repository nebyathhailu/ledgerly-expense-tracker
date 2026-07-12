import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";

export function SummaryCard({
  label,
  value,
  icon: Icon,
  tone = "neutral",
  hint,
  hero = false,
}: {
  label: string;
  value: string;
  icon: LucideIcon;
  tone?: "neutral" | "success" | "danger" | "accent";
  hint?: string;
  hero?: boolean;
}) {
  const toneStyles: Record<string, string> = {
    neutral: "bg-surface-2 text-text-secondary",
    success: "bg-success-soft text-success",
    danger: "bg-danger-soft text-danger",
    accent: "bg-accent/15 text-accent",
  };

  return (
    <Card hero={hero} className="animate-fade-in-up">
      <div className="flex items-start justify-between">
        <p className="text-sm font-medium text-text-secondary">{label}</p>
        <span className={cn("flex h-8 w-8 items-center justify-center rounded-full", toneStyles[tone])}>
          <Icon className="h-4 w-4" strokeWidth={1.75} />
        </span>
      </div>
      <p
        className={cn(
          "mt-3 font-display tabular-nums text-text-primary",
          hero ? "text-4xl sm:text-[2.75rem] leading-none" : "text-2xl",
        )}
      >
        {value}
      </p>
      {hint && <p className="mt-2 text-xs text-text-muted">{hint}</p>}
    </Card>
  );
}
