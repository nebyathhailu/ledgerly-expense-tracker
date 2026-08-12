// ============================================================================
// Database row types — mirror the Supabase schema in supabase/migrations
// ============================================================================

export type ThemeId = "plum-noir" | "midnight-brass" | "espresso-caramel" | "onyx-gold";

export interface Profile {
  id: string;
  full_name: string | null;
  currency: string;
  theme: ThemeId;
  monthly_budget: number;
  budget_alerts: boolean;
  created_at: string;
  updated_at: string;
}

export interface IncomeEntry {
  id: string;
  user_id: string;
  source: string;
  amount: number;
  date: string; // ISO date (YYYY-MM-DD)
  notes: string | null;
  created_at: string;
}

export type NewIncomeEntry = Omit<IncomeEntry, "id" | "user_id" | "created_at">;

export interface ExpenseEntry {
  id: string;
  user_id: string;
  name: string;
  category: string;
  amount: number;
  date: string; // ISO date (YYYY-MM-DD)
  payment_method: string;
  notes: string | null;
  created_at: string;
}

export type NewExpenseEntry = Omit<ExpenseEntry, "id" | "user_id" | "created_at">;

// ============================================================================
// Derived / computed types
// ============================================================================

export interface Totals {
  totalIncome: number;
  totalExpenses: number;
  balance: number;
}

export interface MonthlyTotals {
  totalIncome: number;
  totalExpenses: number;
  balance: number;
  savingsRate: number; // percentage, 0-100 (can exceed 100 or be negative)
  spendingRate: number; // percentage of income spent, 0-100+
  incomeSourceCount: number;
  expenseCategoryCount: number;
}

export interface CategoryBreakdownItem {
  category: string;
  total: number;
  percentage: number;
  count: number;
}

export interface MonthlyTrendPoint {
  month: string; // "2026-07"
  label: string; // "Jul 2026"
  income: number;
  expenses: number;
  balance: number;
}

export interface SortDirection {
  field: string;
  direction: "asc" | "desc";
}

export type ExpenseSortField = "date" | "amount" | "name" | "category";
export type IncomeSortField = "date" | "amount" | "source";

export interface CurrencyOption {
  code: string;
  symbol: string;
  name: string;
}

export interface ThemeDefinition {
  id: ThemeId;
  name: string;
  description: string;
  swatch: [string, string, string, string];
}
