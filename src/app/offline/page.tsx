import { WifiOff } from "lucide-react";

export default function OfflinePage() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center px-4 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-surface-2 border border-border">
        <WifiOff className="h-6 w-6 text-text-muted" strokeWidth={1.5} />
      </div>
      <h1 className="mt-4 font-display text-2xl text-text-primary">You&rsquo;re offline</h1>
      <p className="mt-2 max-w-xs text-sm text-text-secondary">
        This page hasn&rsquo;t been cached yet. Reconnect and try again — pages you&rsquo;ve already
        visited will keep working offline.
      </p>
    </div>
  );
}
