"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { expenseSchema, type ExpenseFormValues, type ExpenseInput } from "@/lib/validations";
import { EXPENSE_CATEGORIES, PAYMENT_METHODS } from "@/lib/constants";
import { todayISO } from "@/lib/utils";
import type { ExpenseEntry } from "@/lib/types";
import { Modal } from "@/components/ui/modal";
import { Label, Input, Textarea, FieldError } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";

export function ExpenseFormDialog({
  open,
  onClose,
  onSubmit,
  editingEntry,
}: {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: ExpenseInput) => Promise<boolean>;
  editingEntry: ExpenseEntry | null;
}) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ExpenseFormValues, unknown, ExpenseInput>({
    resolver: zodResolver(expenseSchema),
    defaultValues: {
      name: "",
      category: "Food",
      amount: 0,
      date: todayISO(),
      paymentMethod: "Debit Card",
      notes: "",
    },
  });

  useEffect(() => {
    if (open) {
      reset(
        editingEntry
          ? {
              name: editingEntry.name,
              category: editingEntry.category,
              amount: editingEntry.amount,
              date: editingEntry.date,
              paymentMethod: editingEntry.payment_method,
              notes: editingEntry.notes ?? "",
            }
          : {
              name: "",
              category: "Food",
              amount: 0,
              date: todayISO(),
              paymentMethod: "Debit Card",
              notes: "",
            },
      );
    }
  }, [open, editingEntry, reset]);

  async function submit(data: ExpenseInput) {
    const ok = await onSubmit(data);
    if (ok) onClose();
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={editingEntry ? "Edit expense" : "Add expense"}
      description="Record money going out."
    >
      <form onSubmit={handleSubmit(submit)} className="space-y-4">
        <div>
          <Label htmlFor="name">Expense name</Label>
          <Input id="name" placeholder="e.g. Weekly groceries" {...register("name")} error={!!errors.name} />
          <FieldError>{errors.name?.message}</FieldError>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <Label htmlFor="category">Category</Label>
            <Select id="category" {...register("category")} error={!!errors.category}>
              {EXPENSE_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </Select>
          </div>
          <div>
            <Label htmlFor="paymentMethod">Payment method</Label>
            <Select id="paymentMethod" {...register("paymentMethod")} error={!!errors.paymentMethod}>
              {PAYMENT_METHODS.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </Select>
          </div>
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
            {editingEntry ? "Save changes" : "Add expense"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
