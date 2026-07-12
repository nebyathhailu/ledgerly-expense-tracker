import { forwardRef } from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
  leadingIcon?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, error, leadingIcon, ...props }, ref) => {
    if (leadingIcon) {
      return (
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none">
            {leadingIcon}
          </span>
          <input
            ref={ref}
            className={cn(
              "h-10 w-full rounded-[var(--radius-md)] border bg-surface-2 pl-9 pr-3 text-sm text-text-primary placeholder:text-text-muted",
              "transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent",
              error ? "border-danger" : "border-border",
              className,
            )}
            {...props}
          />
        </div>
      );
    }
    return (
      <input
        ref={ref}
        className={cn(
          "h-10 w-full rounded-[var(--radius-md)] border bg-surface-2 px-3 text-sm text-text-primary placeholder:text-text-muted",
          "transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent",
          error ? "border-danger" : "border-border",
          className,
        )}
        {...props}
      />
    );
  },
);
Input.displayName = "Input";

export const Textarea = forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement> & { error?: boolean }>(
  ({ className, error, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        className={cn(
          "w-full rounded-[var(--radius-md)] border bg-surface-2 px-3 py-2 text-sm text-text-primary placeholder:text-text-muted",
          "transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent resize-none",
          error ? "border-danger" : "border-border",
          className,
        )}
        {...props}
      />
    );
  },
);
Textarea.displayName = "Textarea";

export function Label({ className, ...props }: React.LabelHTMLAttributes<HTMLLabelElement>) {
  return (
    <label
      className={cn("block text-xs font-medium text-text-secondary mb-1.5 tracking-wide", className)}
      {...props}
    />
  );
}

export function FieldError({ children }: { children?: React.ReactNode }) {
  if (!children) return null;
  return <p className="mt-1 text-xs text-danger">{children}</p>;
}
