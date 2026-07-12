"use client";

import { useMemo, useState } from "react";
import { PlusCircle } from "lucide-react";
import { useCrudTable } from "@/hooks/use-crud-table";
import type { ExpenseEntry } from "@/lib/types";
import type { ExpenseInput } from "@/lib/validations";
import { formatCurrency, currentMonthKey } from "@/lib/utils";
import { calculateMonthlyTotals } from "@/lib/calculations";
import { ExpenseFilters, type ExpenseFilterState } from "@/components/expenses/expense-filters";
import { ExpenseTable } from "@/components/expenses/expense-table";
import { ExpenseFormDialog } from "@/components/expenses/expense-form-dialog";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function ExpenseView({
  userId,
  initialExpenses,
  currency,
}: {
  userId: string;
  initialExpenses: ExpenseEntry[];
  currency: string;
}) {
  const { items, add, update, remove, pendingId } = useCrudTable<ExpenseEntry>(
    "expenses",
    userId,
    initialExpenses,
  );

  const [filters, setFilters] = useState<ExpenseFilterState>({
    search: "",
    category: "all",
    paymentMethod: "all",
    sort: { field: "date", direction: "desc" },
  });

  const [formOpen, setFormOpen] = useState(false);
  const [editingEntry, setEditingEntry] = useState<ExpenseEntry | null>(null);
  const [deletingEntry, setDeletingEntry] = useState<ExpenseEntry | null>(null);

  function patchFilters(patch: Partial<ExpenseFilterState>) {
    setFilters((prev) => ({ ...prev, ...patch }));
  }

  const filtered = useMemo(() => {
    let result = items;
    if (filters.category !== "all") result = result.filter((e) => e.category === filters.category);
    if (filters.paymentMethod !== "all")
      result = result.filter((e) => e.payment_method === filters.paymentMethod);
    if (filters.search.trim()) {
      const q = filters.search.trim().toLowerCase();
      result = result.filter(
        (e) =>
          e.name.toLowerCase().includes(q) ||
          e.category.toLowerCase().includes(q) ||
          (e.notes ?? "").toLowerCase().includes(q),
      );
    }
    const { field, direction } = filters.sort;
    result = [...result].sort((a, b) => {
      const dir = direction === "asc" ? 1 : -1;
      if (field === "amount") return (a.amount - b.amount) * dir;
      if (field === "name") return a.name.localeCompare(b.name) * dir;
      if (field === "category") return a.category.localeCompare(b.category) * dir;
      return a.date.localeCompare(b.date) * dir;
    });
    return result;
  }, [items, filters]);

  const thisMonthTotal = useMemo(
    () => calculateMonthlyTotals([], items, currentMonthKey()).totalExpenses,
    [items],
  );

  function openAdd() {
    setEditingEntry(null);
    setFormOpen(true);
  }
  function openEdit(entry: ExpenseEntry) {
    setEditingEntry(entry);
    setFormOpen(true);
  }

  async function handleSubmit(data: ExpenseInput) {
    const payload = {
      name: data.name,
      category: data.category,
      amount: data.amount,
      date: data.date,
      payment_method: data.paymentMethod,
      notes: data.notes || null,
    };
    if (editingEntry) {
      return update(editingEntry.id, payload, "Expense updated");
    }
    return add(payload, "Expense added");
  }

  async function handleDelete() {
    if (!deletingEntry) return;
    await remove(deletingEntry.id, "Expense deleted");
    setDeletingEntry(null);
  }

  return (
    <main className="flex-1 space-y-6 px-4 py-6 sm:px-6 lg:px-8">
      <Card className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm text-text-secondary">Total expenses this month</p>
          <p className="mt-1 font-display text-3xl tabular-nums text-danger">
            {formatCurrency(thisMonthTotal, currency)}
          </p>
        </div>
        <Button onClick={openAdd}>
          <PlusCircle className="h-4 w-4" />
          Add expense
        </Button>
      </Card>

      <ExpenseFilters filters={filters} onChange={patchFilters} />

      <ExpenseTable
        entries={filtered}
        currency={currency}
        onEdit={openEdit}
        onDelete={setDeletingEntry}
        onAddClick={openAdd}
      />

      <ExpenseFormDialog
        open={formOpen}
        onClose={() => setFormOpen(false)}
        onSubmit={handleSubmit}
        editingEntry={editingEntry}
      />

      <ConfirmDialog
        open={!!deletingEntry}
        onClose={() => setDeletingEntry(null)}
        onConfirm={handleDelete}
        title="Delete expense?"
        description={`This will permanently remove "${deletingEntry?.name}" from your records. This can't be undone.`}
        loading={pendingId === deletingEntry?.id}
      />
    </main>
  );
}
