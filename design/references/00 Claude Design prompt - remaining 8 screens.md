# Claude Design prompt: Dynasty Letters, remaining 8 screens

Continue in this same project. Design the remaining 8 screens of the Dynasty Letters store. **Match the 4 screens already designed exactly**: same header, footer, colors, fonts, buttons, card tiles, spacing and hand-drawn layer. Reuse the existing components; do not restyle anything.

The flows must work like **Amazon's** (cart, checkout, orders, account), with the card-store additions below.

## Use the attached screenshots as the layout source

Copy structure and flow. Do not copy their colors or logos.

- 10 (Moonpig): card editor with Front / Inside / Back thumbnails.
- 25 (Amazon): gift message box with character and line count plus a "From" field. Use this pattern for the poem editor.
- 17 (Moonpig): preview of the finished card before it goes in the cart.
- 26 (Amazon), 15 (Hallmark): cart page. Items on the left, subtotal box with "This order contains a gift" on the right.
- 27, 28 (Amazon), 16 (Hallmark): checkout. Stripped header ("Secure checkout"), stacked sections (address, payment, review items with delivery dates), order summary with the main button on the right.
- 29 (Amazon): order confirmation ("Order placed, thanks!").
- 30 (Amazon): Your Orders with tabs, search, and order cards.
- 31 (Amazon): order tracking with a 4-step progress line.
- 32 (Amazon): Your Account tile grid.
- 20 (Moonpig): one question in a centered card. Use this for the custom poem request steps.

## Reminders from the existing design

- Charcoal #2B2A2E header and footer, ivory #FAF6EE page, white panels with #E8E1D3 borders, gold #C9A24B primary buttons, charcoal secondary buttons, deep gold #8A6A1F links.
- Serif headings, Inter body, Caveat only for "To / From" and poem previews.
- Hand-drawn touches stay on decoration only. **Cart, checkout, forms, prices and order status stay crisp**, with no wobble.

## Screens to design (desktop 1440 wide; also mobile 390 wide for Cart and Checkout)

1. **Poem editor (product page state).** The product page with "Edit poem" open. Left: the card stage, open, with the inside updating live. Right of it: a panel titled "Your poem" with a large text area (serif, generous line height), a counter like "214 characters · 8 of 12 lines" (like screenshot 25), "To" and "From" fields, "Reset to original poem", and a gold "Save poem" button. A small hand-drawn note in Caveat: "Make it yours."
2. **Preview before cart.** Full-width, calm screen. The open card shown large with "Your poem" inside, Front / Inside / Back thumbnails under it, and a summary line: size, To / From. Buttons: "Edit again" (charcoal outline) and "Add to cart" (gold). Like screenshot 17, but in our style.
3. **Cart page.** Amazon layout (26). Left, "Shopping Cart": each line has the cover thumbnail, title, artist, first two lines of their poem in italics, "Edit poem" link, "This is a gift" checkbox, quantity stepper, Delete, Save for later, price on the right. Right: subtotal box with "This order contains a gift", shipping shown as ~~$1.99~~ FREE when free, the free-shipping progress bar, gold "Proceed to checkout", and Apple Pay / Google Pay buttons under it. Below: "Saved for later" row and "Pairs well with" row. Also design the **empty cart** state with a small ink illustration of an envelope.
4. **Checkout.** One page (27, 28, 16). Header stripped to logo + "Secure checkout" + cart link; no menu. A thin "Sign in for faster checkout" link for guests. Left, stacked sections that collapse into summaries once done:
   - **1 Delivery:** toggle "Ship to me" / "Mail it to them". When "Mail it to them" is on, fields relabel to "Recipient's full name" and "Recipient's address". Address line 2 behind "Add apt, suite". Phone labeled "For delivery questions only".
   - **2 Gift options:** envelope note, "Hide price on packing slip", arrive-by date picker.
   - **3 Payment:** Stripe card fields, Apple Pay, Google Pay, promo code link.
   - **4 Review items:** each card with its poem preview and delivery date options as radio buttons (like 28).
   - Right, sticky: order summary (items, shipping, tax, total) with the gold "Place your order" button at the top of the box, plus small print on terms.
5. **Order confirmation.** Like 29. Green check "Order placed, thank you!", order number, "Arriving by Fri, Feb 13", ship-to line, the cards with poem previews. For guests: a box "Save your details and track this order" with email pre-filled and one button (passwordless sign-in). Then "Continue shopping" and a "More from this artist" row. A small hand-drawn flourish (a sealed envelope) is welcome here.
6. **Your Orders.** Like 30. Breadcrumb "Your Account › Your Orders". Title, search box "Search all orders", tabs: Orders, Buy Again, Not Yet Shipped, Custom Poems. Year filter. Each order card: header strip (Order placed, Total, Ship to, Order #, View details / Invoice), then status line ("Printing", "Arriving Friday", "Delivered Feb 12"), card thumbnails with poem first line, and buttons on the right: gold "Track package", "View order details", "Edit poem" (only shown while status is Placed), "Buy it again". Show 3 orders in different states.
7. **Order tracking.** Like 31, minus the map. A panel with the card thumbnail, big status, and a 4-step line: Placed → Printing → Shipped → Delivered (Printing active). Carrier and tracking number, delivery address, and buttons "Edit poem" (disabled, with "Printing has started" note), "Get help", "Buy again".
8. **Your Account.** Like 32. Title "Your Account", then a 3-column tile grid, each tile with a hand-drawn ink icon, title and one line: Your Orders, Login & security, Saved recipients (addresses), Saved Cards, Custom poem requests, Important dates ("Coming soon" tag). Below, simple link lists: Orders & shipping, Account settings, Help.
9. **Custom poem request (bonus, if room).** One question per screen in a centered white card on ivory (like 20), with a thin gold progress bar "Step 4 of 7". Show step 4 "Tell us about them" with a big text area and helper prompts (memories, inside jokes, what they love). Plus the final step "Your details" with name, email, **phone (required)** and the note "We may call with a quick question", and the confirmation screen "We've got it. Expect a call or email within 2 days."

## Style rules

- Same density and spacing as the existing screens. White panels, thin sand borders, 8px radius.
- Real-looking content: card titles like "Every Tomorrow With You" and "Still My Favorite Hello", artist names, prices $5.99-$9.99, short poems. No lorem ipsum.
- WCAG AA contrast, visible focus states, 44px tap targets on mobile, clear error states on form fields.

Avoid: restyling the header or footer, new colors, hand-drawn wobble on prices, buttons, form fields or order status, fake countdown timers, maps, purple or blue gradients, emoji in UI, glows, lorem ipsum.
