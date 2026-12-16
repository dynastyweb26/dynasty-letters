import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { PRODUCT_COLUMNS, rowToCard, type ProductRow } from "./catalog-rows";
import { cards as mockCards, type Card } from "./mock";
import { publicSupabase } from "./supabase/public";

/**
 * Loads the whole catalog (active cards only, via RLS) from Supabase dl_products.
 * Cached for hours and tagged "dl-catalog" so a dashboard edit can be pushed live with
 * revalidateTag("dl-catalog"). The catalog is small (dozens of cards), so pages filter
 * in memory from this one cached list.
 *
 * CATALOG_SOURCE=mock reads src/lib/mock.ts instead (tests and offline builds only).
 */
export async function loadCards(): Promise<Card[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("dl-catalog");

  if (process.env.CATALOG_SOURCE === "mock") return mockCards;

  const { data, error } = await publicSupabase()
    .from("dl_products")
    .select(PRODUCT_COLUMNS)
    .eq("active", true)
    .order("sort_order", { ascending: true })
    .returns<ProductRow[]>();
  if (error) throw new Error(`Could not load the catalog: ${error.message}`);
  return (data ?? []).map(rowToCard);
}
