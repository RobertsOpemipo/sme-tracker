# Apex Retail — SME point of sale & profit tracker

**Know your real profit, not just your revenue.**

**Live demo:** https://sme-tracker-beige.vercel.app

Apex Retail is a back-office web app for small retailers: a POS register, inventory with restock alerts, a customer debt ledger, expense tracking, a daily Z-report, and profit & loss that accounts for cost of goods *and* overheads.

![Dashboard](public/screenshots/dashboard.png)

| POS register | P&L analytics |
| --- | --- |
| ![POS register](public/screenshots/pos.png) | ![Analytics](public/screenshots/analytics.png) |

## Features

- **POS register:** tap-to-add catalog, category filters, cash / transfer / card tenders, discounts, credit sales, and printable 58 mm thermal receipts.
- **Inventory:** per-product low-stock thresholds, a restock watchlist, and restocks and manual stock corrections, all recorded in a stock movement log.
- **Debtor ledger:** credit and part-paid sales are tied to a customer; repayments settle the oldest invoices first.
- **Profit & loss:** revenue, cost of goods sold, gross margin, operating expenses and net margin.
- **Daily Z-report:** end-of-day reconciliation by tender type, with variance notes.
- **Command palette** (⌘K) for searching products, customers and receipts, plus **CSV export** of sales.

## Design decisions

- **The server prices every sale.** The register sends only product IDs and quantities. The checkout action (`src/app/actions/pos.ts`) validates the input with Zod, reads cost and selling prices from the database, and computes totals, discount and payment status itself, so a tampered request can't record a sale at a made-up price.
- **Stock can't go negative under concurrency.** Each checkout runs in one Postgres transaction and decrements stock with a conditional update (`currentStock >= quantity`), so two tills selling the last unit can't both succeed.
- **Margins are snapshotted.** Every `SaleItem` stores the unit cost and selling price at the moment of sale, so editing a product's price later never rewrites historical profit.
- **Everything is auditable.** Every stock change writes a `StockMovement` row with a reason and a note that references the receipt.
- **Receipt numbers are collision-safe:** `REC-YYYYMMDD-XXXXXX` with a random suffix, retried on a unique-constraint conflict.

## Tech stack

Next.js 16 (App Router, Server Components, Server Actions) · React 19 · TypeScript · Prisma · PostgreSQL · Tailwind CSS v4 · Zod · React Hook Form · Recharts · Sonner

## Getting started

Requirements: Node.js 22+ and a PostgreSQL database (local, [Neon](https://neon.tech), Supabase, etc.).

```bash
git clone https://github.com/RobertsOpemipo/sme-tracker.git
cd sme-tracker
npm install
cp .env.example .env   # then fill in DATABASE_URL and DIRECT_URL
```

```bash
npx prisma db push     # create the tables
npm run db:seed        # demo store with 16 products, 6 customers and 30 days of sales
npm run dev
```

Open http://localhost:3000.

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Generate the Prisma client and build for production |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run the TypeScript compiler without emitting |
| `npm run db:seed` | Wipe the database and load the demo data |

## Demo data

`npm run db:seed` wipes the database and loads the demo store: 16 products, 6 customers, expenses, and 30 days of sales dated relative to the day it runs.

**Nightly reset on Vercel.** `vercel.json` declares a [Vercel Schedule](https://vercel.com/docs/schedules) called `demo-reset` that reloads the demo data every day at 00:05 UTC. It keeps "today's" figures current and undoes whatever visitors did in the public demo. The handler (`src/app/api/demo/reset/route.ts`) is a private function: it has no public URL, and only Vercel's scheduler can call it. To reset on demand, open the project in the Vercel dashboard → **Schedules** → `demo-reset` → **Run Schedule**.

**Seeding a hosted database from your machine.** Point the commands at the production database (from your Vercel project's environment variables or your database provider). Variables set in the shell take precedence over `.env`:

```bash
DATABASE_URL="postgres://…" DIRECT_URL="postgres://…" npx prisma db push
DATABASE_URL="postgres://…" DIRECT_URL="postgres://…" npm run db:seed
```

## Project structure

```
prisma/              schema and seed entry point
src/app/             routes: landing page, /dashboard/*, CSV export API
src/app/actions/     server actions (checkout, inventory, customers, analytics…)
src/components/      UI grouped by feature (pos, inventory, customers, receipts…)
src/lib/             db client, business helper, calculations, Zod schemas, demo data
```

## Scope & limitations

This is a **single-tenant demo**: there's no authentication, and every action operates on the first business in the database. Next steps toward a real product:

- Authentication and per-business data isolation
- Storing money as `Decimal` (or integer kobo) instead of `Float`
- Moving dashboard and analytics totals into database aggregates
- Unit tests for the calculations and the checkout action
