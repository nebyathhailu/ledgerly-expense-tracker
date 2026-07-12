import Link from "next/link";
import { Compass } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center px-4 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-surface-2 border border-border">
        <Compass className="h-6 w-6 text-text-muted" strokeWidth={1.5} />
      </div>
      <h1 className="mt-4 font-display text-3xl text-text-primary">Page not found</h1>
      <p className="mt-2 max-w-xs text-sm text-text-secondary">
        The page you&rsquo;re looking for doesn&rsquo;t exist or may have moved.
      </p>
      <Link href="/" className="mt-6">
        <Button variant="secondary">Back to safety</Button>
      </Link>
    </div>
  );
}
