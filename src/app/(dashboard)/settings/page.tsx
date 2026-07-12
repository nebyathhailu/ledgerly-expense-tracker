import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Topbar } from "@/components/layout/topbar";
import { SettingsSection } from "@/components/settings/settings-section";
import { ThemeSwitcher } from "@/components/settings/theme-switcher";
import { PreferencesForm } from "@/components/settings/preferences-form";
import { ProfileForm } from "@/components/settings/profile-form";
import { PasswordForm } from "@/components/settings/password-form";
import { ExportImport } from "@/components/settings/export-import";
import { DangerZone } from "@/components/settings/danger-zone";
import { Separator } from "@/components/ui/separator";

export default async function SettingsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  return (
    <>
      <Topbar title="Settings" subtitle="Your account, preferences, and data" email={user.email ?? ""} />

      <main className="flex-1 space-y-6 px-4 py-6 sm:px-6 lg:px-8 max-w-3xl">
        <SettingsSection title="Appearance" description="Pick the theme that feels right.">
          <ThemeSwitcher />
        </SettingsSection>

        <SettingsSection title="Preferences" description="Currency and monthly budget.">
          <PreferencesForm />
        </SettingsSection>

        <SettingsSection title="Profile" description="Your name and email.">
          <ProfileForm email={user.email ?? ""} />
        </SettingsSection>

        <SettingsSection title="Password" description="Change your account password.">
          <PasswordForm />
        </SettingsSection>

        <SettingsSection title="Your data" description="Export a backup, or import a previous export.">
          <ExportImport userId={user.id} />
        </SettingsSection>

        <SettingsSection title="Danger zone" description="Irreversible actions.">
          <Separator className="mb-4" />
          <DangerZone />
        </SettingsSection>
      </main>
    </>
  );
}
