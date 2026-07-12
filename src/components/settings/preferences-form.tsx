"use client";

import { useState } from "react";
import { useSettings } from "@/contexts/settings-context";
import { CURRENCIES } from "@/lib/constants";
import { Label, Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";

export function PreferencesForm() {
  const { profile, updateProfile, saving } = useSettings();
  const [currency, setCurrency] = useState(profile.currency);
  const [budget, setBudget] = useState(String(profile.monthly_budget));
  const [alerts, setAlerts] = useState(profile.budget_alerts);

  const dirty =
    currency !== profile.currency || Number(budget) !== profile.monthly_budget || alerts !== profile.budget_alerts;

  async function handleSave() {
    const parsedBudget = Math.max(0, Number(budget) || 0);
    await updateProfile({ currency, monthly_budget: parsedBudget, budget_alerts: alerts });
  }

  return (
    <div className="space-y-5">
      <div>
        <Label htmlFor="currency">Currency</Label>
        <Select id="currency" value={currency} onChange={(e) => setCurrency(e.target.value)}>
          {CURRENCIES.map((c) => (
            <option key={c.code} value={c.code}>
              {c.name} ({c.symbol})
            </option>
          ))}
        </Select>
      </div>

      <div>
        <Label htmlFor="budget">Monthly budget</Label>
        <Input
          id="budget"
          type="number"
          min="0"
          step="0.01"
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
        />
        <p className="mt-1.5 text-xs text-text-muted">Used for the budget progress bar on your dashboard.</p>
      </div>

      <div className="flex items-center justify-between rounded-[var(--radius-md)] bg-surface-2 px-4 py-3">
        <div>
          <p className="text-sm font-medium text-text-primary">Budget alerts</p>
          <p className="text-xs text-text-muted">Highlight the dashboard when you go over budget.</p>
        </div>
        <Switch checked={alerts} onCheckedChange={setAlerts} label="Toggle budget alerts" />
      </div>

      <div className="flex justify-end">
        <Button onClick={handleSave} loading={saving} disabled={!dirty}>
          Save changes
        </Button>
      </div>
    </div>
  );
}
