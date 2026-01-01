import { PrismaClient } from "./generated/prisma/client";
if (!process.env.PRISMA_CLIENT_ENGINE_TYPE || process.env.PRISMA_CLIENT_ENGINE_TYPE === "client") {
  process.env.PRISMA_CLIENT_ENGINE_TYPE = "library";
}
export const prisma = new PrismaClient({ log: ["error"] });
