# Dynasty Letters storefront

Premium greeting card store. Every card has a hand-drawn cover and an original poem inside that buyers can edit. The store works like Amazon (header, product page with buy box, cart, checkout, Your Orders, Your Account) with a black-and-gold, ivory, lightly hand-drawn look.

## Stack

- Next.js App Router + TypeScript + Tailwind CSS
- Supabase (Postgres, Auth with email one-time codes, Storage for card art)
- Stripe (Payment Element on our checkout page, webhook writes orders)
- Resend + React Email (order emails)
- Vercel (deploys)

## Rules

1. **The design is the source of truth.** Every screen lives in `design/screens/*.dc.html`. Match it exactly: layout, spacing, colors, fonts, copy. If something in the design can't be built, stop and say so. Never invent a different layout.
2. **Test on Vercel preview deploys.** Never ask to run `npm run dev` or test on localhost.
3. **One commit per discrete item.** Small commits with clear messages.
4. **Audit before editing.** Read the files you're about to change first.
5. **Shell is Git Bash on Windows.** Use bash syntax (`export`, not `$env:`).
6. **Security:**
   - RLS on every table. Users read and write only their own rows.
   - Never store card numbers. Stripe handles payment data.
   - Orders are created only by the Stripe webhook (verify the signature), never by the client.
   - Prices come from the database, never from the client.
   - Secrets only in env vars, never committed.
7. **Hand-drawn style is decoration only.** Wobbly borders, scribbles and ink icons go on promo tiles, headings, bubbles, empty states. Prices, buttons, forms, cart, checkout and order status stay crisp.
8. **Stay in scope.** v1 is in `docs/BUILD-PLAN.md`. Anything else goes to a "Later" list, not into the code.
9. **One branch per phase.** Work on `phase-N-name`, push it, and share the Vercel preview link. Merge to `main` only after it's reviewed. Never push phase work straight to `main`.

## Design tokens

| Role | Value |
| --- | --- |
| Header / footer | #2B2A2E (glossy gradient #36353A to #262529) |
| Sub-nav | #3A383D |
| Page background | #FAF6EE |
| Panels | #FFFFFF, border #E8E1D3 |
| Text / muted | #1F1E22 / #6B6760 |
| Primary button | #C9A24B with ink text |
| Secondary button | #2B2A2E with ivory text |
| Links | #8A6A1F |
| Sale / errors | #9B2C3A |
| Fonts | Cormorant Garamond (headings), Inter (body, UI, step numbers), Caveat (To / From and poem previews only) |
| Radius | 8px |

## Where things are

- `design/screens/` — Claude Design source for every screen and shared component (HTML with inline styles)
- `design/README.md` — screen → route → component map
- `design/references/` — competitor screenshots the design was based on
- `docs/BUILD-PLAN.md` — phases and the prompt for each
- `docs/BRAND.md` — logo usage, mission statement, the real card list
- `public/brand/` — real logo files and app icons. The round gold mark in the design header is a placeholder: use `public/brand/crest.png`.
- `public/cards/` — photos of the real cards (used as "In hand" images and tiles until flat covers exist)
