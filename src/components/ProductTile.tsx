"use client";

import Link from "next/link";
import { useState } from "react";
import { CoverFor } from "./CardCover";
import { HeartIcon, PenIcon } from "./icons";
import type { Card } from "@/lib/mock";
import { formatPrice, href } from "@/lib/format";

export type TileCard = Pick<
  Card,
  "slug" | "title" | "motif" | "word" | "tint" | "photo" | "poem" | "isNew" | "sizes"
> & { artistName: string; /** null while artists are hidden (studio credit) */ artistHref: string | null };

/**
 * Product tile (design/screens/Tile.dc.html). Hover (or focus) flips the cover to
 * show the start of the poem inside. `compact` drops the Add to cart button.
 * Ratings from the design are left out until reviews exist (Later list).
 */
export function ProductTile({ card, compact = false, flipped = false }: { card: TileCard; compact?: boolean; flipped?: boolean }) {
  const [hover, setHover] = useState(false);
  const inside = flipped || hover;
  const url = href.card(card.slug);

  return (
    <div
      className="flex w-full flex-col gap-1.5 font-sans text-ink"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
    >
      <div className="relative rounded-brand bg-tile" style={{ padding: inside ? "22px 7% 24px" : "22px 17% 24px" }}>
        <Link href={url} tabIndex={-1} aria-hidden="true" className="block">
          {inside ? (
            <div
              className="box-border flex flex-col justify-center gap-px overflow-hidden bg-paper px-3 py-2.5 text-center font-hand text-base leading-[1.15] text-charcoal shadow-[0_12px_24px_rgba(43,42,46,0.16),0_2px_5px_rgba(43,42,46,0.12)]"
              style={{ aspectRatio: "0.93 / 1" }}
            >
              {card.poem.slice(0, 4).map((l, i) => (
                <div key={i}>{l}</div>
              ))}
              <div className="mt-2 font-sans text-[11px] text-muted">Poem continues inside</div>
            </div>
          ) : (
            <div className="-rotate-[0.6deg] shadow-[0_12px_24px_rgba(43,42,46,0.16),0_2px_5px_rgba(43,42,46,0.12)]">
              <CoverFor card={card} sizes="(max-width: 768px) 120px, 200px" />
            </div>
          )}
        </Link>
        <button
          type="button"
          aria-label="Save to favorites"
          className="absolute right-2 top-2 grid h-9 w-9 place-items-center rounded-full border border-line bg-white p-0"
        >
          <HeartIcon />
        </button>
        {card.isNew ? (
          <div className="absolute left-2 top-2 grid h-[34px] w-[58px] place-items-center font-hand text-xl font-semibold text-charcoal">
            <svg aria-hidden="true" viewBox="0 0 60 34" className="absolute inset-0 h-full w-full">
              <path d="M8 20 C6 10 20 4 32 4.5 C46 5 56 10 54 19 C52 28 38 31 26 30 C14 29 6 25 9 15 C11 10 16 7 22 6" fill="none" stroke="#C9A24B" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
            <span className="relative">New</span>
          </div>
        ) : null}
      </div>
      <Link href={url} className="mt-1 text-[15px] font-medium leading-[1.3] text-ink no-underline hover:text-link">
        {card.title}
      </Link>
      <div className="text-[13px] text-muted">
        {card.artistHref ? (
          <>
            by <Link href={card.artistHref}>{card.artistName}</Link>
          </>
        ) : (
          <>Hand-drawn by {card.artistName}</>
        )}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-lg font-semibold">{formatPrice(card.sizes[0].priceCents)}</span>
        <span className="inline-flex items-center gap-1 rounded-full border border-line bg-white px-[9px] py-[3px] text-xs text-ink">
          <PenIcon />
          Poem inside
        </span>
      </div>
      {!compact ? (
        <button
          type="button"
          className="mt-1 h-10 rounded-brand border border-gold-dark bg-gold font-sans text-sm font-semibold text-ink"
        >
          Add to cart
        </button>
      ) : null}
    </div>
  );
}
