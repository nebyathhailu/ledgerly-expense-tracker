"use client";

import { useRef, useState } from "react";
import { Download, Upload, FileJson, FileSpreadsheet } from "lucide-react";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";
import { todayISO } from "@/lib/utils";
import type { ExpenseEntry, IncomeEntry } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { APP_NAME } from "@/lib/constants";

function downloadBlob(content: string, filename: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function csvEscape(value: unknown): string {
  const str = String(value ?? "");
  return /[",\n]/.test(str) ? `"${str.replace(/"/g, '""')}"` : str;
}

interface ExportPayload {
  exportedAt: string;
  income: IncomeEntry[];
  expenses: ExpenseEntry[];
}

export function ExportImport({ userId }: { userId: string }) {
  const [exporting, setExporting] = useState(false);
  const [importing, setImporting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const supabase = createClient();

  async function fetchAllData(): Promise<ExportPayload> {
    const [{ data: income }, { data: expenses }] = await Promise.all([
      supabase.from("income").select("*").eq("user_id", userId),
      supabase.from("expenses").select("*").eq("user_id", userId),
    ]);
    return {
      exportedAt: new Date().toISOString(),
      income: (income ?? []) as IncomeEntry[],
      expenses: (expenses ?? []) as ExpenseEntry[],
    };
  }

  async function handleExportJson() {
    setExporting(true);
    try {
      const payload = await fetchAllData();
      downloadBlob(
        JSON.stringify(payload, null, 2),
        `${APP_NAME.toLowerCase()}-export-${todayISO()}.json`,
        "application/json",
      );
      toast.success("Export ready");
    } catch {
      toast.error("Couldn't export your data");
    } finally {
      setExporting(false);
    }
  }

  async function handleExportCsv() {
    setExporting(true);
    try {
      const { income, expenses } = await fetchAllData();
      const header = ["type", "date", "name_or_source", "category", "amount", "payment_method", "notes"];
      const rows = [
        ...income.map((i) => ["income", i.date, i.source, "", i.amount, "", i.notes ?? ""]),
        ...expenses.map((e) => ["expense", e.date, e.name, e.category, e.amount, e.payment_method, e.notes ?? ""]),
      ];
      const csv = [header, ...rows].map((row) => row.map(csvEscape).join(",")).join("\n");
      downloadBlob(csv, `${APP_NAME.toLowerCase()}-export-${todayISO()}.csv`, "text/csv");
      toast.success("Export ready");
    } catch {
      toast.error("Couldn't export your data");
    } finally {
      setExporting(false);
    }
  }

  async function handleImportFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    setImporting(true);
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as Partial<ExportPayload>;

      const income = Array.isArray(parsed.income) ? parsed.income : [];
      const expenses = Array.isArray(parsed.expenses) ? parsed.expenses : [];

      if (income.length === 0 && expenses.length === 0) {
        toast.error("That file doesn't look like a Ledgerly export");
        return;
      }

      if (income.length > 0) {
        const rows = income.map(({ source, amount, date, notes }) => ({
          user_id: userId,
          source,
          amount,
          date,
          notes: notes ?? null,
        }));
        const { error } = await supabase.from("income").insert(rows);
        if (error) throw error;
      }

      if (expenses.length > 0) {
        const rows = expenses.map(({ name, category, amount, date, payment_method, notes }) => ({
          user_id: userId,
          name,
          category,
          amount,
          date,
          payment_method,
          notes: notes ?? null,
        }));
        const { error } = await supabase.from("expenses").insert(rows);
        if (error) throw error;
      }

      toast.success(`Imported ${income.length + expenses.length} entries`, {
        description: "Reloading to show your updated data…",
      });
      setTimeout(() => window.location.reload(), 1200);
    } catch {
      toast.error("Import failed", { description: "Make sure it's a valid Ledgerly JSON export." });
    } finally {
      setImporting(false);
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-2 sm:flex-row">
        <Button variant="secondary" onClick={handleExportJson} loading={exporting} className="flex-1">
          <FileJson className="h-4 w-4" />
          Export as JSON
        </Button>
        <Button variant="secondary" onClick={handleExportCsv} loading={exporting} className="flex-1">
          <FileSpreadsheet className="h-4 w-4" />
          Export as CSV
        </Button>
      </div>
      <div>
        <input ref={fileInputRef} type="file" accept="application/json" className="hidden" onChange={handleImportFile} />
        <Button
          variant="outline"
          onClick={() => fileInputRef.current?.click()}
          loading={importing}
          className="w-full"
        >
          <Upload className="h-4 w-4" />
          Import from JSON
        </Button>
        <p className="mt-1.5 flex items-center gap-1 text-xs text-text-muted">
          <Download className="h-3 w-3" />
          Only accepts files exported from {APP_NAME}.
        </p>
      </div>
    </div>
  );
}
