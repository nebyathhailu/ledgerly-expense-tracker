import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  className,
}: {
  icon: LucideIcon;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col items-center justify-center text-center py-14 px-6", className)}>
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-surface-2 border border-border">
        <Icon className="h-6 w-6 text-text-muted" strokeWidth={1.5} />
      </div>
      <h3 className="font-display text-lg text-text-primary mb-1">{title}</h3>
      {description && <p className="text-sm text-text-secondary max-w-xs mb-5">{description}</p>}
      {action}
    </div>
  );
}
