"use client";

import { useState } from "react";
import { CardCover } from "@/components/CardCover";
import { Underline } from "@/components/icons";
import type { Motif } from "@/lib/mock";

type PairItem = {
  slug: string;
  title: string;
  note: string;
  priceCents: number;
  motif: Motif;
  word: string;
  tint: string;
  photo?: string;
};

/** "Pairs well with" bundle row (desktop, Product.dc.html). Add button is visual only until Phase 3. */
export function PairsWellWith({ items }: { items: PairItem[] }) {
  const [checked, setChecked] = useState<Record<string, boolean>>(() => Object.fromEntries(items.map((i) => [i.slug, true])));
  const chosen = items.filter((i) => checked[i.slug]);
  const total = chosen.reduce((s, i) => s + i.priceCents, 0);

  return (
    <section aria-labelledby="pair-h" className="mt-10 rounded-brand border border-line bg-white px-6 py-[22px]">
      <h2 id="pair-h" className="relative mb-[18px] mt-0 inline-block font-serif text-[27px] font-semibold">
        Pairs well with
        <Underline className="absolute -bottom-1.5 left-0 h-2 w-full" />
      </h2>
      <div className="flex flex-wrap items-center gap-5">
        {items.map((p, idx) => (
          <div key={p.slug} className="flex items-center gap-5">
            {idx > 0 ? (
              <span aria-hidden="true" className="text-[28px] text-muted">
                +
              </span>
            ) : null}
            <div className="flex w-[270px] items-center gap-3.5">
              <span className="grid h-[130px] w-[110px] flex-none place-items-center rounded-brand bg-tile">
                <span className="block w-[62px] shadow-[0_6px_12px_rgba(43,42,46,0.18)]">
                  <CardCover motif={p.motif} word={p.word} tint={p.tint} photo={p.photo} sizes="80px" />
                </span>
              </span>
              <span className="flex flex-col gap-1 text-sm">
                <label className="flex cursor-pointer items-start gap-2">
                  <input
                    type="checkbox"
                    checked={!!checked[p.slug]}
                    onChange={() => setChecked((c) => ({ ...c, [p.slug]: !c[p.slug] }))}
                    className="mt-px"
                  />
                  <span className="font-medium leading-[1.3]">{idx === 0 ? "This card" : p.title}</span>
                </label>
                <span className="pl-[26px] text-[13px] text-muted">{p.note}</span>
                <span className="pl-[26px] font-semibold">${(p.priceCents / 100).toFixed(2)}</span>
              </span>
            </div>
          </div>
        ))}
        <div className="ml-auto flex min-w-[220px] flex-col gap-2.5">
          <div className="text-[15px]">
            Total for {chosen.length}: <strong className="font-bold">${(total / 100).toFixed(2)}</strong>
          </div>
          <div className="text-[13px] text-muted">
            {chosen.length >= 3 ? "Free shipping applies at 3 cards" : "Free shipping on 3+ cards"}
          </div>
          <button
            type="button"
            disabled={!chosen.length}
            className="h-11 rounded-brand border border-gold-dark bg-gold font-sans text-sm font-semibold text-ink disabled:opacity-60"
          >
            {chosen.length === 1 ? "Add to cart" : `Add all ${chosen.length} to cart`}
          </button>
        </div>
      </div>
    </section>
  );
}
