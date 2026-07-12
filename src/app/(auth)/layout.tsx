import Link from "next/link";
import { Wallet } from "lucide-react";
import { APP_NAME } from "@/lib/constants";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-4 py-12">
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 0%, color-mix(in srgb, var(--accent) 14%, transparent) 0%, transparent 70%)",
        }}
      />
      <Link href="/" className="mb-8 flex items-center gap-2.5">
        <div className="flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] bg-accent text-accent-foreground">
          <Wallet className="h-5 w-5" strokeWidth={2} />
        </div>
        <span className="font-display text-xl tracking-tight text-text-primary">{APP_NAME}</span>
      </Link>
      <div className="w-full max-w-sm">{children}</div>
    </div>
  );
}
