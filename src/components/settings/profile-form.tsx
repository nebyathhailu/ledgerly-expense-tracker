"use client";

import { useState } from "react";
import { useSettings } from "@/contexts/settings-context";
import { Label, Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function ProfileForm({ email }: { email: string }) {
  const { profile, updateProfile, saving } = useSettings();
  const [fullName, setFullName] = useState(profile.full_name ?? "");

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="fullName">Full name</Label>
        <Input id="fullName" value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Your name" />
      </div>
      <div>
        <Label htmlFor="email">Email</Label>
        <Input id="email" value={email} disabled className="opacity-70" />
        <p className="mt-1.5 text-xs text-text-muted">Contact support to change the email on your account.</p>
      </div>
      <div className="flex justify-end">
        <Button
          onClick={() => updateProfile({ full_name: fullName.trim() || null })}
          loading={saving}
          disabled={fullName.trim() === (profile.full_name ?? "")}
        >
          Save changes
        </Button>
      </div>
    </div>
  );
}
