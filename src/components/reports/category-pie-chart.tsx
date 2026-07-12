"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { PieChart as PieIcon } from "lucide-react";
import type { CategoryBreakdownItem } from "@/lib/types";
import { colorForLabel } from "@/lib/constants";
import { formatCurrency } from "@/lib/utils";
import { ChartCard } from "@/components/reports/chart-card";

export function CategoryPieChart({
  data,
  currency,
  title = "Expense categories",
  subtitle = "This month",
  emptyMessage,
}: {
  data: CategoryBreakdownItem[];
  currency: string;
  title?: string;
  subtitle?: string;
  emptyMessage?: string;
}) {
  const top = data.slice(0, 6);
  const rest = data.slice(6);
  const restTotal = rest.reduce((sum, d) => sum + d.total, 0);
  const chartData = restTotal > 0 ? [...top, { category: "Other", total: restTotal, percentage: 0, count: 0 }] : top;

  return (
    <ChartCard
      title={title}
      subtitle={subtitle}
      isEmpty={data.length === 0}
      emptyIcon={PieIcon}
      emptyMessage={emptyMessage}
    >
      <div className="flex flex-col items-center gap-4 sm:flex-row">
        <div className="h-48 w-48 shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                dataKey="total"
                nameKey="category"
                innerRadius={52}
                outerRadius={80}
                paddingAngle={2}
                stroke="var(--surface)"
                strokeWidth={2}
              >
                {chartData.map((entry) => (
                  <Cell key={entry.category} fill={colorForLabel(entry.category)} />
                ))}
              </Pie>
              <Tooltip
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
            </PieChart>
          </ResponsiveContainer>
        </div>
        <ul className="w-full min-w-0 space-y-2">
          {top.map((item) => (
            <li key={item.category} className="flex items-center gap-2 text-sm">
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: colorForLabel(item.category) }}
              />
              <span className="min-w-0 flex-1 truncate text-text-secondary">{item.category}</span>
              <span className="shrink-0 font-numeric text-text-primary">{item.percentage.toFixed(0)}%</span>
            </li>
          ))}
        </ul>
      </div>
    </ChartCard>
  );
}
