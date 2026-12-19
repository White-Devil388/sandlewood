# SK GLOBAL EXPORTS --- Complete Frontend Specification

## Premium Indian Sandalwood & Essential Oil Export Website

**Technology:** React.js + Vite + JavaScript (JS/JSX only)\
**Design direction:** Organic Torn-Paper Editorial · Warm Cream · Deep Forest Green · Fresh Leaf-Lime\
**Project type:** Frontend only; local/dummy data; no backend or API
integration

------------------------------------------------------------------------

## 1. Project Overview

Build a premium, international B2B export website for **SK GLOBAL
EXPORTS**, a Mumbai-headquartered Indian grower, processor and exporter
focused on the complete product and service range in the original brief:

-   Red Sandalwood products
-   White Sandalwood products and essential oils
-   Agarwood / Oud products and Oud oil
-   Sandalwood and Agarwood plantation services
-   End-to-end export support and documentation information

The website must communicate natural product quality, credibility,
premium sourcing, professional export readiness, and easy buyer
enquiries.

**Brand tagline:**\
**Pure Wood. Pure Oil. Pure Trust. --- From India To The World**

**Visual reference (UPDATED):** Use the approved "Taplink" style reference
image (`From_Klickpin_com-_954903927243492597-pin-id-954903927243492597.jpg`),
adapted for SK GLOBAL EXPORTS. Key traits to reproduce: a full-bleed
photographic hero with a large elegant serif title; **torn-paper section
edges**; a pale cream-green page background; rounded bento-style tiles
with thin leaf-green outlines; full-width pill buttons in deep green and
fresh leaf-lime with a right arrow; image-top service cards with a
"more details" outline pill and a deep-green price pill; a deep-green
torn-paper testimonial section with a star accent and a cut-out
subject image; a quote band with hand-drawn botanical leaf sprigs; a
"Contacts" block of stacked link buttons; and a misty landscape photo
strip closing the page. The earlier dark forest + antique-gold luxury
direction is **retired** and must not be used.

**Reference adaptation rules:**
- The reference is a horse-farm link-in-bio page; use only its *layout
  language, colours, shapes and rhythm*. Never reuse its photos, text,
  horses, Russian copy, handles or credits.
- All imagery must be SK GLOBAL EXPORTS product/plantation photography
  (Sandalwood logs, powder, chips, amber oil bottles, Agarwood/Oud,
  plantation, packaging) or branded placeholders.
- The reference is a narrow mobile column. Build it mobile-first, then
  expand it into a wide responsive website (see Section 4).

### Scope clarification

**Preserve the complete business scope from the original specification.**
The updated visual design does not remove any original product division,
service, page functionality or content. Include Red Sandalwood, White
Sandalwood, Sandalwood Essential Oil, Agarwood / Oud, Agarwood Oud Oil,
plantation services and export services. Sandalwood products should be
prominently featured in the homepage design, while Agarwood / Oud and
plantation content remain fully available in their respective categories
and pages.

Do not invent certifications, test results, export permits, years of
experience, stock, prices, production capacity, customer names,
statistics, or claims. Use clearly labelled placeholders wherever
business information has not been supplied.

------------------------------------------------------------------------

## 2. Brand Identity and Content Rules

  -----------------------------------------------------------------------
  Item                                Specification
  ----------------------------------- -----------------------------------
  Brand                               SK GLOBAL EXPORTS

  Primary tagline                     Pure Wood. Pure Oil. Pure Trust.
                                      --- From India To The World

  Business focus                      Sandalwood, Sandalwood Essential Oil,
                                      Agarwood / Oud, plantations and export services

  Head Office                         Mumbai, Maharashtra, India

  Operations                          Pan-India only where confirmed by
                                      the client

  Logo direction                      Sandalwood tree emblem with SK
                                      monogram in deep forest green
                                      (leaf-lime accent; cream version
                                      for dark sections)

  Target audience                     International B2B buyers,
                                      importers, distributors,
                                      manufacturers and wholesale buyers

  Primary conversion                  WhatsApp enquiry and export enquiry
                                      form
  -----------------------------------------------------------------------

### Contact placeholders

Store all details in `src/data/company.js`:

-   WhatsApp: `[Insert Mobile / WhatsApp Number]`
-   Official email: `[Insert Official Email Address]`
-   Head Office address:
    `[Insert Street / Building Address], Mumbai, Maharashtra, India`
-   Social profiles: `[Insert Profile Links]`
-   Google Maps embed: `[Insert Google Maps embed URL]`

Never fabricate contact details. Hide social icons when links are empty.
Do not display a fake map location.

### Copywriting rules

-   Use polished, concise, professional English.
-   Emphasize Sandalwood and Agarwood/Oud product details, buyer confidence,
    plantation services, quality process and export enquiry.
-   Avoid unsupported superlatives such as "world's best", "100%
    certified", "government approved", or "guaranteed purity".
-   Use "Price on Request" instead of showing prices.
-   Where exact grade, origin, botanical details, MOQ, packaging,
    availability or test documents are unknown, show "Available on
    request" or a clear placeholder.
-   Do not promise medicinal, therapeutic or health outcomes for
    essential oil.

------------------------------------------------------------------------

## 3. Final Design System

### 3.1 Colour palette

Use these exact design tokens consistently. The palette is taken from the
approved Taplink-style reference image.

``` css
:root {
  /* Surfaces */
  --cream: #F2F5E3;          /* main page background (pale cream-green) */
  --paper: #F8FAEE;          /* torn-paper sheets, cards, quote band */
  --paper-edge: #E6ECCB;     /* subtle shadow line under torn edges */

  /* Greens */
  --forest: #2F5D3E;         /* primary dark green: buttons, price pills, testimonial section */
  --forest-deep: #1F4430;    /* hover/pressed, footer text on light, hero overlay base */
  --forest-ink: #24402F;     /* main text on light backgrounds */
  --leaf: #B8DB70;           /* fresh lime: secondary buttons, highlights */
  --leaf-soft: #D7EAA6;      /* hover tint, soft badges */
  --leaf-border: #9CC45B;    /* thin card outlines */

  /* Text */
  --ink: #24402F;            /* headings and body on light */
  --ink-muted: #5B7561;      /* secondary copy on light */
  --on-forest: #F2F5E3;      /* text on dark green */
  --on-forest-muted: #C9D9BE;

  /* Natural accents (use sparingly, product-related only) */
  --sandalwood: #8A5A3B;     /* wood tone for Sandalwood tags and image frames */
  --amber: #C98A2B;          /* essential-oil bottle accent */
  --star: #E3B341;           /* review star only */

  /* UI */
  --whatsapp: #25D366;
  --danger: #C4573A;

  /* Effects */
  --card-shadow: 0 10px 30px rgba(36, 64, 47, 0.10);
  --radius-card: 18px;
  --radius-pill: 999px;
}
```

### 3.2 Colour usage rules

-   Page background: `--cream`. Content sheets and quote band: `--paper`.
-   Primary buttons, price pills, testimonial section and footer-adjacent
    sections: `--forest`.
-   Secondary buttons and highlight chips: `--leaf` with `--forest-ink` text.
-   Card outlines and dividers: 1px `--leaf-border`.
-   Body text on light: `--ink`; secondary: `--ink-muted`.
-   Text on dark green: `--on-forest`.
-   WhatsApp buttons only: `--whatsapp`.
-   `--sandalwood` and `--amber` are small accents (tag dots, image frame
    hairlines, oil-bottle highlights); never large fills.
-   Keep contrast at least 4.5:1: `--forest-ink` on `--leaf` and
    `--on-forest` on `--forest` both pass; do not place `--ink-muted` on
    `--leaf`.
-   **The antique-gold palette (`#D4AF6A`, `#0B2A22`, etc.) from the previous
    version must be removed from the code base.**

### 3.3 Background and shape treatments

-   **Torn-paper edges** are the signature element. Build one reusable
    `TornEdge` component (inline SVG path or CSS `mask-image`) with
    `top`, `bottom` and `flip` props and a colour prop, so any section can
    start/end with an irregular ripped edge. Provide 2-3 path variants so
    edges don't repeat identically.
-   Hero photo sits on top; its bottom edge is a torn `--cream` edge.
-   The testimonial / "Share your requirement" section is `--forest`
    with torn top and bottom edges, and a torn `--paper` card inside it.
-   Page background is flat `--cream`; optionally a very faint paper-grain
    texture (opacity under 6%). No gradients except a dark scrim behind
    text on photos.
-   Decorative botanical line-art (sandalwood leaf sprigs, small tree
    icon) in `--forest` at low weight, used only beside the quote band,
    headings and footer.
-   Small illustrated icons in section titles (leaf, wood log, oil
    drop) replace the horse icons from the reference.
-   Text over photos requires a dark gradient scrim (min 45% black at
    text area) for readability.

### 3.4 Typography

-   Display headings: **Cormorant Garamond**, weights 500 and 600 (delicate
    high-contrast serif like the reference). Hero title is large and
    **lowercase** (e.g. "pure sandalwood"); section titles are
    **UPPERCASE** with 0.04em tracking; quote text is italic.
-   Body, buttons and UI: **Manrope** (fallback Inter), weights 400, 500, 600.
-   Small eyebrow/caption copy in the hero is lowercase, Manrope 500.
-   Use responsive `clamp()` values.

Suggested scale: Hero H1 `clamp(3rem, 9vw, 7rem)` · Section H2
`clamp(1.6rem, 3.2vw, 2.6rem)` uppercase · Card title
`1.1rem–1.4rem` (Cormorant 600) · Body `0.95rem–1.05rem` ·
Tile caption `0.8rem–0.9rem` · Button label `0.95rem` lowercase.

### 3.5 Buttons

Reusable variants (all pill-shaped, minimum height 48px, label lowercase,
right-aligned arrow icon `→` from lucide `ArrowRight`):

1.  `btn-primary`: `--forest` fill, `--on-forest` text, full-width on mobile.
2.  `btn-leaf`: `--leaf` fill, `--forest-ink` text, full-width on mobile.
3.  `btn-outline-sm`: small pill, 1px `--forest` border, transparent, label
    "more details" with arrow (used inside cards).
4.  `btn-price`: small `--forest` pill showing "Price on Request"
    (replaces the reference's "от 900 ₽").
5.  `btn-whatsapp`: `--whatsapp` fill, dark readable text, WhatsApp icon.

Rules: arrow slides 4px right on hover; button darkens one step
(`--forest-deep` / `--leaf-soft`); visible 2px `--forest` focus ring with
2px cream offset; no layout shift on hover. Buttons are stacked in pairs
(dark green on top, lime below) exactly like the reference when a section
ends with a call to action.

### 3.6 Cards and tiles

-   **Bento tile** (Why Choose Us): rounded 18px, 1px `--leaf-border`
    outline, `--paper` fill. Two kinds alternating in a 2-column grid:
    image tile with caption overlaid at bottom-left (white text on
    scrim) and text tile with title + short paragraph + small icon.
-   **Service/product card**: 18px radius, `--paper` fill, 1px
    `--leaf-border`; top rounded image (16:9, `object-fit: cover`),
    title in Cormorant 600, two-line description, footer row with
    `btn-outline-sm` on the left and `btn-price` on the right.
-   **Review card**: torn-paper `--paper` sheet on `--forest` section,
    small star badge overlapping its top-left corner, name, star row,
    date, text.
-   Hover: image scale 1.03, outline becomes `--forest`, card lifts 3px.
    Respect reduced motion.

------------------------------------------------------------------------

## 4. Website Layout and Visual Direction

### 4.1 Overall page composition

The site is built as a **vertical editorial scroll** mirroring the
reference's order, then widened for desktop. Content sits in a
centered container (`max-width: 1200px`); on mobile it behaves exactly
like the reference's single column.

-   Photo-led hero → torn edge → cream content → deep-green torn section →
    cream contacts → misty landscape footer strip.
-   Generous vertical spacing; maximum two competing decorations per view.
-   Desktop: bento tiles become 4 columns, service cards 3 columns,
    sections alternate image/text layouts. Torn edges stay full width.

### 4.2 Navbar

Desktop:
-   Cream (`--paper`) bar with logo + "SK GLOBAL EXPORTS" wordmark in
    `--forest`; transparent over the hero with cream text until scrolled.
-   Links: Home, About Us, Products, Plantation, Quality & Export,
    Gallery, Contact. Active page: slim `--leaf-border` underline that
    slides between items.
-   Right: WhatsApp button and "Enquire Now" `btn-primary`.
-   On scroll: `--paper` surface with a faint bottom shadow line.

Mobile:
-   Compact logo + hamburger; slide-in `--forest` menu with cream links,
    torn paper edge at its left side, staggered link entrance, prominent
    WhatsApp button, body scroll lock, Escape closes, fully keyboard
    accessible.

### 4.3 Hero section

-   Full-width photographic hero, minimum height `85vh` (mobile `75vh`),
    dark scrim, **torn cream bottom edge**.
-   Top-centre small lowercase caption: "pure wood. pure oil. pure trust."
-   Centred large lowercase H1 in Cormorant: **"premium indian sandalwood"**
    (split over two lines), followed by a small caption: "from india to the
    world".
-   Short copy: "Discover Indian Sandalwood products and essential oils
    for global buyers. Connect with SK GLOBAL EXPORTS for product details,
    packaging information and export enquiries."
-   CTAs under the copy: `btn-leaf` "explore our products" and
    `btn-whatsapp` "enquire on whatsapp".
-   Imagery: supplied brand banner, or Sandalwood logs, chips and amber
    essential-oil bottle photography. The reference's riders are replaced
    by the product composition; use a bottom-aligned subject so the torn
    edge cuts naturally under it.
-   Animation: image scales 1.04 → 1.0, slow parallax, title reveals line
    by line. No heavy canvas on mobile.
-   Include a proper `alt`, and do not let animation delay LCP.

### 4.4 "Why buyers choose us" bento grid

Directly after the hero.

-   Title (uppercase, with small leaf icon at left): **"WHY BUYERS CHOOSE US…"**
-   2-column bento (mobile) / 4-column (desktop) of six tiles, alternating
    image and text tiles like the reference. Only factual points:
    1.  Image tile: Sandalwood logs, caption "sandalwood product focus"
    2.  Text tile: "Buyer-Focused Enquiry Support" + 1 short line
    3.  Text tile: "Product & Packaging Information" + 1 short line
    4.  Image tile: amber oil bottles, caption "essential oils"
    5.  Image tile: packing/dispatch, caption "export enquiry assistance"
    6.  Text tile: "Agarwood / Oud Range" + 1 short line
-   Do not add "Lab Tested", "Certified", "Direct Grower", "Own
    Plantation", "Legal Documentation" or similar claims unless
    separately supported by supplied evidence (the original brief's
    plantation/export content lives on its own pages).
-   Below the grid, stacked buttons: `btn-primary` "contact us" and
    `btn-leaf` "view products".

### 4.5 Quote band

-   `--paper` band with hand-drawn leaf sprigs at the top-right and
    bottom-left corners.
-   Small caption "our motto" followed by the brand tagline in italic
    Cormorant, centred: **"Pure Wood. Pure Oil. Pure Trust."**
-   Beneath it a wide landscape photo strip (Sandalwood plantation or a
    placeholder) fading to cream at the top.

### 4.6 Products & services cards ("PRODUCTS AND ENQUIRY")

-   Centred uppercase title with small illustrated icons on both sides
    (leaf and sandalwood log, replacing the reference's horses).
-   Home shows three featured cards: Red Sandalwood Logs, White
    Sandalwood Logs, White Sandalwood Essential Oil. Each uses the
    service-card format of 3.6 with **"more details"** (opens the
    product modal) and a **"Price on Request"** pill.
-   Category chips directly above the cards (All, Red Sandalwood, White
    Sandalwood, Essential Oils, Agarwood / Oud) as lime pills; active chip
    uses `--forest`.
-   After the cards: `btn-primary` "other products" (→ `/products`) and
    `btn-leaf` "contact us" (→ `/contact`).

Product cards on `/products` follow the same format, in a grid of
3 columns desktop, 2 tablet, 1 mobile, and also carry a small
"enquire on whatsapp" text link.

### 4.7 Product detail view

A modal/drawer, not a route. Reskin: `--paper` sheet with torn top
edge, large image gallery, product name, category eyebrow, description,
botanical name (verified only), grade/specification, applications,
packaging, MOQ, "Price on Request" pill, and product-specific
WhatsApp enquiry. Framer Motion open/close, ESC to close, focus trap,
body scroll lock, focus returned to trigger on close. Mobile uses a
full-height drawer.

### 4.8 Process / Quality & Export section

Step-based explanation using numbered round `--leaf` badges connected by
a dotted `--leaf-border` line: 1. Buyer Enquiry 2. Product Discussion 3.
Specification & Packaging Confirmation 4. Quotation 5. Export
Coordination. Cards use `--paper` with leaf outlines. Do not claim any
permit, certificate, test report or approval unless supplied; document
cards say "Details available on request" only when accurate.

### 4.9 Testimonials / buyer voice section (deep green)

-   `--forest` section with torn top and bottom edges. Uppercase cream
    title: **"WHAT BUYERS SAY"**.
-   Centre: torn `--paper` review card with a gold `--star` badge, name,
    star row, date and text, with left/right arrow controls and
    swipe on mobile. A cut-out product image (e.g. a Sandalwood log or
    amber oil bottle on transparent background) sits below the card, like
    the cut-out horse in the reference.
-   **Never invent reviews, buyer names, ratings or dates.** Store
    testimonials in `src/data/testimonials.js`. While the array is empty,
    replace the review card with a torn `--paper` card reading "Tell us
    your requirement" with a short line and a WhatsApp button, and
    hide the arrows and star badge.

### 4.10 Gallery preview and Gallery

-   Rounded 18px tiles with 1px `--leaf-border`, masonry/uniform grid,
    caption overlay at the bottom-left with scrim.
-   Categories (Sandalwood Logs, Sandalwood Powder, Chips & Flakes,
    Agarwood/Oud Resin Chips, Oud Oil, Essential Oil Distillation, Bakhoor &
    Incense, Export Packaging, Plantation Estates) are lime filter pills.
-   Missing images use designed `--leaf-soft` / `--forest` placeholders
    with a leaf icon and label, never broken or empty boxes.
-   Lightbox: ESC, arrow keys, swipe and close button.

### 4.11 Contacts section and CTA band

-   Cream background, centred uppercase title **"CONTACTS"**.
-   Stacked full-width `btn-leaf` link buttons (with arrows): "our website
    enquiry form", "whatsapp us", "email us", plus social buttons only
    when links exist in `company.js`.
-   Under the buttons: address text — "Head Office: [Insert Street /
    Building Address], Mumbai, Maharashtra, India" (placeholder until
    supplied). Do not display a fake map location.
-   The CTA band uses `--forest` with torn edges, headline "Looking for
    Indian Sandalwood Products?" and the buttons "enquire on whatsapp" and
    "contact our team".

### 4.12 Footer

-   Closes the page with a **misty landscape/plantation photo strip**
    (the reference's rider-meadow footer), fading from `--cream` at the
    top, with a small credit line placeholder only if needed.
-   Below it a `--forest-deep` footer with cream text: logo + tagline,
    quick links to the seven pages, product links, contact placeholders,
    Mumbai Head Office placeholder, social icons only when valid links
    exist, copyright line. Avoid inventing legal registration details.

------------------------------------------------------------------------

## 5. Products and Data Model

### 5.1 Product categories

Keep all product divisions from the original specification. Organize the
Products page into clear category tabs and sub-filters:

**Division A — Indian Sandalwood Products**
- Red Sandalwood Logs
- Red Sandalwood Powder
- Red Sandalwood Chips
- White Sandalwood Logs
- White Sandalwood Powder
- White Sandalwood Essential Oil (Flagship Premium Product)
- White Sandalwood Chips / Flakes

**Division B — Agarwood / Oud Products**
- Agarwood Oud Chips / Resin (Ultra-Luxury Product)
- Agarwood Oud Oil
- Agarwood Powder
- Agarwood Bakhoor & Incense

**Division C — Plantation Services**
- Sandalwood and Agarwood plantation showcase
- Healthy nursery sapling supply
- Scientific cultivation guidance
- Agarwood inoculation guidance/support
- Contract farming partnerships
- Guided farm tours for buyers and investors

**Division D — End-to-End Export Services**
- Worldwide sample dispatch
- Third-party lab test reports and COA, where available
- CITES and government transit/export permit coordination and legal sourcing documentation
- Air and sea cargo packaging
- Private Label / White Label manufacturing

### 5.1.1 Product information from the original brief

Use these product descriptions and specifications as the source data. Do not invent additional grades, availability, prices or claims.

| Product | Specifications / description | Applications | Packaging / MOQ |
|---|---|---|---|
| Red Sandalwood Logs (*Pterocarpus santalinus*) | Deep red-brown heartwood; whole logs, billets and carved blocks | Luxury furniture, fine carving, handicrafts, Ayurveda, natural dye, incense | 25 Kg / 50 Kg export bags or wooden box; MOQ as per buyer |
| Red Sandalwood Powder | 100% pure and natural, zero adulteration, ultra-fine grinding, premium export grade; shelf life 24 months | Cosmetics, face packs, Ayurvedic formulations, Puja rituals, natural dye industry | 100g, 500g, 1 Kg, 5 Kg, 25 Kg moisture-proof packs |
| Red Sandalwood Chips | Clean, uniform small pieces and heartwood chips | Puja, Hawan, incense manufacturing, small carving work | 1 Kg to 25 Kg export bags |
| White Sandalwood Logs (*Santalum album*) | Light cream to pale yellow heartwood; high natural oil content and rich, lasting fragrance | Essential oil distillation, fine perfumery, Ayurveda, traditional carving, Puja | Export-grade sealed wooden boxes |
| White Sandalwood Powder | 100% pure, finely milled aromatic heartwood powder | Skincare, luxury face packs, Ayurvedic medicine, religious ceremonies | 100g to 25 Kg export packs |
| White Sandalwood Essential Oil | 100% pure, steam-distilled, therapeutic and perfumery grade; Flagship Premium Product | Fine perfumery, luxury cosmetics, aromatherapy, Ayurveda | 10ml, 50ml, 100ml, 500ml, 1L amber glass bottles |
| White Sandalwood Chips / Flakes | Aromatic heartwood flakes and distillation-grade chips | Steam oil extraction, incense sticks, Dhoop, Puja | 1 Kg to 25 Kg export packs |
| Agarwood Oud Chips / Resin (*Aquilaria malaccensis*) | High-resin, dark black, dense aromatic Oud wood chips; Ultra-Luxury Product | Royal Bakhoor, luxury incense, direct burning, fragrance connoisseurs | Custom vacuum-sealed / luxury export boxes |
| Agarwood Oud Oil | 100% pure, hydro-distilled artisanal Oud oil; aged and therapeutic export grade | Haute parfumerie, attar blending, luxury aromatherapy | 3ml, 6ml, 12ml Tola bottles to 1L bulk containers |
| Agarwood Powder | Pure ground resinous Agarwood dust and fine powder | Bakhoor blending, premium agarbatti, Dhoop cones | 1 Kg to 25 Kg airtight packs |
| Agarwood Bakhoor & Incense | Traditional aromatic Bakhoor blends and natural Agarwood incense sticks | Home fragrance, hospitality, cultural and religious rituals | Retail and private-label export cartons |

Show “Price on Request” for every product. If the business needs to
confirm whether a listed specification or packaging option is currently
available, preserve it as brief-provided content but label availability
as “Confirm with our team” rather than silently promising stock.

### 5.2 Product data shape

``` js
export const products = [
  {
    id: "red-sandalwood-logs",
    slug: "red-sandalwood-logs",
    category: "sandalwood",
    division: "red-sandalwood",
    name: "Red Sandalwood Logs",
    botanicalName: "Pterocarpus santalinus",
    shortDescription: "Indian Red Sandalwood logs. Contact our team for product specifications and availability.",
    description: "",
    applications: [],
    grade: "",
    packaging: [],
    moq: "",
    image: "/images/red-sandalwood-logs.webp",
    gallery: [],
    featured: false,
    priceLabel: "Price on Request",
    availabilityNote: "Confirm availability with our team"
  },
  {
    id: "agarwood-oud-chips-resin",
    slug: "agarwood-oud-chips-resin",
    category: "agarwood",
    division: "oud",
    name: "Agarwood Oud Chips / Resin",
    botanicalName: "Aquilaria malaccensis",
    shortDescription: "High-resin, dark, dense aromatic Oud wood chips.",
    description: "",
    applications: ["Royal Bakhoor", "Luxury incense", "Fragrance connoisseurs"],
    grade: "",
    packaging: ["Custom vacuum-sealed / luxury export boxes"],
    moq: "",
    image: "/images/agarwood-oud-chips.webp",
    gallery: [],
    featured: false,
    badge: "Ultra-Luxury Product",
    priceLabel: "Price on Request",
    availabilityNote: "Confirm availability with our team"
  },
  {
    id: "white-sandalwood-essential-oil",
    slug: "white-sandalwood-essential-oil",
    category: "essential-oils",
    name: "White Sandalwood Essential Oil",
    botanicalName: "Santalum album",
    shortDescription: "White Sandalwood essential oil. Contact our team for specifications and packaging details.",
    description: "",
    applications: [],
    grade: "",
    packaging: [],
    moq: "",
    image: "/images/white-sandalwood-essential-oil.webp",
    gallery: [],
    featured: true,
    priceLabel: "Price on Request",
    availabilityNote: "Confirm availability with our team"
  }
];
```

Populate all other confirmed products using the same schema. Empty
arrays/strings must be handled gracefully in the UI and must not render
empty labels.

### 5.3 Product card content order

1.  Product image.
2.  Category eyebrow.
3.  Product title.
4.  Two-line description.
5.  Optional confirmed specification/packaging.
6.  Price on Request.
7.  View Details and WhatsApp Enquiry.

### 5.4 WhatsApp messages

Create `buildWhatsAppLink(message)` in `src/utils/whatsapp.js`.

Example: "Hello SK GLOBAL EXPORTS, I would like product details and a
quotation for White Sandalwood Essential Oil. Please share available
specifications and packaging options."

-   Use the configured company WhatsApp number.
-   URL-encode message text.
-   Never invent the phone number.
-   If the number is missing, show a clear placeholder/admin warning and
    do not generate a broken link.
-   Every product card, including Sandalwood and Agarwood/Oud products,
    must pass its own product name into the enquiry message.

------------------------------------------------------------------------

## 6. Required Pages and Routes

Exactly seven main pages plus a 404 route. Preserve the original page
structure and routes.

| # | Page | Route | Main content |
|---|---|---|---|
| 1 | Home | `/` | Luxury hero, featured Sandalwood and Oud divisions, plantation highlight, trust points, global export footprint and WhatsApp CTA |
| 2 | About Us | `/about` | Mumbai Head Office, company profile, Pan-India sourcing network, grower-to-exporter story |
| 3 | Products | `/products` | Complete Sandalwood and Agarwood/Oud catalog, filters, technical specifications, packaging and WhatsApp enquiry |
| 4 | Plantation | `/plantation` | Sandalwood and Agarwood farms, locations, saplings, cultivation/inoculation guidance, contract farming and farm tours |
| 5 | Quality & Export Process | `/quality-export` | Lab reports/COA information, legal sourcing documentation, CITES/Govt permits, private label and five-step export workflow |
| 6 | Gallery | `/gallery` | Logs, powders, resin chips, essential oil distillation, export packaging and plantation estates |
| 7 | Contact Us | `/contact` | B2B export enquiry form, WhatsApp, Mumbai Head Office and map placeholder |
| — | Not Found | `*` | Animated 404 with home link |

No separate route for individual products. Use modal/detail states.

### 6.1 Home page

Sections in this order (matches the approved Taplink-style reference):
1. Navbar. 2. Photographic hero with torn bottom edge. 3. "Why buyers
choose us" bento grid with two stacked CTA buttons. 4. Quote band with
botanical sprigs and landscape strip. 5. Products & enquiry cards
(Red Sandalwood Logs, White Sandalwood Logs, White Sandalwood Essential
Oil; Agarwood / Oud and plantation highlights follow as further cards or
a second row) with "other products" / "contact us" buttons. 6. Explore Red
vs White Sandalwood. 7. About/Sourcing editorial section. 8. Buyer
process / export steps. 9. Deep-green torn buyer-voice / "tell us your
requirement" section. 10. Gallery preview. 11. Contacts link-button block
and WhatsApp CTA band. 12. Misty landscape strip and footer.

### 6.2 About Us

-   Hero title "About SK GLOBAL EXPORTS".
-   Company introduction and business focus.
-   Mumbai Head Office card with placeholder address.
-   Red Sandalwood, White Sandalwood and Agarwood/Oud product focus.
-   Sourcing and buyer support story.
-   CTA to products and WhatsApp.
-   Do not add unverified founding year, experience, plantation
    ownership or staff figures.

### 6.3 Products

-   Hero title "Our Products".
-   Filter tabs: All, Sandalwood, Agarwood / Oud; sub-filters: Logs, Powder, Chips, Oil, Resin, Bakhoor.
-   Product cards with all available confirmed data.
-   Product details modal.
-   Price on Request on every product.
-   Product-specific WhatsApp enquiry.
-   Empty filter state with clear reset action.

### 6.4 Plantation (`/plantation`)

-   Hero with growing-sapling SVG path animation (deep-green line on cream/leaf tones) and subtle floating leaf particles; torn bottom edge like the Home hero.
-   Sandalwood and Agarwood farm showcase with tabs, supplied plantation photos and cultivation notes.
-   Locations: own plantations in Kolhapur (Maharashtra) and partner farms across Karnataka, Tamil Nadu, Assam, Arunachal Pradesh and North-East India, as specified in the original brief. Mumbai must always be labelled Head Office, never a plantation.
-   Services: healthy nursery sapling supply, scientific cultivation guidance, artificial fungal inoculation support for Agarwood, contract farming partnerships.
-   Cultivation journey: Nursery → Planting → Scientific care → Growth → Inoculation (Agarwood) → Harvest.
-   Investor / Buyer Farm Tour booking form for guided tours in Kolhapur, plus Book via WhatsApp.
-   Do not add yield, profit or return promises.

### 6.5 Quality & Export

-   Hero title "Quality & Export Coordination".
-   Product specification and packaging information.
-   Buyer enquiry steps.
-   Document section with neutral placeholders.
-   Do not invent CITES permits, government approvals, COAs, lab names,
    test dates or report numbers.
-   Add a WhatsApp CTA for documentation/specification enquiries.

### 6.6 Gallery

-   Hero with premium editorial photography and a torn cream bottom edge.
-   Filter categories: Sandalwood Logs, Sandalwood Powder, Chips & Flakes, Agarwood/Oud Resin Chips, Oud Oil, Essential Oil Distillation, Bakhoor & Incense, Export Packaging, Plantation Estates.
-   Masonry or uniform image grid.
-   Lightbox with captions and keyboard support.
-   Use local assets and placeholders when photos are not available.

### 6.7 Contact Us

Enquiry form fields: - Name (required) - Company (optional) - Country
(required) - Product (dropdown of confirmed products) - Required
Quantity (optional or required as agreed) - Email (optional) - WhatsApp
/ Phone (optional) - Message (optional)

Frontend-only behavior: - Validate fields. - Log submitted data to
console. - Show a success state. - Offer "Continue on WhatsApp" with
form values prefilled. - Do not claim the form has been sent to a
server. - Add WhatsApp contact button and Mumbai address placeholder. -
Google Map remains a placeholder until the exact embed URL is supplied.

------------------------------------------------------------------------

## 7. Animation System --- Required Across the Website

Animations are a major part of the visual identity. Use all three
animation technologies for clearly defined purposes, but do not animate
every element at once. Motion should feel smooth, premium and
restrained.

### 7.1 Animation stack

-   **React Bits:** premium visual effects, text treatments and selected
    interactive components.
-   **GSAP + ScrollTrigger:** hero timelines, scroll reveals, parallax,
    section sequencing and progress effects.
-   **Framer Motion:** route transitions, menus, cards, tabs, modals,
    lightbox, hover/tap states and layout transitions.

Use JavaScript variants/components only. Verify component names and use
the JS + CSS versions of React Bits.

### 7.2 Global animations

1.  **Preloader**
    -   First visit per session only.
    -   Deep-green SK monogram/tree line draws in on a cream screen.
    -   Torn-paper green curtain lifts to reveal the page.
    -   Maximum duration around 1.5--1.8 seconds.
    -   Skip/disable under reduced-motion preference.
2.  **Page transitions**
    -   Framer Motion `AnimatePresence`.
    -   Brief forest-green curtain with a torn-paper edge sweeping across.
    -   Smooth opacity/translate transition.
    -   Avoid long delays that make navigation feel slow.
3.  **Navbar**
    -   Transparent (cream text) to solid paper state after scrolling.
    -   Leaf-green underline slides to active navigation item.
    -   Mobile menu links enter with a stagger.
    -   WhatsApp CTA has a subtle hover/tap state.
4.  **Scroll progress**
    -   Thin leaf-lime progress line at the top.
    -   Back-to-top button appears after a reasonable scroll threshold.
5.  **Section reveal**
    -   Headings: SplitText/BlurText-style reveal.
    -   Paragraphs: fade-up.
    -   Cards: staggered entrance.
    -   Images: gentle scale/clip reveal.
    -   Trigger once where possible; avoid repeated distracting replay.
6.  **Buttons**
    -   Subtle magnetic effect only on capable desktop pointers.
    -   Arrow slides right and fill shifts one tone on hover.
    -   Tap feedback on touch devices.

### 7.3 Hero animation

-   Hero title reveals line by line.
-   One highlighted word in the hero title fades in with a soft leaf-lime underline stroke.
-   Product image gently scales from 1.04 to 1.0.
-   Optional slow parallax on background imagery.
-   A few light leaf/dust particles may drift slowly behind content.
-   No heavy full-screen particle canvas on mobile.
-   Ensure animation does not delay hero text visibility or Largest
    Contentful Paint.

### 7.4 Product card animation

-   Stagger cards into view.
-   Image scales slightly on hover.
-   Card outline darkens from leaf-green to forest-green.
-   CTA arrow shifts a few pixels.
-   Category filter uses Framer Motion layout animation.
-   Keep touch behavior functional without hover.

### 7.5 Scroll animations

Use GSAP ScrollTrigger for: - **Torn-paper edge reveal (edges slide in
slightly as sections enter).** - About section image/text reveal. - Product
category section entrance. - Sourcing/process timeline. - Export
workflow steps. - Gallery reveal. - CTA band reveal.

Avoid unnecessary pinned sections. If horizontal scroll is used, provide
a normal vertical/mobile fallback.

### 7.6 React Bits component suggestions

Confirm current names and JavaScript variants before implementation. Use
selectively:

  -----------------------------------------------------------------------
  Use                                 Suggested component/effect
  ----------------------------------- -----------------------------------
  Hero title                          SplitText, BlurText

  Small highlight text                ShinyText

  Background                          Not required; keep flat cream with optional paper grain

  Leaf/dust particles                 Particles (lightweight settings, hero only)

  Number highlights                   CountUp only for verified numbers

  Product cards                       Plain Framer Motion cards preferred; SpotlightCard optional

  Scroll copy                         ScrollReveal

  Country/market strip                LogoLoop only if confirmed markets
                                      are supplied

  Buttons                             Magnet, used sparingly

  Navbar                              Solid paper surface (no glass effect needed)
  -----------------------------------------------------------------------

If a component is unavailable or too heavy, build a simpler equivalent
with GSAP or Framer Motion. Do not add dependencies solely for
decorative effects.

### 7.7 Reduced motion and performance

-   Implement `useReducedMotion()` and respect `prefers-reduced-motion`.
-   Disable parallax, particles, preloader, magnetic cursor and large
    movement when reduced motion is requested.
-   Use simple opacity transitions as fallback.
-   Pause off-screen animations.
-   Lazy-load heavy animation components with `React.lazy` and
    `Suspense`.
-   Avoid animating layout properties where transform/opacity will work.
-   Clean up GSAP timelines and ScrollTriggers on unmount.
-   Register GSAP plugins once.
-   Refresh ScrollTrigger after images load and route changes when
    needed.
-   Reduce particle count and disable cursor effects on touch devices.
-   No animation should block interaction, scrolling or content reading.

------------------------------------------------------------------------

## 8. Technical Stack and Coding Rules

### 8.1 Required stack

-   React and React DOM.
-   Vite with React JavaScript template.
-   `react-router-dom` v6+.
-   `gsap`, `gsap/ScrollTrigger`, `@gsap/react`.
-   `framer-motion`.
-   React Bits JS + CSS components.
-   `lucide-react`.
-   `react-helmet-async`.
-   CSS variables and CSS Modules (Tailwind is optional, not required).

### 8.2 Strict coding rules

-   JavaScript and JSX only.
-   Use `.js` and `.jsx` files only.
-   No TypeScript, `.ts`, `.tsx`, or `tsconfig`.
-   No backend, API calls, database or server submission.
-   All content comes from local JS data files.
-   Forms validate, log to console and show local success state.
-   Use reusable components and keep pages maintainable.
-   Do not rewrite unrelated project code.
-   Do not add fake business data.
-   Avoid console warnings/errors and missing React keys.

### 8.3 Suggested project structure

``` text
sk-global-exports/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── assets/
    │   ├── images/
    │   ├── icons/
    │   └── textures/
    ├── styles/
    │   ├── tokens.css
    │   ├── global.css
    │   ├── utilities.css
    │   └── animations.css
    ├── data/
    │   ├── company.js
    │   ├── products.js
    │   ├── categories.js
    │   ├── sourcing.js
    │   ├── exportSteps.js
    │   ├── gallery.js
    │   └── testimonials.js
    ├── components/
    │   ├── layout/
    │   │   ├── Navbar.jsx
    │   │   ├── Footer.jsx
    │   │   ├── PageTransition.jsx
    │   │   ├── ScrollToTop.jsx
    │   │   ├── Preloader.jsx
    │   │   ├── MobileMenu.jsx
    │   │   └── WhatsAppFloat.jsx
    │   ├── ui/
    │   │   ├── Button.jsx
    │   │   ├── SectionHeading.jsx
    │   │   ├── ProductCard.jsx
    │   │   ├── ProductModal.jsx
    │   │   ├── Badge.jsx
    │   │   ├── TornEdge.jsx
    │   │   ├── BentoTile.jsx
    │   │   ├── LinkButton.jsx
    │   │   ├── ReviewCard.jsx
    │   │   ├── Tabs.jsx
    │   │   ├── Accordion.jsx
    │   │   └── Lightbox.jsx
    │   ├── sections/
    │   │   ├── HeroBanner.jsx
    │   │   ├── ProductCategories.jsx
    │   │   ├── FeaturedProducts.jsx
    │   │   ├── WhyChooseUs.jsx
    │   │   ├── SourcingIntro.jsx
    │   │   ├── ExportWorkflow.jsx
    │   │   ├── QuoteBand.jsx
    │   │   ├── BuyerVoice.jsx
    │   │   ├── ContactsLinks.jsx
    │   │   ├── GalleryPreview.jsx
    │   │   ├── WhatsAppCTA.jsx
    │   │   └── EnquiryForm.jsx
    │   ├── animations/
    │   │   ├── FadeUp.jsx
    │   │   ├── Stagger.jsx
    │   │   ├── ParallaxImage.jsx
    │   │   ├── CursorGlow.jsx
    │   │   └── useReducedMotion.js
    │   └── reactbits/
    ├── hooks/
    │   ├── useMediaQuery.js
    │   └── useLockBody.js
    ├── utils/
    │   ├── gsapSetup.js
    │   ├── whatsapp.js
    │   └── validators.js
    └── pages/
        ├── Home.jsx
        ├── About.jsx
        ├── Products.jsx
        ├── Sourcing.jsx
        ├── QualityExport.jsx
        ├── Gallery.jsx
        ├── Contact.jsx
        └── NotFound.jsx
```

------------------------------------------------------------------------

## 9. Responsive Design

Mobile-first breakpoints: - 480px - 768px - 1024px - 1280px

Requirements: - No horizontal page overflow. - Hero stacks vertically on
mobile with readable text and product image. - Product grid: 1 column
mobile, 2 tablet, 3 desktop. - Navbar switches to accessible mobile
menu. - Buttons are comfortably tappable. - Product details modal
becomes a mobile-friendly drawer/full-screen view. - Gallery adapts to
one or two columns on mobile. - Images use responsive sizes and explicit
dimensions/aspect ratios. - Wide tables, if any, scroll within their own
container. - Do not shrink body text excessively to fit content.

------------------------------------------------------------------------

## 10. Accessibility

-   Semantic HTML landmarks and heading hierarchy.
-   One H1 per page.
-   Real buttons and anchors.
-   Labels for all form fields.
-   Visible forest-green focus ring with cream offset.
-   Accessible names for icon-only buttons.
-   Keyboard-accessible navigation, modal and lightbox.
-   Escape closes overlays.
-   Focus is returned to the trigger after modal close.
-   Alt text describes meaningful product images.
-   Decorative images use empty alt text.
-   Contrast target at least 4.5:1 for normal text.
-   Reduced-motion preference is respected.
-   Do not communicate important information using colour alone.

------------------------------------------------------------------------

## 11. SEO

-   Use `react-helmet-async`.
-   Unique title and meta description per page.
-   One H1 per page.
-   Semantic sections and descriptive image alt text.
-   Open Graph image should use the approved SK brand banner when
    supplied.
-   Add Organization JSON-LD only with verified company details.
-   Add Product structured data only with verified product information;
    do not add a price value when no price is published.
-   Include `public/robots.txt` and `public/sitemap.xml` for the seven
    routes.
-   Suggested natural keywords:
    -   Indian Sandalwood Supplier
    -   Red Sandalwood Logs
    -   White Sandalwood Products
    -   White Sandalwood Essential Oil
    -   Sandalwood Exporter India
-   Avoid keyword stuffing and unsupported claims.

------------------------------------------------------------------------

## 12. Build Order

1.  Inspect the existing frontend repository and assets before coding.
2.  Confirm available logo, banner, product images and verified company
    data.
3.  Set up Vite/React JavaScript, router, fonts and global design
    tokens.
4.  Build Navbar, Footer, Preloader, PageTransition and WhatsAppFloat.
5.  Build reusable buttons, headings, product cards, modal, tabs and
    gallery lightbox.
6.  Add local company, category, product, plantation-location, export-step and gallery data.
7.  Build Home page and establish the approved visual design.
8.  Build Products page and product detail interactions.
9.  Build About and Plantation pages, including Sandalwood and Agarwood farm content.
10. Build Quality & Export, Gallery and Contact pages.
11. Add animation layers using React Bits, GSAP and Framer Motion.
12. Add SEO and accessibility.
13. Run responsive, performance and reduced-motion checks.
14. Test all routes, forms, filters, modals and WhatsApp links.

------------------------------------------------------------------------

## 13. Definition of Done

### Brand and UI

-   [ ] Exact approved palette is used consistently: Cream, Forest Green,
    Leaf-Lime and Ink (Section 3.1); no antique-gold or dark-forest remnants.
-   [ ] Visual direction matches the Taplink-style reference: torn-paper
    edges, bento tiles, pill buttons with arrows, deep-green testimonial
    section, Contacts link-button block, landscape footer strip.
-   [ ] Typography uses Cormorant Garamond and Manrope.
-   [ ] Product imagery is high quality and visually consistent.
-   [ ] Product cards use the image-top card with "more details" and
    "Price on Request" pills.
-   [ ] No photos, copy or credits from the reference image are reused.
-   [ ] Testimonials are never invented; empty state works.
-   [ ] No broken or empty image containers.

### Pages and content

-   [ ] Exactly the original seven main routes work (`/`, `/about`, `/products`, `/plantation`, `/quality-export`, `/gallery`, `/contact`), plus 404.
-   [ ] Website includes Red Sandalwood, White Sandalwood, Sandalwood Essential Oil and all original Agarwood/Oud products.
-   [ ] Plantation services, Agarwood inoculation support and export services from the original specification remain included.
-   [ ] Every displayed product has a details view and enquiry action.
-   [ ] Price on Request is used; no invented prices.
-   [ ] All unknown business facts remain placeholders.
-   [ ] Contact and sourcing details are not fabricated.

### Animation

-   [ ] Hero text and image animations work.
-   [ ] Scroll reveals and staggered cards work.
-   [ ] Page transitions work.
-   [ ] Navbar and mobile menu animations work.
-   [ ] Product hover and filter animations work.
-   [ ] Modal and lightbox transitions work.
-   [ ] GSAP cleanup prevents duplicate ScrollTriggers.
-   [ ] Reduced-motion preference is respected.
-   [ ] Mobile performance remains smooth.

### Functionality and quality

-   [ ] WhatsApp enquiry is available throughout the site.
-   [ ] Product-specific WhatsApp messages are generated correctly.
-   [ ] Enquiry form validates, logs locally and displays success state.
-   [ ] No backend or API calls are introduced.
-   [ ] No TypeScript files or configuration are added.
-   [ ] All routes, links, filters, keyboard interactions and responsive
    layouts are tested.
-   [ ] No horizontal overflow or console errors.

------------------------------------------------------------------------

## 14. Instructions to the AI Coding Agent

Before making changes:

1.  Analyze the entire existing frontend project and its current
    architecture.
2.  Inspect all existing pages, shared components, styles, assets and
    dependencies.
3.  Identify reusable code and preserve working functionality.
4.  Do not touch or modify any backend code, database, API, server
    configuration or unrelated project area.
5.  Do not delete existing assets or components without confirming they
    are unused.
6.  Implement the approved visual system without replacing the project's
    architecture unnecessarily.
7.  Use JavaScript/JSX only.
8.  Use the exact palette and the Taplink-style torn-paper visual
    direction specified in this document (reference image supplied with
    this spec).
9.  Implement the full animation system, but prioritize performance,
    accessibility and reduced-motion support.
10. Use real supplied images. If an image is unavailable, create a
    polished branded placeholder rather than inventing a real photograph
    or business claim.
11. Do not invent contact details, certifications, prices, export
    markets, sourcing locations, product availability or specifications.
12. After implementation, run the project, inspect all seven routes and
    test desktop, tablet and mobile layouts.
13. Fix console errors, broken links, overflow, animation cleanup issues
    and accessibility problems before reporting completion.
14. Provide a concise summary of files changed, features completed and
    any business information/assets still required.

**Primary goal:** Deliver a polished, animated, responsive luxury
Sandalwood export website for SK GLOBAL EXPORTS, faithfully following
the approved Cream + Forest Green + Leaf-Lime torn-paper visual
identity, while preserving existing working code and keeping the project
frontend-only.
