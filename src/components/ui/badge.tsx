import { cn } from "@/lib/utils";

type BadgeVariant = "neutral" | "success" | "danger" | "warning" | "accent";

const variantStyles: Record<BadgeVariant, string> = {
  neutral: "bg-surface-2 text-text-secondary border-border",
  success: "bg-success-soft text-success border-transparent",
  danger: "bg-danger-soft text-danger border-transparent",
  warning: "bg-warning-soft text-warning border-transparent",
  accent: "bg-accent/15 text-accent border-transparent",
};

export function Badge({
  className,
  variant = "neutral",
  children,
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & { variant?: BadgeVariant }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium",
        variantStyles[variant],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}
