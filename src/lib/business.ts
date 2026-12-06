import { db } from "@/lib/db";

/** Product name shown in the UI chrome (landing page, sidebar, metadata). */
export const APP_NAME = "Apex Retail";

/** Name of the demo store created when the database is empty. */
export const DEMO_BUSINESS_NAME = "Apex Supermart";

/**
 * This is a single-tenant demo: every action operates on the first business
 * in the database, creating it on first use.
 */
export async function getDefaultBusiness() {
  const existing = await db.business.findFirst();
  if (existing) return existing;

  return db.business.create({
    data: { name: DEMO_BUSINESS_NAME, currency: "NGN" },
  });
}
