import Image from "next/image";
import Link from "next/link";
import { footerColumns, mobileFooterLinks } from "@/lib/nav";

/**
 * Site footer. Desktop: design/screens/Footer.dc.html. Mobile (< md): the footer in
 * HomeMobile.dc.html. Logo uses the real crest instead of the placeholder mark.
 */
export function SiteFooter() {
  return (
    <footer className="mt-auto w-full font-sans text-[#E9E4DA]">
      <a href="#top" className="block bg-subnav p-[15px] text-center text-[13px] font-medium text-ivory no-underline hover:text-ivory max-md:p-3.5 max-md:font-normal">
        Back to top
      </a>

      {/* Desktop */}
      <div className="hidden bg-charcoal px-6 pb-7 pt-12 md:block">
        <div className="mx-auto grid max-w-[1100px] gap-8" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))" }}>
          {footerColumns.map((c) => (
            <div key={c.title}>
              <h2 className="m-0 mb-3.5 font-serif text-[21px] font-semibold text-ivory">{c.title}</h2>
              <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="text-sm text-ivory-muted no-underline hover:text-ivory">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <svg aria-hidden="true" viewBox="0 0 1000 6" preserveAspectRatio="none" className="mx-auto mb-6 mt-10 block h-1.5 w-full max-w-[1100px]">
          <path d="M0 3 C200 1.5 400 4.5 600 2.6 C780 1.2 900 3.8 1000 3" fill="none" stroke="#C9A24B" strokeOpacity="0.55" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        </svg>
        <div className="mx-auto flex max-w-[1100px] flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Image src="/brand/crest.png" alt="" width={26} height={30} className="h-[30px] w-auto" />
            <span className="font-serif text-xl font-semibold text-ivory">
              Dynasty <span className="text-gold">Letters</span>
            </span>
          </div>
          <div className="flex flex-wrap gap-5 text-[13px] text-ivory-muted">
            <Link href="#" className="text-ivory-muted">Privacy</Link>
            <Link href="#" className="text-ivory-muted">Terms</Link>
            <Link href="#" className="text-ivory-muted">Accessibility</Link>
            <span>© 2026 Dynasty Letters</span>
          </div>
        </div>
      </div>

      {/* Mobile */}
      <div className="bg-charcoal text-ivory-muted md:hidden">
        <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 px-5 pb-7 pt-6 text-sm">
          {mobileFooterLinks.map((l) => (
            <Link key={l.label} href={l.href} className="py-[11px] text-ivory-muted no-underline">
              {l.label}
            </Link>
          ))}
        </div>
        <div className="px-5 pb-7 text-xs">© 2026 Dynasty Letters</div>
      </div>
    </footer>
  );
}
