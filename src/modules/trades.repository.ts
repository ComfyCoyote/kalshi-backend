import { and, eq, gte, lte } from "drizzle-orm";
import { db } from "../db";
import { trades } from "../db/trades_schema";

/**
 * Repository layer: only knows how to talk to the database.
 * No business rules live here — that's the service's job.
 * Isolating this makes it trivial to swap the DB client or
 * mock queries in unit tests.
 */
export const tradesRepository = {

  findAllByContractId: (contractId: number, startTime?: number, endTime?: number) => {
  const conditions = [eq(trades.contractId, contractId)];

  if (startTime) conditions.push(gte(trades.createdTime, new Date(startTime)));
  if (endTime) conditions.push(lte(trades.createdTime, new Date(endTime)));

  return db
    .select()
    .from(trades)
    .where(and(...conditions))
    .then((rows: any[]) => rows);
},

}
