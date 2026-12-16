import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArtistPortrait } from "@/components/ArtistPortrait";
import { PageShell } from "@/components/PageShell";
import { SHOW_ARTISTS } from "@/lib/flags";
import { cardsByArtist, getArtist, getArtists, occasionLabels } from "@/lib/catalog";
import { toFilterCard } from "@/lib/filters";
import { ArtistCards } from "./ArtistCards";

export function generateStaticParams() {
  return getArtists().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/artists/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const a = SHOW_ARTISTS ? getArtist(slug) : undefined;
  return a ? { title: a.name, description: a.line } : {};
}

/** Artist profile (design/screens/ArtistProfile.dc.html). Average rating is left out until reviews exist. */
export default async function ArtistPage({ params }: PageProps<"/artists/[slug]">) {
  if (!SHOW_ARTISTS) notFound();
  const { slug } = await params;
  const artist = getArtist(slug);
  if (!artist) notFound();

  const cards = await cardsByArtist(artist.slug);
  const firstName = artist.name.split(" ")[0];

  // Chips: the artist's most common occasions
  const counts = new Map<string, number>();
  cards.forEach((c) => c.occasions.forEach((o) => counts.set(o, (counts.get(o) ?? 0) + 1)));
  const chips = [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([key]) => ({ key, label: occasionLabels[key as keyof typeof occasionLabels] }));

  return (
    <PageShell active="Our Artists">
      <main className="mx-auto box-border w-full max-w-[1440px] px-4 pb-12 pt-[18px] md:px-6">
        <nav aria-label="Breadcrumb" className="flex gap-2 text-[13px] text-muted">
          <Link href="/">Home</Link>
          <span aria-hidden="true">›</span>
          <Link href="/artists">Our Artists</Link>
          <span aria-hidden="true">›</span>
          <span className="text-ink">{artist.name}</span>
        </nav>

        <section aria-labelledby="ap-h" className="mt-3.5 flex flex-wrap items-start gap-9 rounded-brand border border-line bg-white px-6 py-8 md:px-9">
          <div className="w-[220px] flex-none">
            <ArtistPortrait variant={artist.portrait} bg={artist.portraitBg} who={artist.name} />
          </div>
          <div className="min-w-0 flex-[1_1_480px]">
            <div className="text-[13px] text-muted">
              {artist.role} · {artist.home}
            </div>
            <h1 id="ap-h" className="mb-0 mt-1 font-serif text-[40px] font-semibold leading-[1.05] md:text-5xl">
              {artist.name}
            </h1>
            <div className="mt-2 inline-block -rotate-1 font-hand text-2xl text-charcoal">&ldquo;{artist.quote}&rdquo;</div>
            {artist.bio.map((p, i) => (
              <p key={i} className={`mb-0 max-w-[680px] text-base leading-[1.7] ${i === 0 ? "mt-3.5" : "mt-2.5"}`}>
                {p}
              </p>
            ))}
            <dl className="mb-0 mt-5 flex flex-wrap gap-x-9 gap-y-3.5 text-sm">
              <div>
                <dt className="text-xs text-muted">Cards</dt>
                <dd className="mb-0 ml-0 mt-0.5 text-lg font-semibold">{cards.length}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted">With Dynasty Letters since</dt>
                <dd className="mb-0 ml-0 mt-0.5 text-lg font-semibold">{artist.since}</dd>
              </div>
            </dl>
          </div>
        </section>

        <ArtistCards firstName={firstName} cards={cards.map(toFilterCard)} chips={chips} />
      </main>
    </PageShell>
  );
}
