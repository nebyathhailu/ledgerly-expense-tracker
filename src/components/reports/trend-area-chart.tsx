"use client";

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { LineChart as LineIcon } from "lucide-react";
import type { MonthlyTrendPoint } from "@/lib/types";
import { formatCurrency, formatCurrencyCompact } from "@/lib/utils";
import { ChartCard } from "@/components/reports/chart-card";

export function TrendAreaChart({
  data,
  currency,
  title,
  subtitle = "Last 6 months",
  dataKey,
  color,
  gradientId,
}: {
  data: MonthlyTrendPoint[];
  currency: string;
  title: string;
  subtitle?: string;
  dataKey: keyof MonthlyTrendPoint;
  color: string;
  gradientId: string;
}) {
  const isEmpty = data.every((d) => (d[dataKey] as number) === 0);

  return (
    <ChartCard title={title} subtitle={subtitle} isEmpty={isEmpty} emptyIcon={LineIcon}>
      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ left: 0, right: 8, top: 8, bottom: 0 }}>
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={color} stopOpacity={0.35} />
                <stop offset="100%" stopColor={color} stopOpacity={0} />
              </linearGradient>
            </defs>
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
              cursor={{ stroke: "var(--border-strong)", strokeWidth: 1 }}
              content={({ active, payload, label }) => {
                if (!active || !payload?.[0]) return null;
                return (
                  <div className="rounded-[var(--radius-md)] border border-border bg-surface-2 px-3 py-2 text-xs shadow-2xl">
                    <p className="mb-0.5 text-text-muted">{label}</p>
                    <p className="font-numeric font-medium text-text-primary">
                      {formatCurrency(Number(payload[0].value ?? 0), currency)}
                    </p>
                  </div>
                );
              }}
            />
            <Area
              type="monotone"
              dataKey={dataKey}
              stroke={color}
              strokeWidth={2}
              fill={`url(#${gradientId})`}
              dot={{ r: 3, fill: color, strokeWidth: 0 }}
              activeDot={{ r: 5, fill: color, strokeWidth: 0 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </ChartCard>
  );
}
