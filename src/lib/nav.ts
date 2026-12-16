import type { Motif } from "./mock";

export type NavLabel =
  | "Best Sellers"
  | "New"
  | "Love"
  | "Birthday"
  | "Sympathy"
  | "Thank You"
  | "Custom Poem"
  | "Our Artists";

/** Sub-nav items, in design order (Header.dc.html) */
export const shopNav: { label: NavLabel; href: string }[] = [
  { label: "Best Sellers", href: "/c/best-sellers" },
  { label: "New", href: "/c/new" },
  { label: "Love", href: "/c/love" },
  { label: "Birthday", href: "/c/birthday" },
  { label: "Sympathy", href: "/c/sympathy" },
  { label: "Thank You", href: "/c/thank-you" },
  { label: "Custom Poem", href: "/custom-poem" },
  { label: "Our Artists", href: "/artists" },
];

export const valentinesHref = "/c/valentines-day";

/** Header search occasion dropdown */
export const searchOccasions: { label: string; value: string }[] = [
  { label: "All occasions", value: "" },
  { label: "Love", value: "love" },
  { label: "Birthday", value: "birthday" },
  { label: "Sympathy", value: "sympathy" },
  { label: "Thank You", value: "thank-you" },
  { label: "Valentine's Day", value: "valentines-day" },
];

/** Cards mega menu: occasions grouped by feeling (MegaMenu.dc.html) */
export const megaMenuGroups: { title: string; slug: string; motif: Motif; links: { label: string; slug: string }[] }[] = [
  {
    title: "Celebrate",
    slug: "celebrate",
    motif: "balloons",
    links: [
      { label: "Birthday", slug: "birthday" },
      { label: "Anniversary", slug: "anniversary" },
      { label: "Graduation", slug: "graduation" },
      { label: "Wedding", slug: "wedding" },
      { label: "New Baby", slug: "new-baby" },
    ],
  },
  {
    title: "Love",
    slug: "love",
    motif: "heart",
    links: [
      { label: "Romantic", slug: "romantic" },
      { label: "Just Because", slug: "just-because" },
      { label: "I Miss You", slug: "i-miss-you" },
    ],
  },
  {
    title: "Comfort",
    slug: "comfort",
    motif: "lily",
    links: [
      { label: "Sympathy", slug: "sympathy" },
      { label: "Get Well", slug: "get-well" },
      { label: "Encouragement", slug: "encouragement" },
      { label: "Thinking of You", slug: "thinking-of-you" },
    ],
  },
  {
    title: "Thanks",
    slug: "thanks",
    motif: "branch",
    links: [
      { label: "Thank You", slug: "thank-you" },
      { label: "Appreciation", slug: "appreciation" },
    ],
  },
  {
    title: "Holidays",
    slug: "holidays",
    motif: "moon",
    links: [
      { label: "Valentine's Day", slug: "valentines-day" },
      { label: "Mother's Day", slug: "mothers-day" },
      { label: "Father's Day", slug: "fathers-day" },
      { label: "Christmas", slug: "christmas" },
    ],
  },
];

/** Footer columns (Footer.dc.html) */
export const footerColumns: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Shop cards",
    links: [
      { label: "Best Sellers", href: "/c/best-sellers" },
      { label: "New Arrivals", href: "/c/new" },
      { label: "Love & Romance", href: "/c/love" },
      { label: "Birthday", href: "/c/birthday" },
      { label: "Sympathy", href: "/c/sympathy" },
      { label: "Thank You", href: "/c/thank-you" },
    ],
  },
  {
    title: "Custom poems",
    links: [
      { label: "Request a poem", href: "/custom-poem" },
      { label: "How it works", href: "/custom-poem" },
      { label: "Gift notes", href: "#" },
      { label: "Corporate cards", href: "#" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "Shipping & delivery", href: "#" },
      { label: "Mail to them", href: "#" },
      { label: "Returns & refunds", href: "#" },
      { label: "Track an order", href: "/account/orders" },
      { label: "Contact us", href: "#" },
    ],
  },
  {
    title: "About us",
    links: [
      { label: "Our story", href: "#" },
      { label: "Our artists", href: "/artists" },
      { label: "Become an artist", href: "#" },
      { label: "Reviews", href: "#" },
    ],
  },
];

/** Mobile footer links (HomeMobile.dc.html) */
export const mobileFooterLinks: { label: string; href: string }[] = [
  { label: "Best Sellers", href: "/c/best-sellers" },
  { label: "Request a poem", href: "/custom-poem" },
  { label: "Shipping & delivery", href: "#" },
  { label: "Returns & refunds", href: "#" },
  { label: "Track an order", href: "/account/orders" },
  { label: "Our artists", href: "/artists" },
  { label: "Contact us", href: "#" },
  { label: "Privacy & terms", href: "#" },
];
