import { type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/proxy";

// Next.js 16 renamed the middleware.ts convention to proxy.ts (same
// behavior, defaults to the Node.js runtime now instead of Edge). This runs
// on every request to refresh the Supabase auth session cookie. It does NOT
// gate routes — that happens in the (dashboard) layout, which is the safer
// place to enforce auth (see: CVE-2025-29927).
export function proxy(request: NextRequest) {
  return updateSession(request);
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, manifest, icons, sw.js (PWA assets)
     * - files with common static extensions
     */
    "/((?!_next/static|_next/image|favicon.ico|sw.js|manifest.webmanifest|icons/|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)",
  ],
};
