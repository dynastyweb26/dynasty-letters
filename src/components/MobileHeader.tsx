"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { CartIcon, LockIcon, MenuIcon, SearchIcon } from "./icons";
import { SHOW_ARTISTS } from "@/lib/flags";
import { megaMenuGroups, shopNav, valentinesHref } from "@/lib/nav";

/**
 * Mobile header, 390 wide.
 * - "home": HomeMobile.dc.html (account icon, search bar, scrolling sub-nav)
 * - "compact": MHeader.dc.html (search icon, promo strip)
 * - "secure": MHeader.dc.html secure checkout state
 *
 * The menu button opens a simple list of the mega menu groups. The design has no
 * mobile menu board, so this reuses the mega menu content (see handoff notes).
 */
export function MobileHeader({
  variant = "compact",
  cartCount = 0,
}: {
  variant?: "home" | "compact" | "secure";
  cartCount?: number;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMenuOpen(false);
  }

  const secure = variant === "secure";

  return (
    <div className="relative z-40 w-full font-sans">
      <header style={{ backgroundColor: "#2B2A2E", backgroundImage: "linear-gradient(180deg, #36353A 0%, #2B2A2E 100%)" }}>
        <div className="flex items-center gap-0.5 px-2 pb-1 pt-1.5">
          {!secure ? (
            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((o) => !o)}
              className="grid h-11 w-11 place-items-center border-0 bg-transparent p-0"
            >
              <MenuIcon />
            </button>
          ) : null}
          <Link
            href="/"
            aria-label="Dynasty Letters home"
            className="flex flex-1 items-center gap-[7px] no-underline"
            style={{ paddingLeft: secure ? 8 : 0 }}
          >
            <Image src="/brand/crest.png" alt="" width={26} height={30} className="h-[30px] w-auto" />
            <span className="font-serif text-[21px] font-semibold text-ivory">
              Dynasty <span className="text-gold">Letters</span>
            </span>
          </Link>
          {variant === "home" ? (
            <Link href="/signin" aria-label="Account" className="grid h-11 w-11 place-items-center">
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FAF6EE" strokeWidth="1.8" strokeLinecap="round">
                <circle cx="12" cy="8.5" r="4" />
                <path d="M4.5 20 C5.5 16 8.5 14 12 14 C15.5 14 18.5 16 19.5 20" />
              </svg>
            </Link>
          ) : null}
          {variant === "compact" ? (
            <Link href="/search" aria-label="Search" className="grid h-11 w-11 place-items-center">
              <SearchIcon stroke="#FAF6EE" />
            </Link>
          ) : null}
          {secure ? (
            <span className="flex items-center gap-[5px] px-1.5 text-[13px] font-semibold text-ivory">
              <LockIcon stroke="#C9A24B" strokeWidth={2.2} />
              Secure checkout
            </span>
          ) : null}
          <Link href="/cart" aria-label={`Cart, ${cartCount} items`} className="relative grid h-11 w-11 place-items-center">
            <CartIcon width={28} height={24} strokeWidth={2.2} />
            <span className="absolute right-1 top-1 grid h-[18px] min-w-[18px] place-items-center rounded-[9px] bg-gold text-[11px] font-bold text-ink">
              {cartCount}
            </span>
          </Link>
        </div>

        {variant === "home" ? (
          <>
            <form role="search" action="/search" className="mx-3 mb-2.5 flex h-11 overflow-hidden rounded-brand">
              <label htmlFor="m-q" className="sr-only">
                Search cards
              </label>
              <input
                id="m-q"
                name="q"
                type="search"
                placeholder="Search cards, poems, artists"
                className="min-w-0 flex-1 border-0 bg-white px-3.5 font-sans text-base text-ink outline-none"
              />
              <button type="submit" aria-label="Search" className="grid w-[50px] place-items-center border-0 bg-gold p-0">
                <SearchIcon size={20} />
              </button>
            </form>
            <nav aria-label="Shop" className="no-scrollbar flex gap-1 overflow-x-auto whitespace-nowrap bg-subnav px-2 py-1">
              {[...shopNav.filter((n) => n.label !== "Our Artists"), { label: "Valentine's", href: valentinesHref }].map((n) => (
                <Link key={n.label} href={n.href} className="flex-none px-2.5 py-3 text-sm text-ivory no-underline hover:text-ivory">
                  {n.label}
                </Link>
              ))}
            </nav>
          </>
        ) : null}
      </header>

      {!secure ? (
        <div className="bg-cream px-3 py-[7px] text-center text-xs text-ink">Printed and mailed within 48 hours · Free shipping on 3+ cards</div>
      ) : null}

      {menuOpen ? (
        <nav aria-label="Cards menu" className="absolute inset-x-0 top-[52px] z-50 max-h-[80vh] overflow-y-auto border-b border-line bg-panel px-4 pb-5 pt-2 shadow-[0_18px_40px_rgba(31,30,34,0.22)]">
          {megaMenuGroups.map((g) => (
            <div key={g.slug} className="border-b border-line py-3 last:border-0">
              <Link href={`/c/${g.slug}`} className="font-serif text-[22px] font-semibold text-ink no-underline">
                {g.title}
              </Link>
              <ul className="m-0 mt-1 flex list-none flex-wrap gap-x-4 p-0">
                {g.links.map((l) => (
                  <li key={l.slug}>
                    <Link href={`/c/${l.slug}`} className="block py-2 text-[15px] text-ink no-underline">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="flex gap-4 pt-3 text-[15px]">
            {SHOW_ARTISTS ? <Link href="/artists">Our Artists</Link> : null}
            <Link href="/custom-poem">Custom Poem</Link>
          </div>
        </nav>
      ) : null}
    </div>
  );
}
