# bazaura.pk — Storefront

Frontend for **bazaura.pk**, built with Next.js 16 (App Router, Cache Components), React 19, Tailwind CSS v4 and TypeScript.

> This repo is **frontend only**. Data comes from mock files in `src/data/` until the
> **FastAPI backend** is ready. Switch over with `NEXT_PUBLIC_USE_MOCK_API=false`.

## Getting started

```bash
cp .env.example .env.local
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run lint
```

## Project structure

```
src/
├── app/
│   ├── (store)/              # Main storefront — header, footer, cart drawer
│   │   ├── page.tsx          # Home
│   │   ├── shop/             # All products + filters, sort, pagination
│   │   ├── category/[slug]/  # Category listing
│   │   ├── product/[slug]/   # Product detail (gallery, variants, JSON-LD)
│   │   ├── search/           # Search results
│   │   ├── cart/  wishlist/
│   │   ├── account/          # Dashboard, orders, addresses, settings
│   │   ├── about/ contact/ faq/ track-order/
│   │   └── policies/[slug]/  # Shipping, returns, privacy, terms
│   ├── (auth)/               # login, register, forgot-password (split layout)
│   ├── (checkout)/           # Distraction-free checkout + success page
│   ├── layout.tsx            # Root: fonts, metadata, viewport
│   ├── globals.css           # Tailwind v4 design tokens (@theme) + utilities
│   ├── not-found.tsx  sitemap.ts  robots.ts  manifest.ts
├── components/
│   ├── ui/                   # Button, Input, Badge, Price, Rating, Skeleton…
│   ├── layout/               # Header, Footer, MobileMenu, SearchBar, Logo
│   ├── home/  product/  shop/  cart/  checkout/  account/  common/
├── services/                 # Data layer — ONLY place that talks to the API
├── lib/                      # api-client, utils, constants, validations (zod), pricing
├── store/                    # Zustand: cart + wishlist (persisted to localStorage)
├── data/                     # Mock data (remove once FastAPI is live)
├── config/                   # site + navigation config
├── hooks/  types/
```

## Connecting the FastAPI backend

All API calls go through `src/lib/api-client.ts`; each service function documents the endpoint it expects.
Base URL: `NEXT_PUBLIC_API_URL` (default `http://localhost:8000/api/v1`).

| Method | Endpoint | Used by |
| ------ | -------- | ------- |
| GET | `/products?category=&q=&sort=&min_price=&max_price=&on_sale=&page=&page_size=` | shop, category, search |
| GET | `/products/{slug}` | product page (404 → not found) |
| GET | `/products/featured?limit=` | home |
| GET | `/products/new-arrivals?limit=` | home |
| GET | `/products/{slug}/related?limit=` | product page |
| GET | `/products/slugs` | static params, sitemap |
| GET | `/categories` · `/categories/{slug}` | nav, filters, category page |
| POST | `/orders` | checkout |
| POST | `/newsletter/subscribe` | newsletter forms |

Response shapes match the TypeScript types in `src/types/index.ts` (camelCase — configure Pydantic
`alias_generator=to_camel` or adjust the types). The list endpoint returns
`{ items, total, page, pageSize, totalPages }`. Remember to allow the storefront origin in FastAPI CORS.

Still to wire once the backend exists: auth (login/register/account), order history, addresses, contact &
track-order forms (marked with `TODO` in code).
