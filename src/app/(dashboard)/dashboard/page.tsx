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
} from "@/lib/calculations";
import { currentMonthKey, formatCurrency, formatMonthLabel } from "@/lib/utils";
import type { ExpenseEntry, IncomeEntry } from "@/lib/types";
import {
  Landmark,
  TrendingDown,
  PiggyBank,
  Percent,
  Layers,
  Tags,
} from "lucide-react";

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

  const [{ data: incomeData }, { data: expenseData }] = await Promise.all([
    supabase.from("income").select("*").eq("user_id", user.id).order("date", { ascending: false }),
    supabase.from("expenses").select("*").eq("user_id", user.id).order("date", { ascending: false }),
  ]);

  const income = (incomeData ?? []) as IncomeEntry[];
  const expenses = (expenseData ?? []) as ExpenseEntry[];

  const totals = calculateMonthlyTotals(income, expenses, month);
  const topCategory = highestExpenseCategory(expenses, month);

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

      <main className="flex-1 space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <SummaryCard
            label="Total income"
            value={formatCurrency(totals.totalIncome, currency)}
            icon={Landmark}
            tone="success"
            hero
          />
          <SummaryCard
            label="Total expenses"
            value={formatCurrency(totals.totalExpenses, currency)}
            icon={TrendingDown}
            tone="danger"
            hero
          />
          <SummaryCard
            label="Remaining balance"
            value={formatCurrency(totals.balance, currency)}
            icon={PiggyBank}
            tone="accent"
            hero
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
