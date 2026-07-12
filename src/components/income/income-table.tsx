"use client";

import { MoreHorizontal, Pencil, Trash2, ArrowDownToLine } from "lucide-react";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { IncomeEntry } from "@/lib/types";
import { EmptyState } from "@/components/ui/empty-state";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownTrigger, DropdownContent, DropdownItem } from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

export function IncomeTable({
  entries,
  currency,
  onEdit,
  onDelete,
  onAddClick,
}: {
  entries: IncomeEntry[];
  currency: string;
  onEdit: (entry: IncomeEntry) => void;
  onDelete: (entry: IncomeEntry) => void;
  onAddClick: () => void;
}) {
  if (entries.length === 0) {
    return (
      <EmptyState
        icon={ArrowDownToLine}
        title="No income entries match"
        description="Try adjusting your filters, or add a new income entry."
        action={
          <Button size="sm" variant="secondary" onClick={onAddClick}>
            Add income
          </Button>
        }
      />
    );
  }

  return (
    <div className="overflow-hidden rounded-[var(--radius-lg)] border border-border">
      {/* Desktop table */}
      <table className="hidden w-full text-sm sm:table">
        <thead>
          <tr className="border-b border-border bg-surface-2/60 text-left text-xs uppercase tracking-wide text-text-muted">
            <th className="px-4 py-3 font-medium">Source</th>
            <th className="px-4 py-3 font-medium">Date</th>
            <th className="px-4 py-3 font-medium">Notes</th>
            <th className="px-4 py-3 text-right font-medium">Amount</th>
            <th className="w-10 px-4 py-3" />
          </tr>
        </thead>
        <tbody>
          {entries.map((entry) => (
            <tr key={entry.id} className="border-b border-border last:border-0 hover:bg-surface-2/40">
              <td className="px-4 py-3.5">
                <Badge variant="success">{entry.source}</Badge>
              </td>
              <td className="px-4 py-3.5 text-text-secondary">{formatDate(entry.date)}</td>
              <td className="max-w-[220px] truncate px-4 py-3.5 text-text-muted">{entry.notes || "—"}</td>
              <td className="px-4 py-3.5 text-right font-numeric font-medium text-success">
                +{formatCurrency(entry.amount, currency)}
              </td>
              <td className="px-2 py-3.5 text-right">
                <RowMenu onEdit={() => onEdit(entry)} onDelete={() => onDelete(entry)} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Mobile cards */}
      <ul className="divide-y divide-border sm:hidden">
        {entries.map((entry) => (
          <li key={entry.id} className="flex items-center gap-3 px-4 py-3.5">
            <div className="min-w-0 flex-1">
              <div className="mb-1">
                <Badge variant="success">{entry.source}</Badge>
              </div>
              <p className="text-xs text-text-muted">{formatDate(entry.date)}</p>
            </div>
            <span className="font-numeric font-medium text-success">+{formatCurrency(entry.amount, currency)}</span>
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
