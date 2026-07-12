"use client";

import { Download } from "lucide-react";
import { usePWA } from "@/contexts/pwa-context";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function InstallButton({ className }: { className?: string }) {
  const { canInstall, promptInstall } = usePWA();

  if (!canInstall) return null;

  return (
    <Button variant="secondary" size="sm" onClick={promptInstall} className={cn("w-full", className)}>
      <Download className="h-4 w-4" />
      Install app
    </Button>
  );
}
