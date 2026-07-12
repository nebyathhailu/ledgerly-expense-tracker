"use client";

import { MoreHorizontal, Pencil, Trash2, Receipt } from "lucide-react";
import { formatCurrency, formatDate } from "@/lib/utils";
import { colorForLabel } from "@/lib/constants";
import type { ExpenseEntry } from "@/lib/types";
import { EmptyState } from "@/components/ui/empty-state";
import { DropdownMenu, DropdownTrigger, DropdownContent, DropdownItem } from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

function CategoryPill({ category }: { category: string }) {
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full border border-border px-2.5 py-0.5 text-xs font-medium text-text-secondary"
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: colorForLabel(category) }} />
      {category}
    </span>
  );
}

export function ExpenseTable({
  entries,
  currency,
  onEdit,
  onDelete,
  onAddClick,
}: {
  entries: ExpenseEntry[];
  currency: string;
  onEdit: (entry: ExpenseEntry) => void;
  onDelete: (entry: ExpenseEntry) => void;
  onAddClick: () => void;
}) {
  if (entries.length === 0) {
    return (
      <EmptyState
        icon={Receipt}
        title="No expenses match"
        description="Try adjusting your filters, or add a new expense."
        action={
          <Button size="sm" variant="secondary" onClick={onAddClick}>
            Add expense
          </Button>
        }
      />
    );
  }

  return (
    <div className="overflow-hidden rounded-[var(--radius-lg)] border border-border">
      <table className="hidden w-full text-sm sm:table">
        <thead>
          <tr className="border-b border-border bg-surface-2/60 text-left text-xs uppercase tracking-wide text-text-muted">
            <th className="px-4 py-3 font-medium">Expense</th>
            <th className="px-4 py-3 font-medium">Category</th>
            <th className="px-4 py-3 font-medium">Payment</th>
            <th className="px-4 py-3 font-medium">Date</th>
            <th className="px-4 py-3 text-right font-medium">Amount</th>
            <th className="w-10 px-4 py-3" />
          </tr>
        </thead>
        <tbody>
          {entries.map((entry) => (
            <tr key={entry.id} className="border-b border-border last:border-0 hover:bg-surface-2/40">
              <td className="max-w-[200px] px-4 py-3.5">
                <p className="truncate font-medium text-text-primary">{entry.name}</p>
                {entry.notes && <p className="truncate text-xs text-text-muted">{entry.notes}</p>}
              </td>
              <td className="px-4 py-3.5">
                <CategoryPill category={entry.category} />
              </td>
              <td className="px-4 py-3.5 text-text-secondary">{entry.payment_method}</td>
              <td className="px-4 py-3.5 text-text-secondary">{formatDate(entry.date)}</td>
              <td className="px-4 py-3.5 text-right font-numeric font-medium text-text-primary">
                -{formatCurrency(entry.amount, currency)}
              </td>
              <td className="px-2 py-3.5 text-right">
                <RowMenu onEdit={() => onEdit(entry)} onDelete={() => onDelete(entry)} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <ul className="divide-y divide-border sm:hidden">
        {entries.map((entry) => (
          <li key={entry.id} className="flex items-center gap-3 px-4 py-3.5">
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-text-primary">{entry.name}</p>
              <div className="mt-1 flex items-center gap-2">
                <CategoryPill category={entry.category} />
                <span className="text-xs text-text-muted">{formatDate(entry.date)}</span>
              </div>
            </div>
            <span className="font-numeric font-medium text-text-primary">
              -{formatCurrency(entry.amount, currency)}
            </span>
            <RowMenu onEdit={() => onEdit(entry)} onDelete={() => onDelete(entry)} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function RowMenu({ onEdit, onDelete }: { onEdit: () => void; onDelete: () => void }) {
  return (
    <DropdownMenu>
      <DropdownTrigger>
        <Button variant="ghost" size="icon" className="h-8 w-8" aria-label="Row actions">
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </DropdownTrigger>
      <DropdownContent>
        <DropdownItem onClick={onEdit}>
          <Pencil className="h-4 w-4" /> Edit
        </DropdownItem>
        <DropdownItem onClick={onDelete} danger>
          <Trash2 className="h-4 w-4" /> Delete
        </DropdownItem>
      </DropdownContent>
    </DropdownMenu>
  );
}
