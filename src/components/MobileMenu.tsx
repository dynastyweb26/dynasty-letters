"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CardCover } from "./CardCover";
import { HeartIcon, Underline } from "./icons";
import { SHOW_ARTISTS } from "@/lib/flags";
import { megaMenuGroups, valentinesHref } from "@/lib/nav";

/**
 * Mobile menu drawer (design/screens/MobileMenu.dc.html): 330px left drawer over a dark
 * scrim. Charcoal top with "Hello, sign in" and close, a "Shop by feeling" accordion,
 * shop links, a divider, then account links. Escape, the scrim and any link close it.
 */
export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  // The board opens with "Love" expanded
  const [expanded, setExpanded] = useState<string>("love");
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!open) return null;

  const row = "block px-[18px] py-[13px] text-[16px] text-ink no-underline hover:text-ink";
  const accountRow = "block px-[18px] py-[13px] text-[15px] text-ink no-underline hover:text-ink";

  return (
    <div className="fixed inset-0 z-50 font-sans leading-[normal] text-ink">
      <div aria-hidden="true" onClick={onClose} className="absolute inset-0 bg-[rgba(31,30,34,0.55)]" />
      <nav
        aria-label="Main menu"
        className="absolute bottom-0 left-0 top-0 flex w-[330px] max-w-[85vw] flex-col bg-white shadow-[12px_0_32px_rgba(0,0,0,0.25)]"
      >
        <div
          className="flex items-center gap-2.5 py-3.5 pl-[18px] pr-2 text-ivory"
          style={{ backgroundColor: "#2B2A2E", backgroundImage: "linear-gradient(180deg, #36353A 0%, #2B2A2E 100%)" }}
        >
          <svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#FAF6EE" strokeWidth="1.6" strokeLinecap="round">
            <circle cx="12" cy="8.5" r="4" />
            <path d="M4.5 20 C5.5 16 8.5 14 12 14 C15.5 14 18.5 16 19.5 20" />
          </svg>
          <Link href="/signin" onClick={onClose} className="flex-1 text-[17px] font-bold text-ivory no-underline hover:text-ivory">
            Hello, sign in
          </Link>
          <button
            ref={closeRef}
            type="button"
            aria-label="Close menu"
            onClick={onClose}
            className="grid h-11 w-11 place-items-center border-0 bg-transparent p-0"
          >
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FAF6EE" strokeWidth="2" strokeLinecap="round">
              <path d="M6 6 L18 18 M18 6 L6 18" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto pb-5 pt-2">
          <h2 className="relative mx-[18px] my-2.5 inline-block font-serif text-[22px] font-semibold">
            Shop by feeling
            <Underline className="absolute -bottom-1.5 left-0 h-2 w-full" />
          </h2>
          <ul className="m-0 list-none p-0">
            {megaMenuGroups.map((g) => {
              const isOpen = expanded === g.slug;
              return (
                <li key={g.slug} className="border-b border-[#F1ECE2]">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setExpanded(isOpen ? "" : g.slug)}
                    className="flex h-[52px] w-full items-center gap-3 border-0 bg-white px-[18px] text-left font-sans text-[16px] font-semibold text-ink"
                  >
                    <span className="block w-[22px] -rotate-[5deg] shadow-[0_2px_5px_rgba(43,42,46,0.16)]">
                      <CardCover motif={g.motif} word=" " tint="#FBF6EA" />
                    </span>
                    <span className="flex-1">{g.title}</span>
                    <svg
                      aria-hidden="true"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#1F1E22"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      style={{ transform: isOpen ? "rotate(180deg)" : "none" }}
                    >
                      <path d="M6 9 L12 15 L18 9" />
                    </svg>
                  </button>
                  {isOpen ? (
                    <ul className="m-0 list-none bg-[#FBF8F1] p-0 pb-2">
                      {g.links.map((l) => (
                        <li key={l.slug}>
                          <Link
                            href={`/c/${l.slug}`}
                            onClick={onClose}
                            className="block py-3 pl-[52px] pr-[18px] text-[15px] text-ink no-underline hover:text-ink"
                          >
                            {l.label}
                          </Link>
                        </li>
                      ))}
                      <li>
                        <Link href={`/c/${g.slug}`} onClick={onClose} className="block py-3 pl-[52px] pr-[18px] text-[14px] font-semibold">
                          All {g.title}
                        </Link>
                      </li>
                    </ul>
                  ) : null}
                </li>
              );
            })}
          </ul>

          <ul className="m-0 mt-3 list-none p-0">
            <li>
              <Link href="/c/best-sellers" onClick={onClose} className={row}>
                Best Sellers
              </Link>
            </li>
            <li>
              <Link href="/c/new" onClick={onClose} className={row}>
                New
              </Link>
            </li>
            <li>
              <Link href="/custom-poem" onClick={onClose} className={row}>
                Custom Poem
              </Link>
            </li>
            {SHOW_ARTISTS ? (
              <li>
                <Link href="/artists" onClick={onClose} className={row}>
                  Our Artists
                </Link>
              </li>
            ) : null}
            <li>
              <Link href={valentinesHref} onClick={onClose} className={`${row} flex items-center gap-2 font-semibold`}>
                <HeartIcon size={16} fill="#C9A24B" stroke="none" />
                Valentine&apos;s Shop
              </Link>
            </li>
          </ul>
          <div className="mx-[18px] my-2 h-px bg-line" />
          <ul className="m-0 list-none p-0">
            <li>
              <Link href="/account/orders" onClick={onClose} className={accountRow}>
                Your Orders
              </Link>
            </li>
            <li>
              <Link href="/account" onClick={onClose} className={accountRow}>
                Your Account
              </Link>
            </li>
            <li>
              <a href="#" className={accountRow}>
                Help
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </div>
  );
}
