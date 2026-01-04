import { columns } from "./column";
import { pgTable, uuid, text, integer } from "drizzle-orm/pg-core";

export const tableAccount = pgTable("account", {
  id: uuid("id").primaryKey().defaultRandom(),

  email: text("email").notNull().unique(),
  password: text("password").notNull(),

  createdAt: columns.createdAt,
  updatedAt: columns.updatedAt,
});

export const tableGame = pgTable("game", {
  id: uuid("id").primaryKey().defaultRandom(),

  accountID: uuid("account_id").notNull().references(() => tableAccount.id, { onDelete: "cascade" }),

  title: text("title").notNull(),

  createdAt: columns.createdAt,
  updatedAt: columns.updatedAt,
});

export const tableGamePlayer = pgTable("game_player", {
  id: uuid("id").primaryKey().defaultRandom(),

  username: text("username").notNull(),

  gameID: uuid("game_id").notNull().references(() => tableGame.id, { onDelete: "cascade" }),

  createdAt: columns.createdAt,
  updatedAt: columns.updatedAt,
});

export const tableGameRow = pgTable("game_row", {
  id: uuid("id").primaryKey().defaultRandom(),

  gameID: uuid("game_id").notNull().references(() => tableGame.id, { onDelete: "cascade" }),

  createdAt: columns.createdAt,
  updatedAt: columns.updatedAt,
});

export const tableGameRowPoint = pgTable("game_row_point", {
  id: uuid("id").primaryKey().defaultRandom(),

  rowID: uuid("row_id").notNull().references(() => tableGameRow.id, { onDelete: "cascade" }),

  playerID: uuid("player_id").notNull().references(() => tableGamePlayer.id, { onDelete: "cascade" }),

  count: integer("count").notNull(),

  createdAt: columns.createdAt,
  updatedAt: columns.updatedAt,
});
