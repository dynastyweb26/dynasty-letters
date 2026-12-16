"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CardsMegaMenu } from "./CardsMegaMenu";
import { CartIcon, EnvelopeIcon, HeartIcon, MenuIcon, SearchIcon } from "./icons";
import { searchOccasions, shopNav, valentinesHref, type NavLabel } from "@/lib/nav";

/**
 * Desktop header (design/screens/Header.dc.html): glossy bar with logo, search and
 * account links, the shop sub-nav, and the promo strip. "All" opens the cards mega menu.
 * Logo uses the real crest (public/brand/crest.png), not the design's placeholder mark.
 */
export function SiteHeader({ active, cartCount = 0 }: { active?: NavLabel; cartCount?: number }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  // Close the menu on navigation and on Escape
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMenuOpen(false);
  }
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header className="relative z-40 w-full font-sans text-ivory">
      <div
        className="flex min-h-[66px] flex-wrap items-center gap-x-[22px] gap-y-2.5 px-5 py-2.5"
        style={{ backgroundColor: "#2B2A2E", backgroundImage: "linear-gradient(180deg, #36353A 0%, #2B2A2E 55%, #262529 100%)" }}
      >
        <Link href="/" aria-label="Dynasty Letters home" className="flex flex-none items-center gap-2.5 py-1 pr-1.5 no-underline">
          <Image src="/brand/crest.png" alt="" width={35} height={40} priority className="h-10 w-auto" />
          <span className="flex flex-col leading-none">
            <span className="font-serif text-[25px] font-semibold tracking-[0.01em] text-ivory">
              Dynasty <span className="text-gold">Letters</span>
            </span>
            <span className="mt-px font-hand text-[15px] text-ivory-muted">words of life</span>
          </span>
        </Link>

        <form role="search" action="/search" className="m-0 flex h-11 min-w-0 flex-[1_1_420px] overflow-hidden rounded-brand">
          <label htmlFor="hdr-occ" className="sr-only">
            Occasion
          </label>
          <select
            id="hdr-occ"
            name="occasion"
            className="max-w-[150px] border-0 border-r border-solid border-r-line-strong bg-sand pl-3 pr-2 font-sans text-[13px] text-ink"
          >
            {searchOccasions.map((o) => (
              <option key={o.label} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          <label htmlFor="hdr-q" className="sr-only">
            Search cards
          </label>
          <input
            id="hdr-q"
            name="q"
            type="search"
            placeholder="Search cards, poems and artists"
            className="min-w-0 flex-1 border-0 bg-white px-3.5 font-sans text-[15px] text-ink outline-none"
          />
          <button type="submit" aria-label="Search" className="grid w-[54px] place-items-center border-0 bg-gold p-0">
            <SearchIcon />
          </button>
        </form>

        <div className="flex flex-none items-center gap-2">
          <Link href="/signin" className="rounded px-2 py-1.5 leading-[1.2] text-ivory no-underline hover:text-ivory">
            <span className="block text-xs text-ivory-muted">Hello, sign in</span>
            <span className="block text-sm font-bold">Account &amp; Saved</span>
          </Link>
          <Link href="/account/orders" className="rounded px-2 py-1.5 leading-[1.2] text-ivory no-underline hover:text-ivory">
            <span className="block text-xs text-ivory-muted">Returns</span>
            <span className="block text-sm font-bold">&amp; Orders</span>
          </Link>
          <Link
            href="/cart"
            aria-label={`Cart, ${cartCount} items`}
            className="relative flex items-end gap-1 px-2 py-1.5 text-ivory no-underline hover:text-ivory"
          >
            <span className="relative block h-8 w-[38px]">
              <CartIcon />
              <span className="absolute -top-1.5 left-4 grid h-5 min-w-5 place-items-center rounded-[10px] bg-gold px-1 text-xs font-bold text-ink">
                {cartCount}
              </span>
            </span>
            <span className="text-sm font-bold">Cart</span>
          </Link>
        </div>
      </div>

      <nav aria-label="Shop" className="flex min-h-[42px] flex-wrap items-center gap-0.5 bg-subnav px-3.5 py-[3px]">
        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="cards-menu"
          onClick={() => setMenuOpen((o) => !o)}
          className="flex min-h-9 items-center gap-1.5 rounded border border-transparent bg-transparent px-2.5 py-2 font-sans text-sm font-bold text-ivory hover:border-ivory/75"
        >
          <MenuIcon size={20} />
          All
        </button>
        {shopNav.map((n) => (
          <Link
            key={n.label}
            href={n.href}
            aria-current={n.label === active ? "page" : undefined}
            className={`rounded border px-2.5 py-2 text-sm text-ivory no-underline hover:border-ivory/75 hover:text-ivory ${
              n.label === active ? "border-[rgba(250,246,238,0.75)]" : "border-transparent"
            }`}
          >
            {n.label}
          </Link>
        ))}
        <Link
          href={valentinesHref}
          className="flex items-center gap-1.5 rounded border border-transparent px-2.5 py-2 text-sm font-semibold text-ivory no-underline hover:border-ivory/75 hover:text-ivory"
        >
          <HeartIcon size={16} fill="#C9A24B" stroke="#C9A24B" strokeWidth={1.2} />
          Valentine&apos;s Shop
        </Link>
      </nav>

      <div className="flex flex-wrap items-center justify-center gap-2 bg-cream px-4 py-[7px] text-center text-[13px] text-ink">
        <EnvelopeIcon />
        <span>
          <strong className="font-semibold">Printed and mailed within 48 hours</strong> · Free shipping on 3+ cards
        </span>
      </div>

      {menuOpen ? (
        <>
          <div
            aria-hidden="true"
            onClick={() => setMenuOpen(false)}
            className="absolute inset-x-0 top-full h-screen bg-[rgba(31,30,34,0.35)]"
          />
          <div id="cards-menu" className="absolute left-6 right-6 top-[108px] z-50">
            <CardsMegaMenu onNavigate={() => setMenuOpen(false)} />
          </div>
        </>
      ) : null}
    </header>
  );
}
