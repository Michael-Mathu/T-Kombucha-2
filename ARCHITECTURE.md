# Té Kombucha – Complete Architecture Guide

> **Two perspectives in one document:**
> - **Part 1**: Plain-English overview for non-technical stakeholders
> - **Part 2**: Technical deep-dive for engineers and developers

---

## PART 1: Plain-English Overview

### What Is This Project?

Té Kombucha is a website where people can:
- Learn about the brand and its brewing process
- Browse and buy different kombucha flavors
- Sign up for events
- Learn about wholesale partnerships

It needs to feel premium, smooth, and fast—just like the product itself.

---

### The Building Blocks (The "LEGO Bricks")

**A. React (The Interactive Walls)**
React lets us build pieces of the page (like cards, buttons, and forms) that update instantly when you click or scroll—without reloading the whole page.

**B. Vite (The Construction Crane)**
Vite is the tool we use to assemble everything into a production-ready website quickly. It bundles code, optimizes images, and prepares the site for the internet.

**C. TypeScript (The Blueprint Checker)**
Before any code runs, TypeScript checks for mistakes—like an architect reviewing blueprints to make sure the doors aren't too small or the wiring is safe.

**D. Framer Motion (The Special Effects)**
This library adds smooth animations: fade-in text, hover effects on buttons, slide-out cart drawers. It makes the website feel alive.

**E. Zustand (The Inventory Manager)**
Zustand stores the shopping cart and selected flavor in memory. It's like having a notebook that remembers what customers added to their cart—fast and reliable.

**F. Lucide Icons (The Symbol Signs)**
Lightweight, consistent icons for shopping bags, theme toggles, arrows, etc.

**G. Canvas (The Bubble Machine)**
The effervescence animation uses HTML5 Canvas to draw moving bubbles that respond to page interactions, simulating kombucha carbonation in real-time.

---

### How the Website is Organized

**Pages & Routes (The Rooms)**
- **Home Page**: Hero section, flavor grid, brewing story, team, contact grid.
- **Flavor Detail Page**: Individual pages for Hibiscus-Strawberry, Mango-Basil, Lemon-Ginger.
- **Other Pages**: Events, About, Partnership, Wholesale, Privacy, Terms.

All sub-pages are lazy-loaded, meaning they only load when a visitor actually clicks to view them.

**Global Layout**
Every page shares:
- **MagneticNav**: The top navigation bar with theme toggle (dark/light mode).
- **Footer**: Site links, newsletter signup, legal links.
- **CartDrawer**: A slide-out panel for the shopping cart.

---

### The Speed Optimizations (Making It Fly)

**1. Modern Image Formats (WebP & AVIF)**
Instead of serving heavy JPG and PNG files, we convert them to WebP and AVIF—next-gen formats that look identical but are 30-50% smaller.

**2. Lazy Loading**
Images below the fold don't load until you scroll down. The first hero image loads immediately; the rest wait.

**3. Critical CSS Inlining**
The most important styles are placed directly in `index.html` so the browser doesn't wait for a separate CSS file.

**4. JavaScript Chunking**
We split JavaScript into logical groups (`vendor`, `motion`, `utils`) for better caching.

**5. Preload & Preconnect**
We tell the browser early to connect to Google Fonts and preload the primary hero product image.

---

### The Image Pipeline

A script (`scripts/optimize-images.js`) automatically processes every image in `public/products`:
1. Resize to max 800px width
2. Convert to WebP at 85% quality
3. Convert to AVIF at 75% quality
4. Skip if both already exist

### Design Tokens

All colors, spacing, and typography are defined as CSS variables in `src/index.css`. This supports instant dark/light mode switching.

---

### Data & State

**Products (`src/data/products.ts`)** – The single source of truth for SKUs, descriptions, prices, and batch info.

**Stores**
- `useCartStore`: Manages cart items and checkout flow.
- `useFlavorStore`: Tracks the currently highlighted flavor to drive canvas animations.

---

### Deployment

The site deploys on **Vercel**. During build:
- TypeScript compiles and type-checks.
- Vite bundles, minifies, and tree-shakes code.
- Images are optimized.
- Result: a static site ready for global CDN delivery.

---

## PART 2: Technical Deep-Dive for Engineers

### 1. Project Structure

```
te-kombucha/
├── public/
│   ├── products/           # Source product images + generated WebP/AVIF
│   ├── favicon.svg
│   ├── logo.png
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── MagneticNav.tsx         # Persistent header, theme toggle, mobile menu
│   │   ├── HeroLiquidCanvas.tsx    # Hero section with rotating product images
│   │   ├── FlavorCarousel.tsx      # Product grid with variant selection
│   │   ├── CartDrawerSmooth.tsx    # Slide-out cart drawer
│   │   ├── EffervescenceCanvas.tsx # Full-viewport bubble particle system
│   │   ├── LivingBrew.tsx          # Storytelling/manifesto section
│   │   ├── TeamSection.tsx         # Team member grid
│   │   ├── ConnectionGrid.tsx      # Contact/social grid
│   │   ├── Footer.tsx              # Site footer with links
│   │   └── ...                     # Other feature components
│   ├── data/
│   │   ├── products.ts             # Product SKU definitions
│   │   └── brand.ts                # Brand constants
│   ├── store/
│   │   ├── useCartStore.ts         # B2C cart state (Zustand)
│   │   └── useFlavorStore.ts       # Active flavor for animations
│   ├── utils/
│   │   ├── optimizedImage.tsx      # Progressive image component (WebP/AVIF)
│   │   └── criticalCSS.ts          # Critical CSS source for inlining
│   ├── App.tsx                     # Route definitions, lazy-loaded pages
│   ├── main.tsx                    # React entry point
│   └── index.css                   # Design tokens, global styles
├── scripts/
│   └── optimize-images.js          # Sharp-based image optimization pipeline
├── index.html                      # Shell with inlined critical CSS
├── vite.config.ts                  # Build configuration, chunking strategy
├── package.json
└── vercel.json                     # Deployment configuration
```

### 2. Routing & Code Splitting

All non-home routes are React.lazy() loaded:

```tsx
// src/App.tsx
const EventCalendarPage = React.lazy(() => import('./components/EventCalendarPage'));
const AboutPage = React.lazy(() => import('./components/AboutPage'));
// ... etc
```

This ensures the initial bundle only contains the home page experience. Sub-pages are fetched on demand.

### 3. State Management

Zustand stores are minimal and focused:

```ts
// useCartStore.ts pattern
export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  addItem: (product, variant) => set({ items: [...get().items, { product, variant }] }),
  removeItem: (id) => set({ items: get().items.filter(i => i.id !== id) }),
}));
```

No Redux boilerplate, no context providers cluttering the tree.

### 4. Image Optimization Architecture

#### 4.1 Build-Time Generation

`scripts/optimize-images.js` runs before deployment:

```js
// Uses Sharp to create derivative formats
await sharp(srcFullPath)
  .resize({ width: 800, withoutEnlargement: true })
  .webp({ quality: 85 })
  .toFile(webpPath);
```

#### 4.2 Runtime Delivery

`OptimizedImage` component:

```tsx
// src/utils/optimizedImage.tsx
<img
  src={src}                      // Fallback (JPG)
  srcSet={`${baseName}.avif, ${baseName}.webp, ${src}`}
  loading={lazy ? 'lazy' : 'eager'}
  decoding="async"
/>
```

Browsers negotiate via `srcSet`:
- Chrome/Edge/Firefox: Prefer AVIF
- Safari: Prefer WebP
- Older browsers: Fallback to JPG

#### 4.3 Integration Points

- **HeroLiquidCanvas.tsx**: First image eager, rest lazy
- **FlavorCarousel.tsx**: All cards lazy
- **MagneticNav.tsx / Footer.tsx**: Logo eager (above fold)

### 5. Critical CSS Strategy

The most critical styles are inlined in `index.html` to eliminate render-blocking CSS:

```html
<style>
  /* Reset, hero layout, typography, buttons, responsive above-the-fold */
</style>
```

Secondary styles load asynchronously. The source of truth is `src/utils/criticalCSS.ts` for maintainability.

### 6. JavaScript Bundling Strategy

`vite.config.ts` manually splits vendor code:

```ts
manualChunks: {
  vendor: ['react', 'react-dom', 'react-router-dom'],
  motion: ['framer-motion'],
  utils: ['zustand', 'posthog-js', 'lucide-react']
}
```

This achieves:
- React/router cached separately from animation libs
- Zustand/analytics isolated for long-term caching
- Smaller initial `main-[hash].js` chunk

### 7. Canvas Animation System

`EffervescenceCanvas` maintains a particle system:

```ts
class Bubble {
  x: number;
  y: number;
  radius: number;
  speed: number;
  opacity: number;
}
```

- Updates on `requestAnimationFrame`
- Reads from `useFlavorStore` to adjust bubble hue/glow
- Uses `compositeOperation = 'screen'` for realistic light blending

### 8. Theme System

Themes are implemented via CSS custom properties on `[data-theme]`:

```css
:root { --color-bg: #fcfcf9; --color-text: #121212; }
[data-theme='dark'] { --color-bg: #0d1412; --color-text: #f2f5f3; }
```

React toggles the attribute on `<html>` and persists to `localStorage`.

### 9. Form Handling & Validation

- Email signup: Controlled input with basic validation
- MPesa: Phone number regex + amount bounds
- Wholesale auth: Partner ID lookup

### 10. Build & Deployment Pipeline

```bash
npm run build
```

Executes:
1. `tsc -b` – Type-check all TS files
2. `vite build` – Bundle, minify, optimize
3. Output: `dist/` with static assets ready for CDN

On Vercel:
- Build command: `npm run build`
- Output directory: `dist`
- SPA fallback rewrites for React Router

### 11. Error Boundaries

`ErrorBoundary.tsx` wraps the app:

```tsx
class ErrorBoundary extends React.Component<{fallback?: ReactNode}> {
  state = { hasError: false };
  static getDerivedStateFromError() { return { hasError: true }; }
  componentDidCatch(error, info) { console.error('UI crash:', error, info); }
  render() {
    return this.state.hasError
      ? <Fallback />
      : this.props.children;
  }
}
```

Prevents white-screen crashes in production.

### 12. SEO & Meta

Open Graph and Twitter Card meta are hardcoded in `index.html`. Dynamic title updates are handled via `usePageTitle` hook on route changes.

### 13. Dependencies & Why

| Dependency | Purpose |
|------------|---------|
| `react` / `react-dom` | UI framework |
| `react-router-dom` | Client-side routing |
| `framer-motion` | Production-grade animations |
| `zustand` | Minimal state management |
| `lucide-react` | Tree-shakeable icon set |
| `posthog-js` | Product analytics |
| `sharp` | Server-side image optimization |
| `vite-plugin-imagemin` | Build-time image compression |

### 14. Key Technical Decisions & Rationale

| Decision | Reasoning |
|----------|------------|
| **Vanilla CSS over Tailwind** | Token-driven design system requires variable access; Tailwind adds runtime overhead for minimal benefit here. |
| **Zustand over Redux** | Cart and flavor state are small; Zustand's boilerplate-free API is ideal. |
| **Vite over CRA/Next** | Maximum control over build pipeline, faster HMR, simpler deployment to Vercel. |
| **Canvas over CSS animations for bubbles** | 60fps particle systems need canvas; CSS would choke on 100+ moving elements. |
| **Inlined critical CSS** | Eliminates one round-trip before first paint; measurable LCP improvement. |
| **Progressive image formats** | WebP/AVIF are universally supported now; JPG/PNG serve only as fallbacks. |

### 15. Performance Budgets (Targets)

| Metric | Target | How Achieved |
|--------|--------|---------------|
| LCP | < 2.5s | Preload hero image, critical CSS inline, modern image formats |
| FID | < 100ms | Chunked JS, deferred non-critical scripts |
| CLS | < 0.1 | Explicit image dimensions, aspect-ratio boxes |
| TTI | < 3.5s | Lazy-loaded routes, minified chunks |
| Bundle Size (initial) | < 200KB | Manual chunking, tree-shaking, dropped console |

### 16. Maintenance Notes

- **Adding a new flavor**: Update `src/data/products.ts` and drop image in `public/products/` before running `node scripts/optimize-images.js`.
- **Changing design tokens**: Edit CSS variables in `src/index.css`; both themes must be kept in sync.
- **Adding a new route**: Define in `src/App.tsx` with `React.lazy()` and add to lazy-loaded constants.
- **Updating critical CSS**: Edit `src/utils/criticalCSS.ts`, copy to `index.html` inline block.

---

*This document bridges craft brewing and modern web craftsmanship.*