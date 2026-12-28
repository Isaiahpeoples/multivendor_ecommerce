# GoShop — Multi-Vendor E-commerce

GoShop is a multi-vendor marketplace built with Next.js, TypeScript, Prisma, and MySQL. Buyers can browse, search, and check out. Sellers manage stores, products, shipping, and orders. Admins review store applications and catalog structure.

**Live demo:** [https://go-shop-store.com/](https://go-shop-store.com/)

## Features

- Buyer storefront with category browsing, filters, cart, wishlist, and order history
- Header search suggestions backed by the product database
- Product pages with variants, sizes, shipping, reviews, and Q&A
- Checkout with Stripe and PayPal
- Seller application flow and seller dashboard
- Admin tools for categories, offer tags, and store approval
- Clerk authentication with role-based access for buyers, sellers, and admins

## Tech stack

| Area | Technology |
| --- | --- |
| App | Next.js 14, React 18, TypeScript |
| Database | MySQL with Prisma |
| Auth | Clerk |
| UI | Tailwind CSS, shadcn/ui |
| Media | Cloudinary |
| Payments | Stripe, PayPal |

## Getting started

1. Clone the repository:

```bash
git clone https://github.com/Isaiahpeoples/multivendor_ecommerce.git
cd multivendor_ecommerce
```

2. Install dependencies:

```bash
npm install
```

3. Copy the environment template and fill in your keys:

```bash
cp .env.example .env
```

Required values:

- Clerk publishable key, secret key, and webhook secret
- `DATABASE_URL` for MySQL
- Cloudinary cloud name and upload preset
- Stripe and PayPal keys for checkout
- `PAYPAL_MODE=sandbox` for demo checkout, or `PAYPAL_MODE=live` for production PayPal

Use Clerk **development** keys (`pk_test_` / `sk_test_`) for `http://localhost:3000`. Production keys only work on the live domain, so the local sign-in form stays blank if `pk_live_` is used. Development users are separate from the hosted demo accounts.

4. Generate the Prisma client and create the schema:

```bash
npx prisma generate
npx prisma db push
npm run db:seed
```

A fresh database can also use `npx prisma migrate deploy` after `prisma generate`. If the database already has tables, keep using `prisma db push` so the baseline migration is not applied on top of existing data.

5. Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

The hosted demo already contains catalog data. A local database needs categories, stores, and products before the homepage can render a full marketplace.

## Demo walkthrough

1. Browse the homepage and open a product.
2. Use header search, then refine results on the Browse page.
3. Add an item to the cart and complete checkout with test payment credentials.
4. Apply to become a seller, then approve the store from the admin dashboard.
5. Manage products, inventory, shipping, coupons, and orders from the seller dashboard.
6. Review marketplace orders and coupons from the admin dashboard.

## Project structure

- `src/app` — storefront, dashboards, and API routes
- `src/components` — store and dashboard UI
- `src/queries` — server actions and data access
- `prisma` — schema and seed script
- `public` — static assets

## Scripts

- `npm run dev` — start the local app
- `npm run build` — generate Prisma client and build for production
- `npm run start` — run the production build
- `npm run lint` — run Next.js linting
- `npm run db:seed` — seed country records
