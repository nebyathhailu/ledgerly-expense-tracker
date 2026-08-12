import type { CurrencyOption, ThemeDefinition, ThemeId } from "@/lib/types";

export const APP_NAME = "Ledgerly";
export const APP_DESCRIPTION =
  "A calm, precise home for your income and spending — built to feel like a private bank, not a spreadsheet.";

// ----------------------------------------------------------------------------
// Income sources
// ----------------------------------------------------------------------------
export const INCOME_SOURCES = [
  "Salary",
  "Freelance",
  "Business",
  "Investments",
  "Gifts",
  "Other",
] as const;

// ----------------------------------------------------------------------------
// Expense categories
// ----------------------------------------------------------------------------
export const EXPENSE_CATEGORIES = [
  "Food",
  "Transport",
  "Rent",
  "Utilities",
  "Entertainment",
  "Shopping",
  "Healthcare",
  "Education",
  "Bills",
  "Debt Payment",
  "Miscellaneous",
] as const;

// Colors are theme-aware via CSS variables (--chart-1..6), assigned by index.
export const CATEGORY_ORDER: Record<string, number> = Object.fromEntries(
  EXPENSE_CATEGORIES.map((c, i) => [c, i]),
);

const CHART_VAR_COUNT = 6;

/** Deterministic theme-aware color for a category or income source, cycling through --chart-1..6. */
export function colorForLabel(label: string): string {
  const index = label in CATEGORY_ORDER ? CATEGORY_ORDER[label] : hashString(label);
  return `var(--chart-${(index % CHART_VAR_COUNT) + 1})`;
}

function hashString(value: string): number {
  let hash = 0;
  for (let i = 0; i < value.length; i++) {
    hash = (hash << 5) - hash + value.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

// ----------------------------------------------------------------------------
// Payment methods
// ----------------------------------------------------------------------------
export const PAYMENT_METHODS = [
  "Cash",
  "Debit Card",
  "Credit Card",
  "Bank Transfer",
  "Mobile Payment",
  "Digital Wallet",
  "Other",
] as const;

// ----------------------------------------------------------------------------
// Currencies
// ----------------------------------------------------------------------------
export const CURRENCIES: CurrencyOption[] = [
  { code: "USD", symbol: "$", name: "US Dollar" },
  { code: "EUR", symbol: "€", name: "Euro" },
  { code: "GBP", symbol: "£", name: "British Pound" },
  { code: "KES", symbol: "KSh", name: "Kenyan Shilling" },
  { code: "NGN", symbol: "₦", name: "Nigerian Naira" },
  { code: "ZAR", symbol: "R", name: "South African Rand" },
  { code: "GHS", symbol: "GH₵", name: "Ghanaian Cedi" },
  { code: "INR", symbol: "₹", name: "Indian Rupee" },
  { code: "JPY", symbol: "¥", name: "Japanese Yen" },
  { code: "CNY", symbol: "¥", name: "Chinese Yuan" },
  { code: "CAD", symbol: "CA$", name: "Canadian Dollar" },
  { code: "AUD", symbol: "A$", name: "Australian Dollar" },
  { code: "CHF", symbol: "CHF", name: "Swiss Franc" },
  { code: "AED", symbol: "AED", name: "UAE Dirham" },
  { code: "SGD", symbol: "S$", name: "Singapore Dollar" },
  { code: "BRL", symbol: "R$", name: "Brazilian Real" },
  { code: "MXN", symbol: "MX$", name: "Mexican Peso" },
];

export function getCurrency(code: string): CurrencyOption {
  return CURRENCIES.find((c) => c.code === code) ?? CURRENCIES[0];
}

// ----------------------------------------------------------------------------
// Themes
// Each theme is defined in full in globals.css under [data-theme="..."].
// This registry only holds display metadata used by the UI (settings page).
// ----------------------------------------------------------------------------
export const THEMES: ThemeDefinition[] = [
  {
    id: "plum-noir",
    name: "Plum Noir",
    description: "Aubergine dark mode with deep maroon and forest accents.",
    swatch: ["#160F1A", "#9C3F54", "#46795C", "#B7AFBC"],
  },
  {
    id: "midnight-brass",
    name: "Midnight Brass",
    description: "Cool slate night with warm brass highlights.",
    swatch: ["#171719", "#374858", "#E7CB9C", "#8AA7B9"],
  },
  {
    id: "espresso-caramel",
    name: "Espresso Caramel",
    description: "Warm espresso and leather with caramel light.",
    swatch: ["#19130D", "#6E482A", "#C1986B", "#F3E9DC"],
  },
  {
    id: "onyx-gold",
    name: "Onyx & Gold",
    description: "Black-tie luxury — true black with polished gold.",
    swatch: ["#000000", "#202020", "#C3A655", "#E3D690"],
  },
];

export const DEFAULT_THEME: ThemeId = "onyx-gold";

export function getTheme(id: string): ThemeDefinition {
  return THEMES.find((t) => t.id === id) ?? THEMES[THEMES.length - 1];
}

// ----------------------------------------------------------------------------
// Misc
// ----------------------------------------------------------------------------
export const THEME_COOKIE = "ledgerly-theme";
export const THEME_STORAGE_KEY = "ledgerly-theme";
