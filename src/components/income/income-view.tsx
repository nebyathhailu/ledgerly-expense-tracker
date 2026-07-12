"use client";

import { useMemo, useState } from "react";
import { PlusCircle } from "lucide-react";
import { useCrudTable } from "@/hooks/use-crud-table";
import type { IncomeEntry, SortDirection } from "@/lib/types";
import type { IncomeInput } from "@/lib/validations";
import { formatCurrency, currentMonthKey } from "@/lib/utils";
import { calculateMonthlyTotals } from "@/lib/calculations";
import { IncomeFilters } from "@/components/income/income-filters";
import { IncomeTable } from "@/components/income/income-table";
import { IncomeFormDialog } from "@/components/income/income-form-dialog";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function IncomeView({
  userId,
  initialIncome,
  currency,
}: {
  userId: string;
  initialIncome: IncomeEntry[];
  currency: string;
}) {
  const { items, add, update, remove, pendingId } = useCrudTable<IncomeEntry>("income", userId, initialIncome);

  const [search, setSearch] = useState("");
  const [source, setSource] = useState("all");
  const [sort, setSort] = useState<SortDirection>({ field: "date", direction: "desc" });

  const [formOpen, setFormOpen] = useState(false);
  const [editingEntry, setEditingEntry] = useState<IncomeEntry | null>(null);
  const [deletingEntry, setDeletingEntry] = useState<IncomeEntry | null>(null);

  const filtered = useMemo(() => {
    let result = items;
    if (source !== "all") result = result.filter((i) => i.source === source);
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      result = result.filter(
        (i) => i.source.toLowerCase().includes(q) || (i.notes ?? "").toLowerCase().includes(q),
      );
    }
    result = [...result].sort((a, b) => {
      const dir = sort.direction === "asc" ? 1 : -1;
      if (sort.field === "amount") return (a.amount - b.amount) * dir;
      if (sort.field === "source") return a.source.localeCompare(b.source) * dir;
      return a.date.localeCompare(b.date) * dir;
    });
    return result;
  }, [items, search, source, sort]);

  const thisMonthTotal = useMemo(
    () => calculateMonthlyTotals(items, [], currentMonthKey()).totalIncome,
    [items],
  );

  function openAdd() {
    setEditingEntry(null);
    setFormOpen(true);
  }
  function openEdit(entry: IncomeEntry) {
    setEditingEntry(entry);
    setFormOpen(true);
  }

  async function handleSubmit(data: IncomeInput) {
    const payload = { source: data.source, amount: data.amount, date: data.date, notes: data.notes || null };
    if (editingEntry) {
      return update(editingEntry.id, payload, "Income entry updated");
    }
    return add(payload, "Income entry added");
  }

  async function handleDelete() {
    if (!deletingEntry) return;
    await remove(deletingEntry.id, "Income entry deleted");
    setDeletingEntry(null);
  }

  return (
    <main className="flex-1 space-y-6 px-4 py-6 sm:px-6 lg:px-8">
      <Card className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm text-text-secondary">Total income this month</p>
          <p className="mt-1 font-display text-3xl tabular-nums text-success">
            {formatCurrency(thisMonthTotal, currency)}
          </p>
        </div>
        <Button onClick={openAdd}>
          <PlusCircle className="h-4 w-4" />
          Add income
        </Button>
      </Card>

      <IncomeFilters
        search={search}
        onSearchChange={setSearch}
        source={source}
        onSourceChange={setSource}
        sort={sort}
        onSortChange={setSort}
      />

      <IncomeTable
        entries={filtered}
        currency={currency}
        onEdit={openEdit}
        onDelete={setDeletingEntry}
        onAddClick={openAdd}
      />

      <IncomeFormDialog
        open={formOpen}
        onClose={() => setFormOpen(false)}
        onSubmit={handleSubmit}
        editingEntry={editingEntry}
      />

      <ConfirmDialog
        open={!!deletingEntry}
        onClose={() => setDeletingEntry(null)}
        onConfirm={handleDelete}
        title="Delete income entry?"
        description={`This will permanently remove "${deletingEntry?.source}" from your records. This can't be undone.`}
        loading={pendingId === deletingEntry?.id}
      />
    </main>
  );
}
