"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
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

/** Mobile quick filters, in CategoryMobile board order (no "Mail to them": delivery is in the sheet) */
const MOBILE_CHIPS = ["Poem inside", "For your partner", "Anniversary", "Funny", "Under $7"];

const TONE_ORDER = ["romantic", "funny", "faith", "heartfelt"];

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
  const [sheetOpen, setSheetOpen] = useState(false);

  const facets = useMemo(
    () => ({
      occasions: facet(cards, (c) => c.occasions, labels.occasions, 5),
      recipients: facet(cards, (c) => c.recipients, labels.recipients, 5, ["anyone"]),
      // Tone keeps a fixed order (Category / FiltersMobile boards), not count order
      tones: TONE_ORDER.map((key) => ({ key, label: labels.tones[key] ?? key, n: cards.filter((c) => c.tones.includes(key)).length })).filter((t) => t.n > 0),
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

  // Shown on the mobile Filters button: one per selected option (delivery not counted)
  const activeCount = occ.length + rec.length + tone.length + inside.length + (price === "any" ? 0 : 1);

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
    <main className="mx-auto box-border w-full max-w-[1440px] px-4 pb-0 pt-3 md:px-6 md:pb-12 md:pt-[18px]">
      {/* ---------------- Mobile header (CategoryMobile board) ---------------- */}
      <div className="md:hidden">
        <nav aria-label="Breadcrumb" className="text-[13px] text-muted">
          {crumbs.filter((c) => c.label !== "Cards" || !c.href).map((c, i) => (
            <span key={i}>
              {i > 0 ? " › " : ""}
              {c.href ? <Link href={c.href}>{c.label}</Link> : <span className="text-ink">{c.label}</span>}
            </span>
          ))}
        </nav>
        <h1 className="relative mb-0 mt-2 inline-block font-serif text-[32px] font-semibold leading-[1.1]">
          {title}
          <Underline className="absolute -bottom-1.5 left-0 h-2 w-full" />
        </h1>
        <div className="mt-2.5 text-[14px] text-muted">
          {results.length} {results.length === 1 ? "result" : "results"}
        </div>
        <div className="mt-3.5 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => setSheetOpen(true)}
            className="flex h-[46px] items-center justify-center gap-2 rounded-brand border border-charcoal bg-white font-sans text-[15px] font-semibold text-ink"
          >
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1F1E22" strokeWidth="2" strokeLinecap="round">
              <path d="M4 7 H20 M7 12 H17 M10 17 H14" />
            </svg>
            Filters{activeCount ? ` (${activeCount})` : ""}
          </button>
          <div>
            <label htmlFor="cm-sort" className="sr-only">
              Sort by
            </label>
            <select
              id="cm-sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="h-[46px] w-full rounded-brand border border-field bg-white px-2.5 font-sans text-[15px] text-ink"
            >
              {SORTS.map((s, i) => (
                <option key={s.key} value={s.key}>
                  {i === 0 ? `Sort: ${s.label}` : s.label}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 pt-3.5" role="group" aria-label="Quick filters">
          {MOBILE_CHIPS.map((label) => {
            const on = !!chips[label];
            return (
              <button
                key={label}
                type="button"
                onClick={() => toggleChip(label)}
                aria-pressed={on}
                className={`h-10 flex-none rounded-full border px-4 font-sans text-[14px] font-medium ${
                  on ? "border-charcoal bg-charcoal text-ivory" : "border-line-strong bg-white text-ink"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* ---------------- Desktop header (Category board) ---------------- */}
      <div className="hidden md:block">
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
      </div>

      <div className="mt-4 flex flex-wrap items-start gap-8 md:mt-[22px]">
        <aside aria-label="Filters" className="hidden min-w-[220px] flex-[0_1_250px] flex-col gap-[22px] text-sm md:flex">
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
            <div className="grid grid-cols-2 gap-x-3.5 gap-y-6 md:grid-cols-[repeat(auto-fill,minmax(220px,1fr))] md:gap-x-6 md:gap-y-8">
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

          <nav aria-label="Pagination" className="mt-2 flex items-center justify-center gap-2 text-[15px] md:hidden">
            <PageBtn label="‹" aria="Previous page" disabled={current === 1} onClick={() => setPage(current - 1)} />
            <span className="px-2.5">
              Page <strong className="font-semibold">{current}</strong> of {pages}
            </span>
            <PageBtn label="›" aria="Next page" disabled={current === pages} onClick={() => setPage(current + 1)} />
          </nav>
          <nav aria-label="Pagination" className="mt-11 hidden items-center justify-center gap-1.5 text-sm md:flex">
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

      {sheetOpen ? (
        <FiltersSheet
          count={results.length}
          onClose={() => setSheetOpen(false)}
          onClear={reset}
          delivery={delivery}
          onDelivery={pickDelivery}
          groups={[
            { title: "Occasion", items: facets.occasions.slice(0, 4), list: occ, set: setOcc },
            { title: "Tone", items: facets.tones, list: tone, set: setTone },
          ]}
          price={{ value: price, options: facets.price, set: (id) => { setPrice(id); setPage(1); } }}
          inside={{ items: facets.inside.filter((f) => f.n > 0), list: inside, set: setInside }}
          toggle={toggle}
        />
      ) : null}
    </main>
  );
}

type GroupProps = { items: Facet[]; list: string[]; set: (v: string[]) => void };

/** Mobile filters bottom sheet (FiltersMobile board) */
function FiltersSheet({
  count,
  onClose,
  onClear,
  delivery,
  onDelivery,
  groups,
  price,
  inside,
  toggle,
}: {
  count: number;
  onClose: () => void;
  onClear: () => void;
  delivery: "ship" | "mail";
  onDelivery: (d: "ship" | "mail") => void;
  groups: (GroupProps & { title: string })[];
  price: { value: PriceId; options: { id: PriceId; label: string; n?: number }[]; set: (id: PriceId) => void };
  inside: GroupProps;
  toggle: (list: string[], set: (v: string[]) => void, v: string) => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const optionRow = "flex min-h-11 cursor-pointer items-center gap-3 text-[15px]";
  const fieldset = "m-0 border-0 border-t border-solid border-t-line px-0 pb-0 pt-4";
  const legend = "mb-1 p-0 text-[15px] font-semibold";
  const box = "!h-5 !w-5";

  return (
    <div className="fixed inset-0 z-50 font-sans leading-[normal] text-ink md:hidden">
      <div aria-hidden="true" onClick={onClose} className="absolute inset-0 bg-[rgba(31,30,34,0.55)]" />
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="fl-h"
        className="absolute inset-x-0 bottom-0 top-14 flex flex-col rounded-t-[14px] bg-white shadow-[0_-10px_30px_rgba(0,0,0,0.2)]"
      >
        <div className="flex items-center justify-between border-b border-line py-2 pl-[18px] pr-2">
          <h2 id="fl-h" className="m-0 font-serif text-[26px] font-semibold">
            Filters
          </h2>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={onClear}
              className="h-11 border-0 bg-transparent px-2.5 font-sans text-[14px] font-semibold text-link underline"
            >
              Clear all
            </button>
            <button type="button" aria-label="Close filters" onClick={onClose} className="grid h-11 w-11 place-items-center border-0 bg-transparent p-0">
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1F1E22" strokeWidth="2" strokeLinecap="round">
                <path d="M6 6 L18 18 M18 6 L6 18" />
              </svg>
            </button>
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-5 overflow-y-auto overflow-x-hidden px-[18px] pb-5 pt-4">
          <fieldset className="m-0 border-0 p-0">
            <legend className="mb-2.5 p-0 text-[15px] font-semibold">Delivery</legend>
            <div className="grid grid-cols-2 gap-2.5">
              {(
                [
                  ["ship", "Ship to me", "With envelope and gold seal"],
                  ["mail", "Mail to them", "We address and mail it"],
                ] as const
              ).map(([id, t, sub]) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={delivery === id}
                  onClick={() => onDelivery(id)}
                  className="flex flex-col items-start gap-0.5 rounded-brand bg-white p-3 text-left font-sans text-ink"
                  style={{ border: delivery === id ? "2px solid #2B2A2E" : "1px solid #E8E1D3" }}
                >
                  <span className="text-[14px] font-semibold">{t}</span>
                  <span className="text-[12px] leading-[1.35] text-muted">{sub}</span>
                </button>
              ))}
            </div>
          </fieldset>

          {groups.map((g) =>
            g.items.length ? (
              <fieldset key={g.title} className={fieldset}>
                <legend className={legend}>{g.title}</legend>
                {g.items.map((o) => (
                  <label key={o.key} className={optionRow}>
                    <input type="checkbox" className={box} checked={g.list.includes(o.key)} onChange={() => toggle(g.list, g.set, o.key)} />
                    <span className="flex-1">{o.label}</span>
                    <span className="text-[13px] text-muted">{o.n}</span>
                  </label>
                ))}
              </fieldset>
            ) : null,
          )}

          <fieldset className={fieldset}>
            <legend className={legend}>Price</legend>
            {price.options.map((p) => (
              <label key={p.id} className={optionRow}>
                <input type="radio" name="m-price" className={box} checked={price.value === p.id} onChange={() => price.set(p.id)} />
                <span className="flex-1">{p.label}</span>
                <span className="text-[13px] text-muted">{p.n ?? ""}</span>
              </label>
            ))}
          </fieldset>

          {inside.items.length ? (
            <fieldset className={fieldset}>
              <legend className={legend}>Inside</legend>
              {inside.items.map((o) => (
                <label key={o.key} className={optionRow}>
                  <input type="checkbox" className={box} checked={inside.list.includes(o.key)} onChange={() => toggle(inside.list, inside.set, o.key)} />
                  <span className="flex-1">{o.label}</span>
                  <span className="text-[13px] text-muted">{o.n}</span>
                </label>
              ))}
            </fieldset>
          ) : null}
        </div>

        <div className="border-t border-line px-4 pb-4 pt-3 shadow-[0_-6px_18px_rgba(43,42,46,0.06)]">
          <button
            type="button"
            onClick={onClose}
            className="grid h-[52px] w-full place-items-center rounded-brand border border-gold-dark bg-gold font-sans text-[16px] font-semibold text-ink"
          >
            Show {count} {count === 1 ? "card" : "cards"}
          </button>
        </div>
      </section>
    </div>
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
