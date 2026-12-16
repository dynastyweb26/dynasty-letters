import { artistOf, type Card } from "./catalog";
import type { TileCard } from "@/components/ProductTile";

/** Server-side: shape catalog cards for ProductTile (a client component). */
export function toTile(card: Card): TileCard {
  const a = artistOf(card);
  return {
    slug: card.slug,
    title: card.title,
    motif: card.motif,
    word: card.word,
    tint: card.tint,
    photo: card.photo,
    poem: card.poem,
    isNew: card.isNew,
    sizes: card.sizes,
    artistName: a.name,
    artistSlug: a.slug,
  };
}

export const toTiles = (list: Card[]) => list.map(toTile);
