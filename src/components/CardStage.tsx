"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { CardCover } from "./CardCover";
import { HeartIcon } from "./icons";
import { InsideCoverPanel, PoemPanel } from "./OpenCardSpread";
import type { Motif } from "@/lib/mock";

/**
 * Product card stage (design/screens/StageClosed.dc.html + StageOpen.dc.html).
 *
 * Closed: the cover on the stage with "Open the card". Open: the cover swings open on
 * its left hinge (CSS 3D, no WebGL) and shows the inside spread with the poem and
 * To / From. With autoOpen, the card opens by itself about 1 second after load.
 * Tapping the card toggles open and closed (so do the buttons and thumbnails).
 * prefers-reduced-motion: the card starts open and nothing animates.
 */

export type StageCard = {
  title: string;
  motif: Motif;
  word: string;
  tint: string;
  photo?: string;
  insideLine: string;
};

type View = "front" | "inside" | "back" | "hand";

const VIEWS: { id: View; label: string }[] = [
  { id: "front", label: "Front" },
  { id: "inside", label: "Inside" },
  { id: "back", label: "Back" },
  { id: "hand", label: "In hand" },
];

const SWING = "transform 900ms cubic-bezier(.45,.05,.2,1)";

export function CardStage({
  card,
  artistName,
  lines,
  to,
  from,
  showHint = true,
  autoOpen = true,
}: {
  card: StageCard;
  artistName: string;
  lines: string[];
  to: string;
  from: string;
  showHint?: boolean;
  autoOpen?: boolean;
}) {
  const [view, setView] = useState<View>("front");
  const [touched, setTouched] = useState(false);
  const open = view === "inside";
  const book = view === "front" || view === "inside";

  const pick = (v: View) => {
    setTouched(true);
    setView(v);
  };

  // Open by itself ~1s after load, unless the visitor already chose a view.
  // Reduced motion: open right away (transitions are off, so it just appears open).
  useEffect(() => {
    if (!autoOpen || touched) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = window.setTimeout(() => setView((v) => (v === "front" ? "inside" : v)), reduce ? 0 : 1000);
    return () => window.clearTimeout(t);
  }, [autoOpen, touched]);

  return (
    <div className="flex w-full flex-col gap-3.5 font-sans text-ink">
      <div
        className="paper-dots relative grid aspect-[1/1.1] place-items-center overflow-hidden rounded-brand bg-stage"
        style={{ backgroundImage: "radial-gradient(rgba(43,42,46,0.04) 0.6px, transparent 0.9px)" }}
      >
        {/* Front + Inside: the card as a book */}
        <div className="h-full w-full place-items-center" style={{ perspective: "1800px", display: book ? "grid" : "none" }}>
          <div
            className="relative w-[58%] cursor-pointer motion-reduce:!transition-none"
            onClick={() => pick(open ? "front" : "inside")}
            style={{
              transformStyle: "preserve-3d",
              transformOrigin: "left center",
              transform: open ? "translateX(50%) scale(0.724)" : "translateX(0) scale(1) rotate(-1deg)",
              transition: SWING,
            }}
          >
            {/* Poem page, under the cover */}
            <div
              className="absolute inset-0 motion-reduce:!transition-none"
              style={{ boxShadow: open ? "14px 26px 40px rgba(43,42,46,0.18)" : "none", transition: "box-shadow 900ms" }}
              aria-hidden={!open}
            >
              <PoemPanel lines={lines} to={to} from={from} />
            </div>

            {/* Cover leaf: front face + inside-of-cover face, hinged on the left */}
            <div
              className="relative motion-reduce:!transition-none"
              style={{
                transformStyle: "preserve-3d",
                transformOrigin: "left center",
                transform: open ? "rotateY(-158deg)" : "rotateY(0deg)",
                transition: SWING,
              }}
            >
              <div
                className="shadow-[0_30px_50px_rgba(43,42,46,0.18),0_8px_14px_rgba(43,42,46,0.14)]"
                style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}
              >
                <CardCover motif={card.motif} word={card.word} tint={card.tint} photo={card.photo} alt={`${card.title}, front`} sizes="(max-width: 768px) 60vw, 340px" />
              </div>
              <div
                className="absolute inset-0 shadow-[-18px_26px_40px_rgba(43,42,46,0.2)]"
                style={{ transform: "rotateY(180deg)", backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}
                aria-hidden={!open}
              >
                <InsideCoverPanel line={card.insideLine} artistName={artistName} />
              </div>
            </div>
          </div>
        </div>

        {view === "back" ? (
          <div className="w-[58%] -rotate-1 shadow-[0_30px_50px_rgba(43,42,46,0.18),0_8px_14px_rgba(43,42,46,0.14)]">
            <CardBack />
          </div>
        ) : null}

        {view === "hand" ? (
          card.photo ? (
            <div className="relative h-full w-full">
              <Image src={card.photo} alt={`${card.title}, in hand`} fill sizes="(max-width: 768px) 100vw, 580px" className="object-cover" />
            </div>
          ) : (
            <div className="w-[70%]">
              <HandArt />
            </div>
          )
        ) : null}

        {open ? (
          <button
            type="button"
            onClick={() => pick("front")}
            className="absolute right-4 top-4 inline-flex h-11 items-center gap-2 rounded-full border border-line-strong bg-white px-4 text-sm font-medium text-ink"
          >
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2B2A2E" strokeWidth="2" strokeLinecap="round">
              <path d="M6 6 L18 18 M18 6 L6 18" />
            </svg>
            Close the card
          </button>
        ) : (
          <button
            type="button"
            aria-label="Save to favorites"
            className="absolute right-3.5 top-3.5 grid h-11 w-11 place-items-center rounded-full border border-line bg-white p-0"
          >
            <HeartIcon size={20} />
          </button>
        )}

        {view === "front" ? (
          <>
            <button
              type="button"
              onClick={() => pick("inside")}
              className="absolute bottom-4 left-1/2 inline-flex h-11 -translate-x-1/2 items-center gap-2 rounded-full border border-line-strong bg-white px-[18px] text-sm font-medium text-ink shadow-[0_4px_10px_rgba(43,42,46,0.08)]"
            >
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2B2A2E" strokeWidth="1.7" strokeLinejoin="round">
                <path d="M12 6 C9 4.5 6 4.2 3 4.6 V19 C6 18.6 9 18.9 12 20.4 C15 18.9 18 18.6 21 19 V4.6 C18 4.2 15 4.5 12 6 Z" />
                <path d="M12 6 V20.4" />
              </svg>
              Open the card
            </button>
            {showHint ? (
              <div aria-hidden="true" className="absolute bottom-20 right-[2%] w-[100px] -rotate-[4deg] text-center font-hand text-[19px] leading-[1.05] text-charcoal">
                peek at the poem inside
                <svg width="70" height="40" viewBox="0 0 70 40" className="ml-0 mr-auto mt-1 block">
                  <path d="M60 4 C48 18 30 28 8 32" fill="none" stroke="#2B2A2E" strokeWidth="1.4" strokeLinecap="round" />
                  <path d="M16 26 L7 32.5 L17 36" fill="none" stroke="#2B2A2E" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            ) : null}
          </>
        ) : null}
      </div>

      <div role="tablist" aria-label="Card views" className="grid grid-cols-4 gap-3">
        {VIEWS.map((t) => {
          const on = view === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => pick(t.id)}
              className="flex flex-col items-center gap-1.5 border-0 bg-transparent p-0 font-sans text-[13px] text-ink"
            >
              <span
                className="box-border grid aspect-square w-full place-items-center overflow-hidden rounded-brand bg-white"
                style={{ border: on ? "2px solid #2B2A2E" : "1px solid #E8E1D3" }}
              >
                {t.id === "front" ? (
                  <span className="block w-[44%] shadow-[0_4px_8px_rgba(43,42,46,0.18)]">
                    <CardCover motif={card.motif} word={card.word} tint={card.tint} photo={card.photo} sizes="80px" />
                  </span>
                ) : null}
                {t.id === "inside" ? (
                  <svg aria-hidden="true" viewBox="0 0 80 56" className="w-[72%]">
                    <path d="M4 6 L39 4 L39 52 L5 50 Z" fill="#FBF6EA" stroke="#C9A24B" strokeWidth="1" />
                    <path d="M41 4 L76 6 L75 50 L41 52 Z" fill="#FFFDF8" stroke="#2B2A2E" strokeWidth="1" />
                    <path d="M48 16 H69 M47 22 H70 M49 28 H68 M48 34 H69 M50 40 H66" stroke="#2B2A2E" strokeWidth="1" strokeLinecap="round" />
                  </svg>
                ) : null}
                {t.id === "back" ? (
                  <svg aria-hidden="true" viewBox="0 0 50 70" className="w-[40%]">
                    <rect x="1" y="1" width="48" height="68" fill="#FBF6EA" stroke="#E8E1D3" />
                    <circle cx="25" cy="52" r="5" fill="#C9A24B" />
                    <path d="M17 61 H33" stroke="#6B6760" strokeWidth="1" />
                  </svg>
                ) : null}
                {t.id === "hand" ? (
                  card.photo ? (
                    <span className="relative block h-full w-full">
                      <Image src={card.photo} alt="" fill sizes="120px" className="object-cover" />
                    </span>
                  ) : (
                    <span className="block w-[70%]">
                      <HandArt />
                    </span>
                  )
                ) : null}
              </span>
              {t.label}
            </button>
          );
        })}
      </div>
      {open ? (
        <p className="m-0 text-sm text-muted">Inside view. The poem prints exactly as shown here, including any edits and your To / From.</p>
      ) : null}
    </div>
  );
}

/** Back of the card: cream with the crest and the brand line */
function CardBack() {
  return (
    <div className="paper-dots relative flex aspect-[5/7] w-full flex-col items-center justify-end gap-[3%] bg-card pb-[12%]" style={{ containerType: "inline-size" }}>
      <Image src="/brand/crest.png" alt="" width={40} height={46} className="h-auto w-[16%]" />
      <span className="font-serif font-semibold text-charcoal" style={{ fontSize: "5cqw" }}>
        Dynasty Letters
      </span>
      <span className="text-muted" style={{ fontSize: "max(9px, 3cqw)" }}>
        Words of Life
      </span>
    </div>
  );
}

/** Line drawing of a card held in two hands (placeholder for cards without a photo) */
function HandArt() {
  return (
    <svg aria-hidden="true" viewBox="0 0 80 80" className="block w-full">
      <g fill="none" stroke="#2B2A2E" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M26 10 L58 12 L56 58 L24 56 Z" fill="#FBF6EA" />
        <path d="M34 30 C30 26 30 22 33 21 C35 20.5 37 22 37 24 C37 22 39 20.5 41 21 C44 22 43 26 38 30 Z" fill="#C9A24B" fillOpacity="0.5" />
        <path d="M14 74 C14 62 18 54 26 50 C30 48 34 50 32 54 L28 60 M24 52 C26 46 30 44 33 46" />
        <path d="M66 74 C66 64 62 56 56 52 C54 50 50 51 51 55" />
      </g>
    </svg>
  );
}
