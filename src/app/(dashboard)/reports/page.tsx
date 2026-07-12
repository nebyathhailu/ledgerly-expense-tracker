import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Topbar } from "@/components/layout/topbar";
import { MonthSelector } from "@/components/dashboard/month-selector";
import { IncomeVsExpenseChart } from "@/components/reports/income-vs-expense-chart";
import { CategoryPieChart } from "@/components/reports/category-pie-chart";
import { TopCategoriesChart } from "@/components/reports/top-categories-chart";
import { TrendAreaChart } from "@/components/reports/trend-area-chart";
import { MonthlyComparisonCard } from "@/components/reports/monthly-comparison-card";
import {
  calculateMonthlyTotals,
  categoryBreakdown,
  incomeSourceBreakdown,
  monthlyTrend,
} from "@/lib/calculations";
import { currentMonthKey, formatMonthLabel, shiftMonthKey } from "@/lib/utils";
import type { ExpenseEntry, IncomeEntry } from "@/lib/types";

export default async function ReportsPage({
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

  const [{ data: profile }, { data: incomeData }, { data: expenseData }] = await Promise.all([
    supabase.from("profiles").select("currency").eq("id", user.id).single(),
    supabase.from("income").select("*").eq("user_id", user.id).order("date", { ascending: false }),
    supabase.from("expenses").select("*").eq("user_id", user.id).order("date", { ascending: false }),
  ]);

  const currency = profile?.currency ?? "USD";
  const income = (incomeData ?? []) as IncomeEntry[];
  const expenses = (expenseData ?? []) as ExpenseEntry[];

  const trend = monthlyTrend(income, expenses, month, 6);
  const currentTotals = calculateMonthlyTotals(income, expenses, month);
  const previousTotals = calculateMonthlyTotals(income, expenses, shiftMonthKey(month, -1));
  const expenseCategories = categoryBreakdown(expenses, month);
  const incomeSources = incomeSourceBreakdown(income, month);

  return (
    <>
      <Topbar
        title="Reports"
        subtitle={`Analytics for ${formatMonthLabel(month)}`}
        email={user.email ?? ""}
        actions={<MonthSelector />}
      />

      <main className="flex-1 space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <IncomeVsExpenseChart data={trend} currency={currency} />
          <MonthlyComparisonCard current={currentTotals} previous={previousTotals} currency={currency} />
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <CategoryPieChart data={expenseCategories} currency={currency} />
          <TopCategoriesChart data={expenseCategories} currency={currency} />
          <CategoryPieChart
            data={incomeSources}
            currency={currency}
            title="Income sources"
            emptyMessage="No income recorded for this period yet"
          />
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <TrendAreaChart
            data={trend}
            currency={currency}
            title="Monthly spending trend"
            dataKey="expenses"
            color="var(--danger)"
            gradientId="spendingGradient"
          />
          <TrendAreaChart
            data={trend}
            currency={currency}
            title="Remaining balance trend"
            dataKey="balance"
            color="var(--accent)"
            gradientId="balanceGradient"
          />
        </div>
      </main>
    </>
  );
}
