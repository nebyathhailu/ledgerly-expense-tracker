"use client";

import { Search, ArrowUpDown } from "lucide-react";
import { INCOME_SOURCES } from "@/lib/constants";
import type { IncomeSortField, SortDirection } from "@/lib/types";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";

export function IncomeFilters({
  search,
  onSearchChange,
  source,
  onSourceChange,
  sort,
  onSortChange,
}: {
  search: string;
  onSearchChange: (v: string) => void;
  source: string;
  onSourceChange: (v: string) => void;
  sort: SortDirection;
  onSortChange: (v: SortDirection) => void;
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <Input
        leadingIcon={<Search className="h-4 w-4" />}
        placeholder="Search income…"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        className="sm:max-w-xs"
      />
      <Select value={source} onChange={(e) => onSourceChange(e.target.value)} className="sm:w-44">
        <option value="all">All sources</option>
        {INCOME_SOURCES.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </Select>
      <Select
        value={`${sort.field}-${sort.direction}`}
        onChange={(e) => {
          const [field, direction] = e.target.value.split("-") as [IncomeSortField, "asc" | "desc"];
          onSortChange({ field, direction });
        }}
        className="sm:w-48"
      >
        <option value="date-desc">Newest first</option>
        <option value="date-asc">Oldest first</option>
        <option value="amount-desc">Amount: high to low</option>
        <option value="amount-asc">Amount: low to high</option>
        <option value="source-asc">Source: A–Z</option>
      </Select>
      <span className="hidden items-center gap-1.5 text-xs text-text-muted sm:flex">
        <ArrowUpDown className="h-3.5 w-3.5" />
      </span>
    </div>
  );
}
