// prisma/seed.ts — CLI entry point: `npm run db:seed`
import { PrismaClient } from "@prisma/client";
import { seedDemoData } from "../src/lib/demo/seed-demo-data";

const prisma = new PrismaClient();

seedDemoData(prisma)
  .catch((e) => {
    console.error("❌ Seeding failed:", e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
