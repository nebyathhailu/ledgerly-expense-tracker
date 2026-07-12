import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

/**
 * Refreshes the Supabase auth session and keeps cookies in sync between the
 * request and the response. This runs on (almost) every request via
 * middleware.ts. It intentionally does NOT gate routes — route protection
 * lives in the (dashboard) layout, which is the safer place to enforce auth
 * (see: CVE-2025-29927, why middleware-only auth checks are risky).
 */
export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          supabaseResponse = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options),
          );
        },
      },
    },
  );

  // IMPORTANT: getUser() (not getSession()) — it revalidates the token
  // against the Supabase Auth server instead of trusting a local cookie.
  await supabase.auth.getUser();

  return supabaseResponse;
}
