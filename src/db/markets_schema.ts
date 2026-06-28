// db/schema.ts
import {
  pgTable,
  serial,
  text,
  numeric,
  timestamp,
  index,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { trades } from "./trades_schema";

export const markets = pgTable(
  "markets",
  {
    // --- Identifiers ---
    id: serial("id").primaryKey(),
    ticker: text("ticker").notNull().unique(),
    eventTicker: text("event_ticker"),
    title: text("title"),
    subtitle: text("subtitle"),
    noSubTitle: text("no_sub_title"),
    yesSubTitle: text("yes_sub_title"),

    // --- Market Type ---
    status: text("status"),

    // --- Volume & Liquidity ---
    volumeFp: numeric("volume_fp", { precision: 20, scale: 2 }),
    volume24hFp: numeric("volume_24h_fp", { precision: 20, scale: 2 }),
    openInterestFp: numeric("open_interest_fp", { precision: 20, scale: 2 }),

    // --- Rules ---
    rulesPrimary: text("rules_primary"),
    rulesSecondary: text("rules_secondary"),

    // --- Timestamps ---
    openTime: timestamp("open_time", { withTimezone: true }),
    closeTime: timestamp("close_time", { withTimezone: true }),
    createdTime: timestamp("created_time", { withTimezone: true }),
    updatedTime: timestamp("updated_time", { withTimezone: true }),
    expirationTime: timestamp("expiration_time", { withTimezone: true }),
    expectedExpirationTime: timestamp("expected_expiration_time", { withTimezone: true }),
    latestExpirationTime: timestamp("latest_expiration_time", { withTimezone: true }),
  },
  (table) => ({
    eventTickerIdx: index("markets_event_ticker_idx").on(table.eventTicker),
    statusIdx: index("markets_status_idx").on(table.status),
  })
);

// --- Relationships ---
export const marketsRelations = relations(markets, ({ many }) => ({
  trades: many(trades),
}));

export type Market = typeof markets.$inferSelect;