"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { incomeSchema, type IncomeFormValues, type IncomeInput } from "@/lib/validations";
import { INCOME_SOURCES } from "@/lib/constants";
import { todayISO } from "@/lib/utils";
import type { IncomeEntry } from "@/lib/types";
import { Modal } from "@/components/ui/modal";
import { Label, Input, Textarea, FieldError } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";

export function IncomeFormDialog({
  open,
  onClose,
  onSubmit,
  editingEntry,
}: {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: IncomeInput) => Promise<boolean>;
  editingEntry: IncomeEntry | null;
}) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<IncomeFormValues, unknown, IncomeInput>({
    resolver: zodResolver(incomeSchema),
    defaultValues: { source: "Salary", amount: 0, date: todayISO(), notes: "" },
  });

  useEffect(() => {
    if (open) {
      reset(
        editingEntry
          ? {
              source: editingEntry.source,
              amount: editingEntry.amount,
              date: editingEntry.date,
              notes: editingEntry.notes ?? "",
            }
          : { source: "Salary", amount: 0, date: todayISO(), notes: "" },
      );
    }
  }, [open, editingEntry, reset]);

  async function submit(data: IncomeInput) {
    const ok = await onSubmit(data);
    if (ok) onClose();
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={editingEntry ? "Edit income" : "Add income"}
      description="Record money coming in."
    >
      <form onSubmit={handleSubmit(submit)} className="space-y-4">
        <div>
          <Label htmlFor="source">Income source</Label>
          <Select id="source" {...register("source")} error={!!errors.source}>
            {INCOME_SOURCES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </Select>
          <FieldError>{errors.source?.message}</FieldError>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <Label htmlFor="amount">Amount</Label>
            <Input id="amount" type="number" step="0.01" min="0" {...register("amount")} error={!!errors.amount} />
            <FieldError>{errors.amount?.message}</FieldError>
          </div>
          <div>
            <Label htmlFor="date">Date</Label>
            <Input id="date" type="date" {...register("date")} error={!!errors.date} />
            <FieldError>{errors.date?.message}</FieldError>
          </div>
        </div>

        <div>
          <Label htmlFor="notes">Notes (optional)</Label>
          <Textarea id="notes" rows={2} placeholder="Anything worth remembering…" {...register("notes")} />
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" loading={isSubmitting}>
            {editingEntry ? "Save changes" : "Add income"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
