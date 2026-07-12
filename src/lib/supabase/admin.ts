import { createClient as createSupabaseClient } from "@supabase/supabase-js";

/**
 * Admin client using the SECRET key. This bypasses Row Level Security, so it
 * must only ever be used in server-only code (Server Actions, Route
 * Handlers) after independently verifying the caller's identity — never
 * import this into a Client Component or trust a client-supplied user id.
 *
 * Requires SUPABASE_SECRET_KEY to be set (see .env.local.example). Account
 * deletion is the only feature that needs it; everything else in the app
 * runs through RLS with the publishable key instead.
 */
export function createAdminClient() {
  const secretKey = process.env.SUPABASE_SECRET_KEY;
  if (!secretKey) {
    throw new Error(
      "SUPABASE_SECRET_KEY is not set. Add it to your environment to enable account deletion.",
    );
  }
  return createSupabaseClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, secretKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}
