"use client";

import { useState } from "react";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";
import { generateId } from "@/lib/utils";

interface WithId {
  id: string;
}

/**
 * Optimistic create/update/delete against a single Supabase table, scoped to
 * the current user. Initial data is expected to come from a server-rendered
 * fetch (see the relevant page.tsx) — this hook only handles mutations.
 */
export function useCrudTable<T extends WithId>(table: "income" | "expenses", userId: string, initialData: T[]) {
  const [items, setItems] = useState<T[]>(initialData);
  const [pendingId, setPendingId] = useState<string | null>(null);
  const supabase = createClient();

  async function add(payload: Record<string, unknown>, successMessage: string) {
    const tempId = generateId();
    const optimisticRow = {
      ...payload,
      id: tempId,
      user_id: userId,
      created_at: new Date().toISOString(),
    } as unknown as T;
    setItems((prev) => [optimisticRow, ...prev]);
    setPendingId(tempId);

    const { data, error } = await supabase
      .from(table)
      .insert({ ...payload, user_id: userId })
      .select()
      .single();

    setPendingId(null);

    if (error || !data) {
      setItems((prev) => prev.filter((item) => item.id !== tempId));
      toast.error("Couldn't save that entry", { description: error?.message });
      return false;
    }

    setItems((prev) => prev.map((item) => (item.id === tempId ? (data as T) : item)));
    toast.success(successMessage);
    return true;
  }

  async function update(id: string, payload: Record<string, unknown>, successMessage: string) {
    const previous = items;
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, ...payload } : item)));
    setPendingId(id);

    const { error } = await supabase.from(table).update(payload).eq("id", id);

    setPendingId(null);

    if (error) {
      setItems(previous);
      toast.error("Couldn't save your changes", { description: error.message });
      return false;
    }

    toast.success(successMessage);
    return true;
  }

  async function remove(id: string, successMessage: string) {
    const previous = items;
    setItems((prev) => prev.filter((item) => item.id !== id));
    setPendingId(id);

    const { error } = await supabase.from(table).delete().eq("id", id);

    setPendingId(null);

    if (error) {
      setItems(previous);
      toast.error("Couldn't delete that entry", { description: error.message });
      return false;
    }

    toast.success(successMessage);
    return true;
  }

  return { items, add, update, remove, pendingId };
}
