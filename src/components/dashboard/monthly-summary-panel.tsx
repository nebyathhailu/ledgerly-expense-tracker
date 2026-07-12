import { formatCurrency } from "@/lib/utils";
import type { CategoryBreakdownItem, MonthlyTotals } from "@/lib/types";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";

export function MonthlySummaryPanel({
  monthLabel,
  totals,
  topCategory,
  currency,
}: {
  monthLabel: string;
  totals: MonthlyTotals;
  topCategory: CategoryBreakdownItem | null;
  currency: string;
}) {
  const rows: { label: string; value: string }[] = [
    { label: "Income", value: formatCurrency(totals.totalIncome, currency) },
    { label: "Expenses", value: `-${formatCurrency(totals.totalExpenses, currency)}` },
    { label: "Net balance", value: formatCurrency(totals.balance, currency) },
    { label: "Savings rate", value: `${totals.savingsRate.toFixed(1)}%` },
    {
      label: "Top category",
      value: topCategory ? `${topCategory.category} (${topCategory.percentage.toFixed(0)}%)` : "—",
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Monthly summary</CardTitle>
        <span className="text-xs font-medium text-text-muted">{monthLabel}</span>
      </CardHeader>
      <dl className="space-y-2.5">
        {rows.map((row, i) => (
          <div
            key={row.label}
            className={
              "flex items-center justify-between text-sm " +
              (i === rows.length - 3 ? "border-t border-dashed border-border pt-2.5" : "")
            }
          >
            <dt className="text-text-secondary">{row.label}</dt>
            <dd className="font-numeric font-medium text-text-primary">{row.value}</dd>
          </div>
        ))}
      </dl>
    </Card>
  );
}
