# SK GLOBAL EXPORTS — Complete Reproducible Website Blueprint (v2.0)

> Use this specification to recreate the **exact** SK GLOBAL EXPORTS frontend website, visual design, animations, performance architecture, data models, and features.

---

## 1. Project Identity & Tech Stack

- **Brand:** `SK GLOBAL EXPORTS`
- **Tagline:** `Pure Wood. Pure Oil. Pure Trust. — From India To The World`
- **Type:** Frontend-only B2B export showcase (no backend, no API calls, no TypeScript — `.js` and `.jsx` only)
- **Head Office:** Mumbai, Maharashtra, India (placeholder details in `src/data/company.js`)
- **Build Tool:** Vite `6.0.3` + React `18.3.1` + React DOM `18.3.1`

### Exact Dependencies (`package.json`)
```json
{
  "name": "sk-global-exports",
  "version": "2.0.0",
  "type": "module",
  "dependencies": {
    "@gsap/react": "^2.1.1",
    "framer-motion": "^11.15.0",
    "gsap": "^3.12.5",
    "lucide-react": "^0.468.0",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-helmet-async": "^2.0.5",
    "react-router-dom": "^6.28.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.3.4",
    "vite": "^6.0.3"
  }
}
```

### Vite Configuration (`vite.config.js`)
- Deduplicate React (`resolve.dedupe: ['react', 'react-dom']`) and pre-include `react`, `react-dom`, `react-router-dom`, `framer-motion`, `gsap`, `react-helmet-async` in `optimizeDeps.include` to prevent duplicate React instance / invalid hook call issues.

---

## 2. Design System & Visual Direction

**Aesthetic:** Organic Torn-Paper Editorial — Warm Cream (`#F2F5E3`), Paper (`#F8FAEE`), Deep Forest Green (`#2F5D3E`), and Fresh Leaf-Lime (`#B8DB70`). *(No dark-gold theme remnants.)*

### Design Tokens (`src/styles/tokens.css`)
```css
:root {
  /* Surfaces */
  --cream: #F2F5E3;
  --paper: #F8FAEE;
  --paper-edge: #E6ECCB;

  /* Greens */
  --forest: #2F5D3E;
  --forest-deep: #1F4430;
  --forest-ink: #24402F;
  --leaf: #B8DB70;
  --leaf-soft: #D7EAA6;
  --leaf-border: #9CC45B;

  /* Text */
  --ink: #24402F;
  --ink-muted: #5B7561;
  --on-forest: #F2F5E3;
  --on-forest-muted: #C9D9BE;

  /* Natural accents (sparingly) */
  --sandalwood: #8A5A3B;
  --amber: #C98A2B;
  --star: #E3B341;

  /* UI */
  --whatsapp: #25D366;
  --danger: #C4573A;

  /* Effects & Layout */
  --card-shadow: 0 10px 30px rgba(36, 64, 47, 0.10);
  --radius-card: 18px;
  --radius-pill: 999px;
  --font-display: 'Cormorant Garamond', Georgia, serif;
  --font-sans: 'Manrope', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  --container-max: 1420px;
  --nav-height: 76px;
}
```

### Typography & Layout Rules
- **Display Font:** `Cormorant Garamond` (weights 500, 600, 700, italic). Hero `<h1>` is **lowercase** (`clamp(2.25rem, 8vw, 6.2rem)`); section `<h2>` headings are **UPPERCASE** with `0.04em` letter-spacing (`clamp(1.5rem, 3.2vw, 2.6rem)`).
- **UI / Body Font:** `Manrope` (weights 400, 500, 600, 700). Button labels are **lowercase** pill buttons (`min-height: 48px`) with a right-aligned `ArrowRight` icon that slides `4px` right on hover.
- **Wide Container:** `max-width: 1420px`, horizontal padding `clamp(1rem, 2.5vw, 2rem)`, `overflow-x: clip` on `html` and `body`.
- **Responsive Breakpoints:** `480px`, `640px`, `768px`, `1024px`, `1120px` (mobile hamburger switch). Grids: `.grid-3` (3 col desktop -> 2 col tablet `<=1024px` -> 1 col mobile `<=768px`), `.grid-4` (4 col -> 2 col `<=1024px` -> 1 col `<=480px`), `.grid-2` (2 col -> 1 col `<=768px`).

---

## 3. Complete File Structure

```text
├── index.html                        # Google Fonts (Cormorant Garamond + Manrope) & SVG favicon
├── package.json
├── vite.config.js
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   ├── sitemap.xml
│   └── images/                       # 16 local product, forest & plantation JPGs
└── src/
    ├── main.jsx                      # HelmetProvider + BrowserRouter + global CSS imports
    ├── App.jsx                       # ErrorBoundary, Preloader, ScrollProgress, instant ScrollToTop, lazy routes
    ├── styles/
    │   ├── tokens.css
    │   ├── global.css
    │   ├── utilities.css
    │   └── animations.css
    ├── data/
    │   ├── company.js                # Brand identity & placeholders (no fabricated numbers/addresses)
    │   ├── categories.js             # mainCategories & subFilters
    │   ├── products.js               # 12 products across Sandalwood, Essential Oils, Agarwood/Oud & Sample Kit
    │   ├── sourcing.js               # plantationLocations, plantationServices, cultivationJourney
    │   ├── exportSteps.js            # 5 exportSteps & 5 exportServicesList items
    │   ├── gallery.js                # galleryCategories & 15 galleryItems
    │   └── testimonials.js           # Empty array [] (triggers "Tell us your requirement" state)
    ├── hooks/
    │   ├── usePagination.js          # Page slicing, clamping, goToPage/nextPage/prevPage/resetPage
    │   ├── useInfiniteScroll.js      # IntersectionObserver + sentinelRef + loadMore fallback
    │   ├── useDebounce.js            # Debounced search value (220ms)
    │   ├── useMediaQuery.js
    │   └── useLockBody.js
    ├── utils/
    │   ├── gsapSetup.js              # Registers ScrollTrigger once
    │   ├── whatsapp.js               # buildWhatsAppLink(), buildProductWhatsAppMessage(), buildEnquiryWhatsAppMessage()
    │   └── validators.js             # validateEnquiryForm(), validateFarmTourForm()
    ├── components/
    │   ├── animations/
    │   │   ├── useReducedMotion.js
    │   │   ├── FadeUp.jsx
    │   │   ├── SplitText.jsx
    │   │   ├── Stagger.jsx           # GSAP ScrollTrigger staggered entrance
    │   │   ├── ParallaxImage.jsx     # GSAP ScrollTrigger scrub parallax
    │   │   └── Particles.jsx         # Lightweight canvas leaf-lime dust (desktop only)
    │   ├── reactbits/
    │   │   ├── BlurText.jsx          # Word-by-word blur + translate reveal
    │   │   ├── ShinyText.jsx / .css  # Light-sweep shimmer on hero captions
    │   │   ├── Magnet.jsx            # Desktop pointer magnetic pull on buttons
    │   │   └── SpotlightCard.jsx/.css# Cursor-tracking radial --leaf spotlight glow
    │   ├── ui/
    │   │   ├── TornEdge.jsx          # 3 SVG torn-paper edge variants + GSAP reveal
    │   │   ├── BotanicalSprig.jsx    # Hand-drawn leaf sprig SVG
    │   │   ├── BrandLogo.jsx         # Sandalwood tree emblem + SK monogram (light/dark tones)
    │   │   ├── Button.jsx / .css     # primary, leaf, outline, outline-sm, price, whatsapp, magnetic
    │   │   ├── BentoTile.jsx / .css  # Alternating image & SpotlightCard text tiles
    │   │   ├── SectionHeading.jsx/.css # Uppercase BlurText headings + optional left/right icons
    │   │   ├── SafeImage.jsx         # Lazy image with branded leaf-soft fallback
    │   │   ├── PageLoader.jsx        # Suspense spinner fallback
    │   │   ├── ProductCard.jsx / .css# SpotlightCard + Framer Motion entrance/hover + "more details" + "Price on Request"
    │   │   ├── ProductModal.jsx/.css # Lazy-loaded torn-top modal/drawer, gallery thumbs, specs, ESC & focus return
    │   │   ├── Lightbox.jsx / .css   # Lazy-loaded fullscreen gallery viewer with ESC & arrow keys
    │   │   └── WhatsAppButton.jsx    # Builds wa.me link if configured; routes to /contact with notice if placeholder
    │   ├── sections/
    │   │   ├── HeroBanner.jsx / .css # Full-bleed /images/hero-forest.jpg, dark scrim, TornEdge, lazy Particles
    │   │   ├── PageHero.jsx / .css   # Reusable photographic header with GSAP parallax & TornEdge for subpages
    │   │   ├── QuoteBand.jsx         # Botanical sprigs + italic motto + landscape strip
    │   │   ├── ExportWorkflow.jsx    # 5-step GSAP staggered SpotlightCard workflow
    │   │   ├── BuyerVoice.jsx        # Deep-green torn section; empty-state "Tell us your requirement" card
    │   │   ├── ContactsLinks.jsx     # Stacked full-width --leaf contact link pills + Head Office address
    │   │   └── WhatsAppCTA.jsx       # Deep-green torn CTA band
    │   └── layout/
    │       ├── Preloader.jsx / .css  # First-visit-per-session SVG tree draw + torn curtain lift
    │       ├── ScrollProgress.jsx    # Top --leaf progress bar + Back-to-top button
    │       ├── PageTransition.jsx    # Single-root Framer Motion transition wrapper
    │       ├── Navbar.jsx / .css     # Transparent over hero -> solid --paper on scroll; layoutId active underline
    │       ├── MobileMenu.jsx / .css # Slide-in --forest drawer with staggered links & ESC/scroll-lock
    │       ├── Footer.jsx / .css     # Misty landscape strip + --forest-deep footer
    │       └── WhatsAppFloat.jsx     # Fixed bottom-right WhatsApp/Enquire pill
    └── pages/
        ├── Home.jsx
        ├── About.jsx
        ├── Products.jsx
        ├── Plantation.jsx
        ├── QualityExport.jsx
        ├── Gallery.jsx
        ├── Contact.jsx
        └── NotFound.jsx
```

---

## 4. Image Assets (`public/images/`)

| File | Usage |
|---|---|
| `hero-forest.jpg` | Home HeroBanner full-bleed misty forest wallpaper (no baked-in text) |
| `sk-banner.jpg` | About page editorial card & Open Graph image |
| `red-sandalwood-logs.jpg` | Products PageHero, Red Sandalwood Logs product, Bento tile, Gallery |
| `red-sandalwood-powder.jpg` | Red Sandalwood Powder product, Gallery |
| `red-sandalwood-chips.jpg` | Red Sandalwood Chips product, Gallery |
| `white-sandalwood-logs.jpg` | White Sandalwood Logs & Chips/Flakes products, Gallery |
| `white-sandalwood-powder.jpg` | White Sandalwood Powder product, Gallery |
| `white-sandalwood-oil.jpg` | White Sandalwood Essential Oil product, QualityExport PageHero, BuyerVoice, Bento tile, Gallery |
| `agarwood-oud-chips.jpg` | Agarwood Oud Chips / Resin product, Gallery |
| `agarwood-oud-oil.jpg` | Agarwood Oud Oil product, Gallery |
| `agarwood-powder.jpg` | Agarwood Powder product, Gallery |
| `agarwood-bakhoor.jpg` | Agarwood Bakhoor & Incense product, Gallery |
| `distillation.jpg` | B2B Sample Kit product, Gallery PageHero, Bento tile, Gallery |
| `plantation-kolhapur.jpg` | Plantation PageHero, Kolhapur location tab, Home sourcing split, Footer landscape strip |
| `red-sandalwood-field-1.jpg` | About PageHero, QuoteBand landscape strip, South India farm tab, Gallery |
| `red-sandalwood-field-2.jpg` | Contact PageHero, North-East India farm tab, Gallery |

---

## 5. Pages, Routes & Features

1. **Home (`/`)**:
   - Full-bleed `HeroBanner` (`/images/hero-forest.jpg`, `SplitText`, `ShinyText`, `Magnet` CTA, lazy `Particles`, `TornEdge`).
   - **WHY BUYERS CHOOSE US…**: 6-tile alternating image/text `BentoTile` grid (`Stagger` + `SpotlightCard`) + stacked `contact us` / `view products` pills.
   - **QuoteBand** (lazy-loaded): Botanical sprigs + italic motto + landscape strip.
   - **PRODUCTS AND ENQUIRY**: Category filter tabs (`All Featured`, `Red & White Sandalwood`, `Essential Oils`, `Agarwood / Oud`), up to 6 `ProductCard`s, stacked `other products` / `contact us` pills.
   - **RED VS. WHITE SANDALWOOD**: Side-by-side botanical comparison cards (`Pterocarpus santalinus` vs `Santalum album`).
   - **Sourcing Split**: `ParallaxImage` of Kolhapur plantation + Mumbai Head Office & Pan-India copy.
   - **ExportWorkflow** (lazy-loaded): 5-step process (`01 Buyer Enquiry` -> `05 Export Coordination`).
   - **BuyerVoice** (lazy-loaded): Deep-green torn section reading `testimonials.js` (shows `"Tell us your requirement"` + WhatsApp CTA when empty).
   - **Gallery Preview**: 6 linked gallery tiles.
   - **ContactsLinks & WhatsAppCTA** (lazy-loaded) + **Footer** landscape strip.
2. **About Us (`/about`)**: `PageHero`, company overview with `ParallaxImage`, 3 `SpotlightCard` pillars (Mumbai Head Office placeholder, Sourcing & Plantations, B2B Export Readiness), `WhatsAppCTA`.
3. **Products (`/products`)**:
   - `PageHero`, division tabs (`All Products`, `Sandalwood`, `Agarwood / Oud`, `Essential Oils`), form sub-filters (`All Types`, `Logs`, `Powder`, `Chips & Flakes`, `Oil`, `Resin`, `Bakhoor`).
   - **Debounced Search** (`useDebounce` 220ms) across product name, botanical name, and description.
   - **Pagination** (`usePagination`, 6 items/page) with Prev/Next and page-number controls + smooth scroll to catalog top.
   - Every product displays `"Price on Request"`, `"more details"` (opens lazy `ProductModal` with focus restoration via `useRef`), and `"enquire on whatsapp"`.
   - Callouts for **Division C (Plantation Services)** and **Division D (End-to-End Export Services)**.
4. **Plantation (`/plantation`)**: `PageHero`, animated growing-sapling SVG path, interactive farm location tabs (Kolhapur, Karnataka & Tamil Nadu, Assam/Arunachal/North-East India), 4 `SpotlightCard` plantation services, 6-stage cultivation journey (`Nursery` -> `Harvest`), and validated **Kolhapur Farm Tour** booking form (frontend-only, logs to console).
5. **Quality & Export (`/quality-export`)**: `PageHero`, 5 `SpotlightCard` export services (sample dispatch, COA/lab reports where available, CITES/permit coordination, cargo packaging, private label — all with neutral `"Available on request"` / `"Details available on request"` labels), `ExportWorkflow`, `WhatsAppCTA`.
6. **Gallery (`/gallery`)**: `PageHero`, category filter pills, **Infinite Scroll** (`useInfiniteScroll`, 6 photos/batch with `IntersectionObserver` `sentinelRef` + `"load more photos"` button), Framer Motion hover/layout grid, lazy `Lightbox` (ESC, Left/Right arrows, close button).
7. **Contact Us (`/contact`)**: `PageHero`, validated B2B export enquiry form (Name*, Company, Country*, Product*, Quantity, Email, Phone, Message) with `useRef` auto-focus on error, console logging, local success state with `"continue on whatsapp"` prefilled message, Mumbai Head Office card, and Google Maps placeholder.
8. **Not Found (`*`)**: Animated 404 view with links to Home and Products.

---

## 6. Performance, Navigation & Accessibility Guarantees

- **Code Splitting:** All secondary routes, below-the-fold Home sections, `ProductModal`, `Lightbox`, and `Particles` use `React.lazy` + `<Suspense>`.
- **Memoization & Refs:** `useMemo`, `useCallback`, and `useRef` used across `Products`, `Gallery`, `Home`, `Plantation`, `Contact`, `Navbar`, and `BuyerVoice`.
- **Navigation Scroll Reset:** Every `NavLink` click and route change triggers instant `window.scrollTo({ top: 0, left: 0, behavior: 'instant' })`, paired with `AnimatePresence` `onExitComplete` and `ScrollTrigger.refresh()`.
- **Error Boundary:** `App.jsx` wraps the application in an `ErrorBoundary` with a clean recovery UI.
- **Reduced Motion:** `useReducedMotion()` disables GSAP parallax/stagger/particles, preloader, magnetic cursor, and Framer Motion transforms when `prefers-reduced-motion: reduce)` is active.
- **Content Integrity:** Never fabricate phone numbers, emails, addresses, prices, certifications, COAs, permits, or buyer reviews; keep placeholders in `src/data/company.js` and `src/data/testimonials.js`.
