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

  const sortSelect = (id: string, cls: string) => (
    <select id={id} value={sort} onChange={(e) => setSort(e.target.value as Sort)} className={cls}>
      <option value="best">Best selling</option>
      <option value="new">Newest</option>
      <option value="price-asc">Price: low to high</option>
    </select>
  );

  return (
    <>
      {/* Mobile header (ArtistProfileMobile board) */}
      <div className="mt-[22px] flex items-center justify-between gap-2.5 md:hidden">
        <h2 className="m-0 font-serif text-[24px] font-semibold">Cards by {firstName}</h2>
        <label htmlFor="apm-sort" className="sr-only">
          Sort by
        </label>
        {sortSelect("apm-sort", "h-11 rounded-brand border border-field bg-white px-2.5 font-sans text-[14px] text-ink")}
      </div>

      <div className="mt-7 hidden flex-wrap items-center justify-between gap-3 md:flex">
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
      <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 pt-3 md:mx-0 md:mt-4 md:flex-wrap md:overflow-visible md:p-0">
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
              className={`h-10 flex-none rounded-full border px-4 font-sans text-[14px] font-medium md:h-[38px] ${on ? "border-charcoal bg-charcoal text-ivory" : "border-line-strong bg-white text-ink"}`}
            >
              {c.label}
            </button>
          );
        })}
      </div>
      <div className="mt-4 grid grid-cols-2 gap-x-3.5 gap-y-6 md:mt-[22px] md:grid-cols-[repeat(auto-fill,minmax(220px,1fr))] md:gap-x-6 md:gap-y-8">
        {list.slice(0, limit).map((c) => (
          <ProductTile key={c.slug} card={c} />
        ))}
      </div>
      {list.length > limit ? (
        <div className="mt-1 text-center md:mt-8">
          <button
            type="button"
            onClick={() => setLimit(limit + PAGE)}
            className="grid h-12 w-full place-items-center rounded-brand border border-charcoal bg-white px-[26px] font-sans text-[15px] font-semibold text-ink md:inline-flex md:h-[46px] md:w-auto md:items-center"
          >
            Show more of {firstName}&apos;s cards
          </button>
        </div>
      ) : null}
    </>
  );
}
