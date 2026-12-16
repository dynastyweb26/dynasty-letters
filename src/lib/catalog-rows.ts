/**
 * Maps dl_products rows to the Card shape the pages use. Pure (no I/O) so it can be
 * tested against a snapshot of real rows.
 */
import { cards as mockCards, type Card, type CardSize, type Feeling, type Motif, type Occasion, type Recipient, type SizeId, type Tone } from "./mock";

export type ProductRow = {
  slug: string;
  title: string;
  description: string | null;
  price_cents: number;
  sizes: { id: string; name?: string; dim?: string; price_cents: number }[];
  occasions: string[];
  tones: string[];
  recipients: string[];
  cover_url: string | null;
  inside_url: string | null;
  photo_url: string | null;
  default_poem: string | null;
  sort_order: number;
  category: string;
  is_new: boolean;
  inside_line: string | null;
  about: string | null;
  created_at: string;
  artist: { slug: string } | null;
};

/** Columns to select (keeps the query and the mapper in sync) */
export const PRODUCT_COLUMNS =
  "slug, title, description, price_cents, sizes, occasions, tones, recipients, cover_url, inside_url, photo_url, default_poem, sort_order, category, is_new, inside_line, about, created_at, artist:dl_artists(slug)";

const OCCASIONS = new Set<string>([
  "valentines-day", "anniversary", "just-because", "engagement", "wedding", "i-miss-you", "birthday", "graduation", "new-baby",
  "sympathy", "get-well", "encouragement", "thinking-of-you", "thank-you", "appreciation", "mothers-day", "fathers-day", "christmas",
]);
const TONES = new Set<string>(["romantic", "funny", "faith", "heartfelt"]);
const RECIPIENTS = new Set<string>([
  "wife", "husband", "girlfriend", "boyfriend", "partner", "mom", "dad", "sister", "brother", "grandma", "grandpa", "friend", "anyone",
]);
const FEELINGS = new Set<string>(["celebrate", "love", "comfort", "thanks", "holidays"]);

/**
 * Drawn placeholder cover art (motif, word, tint) lives in code, not the database.
 * It is only used until a card has real art (cover_url or photo_url).
 */
const placeholderArt = new Map(mockCards.map((c) => [c.slug, { motif: c.motif, word: c.word, tint: c.tint }]));
const DEFAULT_ART: { motif: Motif; word: string; tint: string } = { motif: "heart", word: " ", tint: "#FBF6EA" };

export function rowToCard(r: ProductRow): Card {
  const art = placeholderArt.get(r.slug) ?? DEFAULT_ART;
  const sizes: CardSize[] = (r.sizes ?? []).map((s) => ({
    id: s.id as SizeId,
    name: s.name ?? s.id,
    dim: s.dim ?? "",
    priceCents: s.price_cents,
    // Design marks Large as the favorite size
    favorite: s.id === "lg",
  }));
  if (!sizes.length) sizes.push({ id: "std", name: "Standard", dim: "5 × 7 in", priceCents: r.price_cents });
  const poem = (r.default_poem ?? "").split("\n");

  return {
    slug: r.slug,
    title: r.title,
    artistSlug: r.artist?.slug ?? "dynasty-letters",
    sizes,
    occasions: r.occasions.filter((o) => OCCASIONS.has(o)) as Occasion[],
    feeling: (FEELINGS.has(r.category) ? r.category : "love") as Feeling,
    recipients: r.recipients.filter((x) => RECIPIENTS.has(x)) as Recipient[],
    tones: r.tones.filter((t) => TONES.has(t)) as Tone[],
    inside: r.default_poem?.trim() ? "poem" : "blank",
    motif: art.motif,
    word: art.word,
    tint: art.tint,
    photo: r.cover_url ?? r.photo_url ?? undefined,
    insideLine: r.inside_line ?? "",
    poem: r.default_poem?.trim() ? poem : [],
    description: r.description ?? "",
    about: (r.about ?? "").split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean),
    isNew: r.is_new,
    rank: r.sort_order,
    added: Date.parse(r.created_at),
  };
}
