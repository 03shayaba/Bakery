# S.K. Home Bakers — Boutique Bakery Storefront

A complete, responsive, multi-page frontend bakery website built for **S.K. Home Bakers** (Mira Road, Mira Bhayandar, Maharashtra) using **React.js, Vite, Tailwind CSS v4, React Router DOM, Framer Motion, Swiper.js, React Hook Form, Context API, LocalStorage, and React Hot Toast**.

## Quick Start

```bash
npm install
npm run dev
```

## Production Build & Preview

```bash
npm run build
npm run preview
```

## Deployment (Netlify)

This repository includes:
- `netlify.toml` — Build command (`npm run build`), publish directory (`dist`), and SPA redirect rules.
- `public/_redirects` — Fallback SPA routing redirect (`/* /index.html 200`).

## Central Configuration

Edit [`src/config/businessConfig.js`](src/config/businessConfig.js) to update:
- Brand name, owner name, location, Instagram handle/URL
- **WhatsApp number** (`whatsappNumber`) — while left blank (`''`), enquiry flows cleanly display a transparent **Copy Message & WhatsApp Share Preview** modal instead of sending to a fake number.
- `reviewsMode`: `'illustrative'` | `'hidden'` | `'verified'`
- Demo notice and legal disclaimer copy

## Pages & Routes

- `/` — Editorial Home (3-slide hero, scrollable categories, 8 signature favourites, Custom Cake Experience, Shop by Occasion collage, Meet the Baker, Bakery Diary masonry, illustrative Reviews slider, FAQ accordion, Final CTA)
- `/menu` — Full product listing (24 sample eggless products) with search, category/flavour/occasion/price filters, sort, Load More, and mobile bottom filter drawer
- `/product/:slug` — Product details with image gallery & fullscreen lightbox, dynamic weight/flavour INR pricing, cake message, date, WhatsApp enquiry, related items, and recently viewed
- `/custom-cakes` — Interactive 8-step Custom Cake Builder with live updating vector cake sketch, local reference image preview (with manual WhatsApp attach reminder), and quote summary
- `/gallery` — Masonry gallery with category filters, fullscreen lightbox, and *"Enquire About This Design"* handoff
- `/about` — Editorial storytelling page with polaroid-style photography and baking philosophy
- `/contact` — Validated enquiry form generating a WhatsApp preview (no fake submission confirmation)
- `/cart` — Dedicated shopping bag page + slide-out drawer persisted in `localStorage`
- `/checkout` — Guest enquiry checkout generating a formatted WhatsApp order summary
- `/wishlist` — Persistent wishlist with move-to-bag support
- `*` — Custom 404 page with original empty cake stand illustration

## Demo Data Notice

All product prices (INR), ingredient notes, storage instructions, availability tags, and placeholder review notes are **illustrative sample data** stored locally in `src/data/` so REST APIs can be plugged in later without redesigning the frontend. No backend, database, or online payment gateway is required or simulated.
