# Té Kombucha: Architecture Guide

Two parts: a plain-English overview for non-technical readers, and a technical reference for developers.

---

## Part 1: Plain-English overview

### What this project is

A website where people can:
- Learn about Té Kombucha and how it is brewed
- Browse flavours and order (M-Pesa, Airtel Money, or WhatsApp)
- Find events and tastings in Nairobi
- Apply to stock Té in a café, studio or shop
- Join an email list for new batches

### The look

Warm, bold and a little playful. Cream and espresso brown, with one strong colour per flavour (hibiscus red, mango amber, lemon green) used as full colour blocks. Headlines are a heavy soft serif. Buttons are chunky and physically press down. Tickers, a spinning badge, wavy edges and spring animations keep the page moving. The same look is used on the website, the link previews and the Instagram templates.

### The building blocks

| Piece | What it does |
| --- | --- |
| React | Builds the interactive pages |
| Vite | Bundles the site for the web |
| TypeScript | Catches mistakes before they ship |
| Framer Motion | Springs, scroll effects and page transitions |
| Zustand | Remembers the cart and the active flavour |
| Lucide | Icons |
| Vercel | Hosts the site and the small server functions (`/api`) |
| Vercel KV | Stores orders and newsletter signups |

### How a visit works

1. The home page loads: hero, ticker, flavours, delivery strip, process, team, contact, footer.
2. A visitor adds bottles to the bag. The bag drawer only reviews the order.
3. Checkout runs Bag, Details, Pay, Done. Details come first so the payment prompt goes to the number they just typed.
4. The order is saved and the visitor gets a tracking page.

---

## Part 2: Technical reference

### 1. Structure

```
├── api/                      Vercel serverless functions
│   ├── orders/               create, [id]
│   ├── mpesa/  airtel-money/ stkpush, status, webhook
│   ├── subscribe.ts          newsletter signups -> KV
│   └── utils/                kv.ts, orders.ts
├── brand/
│   ├── template.html         one template for link previews, feed posts, stories
│   └── export/               rendered social images
├── public/
│   ├── logo.png  logo-light.png   transparent logos (dark and light artwork)
│   ├── products/             flavour photos (jpg, png, webp, avif)
│   └── og/                   link-preview images (1200x630)
├── scripts/
│   ├── optimize-images.js    sharp image pipeline
│   └── render-brand.mjs      renders brand templates with Edge or Chrome
├── src/
│   ├── index.css             design tokens, base type, legacy buttons
│   ├── alive.css             tactile layer: buttons, stickers, tickers, page bands
│   ├── components/           pages and sections (see below)
│   ├── data/                 products.ts, brand.ts, batches.ts, wholesaleOrders.ts
│   ├── store/                Zustand stores
│   ├── utils/                helpers
│   ├── App.tsx               routes, shell, theme
│   └── main.tsx
└── index.html                shell, fonts, theme-before-paint script, OG tags
```

### 2. Routes

| Route | Component |
| --- | --- |
| `/` | Hero, Marquee, FlavorCarousel, FulfillmentInfo, LivingBrew, TeamSection (compact), ConnectionGrid |
| `/flavor/:id` | FlavorDetailPage |
| `/events` | EventCalendarPage (hides past dates, WhatsApp RSVP) |
| `/about` | AboutPage (manifesto and full team) |
| `/partnership` | PartnershipPage (stockist application) |
| `/wholesale` | Wholesale portal (partner sign-in) |
| `/privacy`, `/terms` | Legal pages |
| `/checkout`, `/order/:orderId` | Standalone, no nav or footer |

`AppShell` (nav, footer, cart drawer) is defined at module level in `App.tsx` so a theme change does not remount the tree. Sub-pages are lazy-loaded.

### 3. Design system

All tokens live in `src/index.css`. The tactile layer (`src/alive.css`) loads after it.

- **Colour:** cream `#FFF6E5` and espresso `#2A160C` (light), inverted warm in dark. Leaf `#1E7A4C`, tea `#A85A1E`. Flavours: hibiscus `#C62F4A`, mango `#F5A623`, lemon `#A9C23F`. Dark values are defined under `[data-theme='dark']`.
- **Type:** Fraunces (heavy, `SOFT` and `WONK` axes on) for headlines; DM Sans for body, UI and labels. Nothing under 12px.
- **Radius:** 12px controls, 20px cards, pill buttons. Sticker cards use 28px with a 2px outline and hard shadow.
- **Fixed colours:** `--ink` and `--cream` do not change between themes and are used on colour blocks (hero, bands, 404).
- **Buttons:** every primary control gets a solid edge, a hard coloured shadow, lift on hover and press on click. The rule is one `:root :is(...)` block in `alive.css`.
- **Motion:** `Marquee`, `WaveEdge` and `SpinSticker` live in `src/components/Alive.tsx`. Springs come from Framer Motion. Everything respects `prefers-reduced-motion`.
- **Theme:** `index.html` sets `data-theme` before first paint (saved choice, else system). `App.tsx` keeps it in sync and persists the toggle.
- **Page bands:** `.page-band` plus `.band-lemon`, `.band-mango` or `.band-hibiscus` turns a page header into a full-width colour band.

### 4. Flavour data

`src/data/products.ts` is the single source of truth: name, one-line `short` copy for cards, colour, photo, optional `cutout`, variants and prices. The flavour colour flows into cards, the detail page, the cart swatch, the bubble canvas and the hero.

When a `cutout` (transparent WebP) is set, the hero, cards and flavour page show the bottle floating on the flavour colour instead of the photograph.

### 5. State

- `useCartStore`: bag contents (persisted), drawer open state.
- `useFlavorStore`: active flavour, drives bubble colour.
- `useApplicationStore`: stockist form.
- `useWholesaleAuthStore`, `useWholesaleCartStore`: partner portal.

### 6. Checkout and orders

Bag, Details, Send, Done. `CheckoutPage` creates an order code (`TK-XXXXX`), emails the order with `sendMail()` and only then shows success. A copy is posted to `/api/orders/create`; the tracking link appears only when the server reports `persisted: true` (Vercel KV connected). The tracking page never shows placeholder data.

The total includes delivery: KSh 300, free over KSh 3,000, nothing for pickup.

M-Pesa Express is behind `VITE_ENABLE_MPESA`. Airtel Money is not offered because `api/airtel-money` is a simulation.

### 7. Email

`src/utils/sendMail.ts` posts to Web3Forms from the browser. `api/mail.ts` returns `WEB3FORMS_KEY` to same-origin requests only. `vercel.json` allows `https://api.web3forms.com` in `connect-src`. Senders: checkout, `AskUs`, the stockist form, the wholesale order builder and the footer signup. Public forms carry a hidden honeypot field.

`/api/subscribe` keeps a second copy of signups when KV is connected.

### 8. Bubble canvas

`EffervescenceCanvas` runs on flavour pages only. It follows the active flavour colour, defaults to leaf green (theme-aware), pauses when the tab is hidden and does not animate under reduced motion. The hero has its own lightweight CSS bubbles.

### 9. Social and link-preview images

`brand/template.html` takes `?flavor=home|hibiscus|mango|lemon&format=og|feed|story`. `node scripts/render-brand.mjs` renders every combination using Edge or Chrome (`BROWSER_PATH` to override). Link previews go to `public/og/`, the rest to `brand/export/`. Edit the `FLAVORS` table at the bottom of the template to change copy or colours.

### 10. Build and deployment

```bash
npm run build      # tsc -b && vite build -> dist/
```

Vercel serves `dist/` with an SPA rewrite and the `api/` functions (see `vercel.json`, which also sets security headers and a Content-Security-Policy: fonts from Google, same-origin scripts and API calls). Pushing to `main` on GitHub deploys automatically when the Vercel project is connected to the repo.

### 11. Maintenance

- **New flavour:** add photos to `public/products/`, run `node scripts/optimize-images.js`, add an entry to `products.ts`, a stage colour in `HeroLiquidCanvas.tsx` (`STAGE`), and a bubble colour in `EffervescenceCanvas.tsx`.
- **Change a colour:** edit tokens in `src/index.css`; hard-coded fixed colours (ink, cream, band colours) live in `alive.css` and the hero stylesheet.
- **New page:** add a lazy route in `App.tsx`. For a coloured header, give the wrapper `page-band band-<colour>`.
- **Events:** add entries to `src/data/batches.ts`. Past dates are hidden automatically.
- **Brand email:** `src/data/brand.ts` still uses a Gmail address; switch to a domain mailbox when available.

### 12. Known gaps

- Transparent bottle cutouts and real portrait or craft photography are still to come.
- Founder quotes on flavour pages should be approved by the people named.
- Payment brand logos are neutral icons, not the official marks.
- A few lint findings from the original prototype remain (loose `any` types in `api/`, two effect rules).
