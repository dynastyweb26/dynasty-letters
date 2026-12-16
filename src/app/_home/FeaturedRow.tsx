"use client";

import { useRef } from "react";

/**
 * Featured promo row with prev / next buttons (Main.dc.html). At 1440 all four tiles
 * fit, like the design; on narrower screens the row scrolls one tile at a time.
 */
export function FeaturedRow({ children }: { children: React.ReactNode }) {
  const row = useRef<HTMLDivElement>(null);
  const scroll = (dir: -1 | 1) => {
    const el = row.current;
    if (!el) return;
    const tile = el.firstElementChild as HTMLElement | null;
    el.scrollBy({ left: dir * ((tile?.offsetWidth ?? 300) + 16), behavior: "smooth" });
  };
  const btn =
    "absolute top-[300px] grid h-20 w-11 place-items-center rounded-md border border-line bg-white p-0 shadow-[0_2px_8px_rgba(43,42,46,0.12)]";
  return (
    <>
      <div ref={row} className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto">
        {children}
      </div>
      <button type="button" aria-label="Previous featured" onClick={() => scroll(-1)} className={`${btn} left-2`}>
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1F1E22" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 5 L8 12 L15 19" />
        </svg>
      </button>
      <button type="button" aria-label="Next featured" onClick={() => scroll(1)} className={`${btn} right-2`}>
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1F1E22" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 5 L16 12 L9 19" />
        </svg>
      </button>
    </>
  );
}
