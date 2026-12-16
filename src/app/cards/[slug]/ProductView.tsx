"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CardStage, type StageCard } from "@/components/CardStage";
import { GoldScribbleRing, HeartIcon, LockIcon, PenIcon, Underline } from "@/components/icons";
import { ProductTile, type TileCard } from "@/components/ProductTile";
import { pushRecent } from "@/lib/recent";
import type { CardSize, SizeId } from "@/lib/mock";

/**
 * Interactive part of the product page (design/screens/Product.dc.html and
 * ProductMobile.dc.html). Holds the poem, To / From, delivery, size and quantity so the
 * card stage shows exactly what will print. Buy buttons are visual only until Phase 3.
 */

export type ProductData = {
  slug: string;
  title: string;
  kind: string;
  description: string;
  poem: string[];
  sizes: CardSize[];
  tags: { label: string; href: string }[];
  crumbs: { label: string; href: string }[];
  /** href is null while artists are hidden (studio credit, no link) */
  artist: { name: string; href: string | null };
  stage: StageCard;
  promo: { arrivesBy: string; cutoffNote: string };
};

const MAX_LINES = 8;

const DETAILS: [string, string][] = [
  ["Size", "5 × 7 in, folded"],
  ["Paper", "Heavyweight cream cardstock, gold foil cover"],
  ["Envelope", "Ivory, or charcoal at checkout"],
  ["Seal", "Gold seal sticker included"],
  ["Inside", "Printed poem, editable before you order"],
];

const DETAILS_MOBILE: [string, string][] = [
  ["Size", "5 × 7 in, folded"],
  ["Paper", "Heavyweight cream cardstock"],
  ["Envelope", "Ivory, or charcoal"],
  ["Seal", "Gold seal sticker included"],
];

function money(cents: number) {
  const [whole, c] = (cents / 100).toFixed(2).split(".");
  return { whole, cents: c };
}

export function ProductView({ data, mobilePairs }: { data: ProductData; mobilePairs: TileCard[] }) {
  const [poemMode, setPoemMode] = useState<"keep" | "edit">("keep");
  const [draft, setDraft] = useState(data.poem.join("\n"));
  const [to, setTo] = useState("");
  const [from, setFrom] = useState("");
  const [deliv, setDeliv] = useState<"ship" | "mail">("ship");
  const [sizeId, setSizeId] = useState<SizeId>("std");
  const [qty, setQty] = useState(1);
  const [gift, setGift] = useState(false);

  useEffect(() => pushRecent(data.slug), [data.slug]);

  const size = data.sizes.find((s) => s.id === sizeId) ?? data.sizes[0];
  const price = money(size.priceCents);
  const lines = poemMode === "edit" ? draft.split("\n") : data.poem;

  const onDraft = (v: string) => setDraft(v.split("\n").slice(0, MAX_LINES).join("\n"));

  const delivNote =
    deliv === "ship" ? "Comes to you with an ivory envelope and gold seal." : "We address, stamp and mail it. Add their address at checkout.";

  const delivery = (big: boolean) => (
    <div className="grid grid-cols-2 overflow-hidden rounded-brand border border-field">
      {(
        [
          ["ship", "Ship to me"],
          ["mail", "Mail it to them"],
        ] as const
      ).map(([id, label]) => (
        <button
          key={id}
          type="button"
          aria-pressed={deliv === id}
          onClick={() => setDeliv(id)}
          className={`border-0 font-sans font-semibold ${big ? "h-12 text-sm" : "h-11 text-[13px]"} ${
            deliv === id ? "bg-charcoal text-ivory" : "bg-white text-ink"
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );

  const poemButtons = (mobile: boolean) => (
    <>
      <button
        type="button"
        onClick={() => setPoemMode("keep")}
        aria-pressed={poemMode === "keep"}
        className={`inline-flex h-11 items-center gap-2 rounded-brand bg-white px-4 font-sans text-sm font-semibold text-ink ${
          mobile ? "h-[46px] justify-center" : ""
        }`}
        style={{ border: poemMode === "keep" ? "2px solid #2B2A2E" : "1px solid #CFC5B2" }}
      >
        {!mobile ? (
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1F1E22" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12.5 L10 17 L19 7" />
          </svg>
        ) : null}
        {mobile ? "Keep original" : "Keep original poem"}
      </button>
      <span className="relative inline-block">
        <button
          type="button"
          onClick={() => setPoemMode("edit")}
          aria-pressed={poemMode === "edit"}
          className={`inline-flex items-center gap-2 rounded-brand bg-white px-4 font-sans text-sm font-semibold text-ink ${
            mobile ? "h-[46px] w-full justify-center" : "h-11"
          }`}
          style={{ border: poemMode === "edit" ? "2px solid #2B2A2E" : "1px solid #CFC5B2" }}
        >
          {!mobile ? <PenIcon size={16} strokeWidth={1.9} /> : null}
          Edit poem
        </button>
        <GoldScribbleRing
          className="absolute"
          style={mobile ? { left: -8, top: -11, width: "calc(100% + 16px)", height: 68 } : { left: -16, top: -13, width: "calc(100% + 32px)", height: 70 }}
        />
      </span>
    </>
  );

  const poemText = (size: number) =>
    poemMode === "keep" ? (
      <div className="font-serif italic leading-[1.55]" style={{ fontSize: size }}>
        {data.poem.map((l, i) => (
          <div key={i}>{l}</div>
        ))}
      </div>
    ) : (
      <div>
        <label htmlFor={`poem-edit-${size}`} className="mb-1.5 block text-[13px] font-semibold">
          Your version of the poem
        </label>
        <textarea
          id={`poem-edit-${size}`}
          rows={6}
          value={draft}
          onChange={(e) => onDraft(e.target.value)}
          className="box-border w-full resize-y rounded-brand border border-field px-3.5 py-3 font-serif text-[19px] italic leading-normal text-ink"
        />
        <div className="mt-1.5 text-xs text-muted">Up to 8 lines. We print exactly what you write.</div>
      </div>
    );

  const toFrom = (mobile: boolean) => (
    <div className={mobile ? "mt-4 flex flex-col gap-3" : "mt-[18px] grid grid-cols-2 gap-3.5"}>
      {(
        [
          ["to", "To", to, setTo],
          ["from", "From", from, setFrom],
        ] as const
      ).map(([id, label, value, set]) => (
        <div key={id}>
          <label htmlFor={`${mobile ? "m-" : ""}${id}`} className="mb-1.5 block text-[13px] font-semibold">
            {label}
          </label>
          <input
            id={`${mobile ? "m-" : ""}${id}`}
            type="text"
            value={value}
            maxLength={40}
            placeholder={id === "to" ? "Jordan" : "Love always, Sam"}
            onChange={(e) => set(e.target.value)}
            className={`box-border w-full rounded-brand border border-field bg-white px-3.5 font-hand text-2xl text-ink placeholder:text-[#B8AF9F] ${
              mobile ? "h-12" : "h-[46px]"
            }`}
          />
        </div>
      ))}
    </div>
  );

  const sizesPicker = (mobile: boolean) => (
    <div className="grid grid-cols-2 gap-2.5">
      {data.sizes.map((z) => {
        const on = z.id === sizeId;
        return (
          <label
            key={z.id}
            className={`relative flex cursor-pointer flex-col gap-0.5 rounded-brand ${mobile ? "px-3 pb-3 pt-3.5 text-sm" : "px-2.5 pb-2.5 pt-3.5 text-[13px]"}`}
            style={{ border: on ? "2px solid #2B2A2E" : "1px solid #CFC5B2", background: on && !mobile ? "#FBF8F1" : "#FFFFFF" }}
          >
            <input type="radio" name={`size${mobile ? "-m" : ""}`} checked={on} onChange={() => setSizeId(z.id)} className="sr-only" />
            {z.favorite ? (
              <span className="absolute -top-2.5 left-2 rounded-full bg-charcoal px-2 py-0.5 text-[11px] font-semibold text-ivory">Favorite</span>
            ) : null}
            <span className="font-semibold">{z.name}</span>
            <span className={`text-muted ${mobile ? "text-[13px]" : ""}`}>{z.dim}</span>
            <span className={`mt-0.5 font-semibold ${mobile ? "text-base" : "text-[15px]"}`}>${(z.priceCents / 100).toFixed(2)}</span>
          </label>
        );
      })}
    </div>
  );

  const giftBox = (mobile: boolean) => (
    <label className={`flex cursor-pointer items-start ${mobile ? "mt-[18px] min-h-11 gap-3 text-[15px]" : "gap-2.5 text-sm"}`}>
      <input type="checkbox" checked={gift} onChange={() => setGift(!gift)} className="mt-px" />
      <span>
        <span className="font-semibold">This is a gift</span>
        <br />
        <span className="text-[13px] text-muted">Hide price, add a note</span>
      </span>
    </label>
  );

  return (
    <>
      {/* ------------------------------------------------------------ Desktop */}
      <div className="hidden md:block">
        <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-[13px] text-muted">
          {data.crumbs.map((c) => (
            <span key={c.href} className="contents">
              <Link href={c.href}>{c.label}</Link>
              <span aria-hidden="true">›</span>
            </span>
          ))}
          <span className="text-ink">{data.title}</span>
        </nav>

        <div className="mt-4 flex flex-wrap items-start gap-8">
          <div className="min-w-0 max-w-[580px] flex-[1_1_500px]">
            <CardStage card={data.stage} artistName={data.artist.name} lines={lines} to={to} from={from} />
          </div>

          <div className="flex min-w-0 flex-[1.2_1_400px] flex-col gap-3.5">
            <div>
              <h1 className="m-0 font-serif text-[40px] font-semibold leading-[1.08]">{data.title}</h1>
              <div className="mt-1.5 text-sm text-muted">
                {data.kind} · Hand-drawn by <Credit artist={data.artist} />
              </div>
            </div>
            <div className="h-px bg-line" />
            <div className="flex items-start gap-0.5 leading-none">
              <span className="mt-1 text-[15px]">$</span>
              <span className="text-[34px] font-medium">{price.whole}</span>
              <span className="mt-1 text-[15px]">{price.cents}</span>
            </div>
            <p className="m-0 text-[15px] leading-[1.6] text-ink">{data.description}</p>
            <div className="flex flex-wrap gap-2">
              {data.tags.map((t) => (
                <Link key={t.label} href={t.href} className="rounded-full border border-line bg-white px-3 py-1.5 text-[13px] text-ink no-underline">
                  {t.label}
                </Link>
              ))}
            </div>

            <section aria-labelledby="poem-h" className="relative mt-1 rounded-brand border border-line bg-white px-[22px] pb-[22px] pt-5">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h2 id="poem-h" className="m-0 font-serif text-2xl font-semibold">
                  The poem inside
                </h2>
                <span className="text-[13px] text-muted">Original poem · {data.poem.length} lines</span>
              </div>
              <div className={poemMode === "keep" ? "mb-4 mt-3 pl-3.5" : "mb-4 mt-3"}>{poemText(20)}</div>
              <div className="relative flex flex-wrap gap-2.5">
                {poemButtons(false)}
                <span aria-hidden="true" className="ml-2.5 inline-flex items-center gap-1 font-hand text-[21px] text-charcoal">
                  <svg width="44" height="24" viewBox="0 0 44 24">
                    <path d="M42 16 C30 20 18 18 6 10" fill="none" stroke="#2B2A2E" strokeWidth="1.4" strokeLinecap="round" />
                    <path d="M13 7 L5 9.5 L9 17" fill="none" stroke="#2B2A2E" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  make it yours
                </span>
              </div>
              {toFrom(false)}
              <div className="mt-2 text-xs text-muted">Handwritten-style lettering. Leave blank to sign it yourself.</div>
            </section>

            <section aria-labelledby="det-h">
              <h2 id="det-h" className="mb-2 mt-1.5 font-serif text-[22px] font-semibold">
                Details
              </h2>
              <dl className="m-0 grid grid-cols-[150px_1fr] gap-x-4 gap-y-2 text-sm">
                {DETAILS.map(([k, v]) => (
                  <div key={k} className="contents">
                    <dt className="text-muted">{k}</dt>
                    <dd className="m-0">{v}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>

          <aside aria-label="Buy" className="box-border flex min-w-[260px] flex-[0_1_300px] flex-col gap-3.5 rounded-brand border border-line bg-white p-5">
            <div className="flex items-start gap-0.5 leading-none">
              <span className="mt-1 text-sm">$</span>
              <span className="text-[30px] font-medium">{price.whole}</span>
              <span className="mt-1 text-sm">{price.cents}</span>
            </div>
            <div className="text-sm leading-[1.45]">
              Arrives by <strong className="font-bold">{data.promo.arrivesBy}</strong>
              <br />
              <span className="text-muted">{data.promo.cutoffNote}</span>
            </div>
            <fieldset className="m-0 border-0 p-0">
              <legend className="mb-2 p-0 text-[13px] font-semibold">Delivery</legend>
              {delivery(false)}
              <div className="mt-1.5 text-xs leading-[1.4] text-muted">{delivNote}</div>
            </fieldset>
            <fieldset className="m-0 border-0 p-0">
              <legend className="mb-2 p-0 text-[13px] font-semibold">Size: {size.name}</legend>
              {sizesPicker(false)}
            </fieldset>
            <div>
              <label htmlFor="qty" className="sr-only">
                Quantity
              </label>
              <select
                id="qty"
                value={qty}
                onChange={(e) => setQty(Number(e.target.value))}
                className="h-[42px] w-full rounded-brand border border-field bg-[#F7F4EE] px-3 font-sans text-sm text-ink"
              >
                {[1, 2, 3, 4, 5].map((n) => (
                  <option key={n} value={n}>
                    Quantity: {n}
                  </option>
                ))}
              </select>
            </div>
            <button type="button" className="grid h-[46px] place-items-center rounded-brand border border-gold-dark bg-gold text-[15px] font-semibold text-ink">
              Add to cart
            </button>
            <button type="button" className="grid h-[46px] place-items-center rounded-brand border-0 bg-charcoal text-[15px] font-semibold text-ivory">
              Buy now
            </button>
            <div className="flex items-center gap-1.5 text-[13px] text-muted">
              <LockIcon />
              Secure checkout
            </div>
            <div className="h-px bg-line" />
            {giftBox(false)}
            <button
              type="button"
              className="flex h-[42px] items-center justify-center gap-2 rounded-brand border border-field bg-white font-sans text-sm text-ink"
            >
              <HeartIcon />
              Save
            </button>
          </aside>
        </div>
      </div>

      {/* ------------------------------------------------------------ Mobile */}
      <div className="md:hidden">
        <nav aria-label="Breadcrumb" className="text-[13px] text-muted">
          {data.crumbs.slice(1).map((c, i) => (
            <span key={c.href}>
              {i > 0 ? " › " : ""}
              <Link href={c.href}>{c.label}</Link>
            </span>
          ))}
        </nav>
        <h1 className="mb-1 mt-1.5 font-serif text-[32px] font-semibold leading-[1.08]">{data.title}</h1>
        <div className="text-sm text-muted">
          Hand-drawn by <Credit artist={data.artist} />
        </div>

        <div className="mt-3.5">
          <CardStage card={data.stage} artistName={data.artist.name} lines={lines} to={to} from={from} showHint={false} single />
        </div>

        <div className="mt-[18px] flex items-start gap-0.5 leading-none">
          <span className="mt-1 text-[15px]">$</span>
          <span className="text-[34px] font-medium">{price.whole}</span>
          <span className="mt-1 text-[15px]">{price.cents}</span>
        </div>
        <div className="mt-2 text-[15px] leading-[1.45]">
          Arrives by <strong className="font-bold">{data.promo.arrivesBy}</strong>
          <br />
          <span className="text-[13px] text-muted">{data.promo.cutoffNote}</span>
        </div>

        <fieldset className="m-0 mt-4 border-0 p-0">
          <legend className="mb-2 p-0 text-sm font-semibold">Delivery</legend>
          {delivery(true)}
        </fieldset>
        <fieldset className="m-0 mt-4 border-0 p-0">
          <legend className="mb-2.5 p-0 text-sm font-semibold">Size: {size.name}</legend>
          {sizesPicker(true)}
        </fieldset>

        <section aria-labelledby="mp-poem" className="mt-5 rounded-brand border border-line bg-white px-4 py-[18px]">
          <h2 id="mp-poem" className="m-0 font-serif text-[23px] font-semibold">
            The poem inside
          </h2>
          <div className="mb-3.5 mt-2.5">{poemText(19)}</div>
          <div className="grid grid-cols-2 gap-2.5">{poemButtons(true)}</div>
          {toFrom(true)}
        </section>

        {giftBox(true)}

        <section aria-labelledby="mp-det" className="mt-2.5 border-t border-line pt-4">
          <h2 id="mp-det" className="mb-2 mt-0 font-serif text-[22px] font-semibold">
            Details
          </h2>
          <dl className="m-0 grid grid-cols-[96px_1fr] gap-x-3 gap-y-2 text-sm">
            {DETAILS_MOBILE.map(([k, v]) => (
              <div key={k} className="contents">
                <dt className="text-muted">{k}</dt>
                <dd className="m-0">{v}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      <section aria-labelledby="mp-pair" className="-mx-4 mt-[22px] border-y border-line bg-white pb-5 pt-4 md:hidden">
        <h2 id="mp-pair" className="relative mb-3.5 ml-4 inline-block font-serif text-[23px] font-semibold">
          Pairs well with
          <Underline className="absolute -bottom-[5px] left-0 h-[7px] w-full" />
        </h2>
        <div className="no-scrollbar flex gap-3.5 overflow-x-auto px-4">
          {mobilePairs.map((t) => (
            <div key={t.slug} className="flex-[0_0_158px]">
              <ProductTile card={t} />
            </div>
          ))}
        </div>
      </section>
      <div className="h-6 md:hidden" />
      <div className="sticky bottom-0 -mx-4 grid grid-cols-2 gap-2.5 border-t border-line bg-white px-4 pb-4 pt-3 shadow-[0_-6px_18px_rgba(43,42,46,0.08)] md:hidden">
        <button type="button" className="grid h-[50px] place-items-center rounded-brand border border-gold-dark bg-gold text-[15px] font-semibold text-ink">
          Add to cart
        </button>
        <button type="button" className="grid h-[50px] place-items-center rounded-brand border-0 bg-charcoal text-[15px] font-semibold text-ivory">
          Buy now
        </button>
      </div>
    </>
  );
}

function Credit({ artist }: { artist: ProductData["artist"] }) {
  return artist.href ? <Link href={artist.href}>{artist.name}</Link> : <>{artist.name}</>;
}
