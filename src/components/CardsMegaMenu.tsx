import Link from "next/link";
import { CardCover } from "./CardCover";
import { Underline } from "./icons";
import { megaMenuGroups, valentinesHref } from "@/lib/nav";
import { deliveryPromo } from "@/lib/mock";

/**
 * Occasions grouped by feeling (design/screens/MegaMenu.dc.html).
 * Positioned by SiteHeader; this component is just the panel.
 */
export function CardsMegaMenu({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div
      role="region"
      aria-label="Cards menu"
      className="flex gap-8 rounded-b-brand border border-line bg-panel px-8 pb-[30px] pt-7 text-ink shadow-[0_18px_40px_rgba(31,30,34,0.22)]"
    >
      <div className="grid flex-1 grid-cols-5 gap-7">
        {megaMenuGroups.map((g) => (
          <div key={g.slug}>
            <div className="mb-1 flex items-center gap-2">
              <span className="block w-[26px] -rotate-[5deg] shadow-[0_3px_6px_rgba(43,42,46,0.16)]">
                <CardCover motif={g.motif} word=" " />
              </span>
              <h2 className="m-0 font-serif text-[25px] font-semibold">{g.title}</h2>
            </div>
            <Underline className="mb-3 ml-[34px] block h-[7px] w-[90px]" />
            <ul className="m-0 flex list-none flex-col gap-0.5 p-0">
              {g.links.map((l) => (
                <li key={l.slug}>
                  <Link href={`/c/${l.slug}`} onClick={onNavigate} className="block py-[7px] text-[15px] text-ink no-underline hover:text-link">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href={`/c/${g.slug}`} onClick={onNavigate} className="mt-2.5 inline-block text-sm font-medium">
              All {g.title}
            </Link>
          </div>
        ))}
      </div>
      <Link
        href={valentinesHref}
        onClick={onNavigate}
        className="flex flex-[0_0_250px] flex-col gap-2.5 rounded-brand bg-charcoal p-5 text-ivory no-underline hover:text-ivory"
      >
        <span className="text-[13px] font-medium text-gold-light">Valentine&apos;s Shop</span>
        <span className="grid place-items-center py-3.5">
          <span className="block w-[110px] -rotate-3 shadow-[0_12px_26px_rgba(0,0,0,0.45)]">
            <CardCover motif="heart" word="always" />
          </span>
        </span>
        <span className="font-serif text-2xl font-semibold leading-[1.1]">Love cards with poems inside</span>
        <span className="text-[13px] text-ivory-muted">{deliveryPromo.megaMenuNote}</span>
      </Link>
    </div>
  );
}
