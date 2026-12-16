/**
 * Catalog queries over the Phase 1 mock data. Phase 2 swaps the bodies for Supabase
 * queries and keeps these signatures.
 */
import {
  artists,
  cards,
  type Artist,
  type Card,
  type Feeling,
  type Occasion,
  type Recipient,
  type Tone,
} from "./mock";
import { SHOW_ARTISTS, STUDIO_CREDIT } from "./flags";

export type { Artist, Card };

/** Who a card is credited to. While artists are hidden, every card is the studio's. */
export function creditOf(card: Card): { name: string; href: string | null } {
  if (!SHOW_ARTISTS) return { name: STUDIO_CREDIT, href: null };
  const a = getArtist(card.artistSlug);
  return a ? { name: a.name, href: `/artists/${a.slug}` } : { name: STUDIO_CREDIT, href: null };
}

export const occasionLabels: Record<Occasion, string> = {
  "valentines-day": "Valentine's Day",
  anniversary: "Anniversary",
  "just-because": "Just Because",
  engagement: "Engagement",
  wedding: "Wedding",
  "i-miss-you": "I Miss You",
  birthday: "Birthday",
  graduation: "Graduation",
  "new-baby": "New Baby",
  sympathy: "Sympathy",
  "get-well": "Get Well",
  encouragement: "Encouragement",
  "thinking-of-you": "Thinking of You",
  "thank-you": "Thank You",
  appreciation: "Appreciation",
  "mothers-day": "Mother's Day",
  "fathers-day": "Father's Day",
  christmas: "Christmas",
};

export const recipientLabels: Record<Recipient, string> = {
  wife: "Wife",
  husband: "Husband",
  girlfriend: "Girlfriend",
  boyfriend: "Boyfriend",
  partner: "Partner",
  mom: "Mom",
  dad: "Dad",
  sister: "Sister",
  brother: "Brother",
  grandma: "Grandma",
  grandpa: "Grandpa",
  friend: "Best friend",
  anyone: "Anyone",
};

export const toneLabels: Record<Tone, string> = {
  romantic: "Romantic",
  funny: "Funny",
  faith: "Faith",
  heartfelt: "Heartfelt",
};

export const feelingLabels: Record<Feeling, string> = {
  celebrate: "Celebrate",
  love: "Love",
  comfort: "Comfort",
  thanks: "Thanks",
  holidays: "Holidays",
};

// ---------------------------------------------------------------------------
// Categories: every /c/[occasion] slug
// ---------------------------------------------------------------------------

export type Category = {
  slug: string;
  /** Short name (nav, breadcrumb) */
  name: string;
  /** Page heading */
  title: string;
  /** Parent category slug for the breadcrumb */
  parent?: string;
  match: (c: Card) => boolean;
  /** Default sort for this page */
  sort?: SortKey;
};

const byOccasion = (o: Occasion) => (c: Card) => c.occasions.includes(o);
const byFeeling = (f: Feeling) => (c: Card) => c.feeling === f;
const byRecipient = (...r: Recipient[]) => (c: Card) =>
  c.recipients.some((x) => r.includes(x));

const occasionParent: Record<Occasion, Feeling> = {
  "valentines-day": "holidays",
  anniversary: "celebrate",
  "just-because": "love",
  engagement: "celebrate",
  wedding: "celebrate",
  "i-miss-you": "love",
  birthday: "celebrate",
  graduation: "celebrate",
  "new-baby": "celebrate",
  sympathy: "comfort",
  "get-well": "comfort",
  encouragement: "comfort",
  "thinking-of-you": "comfort",
  "thank-you": "thanks",
  appreciation: "thanks",
  "mothers-day": "holidays",
  "fathers-day": "holidays",
  christmas: "holidays",
};

const categoryList: Category[] = [
  { slug: "all", name: "All cards", title: "All Cards", match: () => true },
  {
    slug: "best-sellers",
    name: "Best Sellers",
    title: "Best Sellers",
    match: () => true,
    sort: "best",
  },
  {
    slug: "new",
    name: "New",
    title: "New Arrivals",
    match: (c) => !!c.isNew || c.added >= 20,
    sort: "new",
  },
  ...(Object.keys(feelingLabels) as Feeling[]).map((f) => ({
    slug: f,
    name: feelingLabels[f],
    title: `${feelingLabels[f]} Cards`,
    match: byFeeling(f),
  })),
  ...(Object.keys(occasionLabels) as Occasion[]).map((o) => ({
    slug: o,
    name: occasionLabels[o],
    title: `${occasionLabels[o]} Cards`,
    parent: occasionParent[o],
    match: byOccasion(o),
  })),
  {
    slug: "romantic",
    name: "Romantic",
    title: "Romantic Cards",
    parent: "love",
    match: (c) => c.tones.includes("romantic"),
  },
  { slug: "funny", name: "Funny", title: "Funny Cards", match: (c) => c.tones.includes("funny") },
  // Recipient boxes on the homepage
  { slug: "for-her", name: "For her", title: "Cards for Her", match: byRecipient("wife", "mom", "sister", "girlfriend", "grandma") },
  { slug: "for-him", name: "For him", title: "Cards for Him", match: byRecipient("husband", "dad", "brother", "boyfriend", "grandpa") },
  { slug: "wife", name: "Wife", title: "Cards for Your Wife", parent: "for-her", match: byRecipient("wife", "partner") },
  { slug: "mom", name: "Mom", title: "Cards for Mom", parent: "for-her", match: byRecipient("mom") },
  { slug: "sister", name: "Sister", title: "Cards for Your Sister", parent: "for-her", match: byRecipient("sister") },
  { slug: "best-friend", name: "Best friend", title: "Cards for Your Best Friend", match: byRecipient("friend") },
  { slug: "husband", name: "Husband", title: "Cards for Your Husband", parent: "for-him", match: byRecipient("husband", "partner") },
  { slug: "dad", name: "Dad", title: "Cards for Dad", parent: "for-him", match: byRecipient("dad") },
  { slug: "brother", name: "Brother", title: "Cards for Your Brother", parent: "for-him", match: byRecipient("brother") },
  { slug: "grandpa", name: "Grandpa", title: "Cards for Grandpa", parent: "for-him", match: byRecipient("grandpa") },
  // Sympathy box on the homepage (all sympathy cards until there are enough to split)
  { slug: "loss-of-a-parent", name: "Loss of a parent", title: "Sympathy: Loss of a Parent", parent: "sympathy", match: byOccasion("sympathy") },
  { slug: "loss-of-a-pet", name: "Loss of a pet", title: "Sympathy: Loss of a Pet", parent: "sympathy", match: byOccasion("sympathy") },
];

const categoryMap = new Map(categoryList.map((c) => [c.slug, c]));

export function getCategory(slug: string): Category | undefined {
  return categoryMap.get(slug);
}

export function getCategories(): Category[] {
  return categoryList;
}

/** Breadcrumb chain, root first, ending with the category itself */
export function categoryTrail(cat: Category): Category[] {
  const trail: Category[] = [cat];
  let p = cat.parent ? categoryMap.get(cat.parent) : undefined;
  while (p) {
    trail.unshift(p);
    p = p.parent ? categoryMap.get(p.parent) : undefined;
  }
  return trail;
}

export const href = {
  category: (slug: string) => `/c/${slug}`,
  card: (slug: string) => `/cards/${slug}`,
  artist: (slug: string) => `/artists/${slug}`,
  search: (q: string) => `/search?q=${encodeURIComponent(q)}`,
};

// ---------------------------------------------------------------------------
// Cards and artists
// ---------------------------------------------------------------------------

export function getCards(): Card[] {
  return cards;
}

export function getCard(slug: string): Card | undefined {
  return cards.find((c) => c.slug === slug);
}

export function getArtists(): Artist[] {
  return artists;
}

export function getArtist(slug: string): Artist | undefined {
  return artists.find((a) => a.slug === slug);
}

export function artistOf(card: Card): Artist {
  const a = getArtist(card.artistSlug);
  if (!a) throw new Error(`Unknown artist ${card.artistSlug}`);
  return a;
}

export function cardsByArtist(slug: string): Card[] {
  return cards.filter((c) => c.artistSlug === slug);
}

export function cardsInCategory(slug: string): Card[] {
  const cat = getCategory(slug);
  return cat ? sortCards(cards.filter(cat.match), cat.sort ?? "featured") : [];
}

export function bestSellers(n = 6, filter: (c: Card) => boolean = () => true): Card[] {
  return sortCards(cards.filter(filter), "best").slice(0, n);
}

export function newArrivals(n = 6): Card[] {
  return sortCards(cards, "new").slice(0, n);
}

/** Cards that share an occasion or feeling with this one, best sellers first */
export function relatedCards(card: Card, n = 6): Card[] {
  return sortCards(
    cards.filter(
      (c) =>
        c.slug !== card.slug &&
        (c.feeling === card.feeling || c.occasions.some((o) => card.occasions.includes(o))),
    ),
    "best",
  ).slice(0, n);
}

export function searchCards(q: string): Card[] {
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return sortCards(cards, "featured");
  return sortCards(
    cards.filter((c) => {
      const artist = SHOW_ARTISTS ? (getArtist(c.artistSlug)?.name ?? "") : "";
      const hay = [
        c.title,
        artist,
        c.word,
        c.poem.join(" "),
        c.description,
        ...c.occasions.map((o) => occasionLabels[o]),
        ...c.tones.map((t) => toneLabels[t]),
        feelingLabels[c.feeling],
      ]
        .join(" ")
        .toLowerCase();
      return words.every((w) => hay.includes(w));
    }),
    "featured",
  );
}

// ---------------------------------------------------------------------------
// Sorting and prices
// ---------------------------------------------------------------------------

export type SortKey = "featured" | "best" | "new" | "price-asc" | "price-desc";

export const sortOptions: { key: SortKey; label: string }[] = [
  { key: "featured", label: "Featured" },
  { key: "best", label: "Best selling" },
  { key: "new", label: "Newest" },
  { key: "price-asc", label: "Price: low to high" },
  { key: "price-desc", label: "Price: high to low" },
];

export function basePrice(c: Card): number {
  return c.sizes[0].priceCents;
}

export function sortCards(list: Card[], key: SortKey): Card[] {
  const out = [...list];
  switch (key) {
    case "best":
      return out.sort((a, b) => a.rank - b.rank);
    case "new":
      return out.sort((a, b) => b.added - a.added);
    case "price-asc":
      return out.sort((a, b) => basePrice(a) - basePrice(b) || a.rank - b.rank);
    case "price-desc":
      return out.sort((a, b) => basePrice(b) - basePrice(a) || a.rank - b.rank);
    default:
      // Featured: real cards first, then best sellers
      return out.sort(
        (a, b) => Number(!!b.photo) - Number(!!a.photo) || a.rank - b.rank,
      );
  }
}

export function formatPrice(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}

export function splitPrice(cents: number): { whole: string; cents: string } {
  const [whole, c] = (cents / 100).toFixed(2).split(".");
  return { whole, cents: c };
}
