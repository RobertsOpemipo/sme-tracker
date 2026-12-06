import { z } from "zod";

/**
 * Checkout input from the register. Prices are deliberately NOT accepted from
 * the client: unit cost and selling price are read from the database inside
 * the checkout transaction so totals and margins can't be tampered with.
 */
export const checkoutItemSchema = z.object({
  productId: z.string().uuid("Invalid product ID"),
  quantity: z.number().int().positive("Quantity must be at least 1"),
});

export const checkoutSchema = z.object({
  customerId: z.string().uuid().optional().nullable(),
  items: z.array(checkoutItemSchema).min(1, "Cart is empty."),
  discount: z.number().nonnegative().default(0),
  /** Omit for a fully paid sale; provide for credit / part-payment. */
  amountPaid: z.number().nonnegative().optional(),
  paymentMethod: z.enum(["CASH", "TRANSFER", "POS", "CREDIT"]),
  notes: z.string().max(500).optional(),
});

export type CheckoutInput = z.input<typeof checkoutSchema>;
