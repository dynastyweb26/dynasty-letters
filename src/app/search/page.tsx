import type { Metadata } from "next";
import { Suspense } from "react";
import { CatalogResults } from "@/components/CatalogResults";
import { PageShell } from "@/components/PageShell";
import { getCategory, searchCards } from "@/lib/catalog";
import { filterLabels, toFilterCard } from "@/lib/filters";

export const metadata: Metadata = { title: "Search" };

/** Search results reuse the category layout (design/screens/Category.dc.html) */
export default function SearchPage({ searchParams }: PageProps<"/search">) {
  return (
    <PageShell>
      <Suspense fallback={<div className="min-h-[60vh]" />}>
        <Results searchParams={searchParams} />
      </Suspense>
    </PageShell>
  );
}

async function Results({ searchParams }: { searchParams: PageProps<"/search">["searchParams"] }) {
  const sp = await searchParams;
  const q = (Array.isArray(sp.q) ? sp.q[0] : sp.q)?.trim() ?? "";
  const occ = Array.isArray(sp.occasion) ? sp.occasion[0] : sp.occasion;
  const cat = occ ? getCategory(occ) : undefined;

  let cards = await searchCards(q);
  if (cat) cards = cards.filter(cat.match);

  const title = q ? `Results for “${q}”` : cat ? cat.title : "All Cards";
  const crumbs = [{ label: "Home", href: "/" }, { label: "Search" }];

  return (
    <CatalogResults key={`${q}|${occ ?? ""}`} title={title} crumbs={crumbs} cards={cards.map(toFilterCard)} labels={filterLabels} />
  );
}
