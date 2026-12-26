# Té Kombucha

Small-batch kombucha brewed slowly in Nairobi. React 19, Vite, Framer Motion, Zustand.

```bash
npm install
npm run dev
```

## Design system

Botanical craft, city-modern. The site, the label and the social grid share one set of tokens.

| Role | Light | Dark |
| --- | --- | --- |
| Page (cream) | `#FFF6E5` | `#1C110B` |
| Text (espresso) | `#2A160C` | `#FFF1DC` |
| Leaf | `#1E7A4C` | `#6FD69F` |
| Tea | `#A85A1E` | `#F0B56E` |
| Hibiscus | `#C62F4A` | `#FF7088` |
| Mango | `#F5A623` | `#FFBE4D` |
| Lemon & Ginger | `#A9C23F` | `#C6DD5C` |

- **Type:** Fraunces (heavy, with its SOFT and WONK axes on) for headlines, DM Sans for body, UI and labels.
- **Colour blocking:** sections are solid colour bands: flavour-coloured hero, espresso ticker, mango delivery band, espresso process band and footer.
- **Tactile layer (`src/alive.css`):** every primary button has a solid edge and a hard shadow, lifts on hover and presses on click. Cards use the same sticker treatment.
- **Motion (`src/components/Alive.tsx`):** `Marquee`, `WaveEdge` and `SpinSticker`, plus Framer Motion springs on the hero, cards and process steps. All of it stops under reduced motion.
- **One colour per flavour.** It is set once in `src/data/products.ts` and used on the card, detail page, cart swatch, bubbles and social tiles.
- Everything lives in `src/index.css`. Dark mode follows the system setting unless the visitor toggles it.

## Bottle cutouts

The hero, cards and flavour pages show photographs until a transparent cutout exists.
To switch a flavour over, add a WebP with alpha (about 1200px tall) and set `cutout` in `src/data/products.ts`:

```ts
cutout: '/products/mango-basil-cutout.webp',
```

The bottle then floats on the flavour colour with the float animation (it respects reduced motion).

## Social and link-preview images

`brand/template.html` is one template for three formats: link previews (1200×630), Instagram feed (1080×1350) and Stories/Reels covers (1080×1920).

```bash
node scripts/render-brand.mjs          # every flavour, every format
node scripts/render-brand.mjs mango    # one flavour
```

Needs Edge or Chrome installed (set `BROWSER_PATH` otherwise) and internet the first time, to load the fonts.
Link previews go to `public/og/`, social files to `brand/export/`.
To change a headline, edit the `FLAVORS` object at the bottom of `brand/template.html`.

## Orders and messages by email

Every order, "Ask us" message, stockist application, wholesale request and email signup is sent to one inbox through [Web3Forms](https://web3forms.com). The browser sends it directly; `/api/mail` hands the page the access key so the key is not in the repository.

To switch it on:

1. The inbox owner creates a free access key at web3forms.com (250 emails a month).
2. Add it in Vercel as `WEB3FORMS_KEY` (production), then redeploy.

```bash
npx vercel@latest env add WEB3FORMS_KEY production
```

```bash
npx vercel@latest deploy --prod
```

Until the key is set, forms say they could not send and offer WhatsApp.

## Checkout

Bag, Details, Send, Done. No payment is taken on the site: the order is emailed and the team arranges payment. Visitors can also send the order on WhatsApp (it is emailed too). A failed email keeps the bag and offers WhatsApp.

Delivery is KSh 300, free over KSh 3,000; pickup is free.

M-Pesa Express is off. Turn it on with `VITE_ENABLE_MPESA=true` only after Daraja credentials and Vercel KV are configured. Airtel Money is not offered (the API is a simulation).

## Database (optional)

With Vercel KV connected, orders are also saved and customers get a tracking link. Without it, the email is the only record.

## Optional environment

See `.env.example` for M-Pesa, Airtel and KV settings.
