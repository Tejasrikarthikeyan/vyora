# Vayora — Rural Artisan Marketplace

A premium e-commerce marketplace connecting rural Indian artisans with customers, built with React, TypeScript, Tailwind CSS v4, React Router, Lucide icons and Recharts.

## Getting started

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

## What's included

- Home, Shop, Product Detail, My Orders, Sell Now (artisan onboarding), Seller Dashboard (with charts), Sign In / Sign Up, and Cart/Checkout pages
- Global state for auth, cart, wishlist and orders (mock data, structured so a real backend/API can be wired in later — see `src/context/AppContext.tsx` and `src/data/mockData.ts`)
- Fully responsive, with a mobile hamburger nav and touch-friendly controls
- Design tokens in `src/index.css` (`@theme` block) — swap colors/fonts there

## Notes

- Product and artisan photography currently uses placeholder images (`picsum.photos`) via `src/data/mockData.ts` — swap in real photography before shipping to production.
- To connect a real backend, replace the mock functions in `AppContext.tsx` (signIn, signUp, addToCart, placeOrder, etc.) with API calls.
