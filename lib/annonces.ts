"use server";

import { db } from "@/db";
import { annoncesTable } from "@/db/schema";
import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";

// READ — toutes les annonces
export async function getAnnonces() {
  return await db.select().from(annoncesTable);
}

// READ — une seule annonce
export async function getAnnonce(id: string) {
  const rows = await db
    .select()
    .from(annoncesTable)
    .where(eq(annoncesTable.id, id));
  return rows[0] ?? null;
}

// CREATE
export async function createAnnonce(form: FormData) {
  const title = String(form.get("title")).trim();
  const description = String(form.get("description")).trim();
  const price = Number(form.get("price"));
  const time = Number(form.get("time"));

  if (!title || !description || !price || price < 0 || !time) return;

  await db.insert(annoncesTable).values({ title, description, price, time });
  redirect("/");
}

// UPDATE
export async function editAnnonce(form: FormData) {
  const id = String(form.get("id"));
  const title = String(form.get("title")).trim();
  const description = String(form.get("description")).trim();
  const price = Number(form.get("price"));
  const time = Number(form.get("time"));

  if (!id || !title || !description || !price || price < 0 || !time) return;

  await db
    .update(annoncesTable)
    .set({ title, description, price, time })
    .where(eq(annoncesTable.id, id));
  redirect("/");
}

// DELETE
export async function deleteAnnonce(id: string) {
  await db.delete(annoncesTable).where(eq(annoncesTable.id, id));
  redirect("/");
}
