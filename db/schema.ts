import { integer, pgTable, text, uuid } from "drizzle-orm/pg-core";

export const annoncesTable = pgTable("annonces", {
  id: uuid().defaultRandom().primaryKey(),
  title: text().notNull(),
  description: text().notNull(),
  price: integer().notNull(),
  time: integer().notNull(),
});
