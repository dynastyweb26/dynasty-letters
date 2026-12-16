# Design handoff

Exported from the Claude Design project "Dynasty Letters storefront" on Dec 15, 2026. These files are the source of truth for the build.

## How to read the files

- Each `*.dc.html` is one screen or one shared component, written as HTML with inline styles.
- Some files contain small templates (`{{ }}`) and a props block. Treat those as the component's props and states, not as code to copy.
- `canvas.json` lists every board with its title, size and page.
- Desktop boards are 1440 wide. Mobile boards (`*Mobile`, `MHeader`) are 390 wide.
- Links between files (for example `href="Cart.dc.html"`) show the intended navigation. Map them to the routes below.

## Shared components

| File | Component | Notes |
| --- | --- | --- |
| Header.dc.html | `<SiteHeader>` | Props: cartCount, active nav item. "Our Artists" goes to /artists |
| MegaMenu.dc.html | `<CardsMegaMenu>` | Occasions grouped by feeling |
| MHeader.dc.html | `<MobileHeader>` | 390 wide |
| Footer.dc.html | `<SiteFooter>` | |
| Cover.dc.html | `<CardCover>` | Card art on a soft shadow |
| Tile.dc.html | `<ProductTile>` | Hover flips to show the inside |
| Spread.dc.html | `<OpenCardSpread>` | Inside spread with the poem, used by editor and preview |
| StageClosed.dc.html, StageOpen.dc.html | `<CardStage>` | Closed and opened-on-left-hinge states. The opening is a CSS hinge animation, not 3D |
| Portrait.dc.html | `<ArtistPortrait>` | Ink portrait |
| CartDrawer.dc.html | `<CartDrawer>` | Opens after Add to cart, has the free-shipping progress bar |

## Screens to routes

| Board | File | Route |
| --- | --- | --- |
| 1 Homepage | Main.dc.html, HomeMobile.dc.html | `/` |
| 2 Category / search | Category.dc.html | `/c/[occasion]`, `/search` |
| 3 Product page | Product.dc.html, ProductMobile.dc.html | `/cards/[slug]` |
| 5 Poem editor | PoemEditor.dc.html | `/cards/[slug]` with the editor open |
| 6 Preview | Preview.dc.html | `/cards/[slug]/preview` |
| 7 Cart | Cart.dc.html, CartEmpty.dc.html, CartMobile.dc.html | `/cart` |
| 8 Checkout | Checkout.dc.html, CheckoutMobile.dc.html | `/checkout` |
| 9 Confirmation | Confirmation.dc.html | `/order/[id]/thanks` |
| 10 Your Orders | Orders.dc.html | `/account/orders` |
| b Order details | OrderDetails.dc.html | `/account/orders/[id]` |
| 11 Tracking | Tracking.dc.html | `/account/orders/[id]/track` |
| 12 Your Account | Account.dc.html | `/account` |
| c Saved recipients | Recipients.dc.html | `/account/recipients` |
| d Saved cards | SavedCards.dc.html | `/account/saved` |
| a Sign in | SignIn.dc.html, SignInCode.dc.html | `/signin` |
| e Our Artists | Artists.dc.html | `/artists` |
| f Artist profile | ArtistProfile.dc.html | `/artists/[slug]` |
| 13 Custom poem request | RequestStep4.dc.html, RequestDetails.dc.html, RequestDone.dc.html | `/custom-poem` (7 steps, same layout) |

Screens not drawn but implied (build them from the closest board): custom poem steps 1-3 and 5-6, empty states for orders and saved cards, 404.
