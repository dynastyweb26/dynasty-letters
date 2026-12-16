/** Pure helpers that are safe in client components (no data access). */

export const href = {
  category: (slug: string) => `/c/${slug}`,
  card: (slug: string) => `/cards/${slug}`,
  artist: (slug: string) => `/artists/${slug}`,
  search: (q: string) => `/search?q=${encodeURIComponent(q)}`,
};

export function formatPrice(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}

export function splitPrice(cents: number): { whole: string; cents: string } {
  const [whole, c] = (cents / 100).toFixed(2).split(".");
  return { whole, cents: c };
}
