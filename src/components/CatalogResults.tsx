"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ProductTile, type TileCard } from "./ProductTile";
import { Underline } from "./icons";

/**
 * Category / search results with working filters, chips, sort and pagination
 * (design/screens/Category.dc.html). Runs on the mock data in the browser; Phase 2
 * keeps the same UI over Supabase.
 */

export type FilterCard = TileCard & {
  occasions: string[];
  recipients: string[];
  tones: string[];
  inside: "poem" | "blank";
  priceCents: number;
  rank: number;
  added: number;
  real: boolean;
};

type Sort = "featured" | "best" | "new" | "price-asc" | "price-desc";
const SORTS: { key: Sort; label: string }[] = [
  { key: "featured", label: "Featured" },
  { key: "best", label: "Best selling" },
  { key: "new", label: "Newest" },
  { key: "price-asc", label: "Price: low to high" },
  { key: "price-desc", label: "Price: high to low" },
];

const PRICE = [
  { id: "any", label: "Any price", test: () => true },
  { id: "u6", label: "Under $6", test: (c: FilterCard) => c.priceCents < 600 },
  { id: "6to8", label: "$6 to $8", test: (c: FilterCard) => c.priceCents >= 600 && c.priceCents < 800 },
  { id: "8to10", label: "$8 to $10", test: (c: FilterCard) => c.priceCents >= 800 && c.priceCents <= 1000 },
] as const;
type PriceId = (typeof PRICE)[number]["id"];

const PARTNER = ["partner", "wife", "husband", "girlfriend", "boyfriend"];

const CHIPS: { label: string; test?: (c: FilterCard) => boolean }[] = [
  { label: "For your partner", test: (c) => c.recipients.some((r) => PARTNER.includes(r)) },
  { label: "Anniversary", test: (c) => c.occasions.includes("anniversary") },
  { label: "Poem inside", test: (c) => c.inside === "poem" },
  { label: "Funny", test: (c) => c.tones.includes("funny") },
  { label: "Under $7", test: (c) => c.priceCents < 700 },
  { label: "Mail to them" },
];

const PER_PAGE = 24;

type Facet = { key: string; label: string; n: number };

function facet(cards: FilterCard[], pick: (c: FilterCard) => string[], labels: Record<string, string>, max: number, skip: string[] = []): Facet[] {
  const counts = new Map<string, number>();
  for (const c of cards) for (const v of pick(c)) if (!skip.includes(v)) counts.set(v, (counts.get(v) ?? 0) + 1);
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, max)
    .map(([key, n]) => ({ key, label: labels[key] ?? key, n }));
}

export function CatalogResults({
  title,
  crumbs,
  cards,
  labels,
  defaultSort = "featured",
}: {
  title: string;
  crumbs: { label: string; href?: string }[];
  cards: FilterCard[];
  labels: { occasions: Record<string, string>; recipients: Record<string, string>; tones: Record<string, string> };
  defaultSort?: Sort;
}) {
  const [sort, setSort] = useState<Sort>(defaultSort);
  const [chips, setChips] = useState<Record<string, boolean>>({});
  const [delivery, setDelivery] = useState<"ship" | "mail">("ship");
  const [occ, setOcc] = useState<string[]>([]);
  const [rec, setRec] = useState<string[]>([]);
  const [tone, setTone] = useState<string[]>([]);
  const [price, setPrice] = useState<PriceId>("any");
  const [inside, setInside] = useState<string[]>([]);
  const [page, setPage] = useState(1);

  const facets = useMemo(
    () => ({
      occasions: facet(cards, (c) => c.occasions, labels.occasions, 6),
      recipients: facet(cards, (c) => c.recipients, labels.recipients, 5, ["anyone"]),
      tones: facet(cards, (c) => c.tones, labels.tones, 4),
      inside: [
        { key: "poem", label: "Poem", n: cards.filter((c) => c.inside === "poem").length },
        { key: "blank", label: "Blank", n: cards.filter((c) => c.inside === "blank").length },
      ],
      price: PRICE.map((p) => ({ ...p, n: p.id === "any" ? undefined : cards.filter(p.test).length })),
    }),
    [cards, labels],
  );

  const results = useMemo(() => {
    const p = PRICE.find((x) => x.id === price)!;
    const out = cards.filter(
      (c) =>
        CHIPS.every((ch) => !chips[ch.label] || !ch.test || ch.test(c)) &&
        (!occ.length || occ.some((o) => c.occasions.includes(o))) &&
        (!rec.length || rec.some((r) => c.recipients.includes(r))) &&
        (!tone.length || tone.some((t) => c.tones.includes(t))) &&
        (!inside.length || inside.includes(c.inside)) &&
        p.test(c),
    );
    const by = {
      featured: (a: FilterCard, b: FilterCard) => Number(b.real) - Number(a.real) || a.rank - b.rank,
      best: (a: FilterCard, b: FilterCard) => a.rank - b.rank,
      new: (a: FilterCard, b: FilterCard) => Number(!!b.isNew) - Number(!!a.isNew) || b.added - a.added || a.rank - b.rank,
      "price-asc": (a: FilterCard, b: FilterCard) => a.priceCents - b.priceCents || a.rank - b.rank,
      "price-desc": (a: FilterCard, b: FilterCard) => b.priceCents - a.priceCents || a.rank - b.rank,
    }[sort];
    return out.sort(by);
  }, [cards, chips, occ, rec, tone, inside, price, sort]);

  const pages = Math.max(1, Math.ceil(results.length / PER_PAGE));
  const current = Math.min(page, pages);
  const shown = results.slice((current - 1) * PER_PAGE, current * PER_PAGE);

  const reset = () => {
    setChips({});
    setOcc([]);
    setRec([]);
    setTone([]);
    setInside([]);
    setPrice("any");
    setDelivery("ship");
    setPage(1);
  };
  const toggle = (list: string[], set: (v: string[]) => void, v: string) => {
    set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);
    setPage(1);
  };
  const toggleChip = (label: string) => {
    const on = !chips[label];
    setChips({ ...chips, [label]: on });
    if (label === "Mail to them") setDelivery(on ? "mail" : "ship");
    setPage(1);
  };
  const pickDelivery = (d: "ship" | "mail") => {
    setDelivery(d);
    setChips({ ...chips, "Mail to them": d === "mail" });
  };

  const checkGroup = (legend: string, items: Facet[], list: string[], set: (v: string[]) => void) =>
    items.length ? (
      <fieldset className="m-0 flex flex-col gap-0.5 border-0 border-t border-solid border-t-line px-0 pb-0 pt-[18px]">
        <legend className="float-left mb-2 w-full p-0 text-[15px] font-semibold">{legend}</legend>
        {items.map((o) => (
          <label key={o.key} className="flex min-h-[34px] cursor-pointer items-center gap-2.5">
            <input type="checkbox" checked={list.includes(o.key)} onChange={() => toggle(list, set, o.key)} />
            <span className="flex-1">{o.label}</span>
            <span className="text-xs text-muted">{o.n}</span>
          </label>
        ))}
      </fieldset>
    ) : null;

  return (
    <main className="mx-auto box-border w-full max-w-[1440px] px-4 pb-12 pt-[18px] md:px-6">
      <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-[13px] text-muted">
        {crumbs.map((c, i) => (
          <span key={i} className="contents">
            {i > 0 ? <span aria-hidden="true">›</span> : null}
            {c.href ? <Link href={c.href}>{c.label}</Link> : <span className="text-ink">{c.label}</span>}
          </span>
        ))}
      </nav>
      <div className="mt-2.5 flex flex-wrap items-end justify-between gap-3">
        <h1 className="relative m-0 font-serif text-[32px] font-semibold leading-[1.05] md:text-[40px]">
          {title}{" "}
          <span className="font-sans text-[15px] font-normal text-muted">
            {results.length} {results.length === 1 ? "result" : "results"}
          </span>
          <Underline className="absolute -bottom-[7px] left-0 h-[9px] w-[190px]" />
        </h1>
        <div className="flex items-center gap-2 text-sm">
          <label htmlFor="sort">Sort by</label>
          <select
            id="sort"
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
            className="h-10 rounded-brand border border-line-strong bg-white px-3 font-sans text-sm text-ink"
          >
            {SORTS.map((s) => (
              <option key={s.key} value={s.key}>
                {s.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-[22px] flex flex-wrap gap-2" role="group" aria-label="Quick filters">
        {CHIPS.map((c) => {
          const on = !!chips[c.label];
          return (
            <button
              key={c.label}
              type="button"
              onClick={() => toggleChip(c.label)}
              aria-pressed={on}
              className={`h-[38px] rounded-full border px-4 font-sans text-sm font-medium ${
                on ? "border-charcoal bg-charcoal text-ivory" : "border-line-strong bg-white text-ink"
              }`}
            >
              {c.label}
            </button>
          );
        })}
      </div>

      <div className="mt-[22px] flex flex-wrap items-start gap-8">
        <aside aria-label="Filters" className="flex min-w-[220px] flex-[0_1_250px] flex-col gap-[22px] text-sm max-md:flex-auto">
          <fieldset className="m-0 flex flex-col gap-2 border-0 p-0">
            <legend className="mb-2 p-0 text-[15px] font-semibold">Delivery</legend>
            {(
              [
                ["ship", "Ship to me", "Sent to you with an envelope and gold seal"],
                ["mail", "Mail to them", "We address, stamp and mail it for you"],
              ] as const
            ).map(([id, t, sub]) => (
              <label
                key={id}
                className="flex cursor-pointer items-start gap-3 rounded-brand bg-white p-3"
                style={{ border: delivery === id ? "2px solid #2B2A2E" : "1px solid #E8E1D3" }}
              >
                <input type="radio" name="delivery" checked={delivery === id} onChange={() => pickDelivery(id)} className="mt-0.5" />
                <span className="flex flex-col gap-0.5">
                  <span className="font-semibold">{t}</span>
                  <span className="text-[13px] leading-[1.35] text-muted">{sub}</span>
                </span>
              </label>
            ))}
          </fieldset>
          {checkGroup("Occasion", facets.occasions, occ, setOcc)}
          {checkGroup("Recipient", facets.recipients, rec, setRec)}
          {checkGroup("Tone", facets.tones, tone, setTone)}
          <fieldset className="m-0 flex flex-col gap-0.5 border-0 border-t border-solid border-t-line px-0 pb-0 pt-[18px]">
            <legend className="float-left mb-2 w-full p-0 text-[15px] font-semibold">Price</legend>
            {facets.price.map((p) => (
              <label key={p.id} className="flex min-h-[34px] cursor-pointer items-center gap-2.5">
                <input
                  type="radio"
                  name="price"
                  checked={price === p.id}
                  onChange={() => {
                    setPrice(p.id);
                    setPage(1);
                  }}
                />
                <span className="flex-1">{p.label}</span>
                <span className="text-xs text-muted">{p.n ?? ""}</span>
              </label>
            ))}
          </fieldset>
          {checkGroup("Inside", facets.inside.filter((f) => f.n > 0), inside, setInside)}
          <button type="button" onClick={reset} className="h-10 rounded-brand border border-line-strong bg-white font-sans text-sm text-ink">
            Clear all filters
          </button>
        </aside>

        <section aria-label="Results" className="min-w-0 flex-[999_1_560px]">
          {shown.length ? (
            <div className="grid gap-x-6 gap-y-8" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(min(220px, 40vw), 1fr))" }}>
              {shown.map((c) => (
                <ProductTile key={c.slug} card={c} />
              ))}
            </div>
          ) : (
            <div className="rough-border rounded-brand bg-white px-6 py-12 text-center">
              <p className="m-0 font-serif text-2xl font-semibold">No cards match those filters</p>
              <p className="mb-4 mt-2 text-sm text-muted">Try removing a filter, or clear them all.</p>
              <button type="button" onClick={reset} className="h-10 rounded-brand border border-charcoal bg-white px-5 font-sans text-sm font-semibold text-ink">
                Clear all filters
              </button>
            </div>
          )}

          <nav aria-label="Pagination" className="mt-11 flex items-center justify-center gap-1.5 text-sm">
            <PageBtn label="‹" aria="Previous page" disabled={current === 1} onClick={() => setPage(current - 1)} />
            {Array.from({ length: pages }, (_, i) => i + 1).map((n) =>
              n === current ? (
                <span key={n} aria-current="page" className="grid h-11 min-w-11 place-items-center rounded-brand border-2 border-charcoal bg-white font-semibold">
                  {n}
                </span>
              ) : (
                <PageBtn key={n} label={String(n)} onClick={() => setPage(n)} />
              ),
            )}
            <PageBtn label="›" aria="Next page" disabled={current === pages} onClick={() => setPage(current + 1)} />
          </nav>
        </section>
      </div>
    </main>
  );
}

function PageBtn({ label, aria, disabled, onClick }: { label: string; aria?: string; disabled?: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={aria}
      disabled={disabled}
      onClick={onClick}
      className="grid h-11 min-w-11 place-items-center rounded-brand border border-line bg-white font-sans text-sm text-ink disabled:text-muted"
    >
      {label}
    </button>
  );
}
