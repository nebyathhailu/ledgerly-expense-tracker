import Link from "next/link";
import { Wallet } from "lucide-react";
import { APP_NAME } from "@/lib/constants";
import { Button } from "@/components/ui/button";

export function LandingNav() {
  return (
    <header className="sticky top-0 z-10 glass-panel flex h-16 items-center justify-between border-b px-4 sm:px-6 lg:px-8">
      <Link href="/" className="flex items-center gap-2.5">
        <div className="flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] bg-accent text-accent-foreground">
          <Wallet className="h-4.5 w-4.5" strokeWidth={2} />
        </div>
        <span className="font-display text-lg tracking-tight text-text-primary">{APP_NAME}</span>
      </Link>
      <div className="flex items-center gap-2">
        <Link href="/login">
          <Button variant="ghost" size="sm">
            Log in
          </Button>
        </Link>
        <Link href="/signup">
          <Button size="sm">Get started</Button>
        </Link>
      </div>
    </header>
  );
}
