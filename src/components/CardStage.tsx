"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { CardCover } from "./CardCover";
import { HeartIcon } from "./icons";
import { InsideCoverPanel, OpenCardSpread, PoemPanel } from "./OpenCardSpread";
import type { Motif } from "@/lib/mock";

/**
 * Product card stage (design/screens/Product.dc.html, ProductMobile.dc.html,
 * StageClosed.dc.html, Spread.dc.html).
 *
 * The page loads with the card OPEN: the inside spread in its own stage box, the
 * Inside thumbnail selected and a "Close the card" pill (Product board). On mobile
 * (`single`) only the right-hand poem page shows, full width (ProductMobile board).
 *
 * Closing swings the cover shut on its left hinge inside the closed stage
 * (StageClosed board); opening swings it back and then shows the open layout.
 * Tapping the card toggles too. prefers-reduced-motion: no swing, states switch
 * instantly (and the page still loads open).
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
/** Where the cover is while the closed stage is showing */
type Pose = "open" | "closed";

const VIEWS: { id: View; label: string }[] = [
  { id: "front", label: "Front" },
  { id: "inside", label: "Inside" },
  { id: "back", label: "Back" },
  { id: "hand", label: "In hand" },
];

const SWING_MS = 900;
const SWING = `transform ${SWING_MS}ms cubic-bezier(.45,.05,.2,1)`;

const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function CardStage({
  card,
  artistName,
  lines,
  to,
  from,
  showHint = true,
  single = false,
}: {
  card: StageCard;
  artistName: string;
  lines: string[];
  to: string;
  from: string;
  showHint?: boolean;
  /** Mobile: the open view shows only the poem page */
  single?: boolean;
}) {
  const [view, setView] = useState<View>("inside");
  // Cover position in the closed stage. "open" while the swing animation starts or ends.
  const [pose, setPose] = useState<Pose>("closed");
  // True while the cover is swinging (either way); hides the closed-state controls
  const [swinging, setSwinging] = useState(false);

  // Closing from the open layout: mount the closed stage with the cover open, then swing it shut.
  const [closing, setClosing] = useState(false);
  useEffect(() => {
    if (view !== "front" || !closing) return;
    let raf2 = 0;
    const raf = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => setPose("closed"));
    });
    const done = window.setTimeout(() => {
      setClosing(false);
      setSwinging(false);
    }, SWING_MS + 50);
    return () => {
      window.cancelAnimationFrame(raf);
      window.cancelAnimationFrame(raf2);
      window.clearTimeout(done);
    };
  }, [view, closing]);

  const openCard = () => {
    if (reducedMotion() || view !== "front") {
      setView("inside");
      return;
    }
    // Swing open inside the closed stage, then switch to the open layout
    setSwinging(true);
    setPose("open");
    window.setTimeout(() => {
      setSwinging(false);
      setView("inside");
    }, SWING_MS);
  };

  const closeCard = () => {
    if (reducedMotion()) {
      setPose("closed");
    } else {
      // Mount the closed stage with the cover open, then the effect swings it shut
      setPose("open");
      setSwinging(true);
      setClosing(true);
    }
    setView("front");
  };

  const pick = (v: View) => {
    if (v === "inside") return openCard();
    if (v === "front" && view === "inside") return closeCard();
    setPose("closed");
    setView(v);
  };

  const isOpen = view === "inside";
  const swungOpen = pose === "open";

  return (
    <div className="flex w-full flex-col gap-3.5 font-sans text-ink">
      {isOpen ? (
        /* Open: the inside spread in its stage box (Product / ProductMobile boards) */
        <div
          className="relative cursor-pointer rounded-brand bg-stage"
          style={{
            backgroundImage: "radial-gradient(rgba(43,42,46,0.04) 0.6px, transparent 0.9px)",
            backgroundSize: "4px 4px",
            padding: single ? "64px 8px 10px" : "64px 16px 18px",
          }}
          onClick={closeCard}
        >
          <OpenCardSpread
            lines={lines}
            to={to}
            from={from}
            insideLine={card.insideLine}
            artistName={artistName}
            single={single}
          />
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              closeCard();
            }}
            className="absolute right-3 top-3 inline-flex h-11 items-center gap-1.5 rounded-full border border-line-strong bg-white px-4 font-sans text-sm font-medium text-ink"
          >
            <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#2B2A2E" strokeWidth="2" strokeLinecap="round">
              <path d="M6 6 L18 18 M18 6 L6 18" />
            </svg>
            Close the card
          </button>
        </div>
      ) : (
        /* Closed stage (StageClosed board), also where the hinge swing plays */
        <div
          className="relative grid aspect-[1/1.1] place-items-center overflow-hidden rounded-brand bg-stage"
          style={{ backgroundImage: "radial-gradient(rgba(43,42,46,0.04) 0.6px, transparent 0.9px)", backgroundSize: "4px 4px" }}
        >
          {view === "front" ? (
            <div className="grid h-full w-full place-items-center" style={{ perspective: "1800px" }}>
              <div
                className="relative w-[58%] cursor-pointer motion-reduce:!transition-none"
                onClick={openCard}
                style={{
                  transformStyle: "preserve-3d",
                  transformOrigin: "left center",
                  transform: swungOpen ? "translateX(50%) scale(0.724)" : "translateX(0) scale(1) rotate(-1deg)",
                  transition: SWING,
                }}
              >
                {/* Poem page, under the cover */}
                <div className="absolute inset-0" aria-hidden="true">
                  <PoemPanel lines={lines} to={to} from={from} />
                </div>
                {/* Cover leaf: front face + inside-of-cover face, hinged on the left */}
                <div
                  className="relative motion-reduce:!transition-none"
                  style={{
                    transformStyle: "preserve-3d",
                    transformOrigin: "left center",
                    transform: swungOpen ? "rotateY(-158deg)" : "rotateY(0deg)",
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
                    className="absolute inset-0"
                    style={{ transform: "rotateY(180deg)", backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}
                    aria-hidden="true"
                  >
                    <InsideCoverPanel line={card.insideLine} artistName={artistName} />
                  </div>
                </div>
              </div>
            </div>
          ) : null}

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

          <button
            type="button"
            aria-label="Save to favorites"
            className="absolute right-3.5 top-3.5 grid h-11 w-11 place-items-center rounded-full border border-line bg-white p-0"
          >
            <HeartIcon size={20} />
          </button>

          {view === "front" && !swinging ? (
            <>
              <button
                type="button"
                onClick={openCard}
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
      )}

      {/* Thumbnails. Sizes follow the board for the current state (open board vs StageClosed). */}
      <div role="tablist" aria-label="Card views" className={`grid grid-cols-4 ${single ? "gap-2.5" : "gap-3"}`}>
        {VIEWS.map((t) => {
          const on = view === t.id || (t.id === "inside" && swinging && !closing);
          const sz = isOpen
            ? { front: "40%", inside: "66%", back: "36%", hand: "62%" }
            : { front: "44%", inside: "72%", back: "40%", hand: "70%" };
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => pick(t.id)}
              className={`flex flex-col items-center gap-1.5 border-0 bg-transparent p-0 font-sans text-[13px] text-ink ${on && isOpen ? "font-semibold" : ""}`}
            >
              <span
                className="box-border grid aspect-square w-full place-items-center overflow-hidden rounded-brand bg-white"
                style={{ border: on ? "2px solid #2B2A2E" : "1px solid #E8E1D3" }}
              >
                {t.id === "front" ? (
                  <span className="block shadow-[0_3px_6px_rgba(43,42,46,0.18)]" style={{ width: sz.front }}>
                    <CardCover motif={card.motif} word={card.word} tint={card.tint} photo={card.photo} sizes="80px" />
                  </span>
                ) : null}
                {t.id === "inside" ? (
                  <svg aria-hidden="true" viewBox="0 0 80 56" style={{ width: sz.inside }}>
                    <path d="M4 6 L39 4 L39 52 L5 50 Z" fill="#FBF6EA" stroke="#C9A24B" strokeWidth="1" />
                    <path d="M41 4 L76 6 L75 50 L41 52 Z" fill="#FFFDF8" stroke="#2B2A2E" strokeWidth="1" />
                    <path d="M48 16 H69 M47 22 H70 M49 28 H68 M48 34 H69 M50 40 H66" stroke="#2B2A2E" strokeWidth="1" strokeLinecap="round" />
                  </svg>
                ) : null}
                {t.id === "back" ? (
                  <svg aria-hidden="true" viewBox="0 0 50 70" style={{ width: sz.back }}>
                    <rect x="1" y="1" width="48" height="68" fill="#FBF6EA" stroke="#E8E1D3" />
                    <circle cx="25" cy="52" r="5" fill="#C9A24B" />
                    {/* The closed board's Back thumbnail has a signature line; the open board's doesn't */}
                    {!isOpen ? <path d="M17 61 H33" stroke="#6B6760" strokeWidth="1" /> : null}
                  </svg>
                ) : null}
                {t.id === "hand" ? (
                  card.photo ? (
                    <span className="relative block h-full w-full">
                      <Image src={card.photo} alt="" fill sizes="120px" className="object-cover" />
                    </span>
                  ) : (
                    <span className="block" style={{ width: sz.hand }}>
                      <HandArt heart={!isOpen} />
                    </span>
                  )
                ) : null}
              </span>
              {t.label}
            </button>
          );
        })}
      </div>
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
function HandArt({ heart = true }: { heart?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 80 80" className="block w-full">
      <g fill="none" stroke="#2B2A2E" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M26 10 L58 12 L56 58 L24 56 Z" fill="#FBF6EA" />
        {heart ? (
          <path d="M34 30 C30 26 30 22 33 21 C35 20.5 37 22 37 24 C37 22 39 20.5 41 21 C44 22 43 26 38 30 Z" fill="#C9A24B" fillOpacity="0.5" />
        ) : null}
        <path d="M14 74 C14 62 18 54 26 50 C30 48 34 50 32 54 L28 60 M24 52 C26 46 30 44 33 46" />
        <path d="M66 74 C66 64 62 56 56 52 C54 50 50 51 51 55" />
      </g>
    </svg>
  );
}
