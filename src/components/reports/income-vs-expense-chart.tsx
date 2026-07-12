"use client";

import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { MonthlyTrendPoint } from "@/lib/types";
import { formatCurrencyCompact } from "@/lib/utils";
import { ChartCard } from "@/components/reports/chart-card";
import { ChartTooltip } from "@/components/reports/chart-tooltip";

export function IncomeVsExpenseChart({ data, currency }: { data: MonthlyTrendPoint[]; currency: string }) {
  const isEmpty = data.every((d) => d.income === 0 && d.expenses === 0);

  return (
    <ChartCard title="Income vs. expenses" subtitle="Last 6 months" isEmpty={isEmpty} className="lg:col-span-2">
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barGap={4} margin={{ left: 0, right: 8, top: 8, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
            <XAxis
              dataKey="label"
              tick={{ fill: "var(--text-muted)", fontSize: 12 }}
              axisLine={{ stroke: "var(--border)" }}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: "var(--text-muted)", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => formatCurrencyCompact(v, currency)}
              width={56}
            />
            <Tooltip
              cursor={{ fill: "var(--surface-hover)" }}
              content={({ active, payload, label }) => (
                <ChartTooltip
                  active={active}
                  payload={payload}
                  label={label !== undefined ? String(label) : undefined}
                  currency={currency}
                />
              )}
            />
            <Legend wrapperStyle={{ fontSize: 12, color: "var(--text-secondary)" }} iconType="circle" iconSize={8} />
            <Bar dataKey="income" name="Income" fill="var(--success)" radius={[4, 4, 0, 0]} maxBarSize={28} />
            <Bar dataKey="expenses" name="Expenses" fill="var(--danger)" radius={[4, 4, 0, 0]} maxBarSize={28} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </ChartCard>
  );
}
