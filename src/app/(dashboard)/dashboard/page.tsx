import { redirect } from "next/navigation";
import { PlusCircle } from "lucide-react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Topbar } from "@/components/layout/topbar";
import { MonthSelector } from "@/components/dashboard/month-selector";
import { SummaryCard } from "@/components/dashboard/summary-card";
import { RecentTransactions } from "@/components/dashboard/recent-transactions";
import { BudgetProgressCard } from "@/components/dashboard/budget-progress-card";
import { MonthlySummaryPanel } from "@/components/dashboard/monthly-summary-panel";
import { Button } from "@/components/ui/button";
import {
  calculateMonthlyTotals,
  highestExpenseCategory,
  sumAmounts,
} from "@/lib/calculations";
import { currentMonthKey, formatCurrency, formatMonthLabel } from "@/lib/utils";
import type { ExpenseEntry, IncomeEntry, Totals } from "@/lib/types";
import {
  Landmark,
  TrendingDown,
  PiggyBank,
  Percent,
  Layers,
  Tags,
} from "lucide-react";

type ServerSupabase = Awaited<ReturnType<typeof createClient>>;

// A single PostgREST response is capped (1000 rows by default), so for users
// with more entries than the cap we can't sum from the page fetch alone. Page
// through the `amount` column and total it. `count: "exact"` on the first page
// tells us how many rows exist and the real page size, so this works even if
// the project's row cap differs. Errors degrade to a partial sum rather than
// crashing the dashboard.
async function sumAllTime(
  supabase: ServerSupabase,
  table: "income" | "expenses",
  userId: string,
): Promise<number> {
  const first = await supabase
    .from(table)
    .select("amount", { count: "exact" })
    .eq("user_id", userId)
    .range(0, 999);
  if (first.error || !first.data) return 0;

  let total = sumAmounts(first.data as { amount: number }[]);
  const pageSize = first.data.length;
  const totalRows = first.count ?? pageSize;

  for (let from = pageSize; pageSize > 0 && from < totalRows; from += pageSize) {
    const next = await supabase
      .from(table)
      .select("amount")
      .eq("user_id", userId)
      .range(from, from + pageSize - 1);
    if (next.error || !next.data) break;
    total += sumAmounts(next.data as { amount: number }[]);
  }

  return total;
}

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ month?: string }>;
}) {
  const { month: monthParam } = await searchParams;
  const month = monthParam || currentMonthKey();

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single();
  const currency = profile?.currency ?? "USD";

  const [
    { data: incomeData, count: incomeCount },
    { data: expenseData, count: expenseCount },
  ] = await Promise.all([
    supabase.from("income").select("*", { count: "exact" }).eq("user_id", user.id).order("date", { ascending: false }),
    supabase.from("expenses").select("*", { count: "exact" }).eq("user_id", user.id).order("date", { ascending: false }),
  ]);

  const income = (incomeData ?? []) as IncomeEntry[];
  const expenses = (expenseData ?? []) as ExpenseEntry[];

  // The page fetch above is row-capped. If it returned every row (length matches
  // the exact count) we can sum in memory for free; otherwise page the amounts.
  const [allTimeIncome, allTimeExpenses] = await Promise.all([
    income.length === (incomeCount ?? income.length)
      ? Promise.resolve(sumAmounts(income))
      : sumAllTime(supabase, "income", user.id),
    expenses.length === (expenseCount ?? expenses.length)
      ? Promise.resolve(sumAmounts(expenses))
      : sumAllTime(supabase, "expenses", user.id),
  ]);
  const allTimeTotals: Totals = {
    totalIncome: allTimeIncome,
    totalExpenses: allTimeExpenses,
    balance: allTimeIncome - allTimeExpenses,
  };

  const totals = calculateMonthlyTotals(income, expenses, month);
  const topCategory = highestExpenseCategory(expenses, month);

  const isCurrentMonth = month === currentMonthKey();
  const monthSectionLabel = isCurrentMonth ? "This Month" : formatMonthLabel(month);

  return (
    <>
      <Topbar
        title="Dashboard"
        subtitle={formatMonthLabel(month)}
        email={user.email ?? ""}
        actions={
          <>
            <MonthSelector />
            <Link href="/expenses" className="hidden sm:block">
              <Button size="sm">
                <PlusCircle className="h-4 w-4" />
                Add
              </Button>
            </Link>
          </>
        }
      />

      <main className="flex-1 space-y-8 px-4 py-6 sm:px-6 lg:px-8">
        <section className="space-y-4">
          <div className="flex items-baseline justify-between">
            <h2 className="font-display text-lg text-text-primary">Total Income &amp; Expenses</h2>
            <span className="text-xs text-text-muted">All time</span>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <SummaryCard
              label="Total income"
              value={formatCurrency(allTimeTotals.totalIncome, currency)}
              icon={Landmark}
              tone="success"
              hero
            />
            <SummaryCard
              label="Total expenses"
              value={formatCurrency(allTimeTotals.totalExpenses, currency)}
              icon={TrendingDown}
              tone="danger"
              hero
            />
            <SummaryCard
              label="Net balance"
              value={formatCurrency(allTimeTotals.balance, currency)}
              icon={PiggyBank}
              tone="accent"
              hero
            />
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-baseline justify-between">
            <h2 className="font-display text-lg text-text-primary">{monthSectionLabel}</h2>
            {isCurrentMonth && (
              <span className="text-xs text-text-muted">{formatMonthLabel(month)}</span>
            )}
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <SummaryCard
              label="Income"
              value={formatCurrency(totals.totalIncome, currency)}
              icon={Landmark}
              tone="success"
            />
            <SummaryCard
              label="Expenses"
              value={formatCurrency(totals.totalExpenses, currency)}
              icon={TrendingDown}
              tone="danger"
            />
            <SummaryCard
              label="Remaining balance"
              value={formatCurrency(totals.balance, currency)}
              icon={PiggyBank}
              tone="accent"
            />
          </div>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <SummaryCard
              label="Savings rate"
              value={`${totals.savingsRate.toFixed(1)}%`}
              icon={Percent}
              tone={totals.savingsRate >= 0 ? "success" : "danger"}
            />
            <SummaryCard
              label="Spending"
              value={`${totals.spendingRate.toFixed(1)}%`}
              icon={TrendingDown}
              tone="neutral"
              hint="of income"
            />
            <SummaryCard
              label="Income sources"
              value={String(totals.incomeSourceCount)}
              icon={Layers}
              tone="neutral"
            />
            <SummaryCard
              label="Expense categories"
              value={String(totals.expenseCategoryCount)}
              icon={Tags}
              tone="neutral"
            />
          </div>
        </section>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <RecentTransactions income={income} expenses={expenses} currency={currency} />
          </div>
          <div className="space-y-6">
            <BudgetProgressCard
              totalExpenses={totals.totalExpenses}
              monthlyBudget={profile?.monthly_budget ?? 0}
              currency={currency}
            />
            <MonthlySummaryPanel
              monthLabel={formatMonthLabel(month)}
              totals={totals}
              topCategory={topCategory}
              currency={currency}
            />
          </div>
        </div>
      </main>
    </>
  );
}
