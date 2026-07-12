import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Topbar } from "@/components/layout/topbar";
import { IncomeView } from "@/components/income/income-view";
import type { IncomeEntry } from "@/lib/types";

export default async function IncomePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const [{ data: profile }, { data: incomeData }] = await Promise.all([
    supabase.from("profiles").select("currency").eq("id", user.id).single(),
    supabase.from("income").select("*").eq("user_id", user.id).order("date", { ascending: false }),
  ]);

  return (
    <>
      <Topbar title="Income" subtitle="All your income sources, in one place" email={user.email ?? ""} />
      <IncomeView
        userId={user.id}
        initialIncome={(incomeData ?? []) as IncomeEntry[]}
        currency={profile?.currency ?? "USD"}
      />
    </>
  );
}
