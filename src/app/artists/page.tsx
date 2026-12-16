import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArtistPortrait } from "@/components/ArtistPortrait";
import { CoverFor } from "@/components/CardCover";
import { Underline } from "@/components/icons";
import { PageShell } from "@/components/PageShell";
import { SHOW_ARTISTS } from "@/lib/flags";
import { getArtists, getCards, href, sortCards } from "@/lib/catalog";

export function generateMetadata(): Metadata {
  if (!SHOW_ARTISTS) return {};
  return {
    title: "Our Artists",
    description: "Every cover is drawn by hand, by a real person with a pen. Meet the artists behind Dynasty Letters.",
  };
}

const numberWords = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];

/** Our Artists (design/screens/Artists.dc.html) */
export default async function ArtistsPage() {
  if (!SHOW_ARTISTS) notFound();
  const artists = getArtists();
  const all = await getCards();
  const total = all.length;

  return (
    <PageShell active="Our Artists">
      <main className="mx-auto box-border w-full max-w-[1440px] px-4 pb-12 pt-[18px] md:px-6">
        <nav aria-label="Breadcrumb" className="flex gap-2 text-[13px] text-muted">
          <Link href="/">Home</Link>
          <span aria-hidden="true">›</span>
          <span className="text-ink">Our Artists</span>
        </nav>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-[640px]">
            <h1 className="relative m-0 inline-block font-serif text-[36px] font-semibold leading-[1.05] md:text-[44px]">
              Our Artists
              <Underline className="absolute -bottom-[7px] left-0 h-[9px] w-full" />
            </h1>
            <p className="mb-0 mt-4 text-base leading-[1.6]">
              Every cover is drawn by hand, by a real person with a pen. Meet the {numberWords[artists.length] ?? artists.length} artists behind the store.
            </p>
          </div>
          <span className="text-sm text-muted">
            {artists.length} artists · {total} cards
          </span>
        </div>

        <div className="mt-7 grid gap-5" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(min(380px, 100%), 1fr))" }}>
          {artists.map((a) => {
            const cards = all.filter((c) => c.artistSlug === a.slug);
            const covers = sortCards(cards, "best").slice(0, 3);
            return (
              <article key={a.slug} className="flex flex-col gap-4 rounded-brand border border-line bg-white p-[22px]">
                <div className="flex items-center gap-[18px]">
                  <div className="w-[112px] flex-none">
                    <ArtistPortrait variant={a.portrait} bg={a.portraitBg} who={a.name} />
                  </div>
                  <div className="min-w-0">
                    <h2 className="m-0 font-serif text-[28px] font-semibold leading-[1.1]">{a.name}</h2>
                    <p className="mb-0 mt-1.5 text-sm leading-normal">{a.line}</p>
                    <div className="mt-1.5 text-[13px] text-muted">
                      {cards.length} {cards.length === 1 ? "card" : "cards"} · {a.home}
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2.5">
                  {covers.map((c) => (
                    <Link key={c.slug} href={href.card(c.slug)} aria-label={c.title} className="grid h-[120px] place-items-center rounded-md bg-tile">
                      <span className="block w-[62px] shadow-[0_5px_10px_rgba(43,42,46,0.16)]">
                        <CoverFor card={c} sizes="80px" />
                      </span>
                    </Link>
                  ))}
                </div>
                <Link
                  href={href.artist(a.slug)}
                  className="grid h-11 place-items-center rounded-brand border border-charcoal bg-white text-sm font-semibold text-ink no-underline hover:text-ink"
                >
                  See their cards
                </Link>
              </article>
            );
          })}
        </div>

        <section aria-labelledby="join-h" className="mt-7 flex flex-wrap items-center gap-6 rounded-brand bg-charcoal px-6 py-8 text-ivory md:px-10">
          <div className="flex-[1_1_420px]">
            <div className="font-hand text-[22px] text-gold-light">draw with us</div>
            <h2 id="join-h" className="mb-2 mt-0.5 font-serif text-[34px] font-semibold leading-[1.1]">
              Become a Dynasty Letters artist
            </h2>
            <p className="m-0 max-w-[520px] text-[15px] leading-[1.55] text-ivory-muted">
              Send us a few drawings. If they feel like ours, we&apos;ll pair them with a poem and put your name on the card.
            </p>
          </div>
          <a href="#" className="inline-flex h-12 items-center rounded-brand bg-gold px-[26px] text-[15px] font-semibold text-ink no-underline hover:text-ink">
            Share your work
          </a>
        </section>
      </main>
    </PageShell>
  );
}
