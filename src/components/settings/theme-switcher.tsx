"use client";

import { Check } from "lucide-react";
import { THEMES } from "@/lib/constants";
import { useSettings } from "@/contexts/settings-context";
import { cn } from "@/lib/utils";

export function ThemeSwitcher() {
  const { profile, updateProfile } = useSettings();

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {THEMES.map((theme) => {
        const active = profile.theme === theme.id;
        return (
          <button
            key={theme.id}
            onClick={() => updateProfile({ theme: theme.id })}
            className={cn(
              "flex items-center gap-3 rounded-[var(--radius-md)] border p-3 text-left transition-all",
              active ? "border-accent ring-1 ring-accent" : "border-border hover:border-border-strong",
            )}
          >
            <span className="grid shrink-0 grid-cols-2 grid-rows-2 overflow-hidden rounded-[var(--radius-sm)] h-11 w-11 border border-border">
              {theme.swatch.map((color, i) => (
                <span key={i} style={{ backgroundColor: color }} />
              ))}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-medium text-text-primary">{theme.name}</span>
              <span className="block truncate text-xs text-text-muted">{theme.description}</span>
            </span>
            {active && (
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                <Check className="h-3 w-3" strokeWidth={3} />
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
