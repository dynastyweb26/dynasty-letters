import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/PageShell";
import { ProductTile } from "@/components/ProductTile";
import {
  cardsByArtist,
  creditOf,
  feelingLabels,
  getArtist,
  getCard,
  getCards,
  href,
  occasionLabels,
  relatedCards,
  toneLabels,
  type Card,
} from "@/lib/catalog";
import { SHOW_ARTISTS } from "@/lib/flags";
import { deliveryPromo } from "@/lib/mock";
import type { NavLabel } from "@/lib/nav";
import { toTile, toTiles } from "@/lib/tiles";
import { PairsWellWith } from "./PairsWellWith";
import { ProductView, type ProductData } from "./ProductView";

export async function generateStaticParams() {
  return (await getCards()).map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/cards/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const card = await getCard(slug);
  if (!card) return {};
  return {
    title: card.title,
    description: card.description,
    openGraph: card.photo ? { images: [card.photo] } : undefined,
  };
}

/** Which sub-nav item to highlight for a card */
function navFor(card: Card): NavLabel | undefined {
  if (card.feeling === "love") return "Love";
  if (card.occasions.includes("birthday")) return "Birthday";
  if (card.occasions.includes("sympathy")) return "Sympathy";
  if (card.occasions.includes("thank-you")) return "Thank You";
  return undefined;
}

export default async function ProductPage({ params }: PageProps<"/cards/[slug]">) {
  const { slug } = await params;
  const card = await getCard(slug);
  if (!card) notFound();

  // Artist block only when artists are shown; otherwise the studio credit is used
  const artist = SHOW_ARTISTS ? getArtist(card.artistSlug) : undefined;
  const credit = creditOf(card);
  const feeling = feelingLabels[card.feeling];
  const related = await relatedCards(card, 6);
  const artistCount = artist ? (await cardsByArtist(artist.slug)).length : 0;
  const firstName = artist?.name.split(" ")[0] ?? "";

  const data: ProductData = {
    slug: card.slug,
    title: card.title,
    kind: `${feeling} card`,
    description: card.description,
    poem: card.poem,
    sizes: card.sizes,
    tags: [
      ...card.occasions.map((o) => ({ label: occasionLabels[o], href: href.category(o) })),
      ...card.tones.map((t) => ({ label: toneLabels[t], href: href.category(t === "romantic" || t === "funny" ? t : card.feeling) })),
    ].filter((t, i, all) => all.findIndex((x) => x.label === t.label) === i),
    crumbs: [
      { label: "Home", href: "/" },
      { label: feeling, href: href.category(card.feeling) },
      // Love cards with a romantic tone sit under Love › Romantic (Product board)
      card.feeling === "love" && card.tones.includes("romantic")
        ? { label: "Romantic", href: href.category("romantic") }
        : { label: occasionLabels[card.occasions[0]], href: href.category(card.occasions[0]) },
    ],
    artist: credit,
    stage: {
      title: card.title,
      motif: card.motif,
      word: card.word,
      tint: card.tint,
      photo: card.photo,
      insideLine: card.insideLine,
    },
    promo: { arrivesBy: deliveryPromo.arrivesBy, cutoffNote: deliveryPromo.cutoffNote },
  };

  const pairs = [card, ...related.slice(0, 2)].map((c) => ({
    slug: c.slug,
    title: c.title,
    note: c.slug === card.slug ? c.title : `by ${creditOf(c).name}`,
    priceCents: c.sizes[0].priceCents,
    motif: c.motif,
    word: c.word,
    tint: c.tint,
    photo: c.photo,
  }));

  return (
    <PageShell active={navFor(card)}>
      <main className="mx-auto box-border w-full max-w-[1440px] px-4 pt-3 md:px-6 md:pt-4">
        <ProductView data={data} mobilePairs={toTiles(related.slice(0, 3))} />

        <div className="hidden md:block">
          <PairsWellWith items={pairs} />

          <section aria-labelledby="about-h" className="relative mt-6 rounded-brand border border-line bg-white px-6 py-[22px]">
            <h2 id="about-h" className="mb-3 mt-0 font-serif text-[27px] font-semibold">
              About this card
            </h2>
            {card.about.map((p, i) => (
              <p key={i} className={`m-0 max-w-[900px] text-[15px] leading-[1.65] ${i < card.about.length - 1 ? "mb-3" : ""}`}>
                {p}
              </p>
            ))}
            {artist ? (
            <div className="mt-[18px] flex items-center gap-3 border-t border-line pt-4">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-note font-serif text-xl font-semibold">{artist.initials}</span>
              <span className="text-sm leading-[1.4]">
                <strong className="font-semibold">{artist.name}</strong>
                <br />
                <Link href={href.artist(artist.slug)}>
                  See all {artistCount} cards by {firstName}
                </Link>
              </span>
            </div>
            ) : null}
          </section>

          <section aria-labelledby="more-h" className="mt-6 rounded-brand border border-line bg-white px-5 pb-6 pt-5">
            <div className="mb-[18px] flex items-baseline gap-[18px]">
              <h2 id="more-h" className="m-0 font-serif text-[27px] font-semibold">
                More {feeling.toLowerCase()} cards
              </h2>
              <Link href={href.category(card.feeling)} className="text-sm font-medium">
                See all
              </Link>
            </div>
            <div className="grid gap-5" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(190px, 1fr))" }}>
              {related.map((c) => (
                <ProductTile key={c.slug} card={toTile(c)} />
              ))}
            </div>
          </section>
          <div className="h-12" />
        </div>
      </main>
    </PageShell>
  );
}
