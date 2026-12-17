import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { AnnoncesTable } from "@/db/schema";

export async function getAnnoncess() {
  return await db
    .select()
    .from(AnnoncesTable)
    .orderBy(desc(AnnoncesTable.createdAt));
}

export async function getAnnonces(id: number) {
  const Annonces = await db
    .select()
    .from(AnnoncesTable)
    .where(eq(AnnoncesTable.id, id));
  return Annonces[0];
}
