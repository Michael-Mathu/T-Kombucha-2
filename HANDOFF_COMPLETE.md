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
*Documented by Antigravity – 2026*
