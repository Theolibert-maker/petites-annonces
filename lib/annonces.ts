import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { AnnoncessTable } from "@/db/schema";

export async function getAnnoncess() {
  return await db.select().from(AnnoncessTable).orderBy(desc(AnnoncessTable.createdAt));
}

export async function getAnnonces(id: number) {
  const Annoncess = await db.select().from(AnnoncessTable).where(eq(AnnoncessTable.id, id));
  return Annoncess[0];
}