import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CatalogResults } from "@/components/CatalogResults";
import { PageShell } from "@/components/PageShell";
import { categoryTrail, getCards, getCategories, getCategory, href } from "@/lib/catalog";
import { filterLabels, toFilterCard } from "@/lib/filters";
import type { NavLabel } from "@/lib/nav";

export function generateStaticParams() {
  return getCategories().map((c) => ({ occasion: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/c/[occasion]">): Promise<Metadata> {
  const { occasion } = await params;
  const cat = getCategory(occasion);
  return cat ? { title: cat.title, description: `${cat.title} with original poems inside, hand-designed by Dynasty Letters artists.` } : {};
}

const navBySlug: Record<string, NavLabel> = {
  "best-sellers": "Best Sellers",
  new: "New",
  love: "Love",
  romantic: "Love",
  "just-because": "Love",
  "i-miss-you": "Love",
  birthday: "Birthday",
  sympathy: "Sympathy",
  "loss-of-a-parent": "Sympathy",
  "loss-of-a-pet": "Sympathy",
  "thank-you": "Thank You",
};

/** Category page (design/screens/Category.dc.html) */
export default async function CategoryPage({ params }: PageProps<"/c/[occasion]">) {
  const { occasion } = await params;
  const cat = getCategory(occasion);
  if (!cat) notFound();

  const trail = categoryTrail(cat);
  const crumbs =
    cat.slug === "all"
      ? [{ label: "Home", href: "/" }, { label: "Cards" }]
      : [
          { label: "Home", href: "/" },
          { label: "Cards", href: href.category("all") },
          ...trail.slice(0, -1).map((c) => ({ label: c.name, href: href.category(c.slug) })),
          { label: cat.name },
        ];

  return (
    <PageShell active={navBySlug[cat.slug] ?? navBySlug[trail[0].slug]}>
      <CatalogResults
        key={cat.slug}
        title={cat.title}
        crumbs={crumbs}
        cards={(await getCards()).filter(cat.match).map(toFilterCard)}
        labels={filterLabels}
        defaultSort={cat.sort}
      />
    </PageShell>
  );
}
