import Link from "next/link";
import { CardCover, CoverFor } from "@/components/CardCover";
import { InkCircle, InkFrame, Underline } from "@/components/icons";
import { PageShell } from "@/components/PageShell";
import { ProductTile } from "@/components/ProductTile";
import { bestSellers, getCards, newArrivals } from "@/lib/catalog";
import { deliveryPromo, type Motif } from "@/lib/mock";
import { valentinesHref } from "@/lib/nav";
import { toTiles } from "@/lib/tiles";
import { FeaturedRow } from "./_home/FeaturedRow";
import { RecentlyViewed } from "./_home/RecentlyViewed";

/**
 * Homepage. Desktop: design/screens/Main.dc.html. Mobile (< md): HomeMobile.dc.html.
 */

type Q = { label: string; href: string; motif: Motif; word: string; tint?: string };
const q = (label: string, slug: string, motif: Motif, word: string, tint?: string): Q => ({ label, href: `/c/${slug}`, motif, word, tint });

const bubbles: { label: string; slug: string; motif: Motif; tint: string; bg: string; isNew?: boolean }[] = [
  { label: "Love", slug: "love", motif: "heart", tint: "#FBF6EA", bg: "#F1E4C2" },
  { label: "Birthday", slug: "birthday", motif: "balloons", tint: "#FBF6EA", bg: "#EFE8DA" },
  { label: "Anniversary", slug: "anniversary", motif: "seal", tint: "#F6EFE2", bg: "#F3ECDF" },
  { label: "Sympathy", slug: "sympathy", motif: "lily", tint: "#F3EEE6", bg: "#E9E6E1" },
  { label: "Thank You", slug: "thank-you", motif: "branch", tint: "#F6EFE2", bg: "#EDE9DA" },
  { label: "Get Well", slug: "get-well", motif: "sun", tint: "#FBF6EA", bg: "#F3ECDF" },
  { label: "New Baby", slug: "new-baby", motif: "sun", tint: "#F7F0EC", bg: "#F3E7E3", isNew: true },
  { label: "Wedding", slug: "wedding", motif: "birds", tint: "#FBF6EA", bg: "#EFE8DA" },
  { label: "Graduation", slug: "graduation", motif: "moon", tint: "#F3EEE6", bg: "#E9E6E1" },
  { label: "Just Because", slug: "just-because", motif: "birds", tint: "#F7F0EC", bg: "#F1E4C2" },
];
const mobileBubbles = ["Love", "Birthday", "Sympathy", "Thank You", "Get Well", "Wedding"].map((l) => bubbles.find((b) => b.label === l)!);

const feel = [q("Celebrate", "celebrate", "balloons", "cheers"), q("Love", "love", "heart", "always"), q("Comfort", "comfort", "lily", "with you", "#F3EEE6"), q("Thanks", "thanks", "branch", "thank you", "#F6EFE2")];

const boxes: { title: string; more: string; moreHref: string; items: Q[] }[] = [
  { title: "Shop by feeling", more: "Explore every feeling", moreHref: "/c/all", items: feel },
  {
    title: "For her",
    more: "See all cards for her",
    moreHref: "/c/for-her",
    items: [q("Wife", "wife", "heart", "my love", "#F7F0EC"), q("Mom", "mom", "branch", "mom", "#FBF6EA"), q("Sister", "sister", "birds", "sister", "#F6EFE2"), q("Best friend", "best-friend", "sun", "my person", "#F3EEE6")],
  },
  {
    title: "For him",
    more: "See all cards for him",
    moreHref: "/c/for-him",
    items: [q("Husband", "husband", "seal", "yours", "#F6EFE2"), q("Dad", "dad", "moon", "dad", "#F3EEE6"), q("Brother", "brother", "sun", "brother"), q("Grandpa", "grandpa", "branch", "grandpa", "#F7F0EC")],
  },
  {
    title: "Sympathy",
    more: "See all sympathy cards",
    moreHref: "/c/sympathy",
    items: [q("Loss of a parent", "loss-of-a-parent", "lily", "with you", "#F3EEE6"), q("Loss of a pet", "loss-of-a-pet", "birds", "remembering", "#F6EFE2"), q("Thinking of you", "thinking-of-you", "branch", "thinking of you"), q("Get well", "get-well", "sun", "better days", "#F7F0EC")],
  },
];

const linkUnderline = "font-semibold underline underline-offset-[3px]";

export default async function Home() {
  const [best, bestAll, fresh, all] = await Promise.all([
    bestSellers(6, (c) => c.feeling === "love"),
    bestSellers(6),
    newArrivals(6),
    getCards(),
  ]);
  const allTiles = toTiles(all);

  return (
    <PageShell mobileHeader="home">
      <main className="w-full">
        {/* ================================================= Desktop */}
        <div className="hidden md:block">
          <div className="border-b border-line bg-white">
            <div className="mx-auto box-border flex max-w-[1440px] flex-wrap items-center gap-3 px-6 py-[11px] text-sm">
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2B2A2E" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
                <path d="M3.5 10 H20.5 M8 3 V7 M16 3 V7" />
                <path d="M12 17.6 C10 16.3 9.4 15.1 10 14.3 C10.6 13.6 11.6 13.8 12 14.6 C12.4 13.8 13.4 13.6 14 14.3 C14.6 15.1 14 16.3 12 17.6 Z" fill="#C9A24B" stroke="#8A6A1F" strokeWidth="1" />
              </svg>
              <span>
                <strong className="font-semibold">{deliveryPromo.banner}</strong> Order by <strong className="font-semibold">{deliveryPromo.standardBy}</strong> for standard delivery, or by{" "}
                <strong className="font-semibold">{deliveryPromo.expressBy}</strong> with Express.
              </span>
              <Link href={valentinesHref} className="ml-auto font-medium">
                Shop Valentine&apos;s cards
              </Link>
            </div>
          </div>

          <section aria-label="Featured" className="relative mx-auto box-border max-w-[1440px] px-6 pt-5">
            <FeaturedRow>
              <Link
                href={valentinesHref}
                className="relative box-border flex h-[400px] min-w-[280px] flex-[0_0_calc((100%-48px)/4)] snap-start flex-col overflow-hidden rounded-brand bg-charcoal px-6 pt-[26px] text-ivory no-underline hover:text-ivory"
              >
                <span className="text-[13px] font-medium text-gold-light">Valentine&apos;s Shop</span>
                <span className="mt-2 font-serif text-4xl font-semibold leading-[1.05]">
                  Say it like
                  <br />
                  you mean it
                </span>
                <span className="mt-2.5 text-sm text-ivory-muted">Love cards with original poems, from $5.99</span>
                <span className={`mt-2 text-sm text-gold-light ${linkUnderline}`}>Shop Valentine&apos;s</span>
                <FannedCovers />
              </Link>

              <Link
                href="/custom-poem"
                className="relative box-border flex h-[400px] min-w-[280px] flex-[0_0_calc((100%-48px)/4)] snap-start flex-col overflow-hidden rounded-brand bg-white p-[26px_24px] text-ink no-underline hover:text-ink"
              >
                <InkFrame className="absolute inset-1 h-[calc(100%-8px)] w-[calc(100%-8px)]" />
                <span className="text-[13px] font-medium text-muted">Custom Poem</span>
                <span className="mt-2 font-serif text-4xl font-semibold leading-[1.05]">
                  Words written
                  <br />
                  just for them
                </span>
                <span className="relative ml-[18px] mr-2 mt-[26px] block -rotate-[2.2deg] bg-note px-[18px] pb-5 pt-[18px] font-hand text-[22px] leading-[1.2] text-charcoal shadow-[0_6px_14px_rgba(43,42,46,0.14)]">
                  <span className="absolute -top-[9px] left-1/2 block h-4 w-4 rounded-full bg-sale shadow-[0_2px_3px_rgba(0,0,0,0.25)]" />
                  For Grandma&apos;s 90th: her garden, Sunday pancakes, and how she still hums while she cooks.
                </span>
                <span className={`mt-auto text-sm text-link ${linkUnderline}`}>Request a custom poem</span>
                <svg aria-hidden="true" width="90" height="60" viewBox="0 0 90 60" className="absolute bottom-[18px] right-5">
                  <path d="M6 10 C22 4 44 8 56 22 C64 32 66 42 66 52" fill="none" stroke="#2B2A2E" strokeWidth="1.4" strokeLinecap="round" />
                  <path d="M58 44 L66 53 L73 44" fill="none" stroke="#2B2A2E" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>

              <HeroCardsTile kicker="Best Sellers" title={["Loved most", "this week"]} cta="See all best sellers" href="/c/best-sellers" cards={bestAll.slice(0, 2)} />
              <HeroCardsTile kicker="New Arrivals" title={["Fresh ink from", "our artists"]} cta="See what's new" href="/c/new" cards={fresh.slice(0, 2)} circled />
            </FeaturedRow>
          </section>

          <section aria-labelledby="occ-h" className="mx-auto box-border max-w-[1440px] px-6 pt-8">
            <h2 id="occ-h" className="relative mb-[18px] mt-0 inline-block font-serif text-[28px] font-semibold">
              Shop by occasion
              <Underline className="absolute -bottom-1.5 left-0 h-2 w-full" />
            </h2>
            <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(104px, 1fr))" }}>
              {bubbles.map((b) => (
                <Bubble key={b.label} b={b} size={108} />
              ))}
            </div>
          </section>

          <section aria-label="Browse" className="mx-auto box-border grid max-w-[1440px] gap-4 px-6 pt-7" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
            {boxes.map((bx) => (
              <div key={bx.title} className="flex flex-col gap-3.5 rounded-brand border border-line bg-white p-5">
                <h2 className="m-0 font-serif text-[25px] font-semibold leading-[1.1]">{bx.title}</h2>
                <div className="grid grid-cols-2 gap-x-3.5 gap-y-3">
                  {bx.items.map((it) => (
                    <Link key={it.label} href={it.href} className="flex flex-col gap-1.5 text-[13px] text-ink no-underline hover:text-link">
                      <span className="grid aspect-square place-items-center rounded-md bg-tile">
                        <span className="block w-[46%] shadow-[0_8px_16px_rgba(43,42,46,0.16)]">
                          <CardCover motif={it.motif} word={it.word} tint={it.tint} />
                        </span>
                      </span>
                      {it.label}
                    </Link>
                  ))}
                </div>
                <Link href={bx.moreHref} className="text-sm font-medium">
                  {bx.more}
                </Link>
              </div>
            ))}
          </section>

          <TileShelf id="bs-h" title="Best Sellers in Love Cards" underline="60%" href="/c/love" tiles={toTiles(best)} />
          <RecentlyViewed all={allTiles} />
          <TileShelf id="na-h" title="New arrivals" underline="100%" href="/c/new" tiles={toTiles(fresh)} />

          <section aria-labelledby="cp-h" className="mx-auto box-border max-w-[1440px] px-6 pb-12 pt-8">
            <div
              className="flex flex-wrap items-center gap-10 rounded-brand px-14 py-12 text-ivory"
              style={{ backgroundColor: "#2B2A2E", backgroundImage: "linear-gradient(160deg, #36353A 0%, #2B2A2E 60%)" }}
            >
              <div className="min-w-0 flex-[1_1_460px]">
                <div className="font-hand text-2xl text-gold-light">custom poem</div>
                <h2 id="cp-h" className="mb-3.5 mt-1 font-serif text-[46px] font-semibold leading-[1.05]">
                  Can&apos;t find the right words?
                  <br />
                  We&apos;ll write them.
                </h2>
                <p className="mb-[22px] mt-0 max-w-[520px] text-base leading-[1.6] text-ivory-muted">
                  Tell us who it&apos;s for and what you want them to feel. One of our poets writes an original poem, you approve every line, and we print and mail the card.
                </p>
                <ol className="m-0 mb-7 flex list-none flex-wrap gap-x-7 gap-y-3.5 p-0 text-sm">
                  {["Tell us about them", "A poet writes it", "You approve, we mail it"].map((s, i) => (
                    <li key={s} className="flex items-center gap-2.5">
                      <span className="grid h-7 w-7 place-items-center rounded-full border-[1.5px] border-gold font-semibold text-gold-light">{i + 1}</span>
                      {s}
                    </li>
                  ))}
                </ol>
                <div className="flex flex-wrap items-center gap-3.5">
                  <Link href="/custom-poem" className="inline-flex h-12 items-center rounded-brand bg-gold px-[26px] text-[15px] font-semibold text-ink no-underline hover:text-ink">
                    Request a custom poem
                  </Link>
                  <Link href="/custom-poem" className="text-[15px] font-medium text-gold-light hover:text-gold-light">
                    Read example poems
                  </Link>
                </div>
              </div>
              <div className="relative h-80 flex-[0_1_400px]">
                <div className="absolute left-[30px] top-2.5 box-border h-[290px] w-[270px] rotate-3 bg-paper px-[30px] py-[34px] font-hand text-[21px] leading-[1.35] text-charcoal shadow-[0_18px_36px_rgba(0,0,0,0.4)]">
                  <div>Ninety springs and still</div>
                  <div>you hum above the stove,</div>
                  <div>the garden knows your hands,</div>
                  <div className="text-link">and so do we...</div>
                  <svg aria-hidden="true" viewBox="0 0 200 20" className="mt-[18px] w-[70%]">
                    <path d="M2 12 C30 6 60 16 92 10 C122 5 150 14 198 8" fill="none" stroke="#C9A24B" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </div>
                <div className="absolute bottom-1.5 right-0 w-[150px] -rotate-[5deg] bg-note px-3.5 py-4 font-hand text-[19px] leading-[1.15] text-charcoal shadow-[0_8px_18px_rgba(0,0,0,0.35)]">
                  Draft 1 is ready. Change anything you like.
                </div>
                <svg aria-hidden="true" width="120" height="120" viewBox="0 0 120 120" className="absolute -bottom-1.5 -left-6">
                  <g fill="none" stroke="#E3C67F" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 104 C36 76 66 42 104 14 C96 38 74 68 40 94 Z" fill="#C9A24B" fillOpacity="0.25" />
                    <path d="M16 104 L8 114" />
                    <path d="M40 94 C58 70 78 46 98 22" strokeWidth="0.9" />
                  </g>
                </svg>
              </div>
            </div>
          </section>
        </div>

        {/* ================================================= Mobile */}
        <div className="md:hidden">
          <div className="border-b border-line bg-white px-4 py-2.5 text-[13px] leading-[1.45]">
            <strong className="font-semibold">{deliveryPromo.bannerShort}</strong> Order by {deliveryPromo.standardBy} for standard delivery.{" "}
            <Link href={valentinesHref}>Shop</Link>
          </div>

          <div className="no-scrollbar flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-1 pt-4">
            <Link
              href={valentinesHref}
              className="relative box-border flex h-[330px] flex-[0_0_310px] snap-start flex-col overflow-hidden rounded-brand bg-charcoal px-5 pt-[22px] text-ivory no-underline hover:text-ivory"
            >
              <span className="text-xs font-medium text-gold-light">Valentine&apos;s Shop</span>
              <span className="mt-1.5 font-serif text-[32px] font-semibold leading-[1.05]">
                Say it like
                <br />
                you mean it
              </span>
              <span className="mt-2 text-[13px] text-ivory-muted">Love cards with poems, from $5.99</span>
              <FannedCovers mobile />
            </Link>
            <Link
              href="/custom-poem"
              className="relative box-border flex h-[330px] flex-[0_0_310px] snap-start flex-col rounded-brand bg-white px-5 py-[22px] text-ink no-underline hover:text-ink"
            >
              <InkFrame className="absolute inset-1 h-[calc(100%-8px)] w-[calc(100%-8px)]" />
              <span className="text-xs font-medium text-muted">Custom Poem</span>
              <span className="mt-1.5 font-serif text-[32px] font-semibold leading-[1.05]">
                Words written
                <br />
                just for them
              </span>
            </Link>
          </div>
          <div aria-hidden="true" className="flex justify-center gap-1.5 pb-1 pt-2">
            <span className="h-1.5 w-[18px] rounded-[3px] bg-charcoal" />
            <span className="h-1.5 w-1.5 rounded-[3px] bg-dot" />
            <span className="h-1.5 w-1.5 rounded-[3px] bg-dot" />
            <span className="h-1.5 w-1.5 rounded-[3px] bg-dot" />
          </div>

          <section aria-labelledby="m-occ" className="pt-[18px]">
            <h2 id="m-occ" className="relative mb-3.5 ml-4 mt-0 inline-block font-serif text-[25px] font-semibold">
              Shop by occasion
              <Underline className="absolute -bottom-1.5 left-0 h-[7px] w-full" />
            </h2>
            <div className="no-scrollbar flex gap-3.5 overflow-x-auto px-4 pb-1">
              {mobileBubbles.map((b) => (
                <Bubble key={b.label} b={{ ...b, tint: "#FBF6EA", isNew: false }} size={76} />
              ))}
            </div>
          </section>

          <section aria-labelledby="m-feel" className="mx-4 mt-5 rounded-brand border border-line bg-white p-4">
            <h2 id="m-feel" className="mb-3 mt-0 font-serif text-[23px] font-semibold">
              Shop by feeling
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {feel.map((it) => (
                <Link key={it.label} href={it.href} className="flex flex-col gap-1.5 text-sm text-ink no-underline">
                  <span className="grid aspect-square place-items-center rounded-md bg-tile">
                    <span className="block w-[48%] shadow-[0_6px_12px_rgba(43,42,46,0.16)]">
                      <CardCover motif={it.motif} word={it.word} />
                    </span>
                  </span>
                  {it.label}
                </Link>
              ))}
            </div>
          </section>

          <MobileShelf id="m-best" title="Best Sellers" href="/c/best-sellers" tiles={toTiles(bestAll)} />

          <section aria-labelledby="m-cp" className="relative mx-4 mt-5 overflow-hidden rounded-brand bg-charcoal px-[22px] py-[26px] text-ivory">
            <div className="font-hand text-[22px] text-gold-light">custom poem</div>
            <h2 id="m-cp" className="mb-2.5 mt-1 font-serif text-[32px] font-semibold leading-[1.05]">
              Can&apos;t find the right words? We&apos;ll write them.
            </h2>
            <p className="mb-4 mt-0 text-[15px] leading-[1.55] text-ivory-muted">
              Tell us who it&apos;s for. A poet writes an original poem, you approve every line, we print and mail it.
            </p>
            <div className="mb-[18px] ml-1.5 -rotate-2 bg-note px-3.5 pb-4 pt-3.5 font-hand text-xl leading-[1.2] text-charcoal">
              For Grandma&apos;s 90th: her garden, Sunday pancakes, and how she hums while she cooks.
            </div>
            <Link href="/custom-poem" className="grid h-12 place-items-center rounded-brand bg-gold text-[15px] font-semibold text-ink no-underline hover:text-ink">
              Request a custom poem
            </Link>
          </section>

          <MobileShelf id="m-new" title="New arrivals" href="/c/new" tiles={toTiles(fresh)} />
          <div className="h-6" />
        </div>
      </main>
    </PageShell>
  );
}

function FannedCovers({ mobile = false }: { mobile?: boolean }) {
  const w = mobile ? "w-[32%]" : "w-[34%]";
  const shadow = mobile ? "shadow-[0_10px_22px_rgba(0,0,0,0.45)]" : "shadow-[0_12px_26px_rgba(0,0,0,0.45)]";
  return (
    <span className={`absolute inset-x-0 block ${mobile ? "-bottom-9 h-40" : "-bottom-10 h-[190px]"}`}>
      <span className={`absolute bottom-0 block -rotate-[9deg] ${w} ${shadow} ${mobile ? "left-[10%]" : "left-[12%]"}`}>
        <CardCover motif="birds" word="hello" tint="#F7F0EC" />
      </span>
      <span className={`absolute bottom-0 block rotate-[8deg] ${w} ${shadow} ${mobile ? "right-[10%]" : "right-[12%]"}`}>
        <CardCover motif="seal" word="yours" tint="#F6EFE2" />
      </span>
      <span className={`absolute block ${w} ${mobile ? "bottom-3 left-[34%] shadow-[0_12px_26px_rgba(0,0,0,0.5)]" : "bottom-3.5 left-[33%] shadow-[0_14px_30px_rgba(0,0,0,0.5)]"}`}>
        <CardCover motif="heart" word="always" tint="#FBF6EA" />
      </span>
    </span>
  );
}

function HeroCardsTile({
  kicker,
  title,
  cta,
  href,
  cards,
  circled = false,
}: {
  kicker: string;
  title: [string, string];
  cta: string;
  href: string;
  cards: Awaited<ReturnType<typeof bestSellers>>;
  circled?: boolean;
}) {
  return (
    <Link
      href={href}
      className="relative box-border flex h-[400px] min-w-[280px] flex-[0_0_calc((100%-48px)/4)] snap-start flex-col rounded-brand border border-line bg-white px-6 py-[26px] text-ink no-underline hover:text-ink"
    >
      <span className="text-[13px] font-medium text-muted">{kicker}</span>
      <span className="relative mt-2 font-serif text-4xl font-semibold leading-[1.05]">
        {title[0]}
        <br />
        {title[1]}
      </span>
      {circled ? (
        <svg aria-hidden="true" width="110" height="54" viewBox="0 0 110 54" className="absolute left-2.5 top-11">
          <path d="M10 30 C6 14 34 6 60 6 C86 6 104 16 100 30 C96 44 70 49 48 48 C26 47 8 40 14 24 C17 17 26 12 36 10" fill="none" stroke="#C9A24B" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      ) : null}
      <span className="mt-5 grid grid-cols-2 gap-3">
        {cards.map((c) => (
          <span key={c.slug} className="block rounded-md bg-tile px-[20%] py-3.5">
            <span className="block shadow-[0_8px_16px_rgba(43,42,46,0.16)]">
              <CoverFor card={c} sizes="100px" />
            </span>
          </span>
        ))}
      </span>
      <span className="mt-auto text-sm font-semibold text-link underline underline-offset-[3px]">{cta}</span>
    </Link>
  );
}

function Bubble({ b, size }: { b: { label: string; slug: string; motif: Motif; tint: string; bg: string; isNew?: boolean }; size: 108 | 76 }) {
  const big = size === 108;
  return (
    <Link
      href={`/c/${b.slug}`}
      className={`flex flex-col items-center text-ink no-underline hover:text-link ${big ? "gap-2.5 py-1 text-sm font-medium" : "flex-[0_0_76px] gap-2 text-[13px] font-medium"}`}
    >
      <span className="relative grid place-items-center rounded-full" style={{ width: size, height: size, background: b.bg }}>
        <InkCircle className={`absolute ${big ? "-inset-[3px] h-[calc(100%+6px)] w-[calc(100%+6px)]" : "-inset-[2px] h-[calc(100%+4px)] w-[calc(100%+4px)]"}`} />
        <span className={`block -rotate-6 ${big ? "w-[46px] shadow-[0_6px_12px_rgba(43,42,46,0.2)]" : "w-8 shadow-[0_4px_8px_rgba(43,42,46,0.2)]"}`}>
          <CardCover motif={b.motif} word=" " tint={b.tint} />
        </span>
        {b.isNew ? (
          <span className="absolute -right-2.5 -top-1.5 rotate-6 rounded-full border border-charcoal bg-white px-2 py-px font-hand text-[17px] font-semibold">New</span>
        ) : null}
      </span>
      {b.label}
    </Link>
  );
}

function TileShelf({ id, title, underline, href, tiles }: { id: string; title: string; underline: string; href: string; tiles: ReturnType<typeof toTiles> }) {
  return (
    <section aria-labelledby={id} className="mx-auto box-border max-w-[1440px] px-6 pt-6">
      <div className="rounded-brand border border-line bg-white px-5 pb-6 pt-5">
        <div className="mb-[18px] flex items-baseline gap-[18px]">
          <h2 id={id} className="relative m-0 font-serif text-[27px] font-semibold">
            {title}
            <Underline className="absolute -bottom-1.5 left-0 h-2" style={{ width: underline }} />
          </h2>
          <Link href={href} className="text-sm font-medium">
            See all
          </Link>
        </div>
        <div className="grid gap-5" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(190px, 1fr))" }}>
          {tiles.map((t) => (
            <ProductTile key={t.slug} card={t} />
          ))}
        </div>
      </div>
    </section>
  );
}

function MobileShelf({ id, title, href, tiles }: { id: string; title: string; href: string; tiles: ReturnType<typeof toTiles> }) {
  return (
    <section aria-labelledby={id} className="mt-5 border-y border-line bg-white pb-[18px] pt-4">
      <div className="mb-3.5 flex items-baseline justify-between px-4">
        <h2 id={id} className="m-0 font-serif text-[23px] font-semibold">
          {title}
        </h2>
        <Link href={href} className="text-sm font-medium">
          See all
        </Link>
      </div>
      <div className="no-scrollbar flex gap-3.5 overflow-x-auto px-4">
        {tiles.map((t) => (
          <div key={t.slug} className="flex-[0_0_158px]">
            <ProductTile card={t} />
          </div>
        ))}
      </div>
    </section>
  );
}
