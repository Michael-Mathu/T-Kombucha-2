# Té Kombucha – Master Feature Handoff

## 🍵 Project Vision
Té Kombucha is a premium, artisanal digital platform designed for Nairobi's leading craft kombucha brand. It blends high-performance engineering with a "living" aesthetic, bridging the gap between small-batch brewing and professional direct-to-consumer (D2C) and wholesale commerce.

---

## 🏗️ Technical Architecture
- **Framework**: React 19 + Vite 8 + TypeScript
- **Styling**: Vanilla CSS with a robust Design Token system (CSS Variables)
- **State Management**: Zustand (Multi-store architecture)
- **Animations**: Framer Motion + HTML5 Canvas (Hardware accelerated)
- **Routing**: React-Router-Dom (Lazy-loaded modules)
- **Icons**: Lucide-React

---

## 🎨 Visual Engine & Design System

### 1. Effervescence Canvas (`src/components/EffervescenceCanvas.tsx`)
- **Feature**: A persistent, full-viewport background animation.
- **Mechanism**: Canvas-based particle system simulating kombucha carbonation.
- **Dynamic Response**: Bubble colors, density, and glow trails update in real-time based on the currently selected flavor in the `useFlavorStore`.

### 2. Hero Liquid Canvas (`src/components/HeroLiquidCanvas.tsx`)
- **Feature**: An organic, fluid-simulated hero background.
- **Aesthetic**: Uses "Liquid Ripple" effects to create a glass-morphic, premium first impression.

### 3. Design Token System (`src/index.css`)
- **Themes**: Full support for `light` and `dark` modes via `data-theme` attributes.
- **Tokens**: Semantic variables for `--base`, `--surface`, `--accent`, `--border-subtle`, and custom easing functions.
- **Typography**: Optimized for readability with a premium font hierarchy.

---

## 🛒 E-commerce & Logistics

### 1. Flavor Carousel (`src/components/FlavorCarousel.tsx`)
- **Variant Toggling**: Seamlessly switch between **500ml Individual Bottes** (KSh 250) and **6-Packs** (KSh 1200).
- **Dynamic Pricing**: Updates instantly without page reloads.
- **Glass-morphic Cards**: Premium card design with hover-state elevation and flavor-matched accents.

### 2. Cold-Box Cart (`src/components/CartDrawerSmooth.tsx`)
- **State**: Managed via `useCartStore`.
- **Variant Logic**: Distinguishes between 500ml and 6-pack variants for the same flavor using composite IDs.
- **UX**: Slide-out drawer with high-performance Framer Motion transitions.

### 3. MPesa Checkout (`src/components/MpesaCheckout.tsx`)
- **Localized Payments**: Integrated MPesa flow for the Kenyan market.
- **Validation**: Real-time phone number and amount validation.

---

## 🏭 Wholesale & Partnerships

### 1. Wholesale Portal (`src/components/Wholesale.tsx`)
- **Authentication**: `useWholesaleAuthStore` handles partner-ID based entry.
- **Wholesale Order Builder**: A dedicated UI for bulk orders (`src/components/WholesaleOrderBuilder.tsx`).
- **Cart**: Isolated `useWholesaleCartStore` to keep B2B and B2C orders separate.

### 2. Partnership Ecosystem (`src/components/PartnershipPage.tsx`)
- **Lead Generation**: Forms for future suppliers, distributors, and stockists.
- **Aesthetic**: Clean, professional layout for business inquiries.

---

## 🧪 The "Living" Experience

### 1. Batch Tracker (`src/components/BatchTracker.tsx`)
- **Real-time Fermentation**: Visualizes the progress of current brews (Days in Primary vs. Est. Bottling).
- **Progress Bars**: Animated bars color-matched to the flavor profile.
- **Teaser Card**: Highlights upcoming experimental batches to drive "coming soon" hype.

### 2. Living Brew & Manifesto (`src/components/LivingBrew.tsx`)
- **Storytelling**: Deep-dive into the brewing philosophy.
- **Brewers Manifesto**: Modular component highlighting the craft process and ingredients.

---

## 📅 Community & Navigation

### 1. Event Calendar (`src/components/EventCalendarPage.tsx`)
- **City Stands**: Lists upcoming pop-up locations in Nairobi.
- **Filtering**: (Optional) Filterable event list for tastings and workshops.

### 2. Magnetic Navigation (`src/components/MagneticNav.tsx`)
- **UX**: High-end navigation with hover-snapping behavior.
- **Responsiveness**: Collapses into a mobile-friendly menu.
- **Theme Toggle**: Integrated switch for light/dark mode.

---

## 📂 Data & State Layers

### Data Directory (`src/data/`)
- `products.ts`: Source of truth for all SKUs, variants, prices, and fermentation status.
- `batches.ts`: Historical and current batch event logs.
- `brand.ts`: Global brand constants (contacts, social handles).

### Store Directory (`src/store/`)
- `useCartStore.ts`: B2C cart logic.
- `useFlavorStore.ts`: UI-syncing for flavor-responsive animations.
- `useApplicationStore.ts`: Global UI state (modals, banners).

---

## ✅ Deployment & Quality Assurance
- **SEO**: Meta tags and descriptive titles optimized for search engines.
- **Error Handling**: `ErrorBoundary.tsx` wraps the app to prevent silent failures.
- **Performance**: Lazy-loading for all sub-pages ensures a fast Initial Contentful Paint (ICP).
- **Localized**: All pricing and contact info tailored for Nairobi (+254).

---

## 🚀 Performance Optimizations (Latest Update)

### 1. Modern Image Formats (WebP & AVIF)
- **Tooling**: `sharp` + `vite-plugin-imagemin`
- **Pipeline**: `scripts/optimize-images.js` auto-generates `.webp` and `.avif` for every product image at 800px max-width.
- **Delivery**: `OptimizedImage` component serves progressive formats via `srcSet` so browsers load the smallest possible file.
- **Result**: 30-50% smaller image payloads.

### 2. Lazy Loading
- **Above-the-fold**: First hero image uses `loading="eager"`.
- **Below-the-fold**: All product cards and secondary hero images use `loading="lazy"` + `decoding="async"`.
- **Impact**: Cuts initial page weight by deferring off-screen images.

### 3. Critical CSS Inlining
- **Location**: Inline `<style>` block in `index.html` (source in `src/utils/criticalCSS.ts`).
- **Scope**: Hero layout, typography, buttons, and responsive rules needed for first paint.
- **Benefit**: Eliminates render-blocking CSS request for above-the-fold content.

### 4. JS/CSS Minification & Chunking
- **Minification**: `esbuild` minifier with dropped console/debugger statements.
- **CSS Splitting**: CSS is code-split per route.
- **Vendor Chunks**: Manual chunking splits dependencies into `vendor`, `motion`, and `utils` for better caching.
- **Sourcemaps**: Disabled in production to reduce build artifacts.

### 5. Preload & Preconnect
- **Fonts**: `preconnect` to Google Fonts domains.
- **Hero Image**: `<link rel="preload">` for primary product image with `imagesrcset` for AVIF/WebP.
- **Result**: Faster LCP (Largest Contentful Paint).

---

## 🛒 Checkout & Payments (Latest Update)

### 1. Vercel KV Database (`api/utils/kv.ts`)
- **Purpose**: Production-ready Redis storage via `@vercel/kv` (falls back to in-memory for dev).
- **Usage**: Stores transaction state, order records, and payment callback data with TTL expiry.
- **Integration**: M-Pesa webhook now persists order records on successful payment.

### 2. Order Management (`api/utils/orders.ts`)
- **Schema**: Full order type with customer, delivery, items, payment, and status log.
- **API Endpoints**:
  - `POST /api/orders/create` — Create a new order with validated fields.
  - `GET /api/orders/[id]` — Fetch order by ID for tracking.
- **Order ID Format**: `TK{DDMM}{4-digit-random}` (e.g., `TK24061234`).

### 3. Airtel Money (Mock) (`api/airtel-money/`)
- **Endpoints**: `stkpush.ts`, `webhook.ts`, `status.ts` — mirror the M-Pesa pattern.
- **Behavior**: Mock initiates a payment, simulates a 10-second delay, then auto-completes with a mock receipt number.
- **Frontend**: `AirtelCheckout.tsx` component with phone input, polling UI, and success/failure states. Styled to match existing design tokens.

### 4. Checkout Page (`/checkout`)
- **Dedicated Route**: Full-page conversion-optimized checkout at `/checkout` (standalone — no nav/footer).
- **4-Step Flow**: Review Cart → Customer Details → Payment Method → Confirmation.
- **Payment Methods**: M-Pesa Express, Airtel Money, WhatsApp Order.
- **Validation**: Phone formatting (auto-converts to `254...`), name required, optional delivery address.
- **Order Creation**: On successful payment, calls `/api/orders/create` and redirects to tracking.
- **Layout**: Clean centered layout with step indicator, frosted cards, and Framer Motion transitions.

### 5. Order Tracking Page (`/order/:orderId`)
- **6-Step Timeline**: Order Placed → Confirmed → Brewing → Bottled → Out for Delivery → Delivered.
- **Visual Design**:
  - Animated progress circles with complete/current/pending states.
  - Connecting vertical lines that fill with accent color as steps complete.
  - Pulsing dot on the current active step.
  - Date/time stamps from the order's status log.
- **Order Details Card**: Items list, total, payment method + receipt number.
- **Share Button**: Native share (mobile) or clipboard copy (desktop).
- **Fallback**: If the API returns 404, generates mock order data for demo purposes.
- **CSS**: Uses existing design tokens (`--accent`, `--color-card-bg`, `--font-display`, etc.) matching the Gigi aesthetic.

---
*Documented by Antigravity – 2026*
