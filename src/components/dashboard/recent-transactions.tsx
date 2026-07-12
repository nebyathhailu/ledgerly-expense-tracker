import { ArrowDownLeft, ArrowUpRight, Receipt } from "lucide-react";
import Link from "next/link";
import { recentTransactions } from "@/lib/calculations";
import { formatCurrency, formatDateShort } from "@/lib/utils";
import type { ExpenseEntry, IncomeEntry } from "@/lib/types";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";

export function RecentTransactions({
  income,
  expenses,
  currency,
}: {
  income: IncomeEntry[];
  expenses: ExpenseEntry[];
  currency: string;
}) {
  const transactions = recentTransactions(income, expenses, 7);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent transactions</CardTitle>
        <Link href="/expenses" className="text-xs font-medium text-accent hover:underline">
          View all
        </Link>
      </CardHeader>

      {transactions.length === 0 ? (
        <EmptyState
          icon={Receipt}
          title="Nothing recorded yet"
          description="Add your first income or expense to see it show up here."
          action={
            <Link href="/expenses">
              <Button size="sm" variant="secondary">
                Add a transaction
              </Button>
            </Link>
          }
        />
      ) : (
        <ul className="-mx-2">
          {transactions.map((t) => {
            const isIncome = t.kind === "income";
            return (
              <li
                key={`${t.kind}-${t.id}`}
                className="flex items-center gap-3 rounded-[var(--radius-md)] px-2 py-2.5 transition-colors hover:bg-surface-2"
              >
                <span
                  className={
                    "flex h-9 w-9 shrink-0 items-center justify-center rounded-full " +
                    (isIncome ? "bg-success-soft text-success" : "bg-danger-soft text-danger")
                  }
                >
                  {isIncome ? (
                    <ArrowDownLeft className="h-4 w-4" strokeWidth={2} />
                  ) : (
                    <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
                  )}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-text-primary">
                    {isIncome ? t.source : t.name}
                  </p>
                  <p className="truncate text-xs text-text-muted">
                    {isIncome ? "Income" : t.category} · {formatDateShort(t.date)}
                  </p>
                </div>
                <span
                  className={
                    "shrink-0 font-numeric text-sm font-medium " +
                    (isIncome ? "text-success" : "text-text-primary")
                  }
                >
                  {isIncome ? "+" : "-"}
                  {formatCurrency(t.amount, currency)}
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </Card>
  );
}
