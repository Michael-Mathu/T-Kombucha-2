# Te Kombucha – Project Handoff

## Overview
Te Kombucha is a high‑performance, visually‑rich web platform built for Nairobi’s premier craft kombucha brand. The site showcases the brand story, product catalog, live‑brewing status, wholesale partnership portal, and a dynamic **Effervescence** particle animation that evokes the fizzy spirit of kombucha.

## Tech Stack
- **Frontend**: React 19, Vite 8, TypeScript
- **State Management**: Zustand (cart & flavor stores)
- **Animations**: Framer Motion & Canvas‑based `EffervescenceCanvas`
- **Icons**: Lucide‑React
- **Styling**: Vanilla CSS with design tokens (custom color palette, glass‑morphism, micro‑animations)
- **Routing**: React‑Router‑Dom (multi‑page: Home, About, Events, Partnership, Wholesale)

## Core Features
| Feature | Description |
|---|---|
| **Effervescence Canvas** | Canvas particle system with flavor‑responsive color saturation, airy movement, glow trails. |
| **Flavor Carousel** | Displays each flavor in a single card. Users can toggle **500 ml** and **6‑pk** variants, updating price (`KSh 250` / `KSh 1200`). |
| **Cart (Cold‑Box)** | Variant‑aware cart store (`useCartStore`) – items identified by `id` (product + variant). |
| **Localized Pricing** | All prices formatted in Kenyan Shillings (`KSh`). |
| **Product Data** (`src/data/products.ts`) | Structured `ProductSKU` with `variants[]` and `batchStatus`. Added batch metadata for live status. |
| **The Brew Alchemists** | The team of craft brewers, formerly "The Alchemists". |
| **future supplier / distributor** | Portal for stockists, distributors, and future suppliers. |
| **Batch Tracker** | Live brew status grid using `batchStatus` data. |
| **About Page** | Unified origin + team story. |
| **Removed Sections** | `CommunityFeedback` component and its import were removed per user request. |

## Recent Changes (as of 2026‑05‑04)
- **Consolidated product cards** – one card per flavor with variant toggle UI (`FlavorCarousel`).
- **Added `batchStatus`** to `ProductSKU` for fermentation progress.
- **Updated cart store** to handle variant IDs, price, and color.
- **Localized all pricing** to KSh (500 ml = 250, 6‑pk = 1200). 
- **Removed Community Feedback** section and its imports to declutter UI.
- **Fixed white‑screen bug** by importing `useState` in `FlavorCarousel`.
- **Enhanced UI** – intensified bubble colors, variant selector styling, glass‑morphic cards.
- **SEO** – proper `<title>` tags, meta descriptions, semantic HTML in pages.
- **Documentation** – README updated with project summary and run instructions.

## Project Structure (key directories/files)
```
src/
├─ components/
│  ├─ EffervescenceCanvas.tsx
│  ├─ FlavorCarousel.tsx
│  ├─ CartDrawerSmooth.tsx
│  ├─ Wholesale.tsx
│  ├─ PartnershipPage.tsx
│  ├─ AboutPage.tsx
│  ├─ BatchTracker.tsx
│  ├─ LivingBrew.tsx
│  └─ ... (other UI components)
├─ data/
│  ├─ products.ts      // product catalog + batchStatus
│  └─ batches.ts       // batch event data
├─ store/
│  ├─ useCartStore.ts  // cart + variant handling
│  └─ useFlavorStore.ts
├─ App.tsx               // router & page composition
└─ index.css            // design tokens & globals
```

## Setup & Running Locally
```bash
# From the project root (C:\Users\micha\.gemini\antigravity\scratch\te-kombucha)
npm install        # installs dependencies
npm run dev        # starts Vite dev server at http://localhost:5173
```
- The site should load with the animated background and the consolidated product cards.
- If the page appears blank, verify that `node_modules` is present and that the `useState` import exists in `FlavorCarousel.tsx`.

## Building for Production
```bash
npm run build      # creates optimized assets in ./dist
npm run preview    # preview the production build locally
```
Deploy the `dist` folder to any static‑host (Netlify, Vercel, Cloudflare Pages, etc.).

## Deployment Checklist
- [ ] Ensure environment variables (if any) are defined in `.env` (e.g., `VITE_API_URL`).
- [ ] Verify SSL on the host for WhatsApp and email links.
- [ ] Test the wholesale portal form validation.
- [ ] Confirm that the `EffervescenceCanvas` runs at ≥ 60 fps on target devices.

## Extending the Platform
- **Add New Flavors**: Extend `PRODUCTS` in `src/data/products.ts` with new `variants` and `batchStatus`.
- **CMS Integration**: Swap static `products.ts` for a headless CMS (Sanity/Strapi) – update the store to fetch via API.
- **Analytics**: Insert Plausible/GA snippets in `index.html` to capture user interactions.
- **Accessibility**: Add ARIA labels to variant buttons and cart controls.

## Known Limitations & TODOs
- Mobile swipe navigation for the carousel is functional but could benefit from touch‑optimized inertia.
- Current batch status is static; integration with a real‑time backend is pending.
- The wholesale partner ID validation is client‑side only; server‑side verification required for production.

## Contact & Ownership
- **Repository**: [https://github.com/Michael-Mathu/te-kombucha](https://github.com/Michael-Mathu/te-kombucha)
- **Local Path**: `C:\Users\micha\.gemini\antigravity\scratch\te-kombucha`
- **Maintainer**: Antigravity Team (DeepMind)
- **Brand Contacts**:
  - Instagram: `@te_kombucha254`
  - TikTok: `@te_kombucha254`
  - Email: `thebrewalchemists@gmail.com`
  - WhatsApp: `+254 783 941 509`

---
*Generated by Antigravity – your AI coding assistant.*
