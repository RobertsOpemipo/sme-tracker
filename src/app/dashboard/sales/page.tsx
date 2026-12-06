// src/app/dashboard/sales/page.tsx
import { connection } from "next/server";
import { db } from "@/lib/db";
import { getDefaultBusiness } from "@/lib/business";
import { PosRegister } from "@/components/pos/PosRegister";
import { Download } from "lucide-react";

export default async function SalesPosPage() {
  await connection(); // live data: render per request, never at build time
  const business = await getDefaultBusiness();

  const [products, customers, categories] = await Promise.all([
    db.product.findMany({
      where: { businessId: business.id },
      include: { categoryRel: true },
      orderBy: { name: "asc" },
    }),
    db.customer.findMany({
      where: { businessId: business.id },
      orderBy: { name: "asc" },
    }),
    db.category.findMany({
      where: { businessId: business.id },
      orderBy: { name: "asc" },
    }),
  ]);

  return (
    <div className="space-y-4 max-w-[1600px] mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
  <div>
    <h1 className="text-xl sm:text-2xl font-black tracking-tight text-brand-ink">
      Point of Sale Terminal
    </h1>
    <p className="text-xs text-brand-muted">
      Process walk-in checkouts or allocate customer credit
    </p>
  </div>

  {/* Add the export button here */}
  <div className="flex items-center gap-2">
    <a
      href="/api/export/sales"
      download
      className="px-3 py-1.5 bg-brand-card hover:bg-brand-surface border border-brand-border text-brand-ink text-xs font-bold rounded-xl shadow-2xs transition flex items-center gap-1.5"
    >
      <Download className="w-3.5 h-3.5 text-brand-muted" />
      <span>Export Sales CSV</span>
    </a>
  </div>
</div>
      <PosRegister
        products={products}
        customers={customers}
        categories={categories}
        businessName={business.name}
      />
    </div>
  );
}