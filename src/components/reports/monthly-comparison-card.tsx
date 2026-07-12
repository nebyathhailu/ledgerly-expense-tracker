import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react";
import type { MonthlyTotals } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";

function DeltaRow({
  label,
  current,
  previous,
  currency,
  positiveIsGood = true,
}: {
  label: string;
  current: number;
  previous: number;
  currency: string;
  positiveIsGood?: boolean;
}) {
  const diff = current - previous;
  const pct = previous !== 0 ? (diff / Math.abs(previous)) * 100 : current !== 0 ? 100 : 0;
  const isFlat = Math.abs(pct) < 0.5;
  const isGood = isFlat ? null : positiveIsGood ? diff > 0 : diff < 0;

  return (
    <div className="flex items-center justify-between py-2.5">
      <div>
        <p className="text-sm text-text-secondary">{label}</p>
        <p className="font-numeric text-base font-medium text-text-primary">{formatCurrency(current, currency)}</p>
      </div>
      <span
        className={
          "flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium " +
          (isFlat
            ? "bg-surface-2 text-text-muted"
            : isGood
              ? "bg-success-soft text-success"
              : "bg-danger-soft text-danger")
        }
      >
        {isFlat ? <Minus className="h-3 w-3" /> : diff > 0 ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
        {Math.abs(pct).toFixed(0)}%
      </span>
    </div>
  );
}

export function MonthlyComparisonCard({
  current,
  previous,
  currency,
}: {
  current: MonthlyTotals;
  previous: MonthlyTotals;
  currency: string;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Vs. last month</CardTitle>
      </CardHeader>
      <div className="divide-y divide-border">
        <DeltaRow label="Income" current={current.totalIncome} previous={previous.totalIncome} currency={currency} />
        <DeltaRow
          label="Expenses"
          current={current.totalExpenses}
          previous={previous.totalExpenses}
          currency={currency}
          positiveIsGood={false}
        />
        <DeltaRow label="Balance" current={current.balance} previous={previous.balance} currency={currency} />
      </div>
    </Card>
  );
}
