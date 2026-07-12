import Link from "next/link";
import { Wallet2 } from "lucide-react";
import { budgetProgress } from "@/lib/calculations";
import { formatCurrency } from "@/lib/utils";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { ProgressBar } from "@/components/ui/progress-bar";
import { Button } from "@/components/ui/button";

export function BudgetProgressCard({
  totalExpenses,
  monthlyBudget,
  currency,
}: {
  totalExpenses: number;
  monthlyBudget: number;
  currency: string;
}) {
  const { percentage, remaining, isOverBudget, hasBudget } = budgetProgress(totalExpenses, monthlyBudget);

  if (!hasBudget) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Monthly budget</CardTitle>
        </CardHeader>
        <div className="flex items-center gap-3 rounded-[var(--radius-md)] bg-surface-2 p-4">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
            <Wallet2 className="h-4 w-4" strokeWidth={1.75} />
          </span>
          <div className="flex-1">
            <p className="text-sm text-text-secondary">No budget set for this month yet.</p>
          </div>
          <Link href="/settings">
            <Button size="sm" variant="secondary">
              Set budget
            </Button>
          </Link>
        </div>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Monthly budget</CardTitle>
        <span className="text-xs font-medium text-text-muted">{Math.round(percentage)}% used</span>
      </CardHeader>
      <ProgressBar percentage={percentage} tone={isOverBudget ? "danger" : percentage > 85 ? "warning" : "accent"} />
      <div className="mt-3 flex items-center justify-between text-sm">
        <span className="text-text-secondary">
          {formatCurrency(totalExpenses, currency)} of {formatCurrency(monthlyBudget, currency)}
        </span>
        <span className={isOverBudget ? "font-medium text-danger" : "text-text-muted"}>
          {isOverBudget
            ? `${formatCurrency(Math.abs(remaining), currency)} over`
            : `${formatCurrency(remaining, currency)} left`}
        </span>
      </div>
    </Card>
  );
}
