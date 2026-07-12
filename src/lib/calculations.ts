import type {
  CategoryBreakdownItem,
  ExpenseEntry,
  IncomeEntry,
  MonthlyTotals,
  MonthlyTrendPoint,
} from "@/lib/types";
import { formatMonthLabel, monthKeyFromDate, shiftMonthKey } from "@/lib/utils";

export function filterByMonth<T extends { date: string }>(items: T[], monthKey: string): T[] {
  return items.filter((item) => monthKeyFromDate(item.date) === monthKey);
}

export function sumAmounts(items: { amount: number }[]): number {
  return items.reduce((sum, item) => sum + item.amount, 0);
}

export function calculateMonthlyTotals(
  income: IncomeEntry[],
  expenses: ExpenseEntry[],
  monthKey: string,
): MonthlyTotals {
  const monthIncome = filterByMonth(income, monthKey);
  const monthExpenses = filterByMonth(expenses, monthKey);

  const totalIncome = sumAmounts(monthIncome);
  const totalExpenses = sumAmounts(monthExpenses);
  const balance = totalIncome - totalExpenses;

  const savingsRate = totalIncome > 0 ? (balance / totalIncome) * 100 : 0;
  const spendingRate = totalIncome > 0 ? (totalExpenses / totalIncome) * 100 : totalExpenses > 0 ? 100 : 0;

  const incomeSourceCount = new Set(monthIncome.map((i) => i.source)).size;
  const expenseCategoryCount = new Set(monthExpenses.map((e) => e.category)).size;

  return {
    totalIncome,
    totalExpenses,
    balance,
    savingsRate,
    spendingRate,
    incomeSourceCount,
    expenseCategoryCount,
  };
}

export function categoryBreakdown(expenses: ExpenseEntry[], monthKey: string): CategoryBreakdownItem[] {
  const monthExpenses = filterByMonth(expenses, monthKey);
  const total = sumAmounts(monthExpenses);
  const map = new Map<string, { total: number; count: number }>();

  for (const e of monthExpenses) {
    const existing = map.get(e.category) ?? { total: 0, count: 0 };
    existing.total += e.amount;
    existing.count += 1;
    map.set(e.category, existing);
  }

  return Array.from(map.entries())
    .map(([category, { total: catTotal, count }]) => ({
      category,
      total: catTotal,
      percentage: total > 0 ? (catTotal / total) * 100 : 0,
      count,
    }))
    .sort((a, b) => b.total - a.total);
}

export function incomeSourceBreakdown(income: IncomeEntry[], monthKey: string): CategoryBreakdownItem[] {
  const monthIncome = filterByMonth(income, monthKey);
  const total = sumAmounts(monthIncome);
  const map = new Map<string, { total: number; count: number }>();

  for (const i of monthIncome) {
    const existing = map.get(i.source) ?? { total: 0, count: 0 };
    existing.total += i.amount;
    existing.count += 1;
    map.set(i.source, existing);
  }

  return Array.from(map.entries())
    .map(([category, { total: srcTotal, count }]) => ({
      category,
      total: srcTotal,
      percentage: total > 0 ? (srcTotal / total) * 100 : 0,
      count,
    }))
    .sort((a, b) => b.total - a.total);
}

export function highestExpenseCategory(expenses: ExpenseEntry[], monthKey: string): CategoryBreakdownItem | null {
  const breakdown = categoryBreakdown(expenses, monthKey);
  return breakdown[0] ?? null;
}

/** Builds a trailing N-month trend ending at (and including) `endMonthKey`. */
export function monthlyTrend(
  income: IncomeEntry[],
  expenses: ExpenseEntry[],
  endMonthKey: string,
  months: number = 6,
): MonthlyTrendPoint[] {
  const points: MonthlyTrendPoint[] = [];
  for (let i = months - 1; i >= 0; i--) {
    const key = shiftMonthKey(endMonthKey, -i);
    const totals = calculateMonthlyTotals(income, expenses, key);
    points.push({
      month: key,
      label: formatMonthLabel(key),
      income: totals.totalIncome,
      expenses: totals.totalExpenses,
      balance: totals.balance,
    });
  }
  return points;
}

export function budgetProgress(totalExpenses: number, monthlyBudget: number) {
  if (monthlyBudget <= 0) {
    return { percentage: 0, remaining: 0, isOverBudget: false, hasBudget: false };
  }
  const percentage = (totalExpenses / monthlyBudget) * 100;
  return {
    percentage: Math.min(percentage, 999),
    remaining: monthlyBudget - totalExpenses,
    isOverBudget: totalExpenses > monthlyBudget,
    hasBudget: true,
  };
}

export function recentTransactions(
  income: IncomeEntry[],
  expenses: ExpenseEntry[],
  limit: number = 6,
) {
  type Combined =
    | ({ kind: "income" } & IncomeEntry)
    | ({ kind: "expense" } & ExpenseEntry);

  const combined: Combined[] = [
    ...income.map((i) => ({ kind: "income" as const, ...i })),
    ...expenses.map((e) => ({ kind: "expense" as const, ...e })),
  ];

  return combined
    .sort((a, b) => {
      const dateDiff = b.date.localeCompare(a.date);
      if (dateDiff !== 0) return dateDiff;
      return b.created_at.localeCompare(a.created_at);
    })
    .slice(0, limit);
}
