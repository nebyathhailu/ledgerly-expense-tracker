"use client";

import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { ListOrdered } from "lucide-react";
import type { CategoryBreakdownItem } from "@/lib/types";
import { colorForLabel } from "@/lib/constants";
import { formatCurrency, formatCurrencyCompact } from "@/lib/utils";
import { ChartCard } from "@/components/reports/chart-card";

export function TopCategoriesChart({ data, currency }: { data: CategoryBreakdownItem[]; currency: string }) {
  const top = data.slice(0, 5);

  return (
    <ChartCard title="Top expense categories" subtitle="This month" isEmpty={top.length === 0} emptyIcon={ListOrdered}>
      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={top} layout="vertical" margin={{ left: 0, right: 16, top: 0, bottom: 0 }}>
            <XAxis type="number" hide tickFormatter={(v) => formatCurrencyCompact(v, currency)} />
            <YAxis
              type="category"
              dataKey="category"
              width={100}
              tick={{ fill: "var(--text-secondary)", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              cursor={{ fill: "var(--surface-hover)" }}
              content={({ active, payload }) => {
                if (!active || !payload?.[0]) return null;
                const d = payload[0].payload as CategoryBreakdownItem;
                return (
                  <div className="rounded-[var(--radius-md)] border border-border bg-surface-2 px-3 py-2 text-xs shadow-2xl">
                    <p className="font-medium text-text-primary">{d.category}</p>
                    <p className="text-text-secondary">{formatCurrency(d.total, currency)}</p>
                  </div>
                );
              }}
            />
            <Bar dataKey="total" radius={[0, 4, 4, 0]} maxBarSize={20}>
              {top.map((entry) => (
                <Cell key={entry.category} fill={colorForLabel(entry.category)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </ChartCard>
  );
}
