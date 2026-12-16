# Claude Design prompt: Dynasty Letters storefront

Design a full ecommerce storefront for **Dynasty Letters**, a premium greeting card brand. Every card has a hand-drawn cover and an original poem inside, and buyers can edit the poem before ordering. The store must look and work like **Amazon**: same header, same page structure, same buy box, same cart and checkout flow, same "Your Orders" and account pages. It should NOT look like a landing page or a portfolio site. It is a shop people browse for a long time.

## Use the attached screenshots as the layout source

Copy the structure, spacing and density from these. Do not copy their colors or logos.

- 01, 02 (Amazon): the header, sub-nav row, product page 3 columns (gallery left, details middle, buy box right), buy box contents.
- 03-06 (Hallmark): the cards mega menu grouped by feeling, category page with left filters starting with "Delivery: Ship to me / Mail to them", product page that lists the inside message as text.
- 07-10 (Moonpig): round category bubbles, filter chips row, size picked from radio cards with prices, "Leave it blank / Personalise" buttons, card editor with Front / Inside / Back thumbnails.
- 11, 12 (Papyrus, Minted): the premium feel. Ivory background, serif headings, thin gold rules.
- 13 (Thortful): "Our Creators" in the nav and the "Personalise" tag on product tiles.
- 14-16 (Hallmark): added-to-cart side drawer with free-shipping progress bar, cart page with per-line delivery choice and crossed-out shipping, stripped-down guest checkout.
- 17-20 (Moonpig): preview screen before adding to cart, size comparison photo, gift pairing step (we keep the skip button visible), passwordless sign-in.
- 21-24 (Sketch.io): the hand-drawn layer. Rough wobbly borders, scribble arrows, highlighter marks, sticky note. Copy the technique, not the colors.

## Brand and palette

Black and gold identity, but the page body is light so browsing is easy on the eyes.

- Header and footer: charcoal #2B2A2E (glossy dark grey, not pure black)
- Sub-nav bar: #3A383D
- Page background: warm ivory #FAF6EE
- Cards and panels: white #FFFFFF, borders #E8E1D3
- Main text: #1F1E22. Muted text: #6B6760
- Primary button (Add to cart): gold #C9A24B with ink text
- Buy now / secondary button: charcoal #2B2A2E with ivory text
- Links: deep gold #8A6A1F. Sale or urgency only: wine #9B2C3A
- Headings: Cormorant Garamond (or Playfair Display). Body and UI: Inter
- Gold is for buttons, icons, thin rules and the logo. Never small gold text on ivory.

## Hand-drawn layer (the brand's personality)

The store should feel like a premium shop with a poet's hand in the margins. Hand-drawn touches go on decoration only. Anything involving money, forms or reading stays crisp and clean.

- Hand-drawn: gold scribble underlines under section headings, slightly wobbly ink borders on promo tiles, category bubbles and callouts (like screenshots 22-24 but subtle), drawn circles and arrows pointing at "Edit poem" and "New", hand-drawn line icons (heart, envelope, pen, wax seal), a soft paper-grain texture on the ivory background, a sticky-note style "Custom poem" callout, small ink illustrations on empty states, order confirmation and the custom poem form, a handwritten font (Caveat) for "To / From" and poem previews only.
- Crisp, no wobble: prices, the buy box, Add to cart / Buy now buttons, cart, checkout, every form field, search, filters, menu text, body copy, order status.
- Ink is charcoal #2B2A2E and gold #C9A24B. Highlights are gold at about 25% opacity. No cyan or yellow highlighter, no graph-paper grid behind products.
- Wobble is subtle, as if drawn carefully with a fine pen. It should read as luxury stationery, not a school notebook.

## Global header (every page, Amazon structure)

Row 1 (charcoal): Dynasty Letters logo (gold crest + wordmark) left. Big search bar center with an "Occasion" dropdown on its left and a gold search button on its right. Right side: "Hello, sign in / Account & Saved", "Returns & Orders", cart icon with count.
Row 2 (sub-nav, lighter charcoal): "All" hamburger, Best Sellers, New, Love, Birthday, Sympathy, Thank You, Custom Poem, Our Artists, Valentine's Shop.
Thin promo bar under it: "Printed and mailed within 48 hours · Free shipping on 3+ cards".
"All" opens a left drawer. Hovering "Cards" style menus open a mega menu grouped by feeling: Celebrate (Birthday, Anniversary, Graduation, Wedding, New Baby), Love (Romantic, Just Because, I Miss You), Comfort (Sympathy, Get Well, Encouragement, Thinking of You), Thanks (Thank You, Appreciation), Holidays (Valentine's, Mother's Day, Father's Day, Christmas).

## Screens to design (desktop 1440 wide; also mobile 390 wide for Home and Product page)

1. **Homepage.** Hero carousel row of 4-5 tall promo tiles like Amazon's homepage (Valentine's, Custom Poem, Best Sellers, New Arrivals). Round occasion bubbles row. Then Amazon-style 4-up boxes ("Shop by feeling", "For her", "For him", "Sympathy"). Carousels: Best Sellers, Recently viewed, New arrivals. A wide band: "Can't find the right words? We'll write them." with a "Request a custom poem" button. An honest cutoff strip near the top ("Order by Mon, Feb 9 for Valentine's delivery"), real dates, no countdown timer. Footer in 4 columns.
2. **Category / search results.** Breadcrumb, title with count, sort dropdown. Left filters: Delivery (Ship to me / Mail to them), Occasion, Recipient, Tone (Romantic, Funny, Faith, Heartfelt), Price, Inside (Poem / Blank). Grid of tiles: card cover on a soft shadow, heart icon to save, title, artist name, price, "Poem inside" tag, "Add to cart" button. Hover flips the tile to show the inside with the poem's first lines.
3. **Product page (the most important screen).** Amazon 3 columns.
   - Left, **card stage**: large card on ivory with a soft shadow, thumbnails below (Front, Inside, Back, In hand). Show TWO states side by side as separate artboards: (a) closed card, (b) cover swung open on its left hinge showing the inside spread with the poem set in an elegant serif.
   - Middle: title, "Hand-drawn by [Artist]" link, rating row, price, short description, occasion tags, then a **Poem panel**: the poem as text with two buttons "Keep original poem" / "Edit poem", plus "To" and "From" fields. Then Details: size 5x7 in, paper, envelope color, gold seal.
   - Right, **buy box** (white panel with border, like Amazon): price, "Arrives by Fri, Feb 13", "Ship to me / Mail it to them" toggle, size radio cards (Standard $6.99 / Large $9.99 with a "Favorite" badge), quantity dropdown, gold "Add to cart", charcoal "Buy now", small "Secure checkout" line, "This is a gift" checkbox with "Hide price, add a note", "Save" heart. Star rating and "Loved by 1,200 senders" sit right under the title, near the decision, not only at the bottom.
   - Below: "Pairs well with" row, About this card, Reviews, "More love cards" carousel.
4. **Poem editor state.** Same product page with "Edit poem" open: textarea next to the card stage, live preview inside the open card, character count, "Reset to original", "Save poem".
5. **Preview before cart.** After editing: the open card showing "Your poem", Front / Inside / Back thumbnails, buttons "Edit again" and gold "Add to cart". (Like screenshot 17.)
6. **Added-to-cart drawer.** Right side drawer like Hallmark's (screenshot 14): check icon "Added to cart", thumbnail with first poem line, a free-shipping progress bar ("Add 1 more card for free shipping", bar already partly filled), gold "Proceed to checkout", "View cart", then "Pairs well with" 3 small cards with their own Add buttons.
7. **Cart page.** Left: lines with cover, title, first poem line, "Edit poem", quantity, Delete, Save for later. Right: subtotal box with shipping shown crossed out when free, "This is a gift" checkbox, gold "Proceed to checkout", Apple Pay and Google Pay buttons under it. "Saved for later" list below.
8. **Checkout (one page, Amazon style, screenshot 16).** Header stripped to logo + "Secure checkout" + cart total, no menu. Guest checkout with a small "Sign in for faster checkout" link. Left, stacked sections: 1 Shipping (toggle "Ship to me" / "Mail it to them"; when mailing to them, the fields relabel to "Recipient's name" and "Recipient's address"; address line 2 behind a link; phone labeled "For delivery questions only"), 2 Gift options (envelope note, hide price, arrive-by date), 3 Payment (Stripe card fields, Apple Pay, Google Pay), 4 Review items with poem previews. Right sticky: order summary + gold "Place your order".
9. **Order confirmation.** "Thank you, your order is placed", order number, arrive-by date, cards with poems, "Create an account to track this order" box for guests.
10. **Your Orders.** Search orders, year filter, order cards: date, total, ship-to, status pill (Placed, Printing, Shipped, Delivered), buttons Track package, View details, Buy it again, Edit poem (only before printing).
11. **Your Account.** Amazon tile grid: Your Orders, Login & security, Addresses (saved recipients), Saved Cards, Custom poem requests, Important dates (marked "Coming soon").
12. **Custom poem request.** One question per screen with a progress bar (step 3 of 7 shown): Who is it for → Occasion and arrive-by date → Tone → Tell us about them (big text box) → Pick a design → Your details with phone number required and the note "We may call with a quick question" → Best time to call. Plus the confirmation screen.

## Style rules

- Dense and practical like Amazon, but calmer: more white space around product images, thin sand borders, 8px radius, soft shadows only on card images.
- Real-looking content: realistic card titles ("Every Tomorrow With You", "Still My Favorite Hello"), artist names, prices $5.99-$9.99, short 4-8 line poems. No lorem ipsum.
- Card covers: elegant hand-drawn style illustrations on cream paper with gold foil touches.
- Accessible contrast (WCAG AA), visible focus states, 44px tap targets on mobile.

Avoid: fake countdown timers or fake stock warnings, hand-drawn wobble on prices, buttons or form fields, graph-paper grids behind products, pure black page backgrounds, purple or blue gradients, glassmorphism, emoji in UI, neon glows, generic SaaS landing page layout, giant empty hero with one button, stock photos of people as the main content.
