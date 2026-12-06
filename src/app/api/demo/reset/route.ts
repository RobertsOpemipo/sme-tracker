// src/app/api/demo/reset/route.ts
// Private function run by the "demo-reset" Vercel Schedule (see vercel.json).
// It has no public URL: only Vercel's scheduler can invoke it.
import { handleSchedule } from "@vercel/schedules";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { seedDemoData } from "@/lib/demo/seed-demo-data";

export const maxDuration = 60;

const STALE_AFTER_MS = 2 * 60 * 60 * 1000;

export const POST = handleSchedule(async (metadata) => {
  // After an outage Vercel delivers missed runs; one fresh reset is enough.
  if (Date.now() - metadata.scheduledAt.getTime() > STALE_AFTER_MS) {
    console.log(`Skipping stale demo reset ${metadata.executionId}`);
    return;
  }

  const started = Date.now();
  await seedDemoData(db, () => {});
  revalidatePath("/", "layout");
  console.log(`Demo data reset in ${Date.now() - started}ms (run ${metadata.executionId})`);
});
