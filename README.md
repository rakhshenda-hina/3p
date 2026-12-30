# 3P storefront

React, Vite, Tailwind CSS, React Router and Framer Motion. Frontend only, with sample data.

## Run it

You need [Node.js](https://nodejs.org) 22.12 or newer.

```bash
npm install
npm run dev        # opens on http://localhost:5173
```

```bash
npm run build      # production files in dist/
npm run preview    # check the production build locally
```

## Before you launch

| What | Where |
|---|---|
| Email, phone, WhatsApp, address, hours | `src/config/site.js` → `contact` (values in `[brackets]`) |
| Social links | `src/config/site.js` → `socials` |
| Delivery fee and free-delivery limit (samples) | `src/config/site.js` → `delivery` |
| Products and prices (samples) | `src/data/products.js` |
| Size charts (samples) | `src/data/sizeGuides.js` |
| Brand story (sample text) | `src/components/home/BrandStory.jsx`, `src/pages/About.jsx` |
| Photos | see below |
| Hide the "Stock photo" labels | `src/config/site.js` → `showPlaceholderLabels: false` |

Leave `demoMode: true` until orders really reach you. It tells visitors that nothing is sent.

## Photos

The pictures are free stock photos from [Unsplash](https://unsplash.com/license). They load from Unsplash, so you need an internet connection to see them. `src/data/photos.js` lists every photo with its photographer.

They show other makers' clothes. Replace them with your own photos before you sell, so customers see what they will receive.

1. Put your photos in `public/images/` (create the folder). About 1200 x 1500 pixels works well.
2. In `src/data/products.js`, replace that product's `...one(...)` line with:

```js
colors: [colors.black],
images: { black: ['/images/kurta-front.jpg', '/images/kurta-back.jpg'] },
```

The first photo is the main one and the second appears on hover. For more colours, add them to both lists.

The large pictures are set in `src/config/hero.js`, `src/components/home/BrandStory.jsx`, `src/data/categories.js` and `src/pages/About.jsx`.

## Headlines and scrolling photos

`src/config/hero.js` holds the headlines (they change every `secondsPerHeadline`), the text under them and the photos that change as you scroll.

## Colours

- `src/themes.css`: the colours of each theme (light, dark, emerald, maroon)
- `src/config/themes.js`: which themes appear in the colour menu, and which one new visitors see

The header and footer stay black in every theme so the logo sits on the background it was made for.

## Animations

`src/config/motion.js` holds the speed, distance and stagger for the whole site, and an off switch. Visitors who ask their device for reduced motion get the site without movement.

## The logo

`src/assets/logo/3p-logo.jpg` is your original file, unmodified. `src/components/ui/Logo.jsx` shows it whole and square everywhere.

## Connect a backend

Every request goes through `src/services/api.js`. Replace each function body with a `fetch` that returns the same shape. Nothing else has to change.

A product from a backend can carry its own image URLs:

```js
images: { black: ['https://…/front.jpg', 'https://…/back.jpg'] }
```

The server must recalculate prices, delivery and stock: never trust totals sent by the browser. For cards, use your payment provider's hosted fields. The card fields in checkout are a design only and are switched off.

To see every error state, create `.env.local` with `VITE_SIMULATE_ERROR=true` and restart.

## Folder structure

```
src/
  main.jsx, App.jsx     entry and routes (pages load on demand)
  index.css             Tailwind and the design tokens (colours, fonts, sizes)
  assets/               logo
  config/site.js        contact details, links, delivery, switches
  data/                 products, photos, categories, size guides
  services/api.js       the backend seam
  context/              cart, wishlist, open panel, toasts
  hooks/                stored state, async, forms, dialogs, page titles
  utils/                prices, filters, validation, images, storage
  components/
    layout/             navbar, mobile menu, search, footer
    ui/                 buttons, fields, dialog, image, states, logo
    product/ shop/ cart/ home/
  pages/                Home, Shop, Product, Cart, Checkout, Wishlist, About, Contact, NotFound
```

## Publish

Upload `dist/` to any static host. Page addresses need every route to serve `index.html`: that is already set up for Netlify (`public/_redirects`) and Vercel (`vercel.json`).
