import type { FilterCard } from "@/components/CatalogResults";
import { occasionLabels, recipientLabels, toneLabels, type Card } from "./catalog";
import { toTile } from "./tiles";

/** Server-side: shape catalog cards for CatalogResults */
export function toFilterCard(c: Card): FilterCard {
  return {
    ...toTile(c),
    occasions: c.occasions,
    recipients: c.recipients,
    tones: c.tones,
    inside: c.inside,
    priceCents: c.sizes[0].priceCents,
    rank: c.rank,
    added: c.added,
    real: !!c.photo,
  };
}

export const filterLabels = {
  occasions: occasionLabels as Record<string, string>,
  recipients: recipientLabels as Record<string, string>,
  tones: toneLabels as Record<string, string>,
};
