import "server-only";
import { createClient } from "@supabase/supabase-js";

/**
 * Read-only Supabase client for public catalog data (server components only).
 * Uses the publishable key, so RLS applies: it can read active dl_products and
 * dl_artists and nothing else. No session, no cookies.
 */
export function publicSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) {
    throw new Error(
      "Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY. Set them in Vercel, or set CATALOG_SOURCE=mock for local test builds.",
    );
  }
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
}
