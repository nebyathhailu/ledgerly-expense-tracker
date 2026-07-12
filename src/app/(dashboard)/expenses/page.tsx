import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Topbar } from "@/components/layout/topbar";
import { ExpenseView } from "@/components/expenses/expense-view";
import type { ExpenseEntry } from "@/lib/types";

export default async function ExpensesPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const [{ data: profile }, { data: expenseData }] = await Promise.all([
    supabase.from("profiles").select("currency").eq("id", user.id).single(),
    supabase.from("expenses").select("*").eq("user_id", user.id).order("date", { ascending: false }),
  ]);

  return (
    <>
      <Topbar title="Expenses" subtitle="Track every dollar going out" email={user.email ?? ""} />
      <ExpenseView
        userId={user.id}
        initialExpenses={(expenseData ?? []) as ExpenseEntry[]}
        currency={profile?.currency ?? "USD"}
      />
    </>
  );
}
