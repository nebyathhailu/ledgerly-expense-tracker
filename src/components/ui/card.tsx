import { cn } from "@/lib/utils";

export function Card({
  className,
  hero = false,
  as: Comp = "div",
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { hero?: boolean; as?: React.ElementType }) {
  return (
    <Comp
      className={cn("ledger-card p-5 sm:p-6", hero && "ledger-card--hero", className)}
      {...props}
    />
  );
}

export function CardHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex items-start justify-between gap-3 mb-4", className)} {...props} />;
}

export function CardTitle({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn("text-sm font-medium text-text-secondary tracking-wide", className)}
      {...props}
    />
  );
}

export function CardContent({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn(className)} {...props} />;
}

export function CardFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("mt-4 pt-4 border-t border-border", className)} {...props} />;
}
