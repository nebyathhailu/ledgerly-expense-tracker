"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";
import { useTheme } from "@/contexts/theme-context";
import type { Profile } from "@/lib/types";

interface SettingsContextValue {
  profile: Profile;
  updateProfile: (patch: Partial<Omit<Profile, "id" | "created_at" | "updated_at">>) => Promise<void>;
  saving: boolean;
}

const SettingsContext = createContext<SettingsContextValue | null>(null);

export function SettingsProvider({
  initialProfile,
  children,
}: {
  initialProfile: Profile;
  children: React.ReactNode;
}) {
  const [profile, setProfile] = useState(initialProfile);
  const [saving, setSaving] = useState(false);
  const { theme, setTheme } = useTheme();

  // Reconcile: if the DB's saved theme differs from the theme cookie that
  // rendered on first paint (e.g. user changed theme on another device),
  // sync to the DB value once we know it.
  useEffect(() => {
    if (initialProfile.theme !== theme) {
      setTheme(initialProfile.theme);
    }
    // Only run on mount / when a fresh profile is handed down.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialProfile.id]);

  const updateProfile: SettingsContextValue["updateProfile"] = async (patch) => {
    const previous = profile;
    const next = { ...profile, ...patch };
    setProfile(next);
    if (patch.theme) setTheme(patch.theme);
    setSaving(true);

    const supabase = createClient();
    const { error } = await supabase
      .from("profiles")
      .update(patch)
      .eq("id", profile.id);

    setSaving(false);

    if (error) {
      setProfile(previous);
      if (patch.theme) setTheme(previous.theme);
      toast.error("Couldn't save that change", { description: error.message });
    }
  };

  const value = useMemo(
    () => ({ profile, updateProfile, saving }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [profile, saving],
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error("useSettings must be used within a SettingsProvider");
  return ctx;
}
