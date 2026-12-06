// src/app/actions/pos.ts
"use server";

import { randomBytes } from "node:crypto";
import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { getDefaultBusiness } from "@/lib/business";
import { resolvePaymentStatus } from "@/lib/calculations";
import { checkoutSchema, type CheckoutInput } from "@/lib/validations/sale";

export type CheckoutResult =
  | {
      success: true;
      saleId: string;
      receiptNumber: string;
      items: { name: string; quantity: number; unitSellingPrice: number; totalRevenue: number }[];
      subtotal: number;
      discount: number;
      totalAmount: number;
      amountPaid: number;
      balanceDue: number;
    }
  | { success: false; error: string };

class CheckoutError extends Error {}

/** REC-YYYYMMDD-XXXXXX, with a random suffix that is retried on collision. */
function generateReceiptNumber(now = new Date()) {
  const date = now.toISOString().slice(0, 10).replace(/-/g, "");
  return `REC-${date}-${randomBytes(3).toString("hex").toUpperCase()}`;
}

const round2 = (n: number) => Math.round(n * 100) / 100;

export async function processSale(input: CheckoutInput): Promise<CheckoutResult> {
  const parsed = checkoutSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0].message };
  }
  const { customerId, items, discount, amountPaid, paymentMethod, notes } = parsed.data;

  // Merge duplicate lines so stock checks see the true requested quantity.
  const quantities = new Map<string, number>();
  for (const item of items) {
    quantities.set(item.productId, (quantities.get(item.productId) ?? 0) + item.quantity);
  }

  const business = await getDefaultBusiness();

  for (let attempt = 0; attempt < 3; attempt++) {
    const receiptNumber = generateReceiptNumber();
    try {
      const result = await db.$transaction(async (tx) => {
        const products = await tx.product.findMany({
          where: { id: { in: [...quantities.keys()] }, businessId: business.id },
        });
        const byId = new Map(products.map((p) => [p.id, p]));

        if (customerId) {
          const customer = await tx.customer.findFirst({
            where: { id: customerId, businessId: business.id },
            select: { id: true },
          });
          if (!customer) throw new CheckoutError("Selected customer was not found.");
        }

        // Price every line from the database, never from the client.
        const lines = [...quantities].map(([productId, quantity]) => {
          const product = byId.get(productId);
          if (!product) throw new CheckoutError("A product in the cart no longer exists.");
          const totalRevenue = round2(product.sellingPrice * quantity);
          const totalCostPrice = round2(product.costPrice * quantity);
          return {
            product,
            quantity,
            totalRevenue,
            totalCostPrice,
            grossProfit: round2(totalRevenue - totalCostPrice),
          };
        });

        const subtotal = round2(lines.reduce((acc, l) => acc + l.totalRevenue, 0));
        const appliedDiscount = round2(Math.min(discount, subtotal));
        const totalAmount = round2(subtotal - appliedDiscount);
        const paid = round2(Math.min(amountPaid ?? totalAmount, totalAmount));
        const balanceDue = round2(totalAmount - paid);

        if (balanceDue > 0 && !customerId) {
          throw new CheckoutError(
            "A customer must be attached to record credit or partial payments."
          );
        }

        // Conditional decrement: fails atomically if a concurrent sale took the stock.
        for (const line of lines) {
          const { count } = await tx.product.updateMany({
            where: { id: line.product.id, currentStock: { gte: line.quantity } },
            data: { currentStock: { decrement: line.quantity } },
          });
          if (count === 0) {
            const fresh = await tx.product.findUnique({
              where: { id: line.product.id },
              select: { currentStock: true },
            });
            throw new CheckoutError(
              `Insufficient stock for "${line.product.name}". Available: ${fresh?.currentStock ?? 0}`
            );
          }
        }

        await tx.stockMovement.createMany({
          data: lines.map((l) => ({
            productId: l.product.id,
            quantity: -l.quantity,
            reason: "SALE" as const,
            note: `Sold via receipt #${receiptNumber}`,
          })),
        });

        const sale = await tx.sale.create({
          data: {
            businessId: business.id,
            customerId: customerId || null,
            receiptNumber,
            subtotal,
            discount: appliedDiscount,
            totalAmount,
            amountPaid: paid,
            balanceDue,
            paymentMethod,
            paymentStatus: resolvePaymentStatus(totalAmount, paid),
            notes: notes || null,
            // Snapshot cost & price so historical margins never change.
            items: {
              create: lines.map((l) => ({
                productId: l.product.id,
                quantity: l.quantity,
                unitCostPrice: l.product.costPrice,
                unitSellingPrice: l.product.sellingPrice,
                totalCostPrice: l.totalCostPrice,
                totalRevenue: l.totalRevenue,
                grossProfit: l.grossProfit,
              })),
            },
          },
        });

        if (balanceDue > 0 && customerId) {
          await tx.customer.update({
            where: { id: customerId },
            data: { totalOwed: { increment: balanceDue } },
          });
        }

        return {
          success: true as const,
          saleId: sale.id,
          receiptNumber: sale.receiptNumber,
          items: lines.map((l) => ({
            name: l.product.name,
            quantity: l.quantity,
            unitSellingPrice: l.product.sellingPrice,
            totalRevenue: l.totalRevenue,
          })),
          subtotal,
          discount: appliedDiscount,
          totalAmount,
          amountPaid: paid,
          balanceDue,
        };
      });

      for (const path of [
        "/dashboard",
        "/dashboard/sales",
        "/dashboard/inventory",
        "/dashboard/customers",
        "/dashboard/analytics",
      ]) {
        revalidatePath(path);
      }
      return result;
    } catch (error) {
      const isReceiptCollision =
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === "P2002" &&
        String(error.meta?.target ?? "").includes("receiptNumber");
      if (isReceiptCollision) continue;

      if (error instanceof CheckoutError) return { success: false, error: error.message };
      console.error("Checkout failed", error);
      return { success: false, error: "Failed to finalize checkout. Please try again." };
    }
  }

  return { success: false, error: "Could not allocate a receipt number. Please retry." };
}
