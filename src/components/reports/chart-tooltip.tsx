"use client";

import { formatCurrency } from "@/lib/utils";

interface TooltipPayloadItem {
  name?: unknown;
  value?: unknown;
  color?: string;
}

function toDisplayNumber(value: unknown): number {
  if (Array.isArray(value)) return Number(value[0]) || 0;
  return Number(value) || 0;
}

export function ChartTooltip({
  active,
  payload,
  label,
  currency,
}: {
  active?: boolean;
  payload?: readonly TooltipPayloadItem[];
  label?: string;
  currency: string;
}) {
  if (!active || !payload || payload.length === 0) return null;

  return (
    <div className="rounded-[var(--radius-md)] border border-border bg-surface-2 px-3 py-2 shadow-2xl">
      {label && <p className="mb-1 text-xs font-medium text-text-muted">{label}</p>}
      <div className="space-y-1">
        {payload.map((item, i) => (
          <div key={i} className="flex items-center gap-2 text-xs">
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: item.color }} />
            <span className="text-text-secondary">{String(item.name ?? "")}:</span>
            <span className="font-numeric font-medium text-text-primary">
              {formatCurrency(toDisplayNumber(item.value), currency)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
