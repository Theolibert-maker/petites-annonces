"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { AnnoncessTable } from "@/db/schema";

function readAnnoncesForm(formData: FormData) {
  return {
    title: String(formData.get("title")).trim(),
    price: Number(formData.get("year")),
    description: String(formData.get("description")).trim(),
  };
}

export async function createAnnonces(formData: FormData) {
  const annoncess = await db
    .insert(AnnoncessTable)
    .values(readAnnoncesForm(formData))
    .returning({ id: AnnoncessTable.id });
  revalidatePath("/");
  redirect(`/annoncess/${annoncess[0].id}`);
}

export async function updateAnnonces(id: number, formData: FormData) {
  await db
    .update(AnnoncessTable)
    .set(readAnnoncesForm(formData))
    .where(eq(AnnoncessTable.id, id));
  revalidatePath("/");
  revalidatePath(`/annoncess/${id}`);
  redirect(`/annoncess/${id}`);
}

export async function deleteAnnonces(id: number) {
  await db.delete(AnnoncessTable).where(eq(AnnoncessTable.id, id));
  revalidatePath("/");
  redirect("/");
}