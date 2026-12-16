"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { ProductTile, type TileCard } from "@/components/ProductTile";
import { readRecent } from "@/lib/recent";

const subscribe = () => () => {};
const getServer = () => "[]";
const getClient = () => JSON.stringify(readRecent());

/**
 * "Recently viewed" (Main.dc.html). Uses this browser's history of product pages and
 * stays hidden until there is one. Moves to the account in Phase 4.
 */
export function RecentlyViewed({ all }: { all: TileCard[] }) {
  const slugs: string[] = JSON.parse(useSyncExternalStore(subscribe, getClient, getServer));
  const items = slugs.map((s) => all.find((t) => t.slug === s)).filter((t): t is TileCard => !!t);
  if (!items.length) return null;

  return (
    <section aria-labelledby="rv-h" className="mx-auto box-border max-w-[1440px] px-6 pt-6">
      <div className="rounded-brand border border-line bg-white px-5 pb-6 pt-5">
        <div className="mb-[18px] flex items-baseline gap-[18px]">
          <h2 id="rv-h" className="m-0 font-serif text-[27px] font-semibold">
            Recently viewed
          </h2>
          <Link href="#" className="text-sm font-medium">
            View history
          </Link>
        </div>
        <div className="grid gap-[18px]" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))" }}>
          {items.map((t) => (
            <ProductTile key={t.slug} card={t} compact />
          ))}
        </div>
      </div>
    </section>
  );
}
