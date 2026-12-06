// src/app/page.tsx
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Boxes,
  Code2,
  FileSpreadsheet,
  HandCoins,
  Lock,
  Receipt,
  ScrollText,
  ShoppingCart,
  Store,
  Wallet,
} from "lucide-react";
import { APP_NAME } from "@/lib/business";

const GITHUB_URL = "https://github.com/RobertsOpemipo/sme-tracker";

const FEATURES = [
  {
    icon: ShoppingCart,
    title: "Fast POS register",
    body: "Tap-to-add catalog, category filters, cash / transfer / card tenders, discounts and printable thermal receipts.",
  },
  {
    icon: BarChart3,
    title: "True profit & loss",
    body: "Revenue, cost of goods sold and operating expenses roll up into gross and net margin — not just takings.",
  },
  {
    icon: HandCoins,
    title: "Debtor ledger",
    body: "Sell on credit to registered customers, track who owes what, and settle part-payments oldest-invoice first.",
  },
  {
    icon: Boxes,
    title: "Inventory & restock alerts",
    body: "Per-product low-stock thresholds, a restock watchlist, and a movement log for every restock, sale and correction.",
  },
  {
    icon: Wallet,
    title: "Expense tracking",
    body: "Log rent, diesel, wages and logistics by category so overheads show up in your real margin.",
  },
  {
    icon: Receipt,
    title: "Daily Z-report",
    body: "End-of-day cash reconciliation per tender type, with variance notes for drawer discrepancies.",
  },
];

const ENGINEERING = [
  {
    icon: Lock,
    title: "Server-priced checkout",
    body: "The register only sends product IDs and quantities. Prices, totals and payment status are computed on the server from the database, validated with Zod.",
  },
  {
    icon: Boxes,
    title: "Race-safe stock",
    body: "Each sale runs in one Postgres transaction with a conditional decrement, so two tills can't sell the same last unit.",
  },
  {
    icon: ScrollText,
    title: "Margin snapshots & audit trail",
    body: "Every line item stores the unit cost and price at the moment of sale, and every stock change writes a movement record.",
  },
];

const STACK = ["Next.js 16", "React 19", "TypeScript", "Prisma", "PostgreSQL", "Tailwind CSS v4", "Zod", "Recharts"];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Nav */}
      <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/80 backdrop-blur">
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <Link href="/" className="flex items-center gap-2.5 font-bold tracking-tight">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-white">
              <Store className="h-4.5 w-4.5" />
            </span>
            {APP_NAME}
          </Link>
          <div className="flex items-center gap-1 text-sm font-medium sm:gap-2">
            <a href="#features" className="hidden rounded-lg px-3 py-2 text-slate-600 hover:text-slate-950 sm:block">
              Features
            </a>
            <a href="#how-it-works" className="hidden rounded-lg px-3 py-2 text-slate-600 hover:text-slate-950 sm:block">
              How profit works
            </a>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-slate-600 hover:text-slate-950"
            >
              <Code2 className="h-4 w-4" />
              <span className="hidden sm:inline">Source</span>
            </a>
            <Link
              href="/dashboard"
              className="rounded-xl bg-slate-900 px-4 py-2 font-semibold text-white transition hover:bg-slate-800"
            >
              Open demo
            </Link>
          </div>
        </nav>
      </header>

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(60rem_30rem_at_50%_-10%,rgba(16,185,129,0.12),transparent)]"
          />
          <div className="relative mx-auto max-w-6xl px-5 pt-16 text-center sm:pt-24">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Point of sale · Inventory · Debt recovery
            </span>
            <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-950 sm:text-6xl">
              Know your real profit, not just your revenue.
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base text-slate-600 sm:text-lg">
              {APP_NAME} is a back-office for small retailers. Ring up sales, track stock, give customers
              credit, and see what the shop actually earned after cost of goods and overheads.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-6 py-3 font-semibold text-white shadow-lg shadow-slate-900/10 transition hover:bg-slate-800"
              >
                Explore the live demo
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-800 transition hover:bg-slate-50"
              >
                <Code2 className="h-4 w-4" />
                View source
              </a>
            </div>
            <p className="mt-4 text-xs text-slate-500">
              No sign-up — the demo runs on a seeded Lagos supermarket with 30 days of sales.
            </p>

            {/* Product shot */}
            <div className="relative mx-auto mt-14 max-w-5xl">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-2xl shadow-slate-900/10">
                <div className="flex items-center gap-1.5 border-b border-slate-200 bg-white px-4 py-2.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
                  <span className="ml-3 rounded-md bg-slate-100 px-3 py-0.5 font-mono text-[11px] text-slate-500">
                    /dashboard
                  </span>
                </div>
                <Image
                  src="/screenshots/dashboard.png"
                  alt={`${APP_NAME} dashboard showing today's sales, net profit, debtor exposure and stock warnings`}
                  width={2880}
                  height={1800}
                  priority
                  sizes="(min-width: 1024px) 64rem, 100vw"
                  className="h-auto w-full"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-24">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-emerald-700">Everything behind the counter</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              One place for sales, stock and the money you&apos;re owed.
            </h2>
          </div>
          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map(({ icon: Icon, title, body }) => (
              <div key={title} className="bg-white p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-800">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-semibold text-slate-950">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* How profit works */}
        <section id="how-it-works" className="scroll-mt-20 border-y border-slate-200 bg-slate-50">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-24 lg:grid-cols-2">
            <div>
              <p className="text-sm font-semibold text-emerald-700">Why revenue lies</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                A full till isn&apos;t the same as a profitable day.
              </h2>
              <p className="mt-4 text-slate-600">
                Most small shops count takings. {APP_NAME} records what each item cost you at the moment it
                was sold, then subtracts the rent, diesel and wages you logged — so the number on the dashboard
                is what you actually kept.
              </p>
              <ol className="mt-8 space-y-4 text-sm">
                {[
                  ["Sell", "Every line item snapshots its unit cost and price."],
                  ["Track", "Stock is deducted in the same transaction and audited."],
                  ["Recover", "Credit sales land in the debtor ledger until paid."],
                  ["Understand", "Gross and net margin update as sales and expenses come in."],
                ].map(([step, text], i) => (
                  <li key={step} className="flex gap-4">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-900 font-mono text-xs font-bold text-white">
                      {i + 1}
                    </span>
                    <p className="pt-0.5 text-slate-700">
                      <span className="font-semibold text-slate-950">{step}.</span> {text}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            {/* Worked example */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">One sale, two numbers</span>
                <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] text-slate-600">
                  4 × Peak Milk 160g
                </span>
              </div>
              <dl className="mt-6 space-y-3 font-mono text-sm">
                <div className="flex justify-between">
                  <dt className="text-slate-600">Revenue (4 × ₦550)</dt>
                  <dd className="font-semibold text-slate-950">₦2,200.00</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-600">Cost of goods (4 × ₦430)</dt>
                  <dd className="font-semibold text-rose-600">−₦1,720.00</dd>
                </div>
                <div className="flex justify-between border-t border-dashed border-slate-200 pt-3">
                  <dt className="font-semibold text-slate-950">Gross profit</dt>
                  <dd className="font-bold text-emerald-700">₦480.00</dd>
                </div>
              </dl>
              <div className="mt-6 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-900">
                Only <span className="font-bold">21.8%</span> of that ₦2,200 is profit — before rent, power and
                wages. {APP_NAME} shows you that number for every sale, every day.
              </div>
            </div>
          </div>
        </section>

        {/* POS + engineering */}
        <section className="mx-auto max-w-6xl px-5 py-24">
          <div className="grid items-center gap-12 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <p className="text-sm font-semibold text-emerald-700">Built to be trusted with money</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
                Correct numbers, even when two tills are busy.
              </h2>
              <div className="mt-8 space-y-6">
                {ENGINEERING.map(({ icon: Icon, title, body }) => (
                  <div key={title} className="flex gap-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <div>
                      <h3 className="font-semibold text-slate-950">{title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">{body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-3">
              <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-xl shadow-slate-900/10">
                <Image
                  src="/screenshots/pos.png"
                  alt="POS register with products in the till, tender options and charge button"
                  width={2880}
                  height={1800}
                  sizes="(min-width: 1024px) 40rem, 100vw"
                  className="h-auto w-full"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Stack */}
        <section className="border-t border-slate-200">
          <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-5 py-14 text-center">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Built with</p>
            <ul className="flex flex-wrap justify-center gap-2">
              {STACK.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-sm font-medium text-slate-700"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Final CTA */}
        <section className="px-5 pb-24">
          <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 rounded-3xl bg-slate-950 px-6 py-16 text-center text-white">
            <h2 className="max-w-xl text-3xl font-bold tracking-tight">See the shop from the back office.</h2>
            <p className="max-w-lg text-slate-400">
              Ring up a sale, put it on a customer&apos;s tab, then watch the dashboard, ledger and stock levels
              update.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/dashboard/sales"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-emerald-400"
              >
                <ShoppingCart className="h-4 w-4" />
                Try the POS register
              </Link>
              <Link
                href="/dashboard/analytics"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 px-6 py-3 font-semibold text-white transition hover:bg-slate-900"
              >
                <FileSpreadsheet className="h-4 w-4" />
                View P&amp;L analytics
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-8 text-sm text-slate-500 sm:flex-row">
          <span className="flex items-center gap-2">
            <Store className="h-4 w-4" />
            {APP_NAME} — a portfolio project. Demo data only.
          </span>
          <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="hover:text-slate-900">
            GitHub
          </a>
        </div>
      </footer>
    </div>
  );
}
