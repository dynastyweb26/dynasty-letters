import { MobileHeader } from "./MobileHeader";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import type { NavLabel } from "@/lib/nav";

/**
 * Header (desktop at md and up, mobile below), page content, footer.
 * Cart count stays 0 until the cart exists (Phase 3).
 */
export function PageShell({
  active,
  mobileHeader = "compact",
  children,
}: {
  active?: NavLabel;
  mobileHeader?: "home" | "compact" | "secure";
  children: React.ReactNode;
}) {
  return (
    <div id="top" className="flex min-h-screen w-full flex-col">
      <div className="hidden md:block">
        <SiteHeader active={active} />
      </div>
      <div className="md:hidden">
        <MobileHeader variant={mobileHeader} />
      </div>
      {children}
      <SiteFooter />
    </div>
  );
}
