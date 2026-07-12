import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { SettingsProvider } from "@/contexts/settings-context";
import { Sidebar } from "@/components/layout/sidebar";
import { MobileNav } from "@/components/layout/mobile-nav";
import { PageTransition } from "@/components/layout/page-transition";
import { DEFAULT_THEME } from "@/lib/constants";
import type { Profile } from "@/lib/types";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: profileRow } = await supabase.from("profiles").select("*").eq("id", user.id).single();

  // Defensive fallback: the DB trigger creates this row on signup, but if a
  // request ever races ahead of it, don't hard-crash the dashboard.
  const profile: Profile = profileRow ?? {
    id: user.id,
    full_name: (user.user_metadata?.full_name as string) ?? null,
    currency: "USD",
    theme: DEFAULT_THEME,
    monthly_budget: 0,
    budget_alerts: true,
    created_at: user.created_at,
    updated_at: user.created_at,
  };

  return (
    <SettingsProvider initialProfile={profile}>
      <div className="flex min-h-dvh">
        <Sidebar />
        <PageTransition>{children}</PageTransition>
        <MobileNav />
      </div>
    </SettingsProvider>
  );
}
