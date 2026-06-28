// db/trades.ts
import {
  pgTable,
  serial,
  integer,
  text,
  numeric,
  timestamp,
  index,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { markets } from "./markets_schema";

export const trades = pgTable(
  "trades",
  {
    id: serial("id").primaryKey(),

    // --- Foreign Key ---
    contractId: integer("contract_id")
      .notNull()
      .references(() => markets.id),

    // --- Identifiers ---
    tradeId: text("trade_id").notNull().unique(), // UUID from API
    ticker: text("ticker"),

    // --- Trade Data ---
    countFp: numeric("count_fp", { precision: 20, scale: 2 }),
    takerSide: text("taker_side"), // 'yes' or 'no'

    // --- Prices ---
    yesPriceDollars: numeric("yes_price_dollars", { precision: 10, scale: 4 }),
    noPriceDollars: numeric("no_price_dollars", { precision: 10, scale: 4 }),

    // --- Timestamps ---
    createdTime: timestamp("created_time", { withTimezone: true }).notNull(),
  },
  (table) => ({
    contractIdIdx: index("trades_contract_id_idx").on(table.contractId),
    tickerIdx: index("trades_ticker_idx").on(table.ticker),
    createdTimeIdx: index("trades_created_time_idx").on(table.createdTime),
  })
);

// --- Relationships ---
export const tradesRelations = relations(trades, ({ one }) => ({
  market: one(markets, {
    fields: [trades.contractId],
    references: [markets.id],
  }),
}));

export type Trade = typeof trades.$inferSelect;
