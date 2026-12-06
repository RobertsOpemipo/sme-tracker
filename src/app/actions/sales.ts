// src/app/actions/sales.ts
"use server";

import { db } from "@/lib/db";
import { getDefaultBusiness } from "@/lib/business";

export async function getSalesHistory() {
  const business = await getDefaultBusiness();
  return await db.sale.findMany({
    where: { businessId: business.id },
    include: {
      customer: true,
      items: { include: { product: true } },
    },
    orderBy: { createdAt: "desc" },
  });
}
