"use client";

import { Search, SlidersHorizontal } from "lucide-react";
import { EXPENSE_CATEGORIES, PAYMENT_METHODS } from "@/lib/constants";
import type { ExpenseSortField, SortDirection } from "@/lib/types";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";

export interface ExpenseFilterState {
  search: string;
  category: string;
  paymentMethod: string;
  sort: SortDirection;
}

export function ExpenseFilters({
  filters,
  onChange,
}: {
  filters: ExpenseFilterState;
  onChange: (patch: Partial<ExpenseFilterState>) => void;
}) {
  return (
    <div className="space-y-3">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Input
          leadingIcon={<Search className="h-4 w-4" />}
          placeholder="Search expenses…"
          value={filters.search}
          onChange={(e) => onChange({ search: e.target.value })}
          className="sm:max-w-xs"
        />
        <Select
          value={filters.category}
          onChange={(e) => onChange({ category: e.target.value })}
          className="sm:w-44"
        >
          <option value="all">All categories</option>
          {EXPENSE_CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </Select>
        <Select
          value={filters.paymentMethod}
          onChange={(e) => onChange({ paymentMethod: e.target.value })}
          className="sm:w-44"
        >
          <option value="all">All payment methods</option>
          {PAYMENT_METHODS.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </Select>
        <Select
          value={`${filters.sort.field}-${filters.sort.direction}`}
          onChange={(e) => {
            const [field, direction] = e.target.value.split("-") as [ExpenseSortField, "asc" | "desc"];
            onChange({ sort: { field, direction } });
          }}
          className="sm:w-48"
        >
          <option value="date-desc">Newest first</option>
          <option value="date-asc">Oldest first</option>
          <option value="amount-desc">Amount: high to low</option>
          <option value="amount-asc">Amount: low to high</option>
          <option value="name-asc">Name: A–Z</option>
          <option value="category-asc">Category: A–Z</option>
        </Select>
      </div>
      <p className="flex items-center gap-1.5 text-xs text-text-muted">
        <SlidersHorizontal className="h-3.5 w-3.5" />
        Filters apply instantly across your full history
      </p>
    </div>
  );
}
