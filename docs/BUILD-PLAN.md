# Build plan (v1)

Run one phase at a time in Claude Code. Each phase ends with a Vercel preview to check against the design before starting the next.

Phases marked **careful** touch the database, auth or money. Review those diffs line by line before merging.

| Phase | What | Careful |
| --- | --- | --- |
| 0 | Project setup | |
| 1 | Shared components + browse pages on mock data | |
| 2 | Database, RLS, seed data, catalog wired to Supabase | yes |
| 3 | Poem editor, preview, cart | |
| 4 | Sign in, account, recipients, saved cards | yes |
| 5 | Checkout, Stripe, webhook, confirmation, emails | yes |
| 6 | Your Orders, order details, tracking, status updates | yes |
| 7 | Custom poem request | |
| 8 | Mobile pass, accessibility, SEO, real card art | |

Decisions made after Phase 1:
- The card on the product page opens fully by itself about 1 second after load. Tapping toggles it. With reduced motion, it shows open with no animation.
- Artists are hidden for v1. Every card is credited "Hand-drawn by Dynasty Letters". The /artists pages stay in the code but are switched off with a flag, ready for when more artists join.
- No made-up reviews or ratings anywhere until real reviews exist.

Later (not v1): reviews, important-date reminders, multi-address orders, bundles, gift add-ons, artist pages.

---

## Phase 0 — Project setup

```
Read CLAUDE.md and design/README.md first.

Set up the project:
1. Next.js App Router with TypeScript, Tailwind CSS, ESLint, src/ folder.
2. Load Cormorant Garamond, Inter and Caveat with next/font.
3. Put the design tokens from CLAUDE.md into the Tailwind theme (colors, radius, fonts) and globals.css. Add the paper-grain background as a subtle CSS texture on the ivory page.
4. Add the hand-drawn SVG filter (feTurbulence + feDisplacementMap, low scale) as a reusable <RoughFilter/> and a .rough-border utility. Never apply it to text, prices, buttons or form fields.
5. Add .env.example with every env var we will need (Supabase, Stripe, Resend, site URL). No real values.
6. Wire the app icons from public/brand/icons (favicon, icon, apple-icon) and set the site title "Dynasty Letters | Words of Life" and description from docs/BRAND.md.
7. Add a .gitignore for Next.js (node_modules, .next, .env*, except .env.example).
8. Commit each step separately. Then I'll connect the repo to Vercel.
```

## Phase 1 — Shared components and browse pages (mock data)

```
Read CLAUDE.md and design/README.md first.

Build these to match design/screens exactly, using mock data in src/lib/mock.ts (6 artists, 24 cards with titles, prices, occasions, tones, cover colors, poems). The first 5 cards are the real ones in docs/BRAND.md, using the photos in public/cards. The rest are placeholders. The header logo is public/brand/crest.png plus the wordmark, not the design's round placeholder mark:
1. Components: SiteHeader, CardsMegaMenu, MobileHeader, SiteFooter, CardCover, ProductTile, CardStage (closed + open, CSS hinge animation on load and tap, respects prefers-reduced-motion), OpenCardSpread, ArtistPortrait.
2. Pages: / (Main + HomeMobile), /c/[occasion] and /search (Category, filters and sort work on mock data), /cards/[slug] (Product + ProductMobile), /artists, /artists/[slug].
3. The poem shows as real text inside the card and under it, never baked into an image.
4. Compare each page with its .dc.html file side by side before committing. One commit per component or page.
```

## Phase 2 — Catalog database (careful)

For now the store shares the existing `dynasty-hub` Supabase project. To keep it apart from the hub:
- Every store table and function starts with `dl_` (for example `dl_products`). Never touch any other table, function, policy or setting in that project.
- Only the catalog lives there: `dl_artists` and `dl_products`, both public read-only.
- Customer data (profiles, recipients, saved cards, orders, custom requests) waits for the store's own Supabase project, set up at the start of Phase 4. Sign-in can't share the hub's login system.

```
Read CLAUDE.md and docs/BUILD-PLAN.md first. Work on branch phase-2-catalog.

Part A, two fixes from the Phase 1 review (one commit each):
1. Card stage: on the product page the card opens fully by itself about 1 second after load. Tapping toggles open and closed. With prefers-reduced-motion, show it open with no animation.
2. Hide artists for v1: add a SHOW_ARTISTS = false flag. When false, remove "Our Artists" from the header, mobile menu, mega menu and footer, make /artists and /artists/[slug] return notFound(), and credit every card "Hand-drawn by Dynasty Letters" on tiles and product pages. Keep the artist code for later.

Part B, catalog database. Use the Supabase MCP on project dynasty-hub (qelndoogdfkflwbbaigz).
That project also runs a separate client app. Only create objects whose names start with dl_. Do not change any other table, function, policy, trigger, storage bucket or auth setting.
1. Write migrations in supabase/migrations/ for:
   - dl_artists (id, slug unique, name, bio, portrait_url, created_at). Seed one row: Dynasty Letters.
   - dl_products (id, slug unique, title, artist_id, description, price_cents int > 0, sizes jsonb with price_cents per size, occasions text[], tones text[], recipients text[], cover_url, inside_url, photo_url, default_poem text, poem_max_lines int default 12, active bool default true, sort_order int, created_at, updated_at).
   - RLS on both. Public (anon + authenticated) SELECT only, products only where active. No insert, update or delete policies.
   - Indexes on slug, active, and GIN on occasions and tones.
2. Seed dl_products from src/lib/mock.ts.
3. Push the branch and STOP before applying anything. I'll have the SQL reviewed first.
4. After I say "apply": apply the migrations, run the Supabase security and performance advisors, and fix anything about dl_ objects.
5. Switch the browse pages from mock data to Supabase (server components, publishable key only). Keep mock.ts for tests.
6. Push and give me the preview link.
```

## Phase 3 — Poem editor, preview and cart

```
Read CLAUDE.md and design/README.md first.

1. Poem editor (PoemEditor.dc.html): "Edit poem" opens the panel, the open card updates live, counter "N characters · X of 12 lines", turns wine red past 12 lines or 480 characters, To / From fields, Reset to original, Save poem.
2. Preview page (Preview.dc.html) at /cards/[slug]/preview.
3. Cart state in a client store saved to localStorage: line = product, size, quantity, poem_text, to_name, from_name. Each line keeps its own poem.
4. CartDrawer opens after Add to cart, with the free-shipping progress bar (free at 3+ cards).
5. /cart (Cart, CartEmpty, CartMobile): quantity, delete, save for later, gift checkbox, Edit poem goes back to the editor for that line.
6. Prices shown in the cart are display only. The server recalculates everything at checkout.
```

## Phase 4 — Sign in and account (careful)

Starts with moving the store to its own Supabase project: re-run the dl_ migrations there, then add profiles, recipients and saved_cards (owner-only RLS).

```
Read CLAUDE.md and design/README.md first.

1. Supabase Auth with email one-time codes (6 digits), plus Google and Apple sign-in. Screens: SignIn and SignInCode at /signin.
2. Create a profiles row on first sign-in.
3. /account (Account.dc.html), /account/recipients (Recipients.dc.html), /account/saved (SavedCards.dc.html). Heart icons on tiles save to saved_cards when signed in, and ask to sign in when not.
4. On sign-in, merge the localStorage cart into the user's cart.
5. Protect /account routes with middleware. Check every query relies on RLS, not on hiding UI.
```

## Phase 5 — Checkout and payments (careful)

Creates orders, order_items and custom_requests in the store's own project, with the RLS rules from the original plan (owner read only, no client inserts, poem edits only through a security-definer function while status is 'placed').

```
Read CLAUDE.md and design/README.md first. Use the Stripe MCP.

1. /checkout (Checkout.dc.html, CheckoutMobile.dc.html): stripped header, guest checkout, Ship to me / Mail it to them toggle that relabels fields to "Recipient's ...", address line 2 behind a link, phone "For delivery questions only", gift options, delivery speed radio buttons.
2. Server action: rebuild the cart from product ids, sizes and quantities, read prices from the database, compute shipping (free at 3+ cards) and tax, create a draft order (status 'awaiting_payment') with the service role, and create a Stripe PaymentIntent with the order id in metadata.
3. Stripe Payment Element for card, Apple Pay and Google Pay, styled to match the design.
4. /api/stripe/webhook: verify the signature, on payment_intent.succeeded mark the order 'placed'. Make it idempotent.
5. /order/[id]/thanks (Confirmation.dc.html). Guests reach it with the order's guest_token.
6. Order confirmation email with Resend + React Email, matching the brand.
7. Test with Stripe test mode on the Vercel preview only.
```

## Phase 6 — Orders and tracking (careful)

```
Read CLAUDE.md and design/README.md first.

1. /account/orders (Orders.dc.html): tabs, year filter, search, order cards with status, Track package, View details, Edit poem (only while 'placed'), Buy it again.
2. /account/orders/[id] (OrderDetails.dc.html) and /account/orders/[id]/track (Tracking.dc.html) with the 4-step line.
3. Edit poem after ordering goes through the security-definer function from Phase 2.
4. Status changes (placed → printing → shipped → delivered) send an email each. For v1, statuses are changed in the Supabase dashboard; add a tracking number field.
```

## Phase 7 — Custom poem request

```
Read CLAUDE.md and design/README.md first.

1. /custom-poem as a 7-step form, one question per screen (RequestStep4.dc.html layout): who it's for, occasion + arrive-by date, tone, tell us about them, pick a design, your details (phone required, "We may call with a quick question"), best time to call. Then RequestDone.dc.html.
2. Save to custom_requests. Validate on the server. Rate limit by IP.
3. Email the request to the Dynasty Letters inbox and a confirmation to the customer.
4. Show the request and its status under Your Account.
```

## Phase 8 — Polish

```
Read CLAUDE.md first.

1. Mobile pass on every page against the mobile boards.
2. Accessibility: contrast, focus states, alt text on covers, keyboard use for the card stage and drawer.
3. SEO: metadata, Open Graph images per card, sitemap, product structured data.
4. Replace mock covers with the real card art and poems.
```
