"use client";

import { useMemo, useState } from "react";
import { Underline } from "@/components/icons";
import { ProductTile } from "@/components/ProductTile";
import type { FilterCard } from "@/components/CatalogResults";

type Sort = "best" | "new" | "price-asc";
const PAGE = 8;

/** "Cards by …" grid with occasion chips, sort and show more (ArtistProfile.dc.html) */
export function ArtistCards({ firstName, cards, chips }: { firstName: string; cards: FilterCard[]; chips: { key: string; label: string }[] }) {
  const [chip, setChip] = useState("all");
  const [sort, setSort] = useState<Sort>("best");
  const [limit, setLimit] = useState(PAGE);

  const list = useMemo(() => {
    const out = cards.filter((c) => chip === "all" || c.occasions.includes(chip));
    return out.sort(
      sort === "best" ? (a, b) => a.rank - b.rank : sort === "new" ? (a, b) => Number(!!b.isNew) - Number(!!a.isNew) || b.added - a.added : (a, b) => a.priceCents - b.priceCents,
    );
  }, [cards, chip, sort]);

  return (
    <>
      <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
        <h2 className="relative m-0 inline-block font-serif text-[30px] font-semibold">
          Cards by {firstName}{" "}
          <span className="font-sans text-[15px] font-normal text-muted">
            {list.length} {list.length === 1 ? "result" : "results"}
          </span>
          <Underline className="absolute -bottom-1.5 left-0 h-2 w-[170px]" />
        </h2>
        <div className="flex items-center gap-2 text-sm">
          <label htmlFor="ap-sort">Sort by</label>
          <select
            id="ap-sort"
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
            className="h-10 rounded-brand border border-line-strong bg-white px-3 font-sans text-sm text-ink"
          >
            <option value="best">Best selling</option>
            <option value="new">Newest</option>
            <option value="price-asc">Price: low to high</option>
          </select>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {[{ key: "all", label: "All" }, ...chips].map((c) => {
          const on = chip === c.key;
          return (
            <button
              key={c.key}
              type="button"
              aria-pressed={on}
              onClick={() => {
                setChip(c.key);
                setLimit(PAGE);
              }}
              className={`h-[38px] rounded-full border px-4 font-sans text-sm font-medium ${on ? "border-charcoal bg-charcoal text-ivory" : "border-line-strong bg-white text-ink"}`}
            >
              {c.label}
            </button>
          );
        })}
      </div>
      <div className="mt-[22px] grid gap-x-6 gap-y-8" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(min(220px, 40vw), 1fr))" }}>
        {list.slice(0, limit).map((c) => (
          <ProductTile key={c.slug} card={c} />
        ))}
      </div>
      {list.length > limit ? (
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => setLimit(limit + PAGE)}
            className="inline-flex h-[46px] items-center rounded-brand border border-charcoal bg-white px-[26px] font-sans text-[15px] font-semibold text-ink"
          >
            Show more of {firstName}&apos;s cards
          </button>
        </div>
      ) : null}
    </>
  );
}
