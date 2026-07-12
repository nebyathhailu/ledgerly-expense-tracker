"use client";

import { LogOut, Settings, User } from "lucide-react";
import Link from "next/link";
import { Avatar } from "@/components/ui/avatar";
import { DropdownMenu, DropdownTrigger, DropdownContent, DropdownItem } from "@/components/ui/dropdown-menu";
import { logout } from "@/lib/actions/auth";
import { useSettings } from "@/contexts/settings-context";

export function UserMenu({ email }: { email: string }) {
  const { profile } = useSettings();

  return (
    <DropdownMenu>
      <DropdownTrigger>
        <button className="flex items-center gap-2 rounded-full outline-none" aria-label="Account menu">
          <Avatar name={profile.full_name || email} size="sm" />
        </button>
      </DropdownTrigger>
      <DropdownContent className="w-64">
        <div className="flex items-center gap-3 px-2.5 py-2">
          <Avatar name={profile.full_name || email} size="md" />
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-text-primary">
              {profile.full_name || "Your account"}
            </p>
            <p className="truncate text-xs text-text-muted">{email}</p>
          </div>
        </div>
        <div className="my-1 h-px bg-border" />
        <Link href="/settings">
          <DropdownItem>
            <User className="h-4 w-4" /> Account details
          </DropdownItem>
        </Link>
        <Link href="/settings">
          <DropdownItem>
            <Settings className="h-4 w-4" /> Settings
          </DropdownItem>
        </Link>
        <div className="my-1 h-px bg-border" />
        <form action={logout}>
          <button
            type="submit"
            className="flex w-full items-center gap-2 rounded-[var(--radius-sm)] px-2.5 py-2 text-left text-sm text-danger transition-colors hover:bg-danger-soft"
          >
            <LogOut className="h-4 w-4" /> Log out
          </button>
        </form>
      </DropdownContent>
    </DropdownMenu>
  );
}
