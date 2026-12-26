# Té Kombucha: Master Feature Handoff

Current as of the November 2026 redesign. For structure and conventions see `ARCHITECTURE.md`; for the design system and commands see `README.md`.

## Vision

Té Kombucha is a warm, energetic direct-to-consumer site for a small-batch kombucha brand in Nairobi, with a stockist route for cafés and shops. The website, the link previews and the social templates share one look: flavour colour blocks, heavy soft serif headlines, chunky pressable buttons and constant small motion.

## Stack

React 19, Vite 8, TypeScript, Framer Motion, Zustand, React Router, Lucide icons. Vercel for hosting, serverless functions and KV storage.

## What is built

### Home
- **Hero:** full-colour stage that takes the featured flavour's colour. Flavour picker, rotating headline word, arch product frame, spinning badge, rising bubbles, scroll parallax, wave edge.
- **Ticker:** looping strip under the hero, and another above the footer.
- **Flavours:** colour-blocked sticker cards with arch photo, mood chip, two-segment size control, spring lift on hover and an "Added" confirmation.
- **Delivery strip:** mango band with price, pickup and cold-chain facts.
- **Process:** deep espresso band, five numbered steps, scroll progress line, hover flips a card to mango.
- **Team:** compact founders strip linking to the story.
- **Connect:** green WhatsApp block plus Instagram, TikTok and email cards.
- **Ask us:** topic chips and message form, emailed to the inbox.
- **Footer:** espresso band, newsletter form, link grid, watermark.

### Pages
- **Flavour detail:** arch image, tasting notes (no health claims), size selector, buying box, founder note, sticky buy bar on phones.
- **Events:** hides past dates; WhatsApp RSVP; empty state asks visitors to message on WhatsApp.
- **About:** manifesto and full team.
- **Partnership:** what stocking involves, three steps, short application form.
- **Wholesale portal:** partner sign-in, bulk catalogue, order builder, history.
- **Checkout:** Bag, Details, Send, Done; emailed order or WhatsApp. M-Pesa is off until configured. Order tracking needs Vercel KV.
- **404 and legal pages.**

### Cart
A slide-out drawer (bottom sheet on phones) that lists items with quantity controls, a free-delivery progress bar, Checkout, and an "Order on WhatsApp instead" shortcut. Orders are sent from `/checkout` only.

### Backend (`/api`)
- `orders/create`, `orders/[id]`: order records and tracking.
- `mail`: hands the Web3Forms key to the site.
- `mpesa/*`, `airtel-money/*`: payment push, status and webhook (M-Pesa is off; Airtel is a mock and not offered).
- `subscribe`: newsletter addresses stored in KV.

### Brand kit
- `public/logo.png` (dark artwork) and `public/logo-light.png` (light artwork), both transparent.
- `brand/template.html` plus `node scripts/render-brand.mjs`: link previews (`public/og/`), 4:5 feed posts and 9:16 stories (`brand/export/`) for every flavour.

## How to change common things

| Task | Where |
| --- | --- |
| Flavour copy, price, colour | `src/data/products.ts` |
| Switch a flavour to a floating cutout | set `cutout` in `products.ts` |
| Brand colours, fonts, radii | `src/index.css` |
| Button, sticker, ticker, page-band styles | `src/alive.css` |
| Hero flavour colours and rotating word | `STAGE` in `HeroLiquidCanvas.tsx` |
| Social template copy and colours | `FLAVORS` table in `brand/template.html` |
| Events | `src/data/batches.ts` |
| Contact details | `src/data/brand.ts` |

## Open items

1. Transparent bottle cutouts (needed for the floating-bottle animation and the strongest social posts).
2. Real portraits, brewery and ritual photography.
3. A domain email address instead of Gmail.
4. Founders to approve the quotes on the flavour pages.
5. Official M-Pesa and Airtel logos at checkout.
6. Reels and bottle animation (CapCut or Remotion; the CSS float is already in the hero and flavour pages for cutouts).
7. Real Airtel Money integration (currently a mock).

## Deployment

Pushing to `main` deploys to the Vercel projects `t-kombucha-2` and `te-kombucha-2`. The older `te-kombucha` project (te-kombucha.vercel.app) is connected to a different repository and does not receive these changes.

Orders and messages need `WEB3FORMS_KEY` in the Vercel project, then a redeploy. See the README.
