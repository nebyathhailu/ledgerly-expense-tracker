import { cn } from "@/lib/utils";
import { clamp } from "@/lib/utils";

export function ProgressBar({
  percentage,
  className,
  tone = "accent",
}: {
  percentage: number;
  className?: string;
  tone?: "accent" | "success" | "warning" | "danger";
}) {
  const toneStyles: Record<string, string> = {
    accent: "bg-accent",
    success: "bg-success",
    warning: "bg-warning",
    danger: "bg-danger",
  };

  return (
    <div
      className={cn("h-2 w-full overflow-hidden rounded-full bg-surface-2", className)}
      role="progressbar"
      aria-valuenow={Math.round(percentage)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={cn("h-full rounded-full transition-all duration-500 ease-out", toneStyles[tone])}
        style={{ width: `${clamp(percentage, 0, 100)}%` }}
      />
    </div>
  );
}
