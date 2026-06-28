import { eq } from "drizzle-orm";
import { db } from "../db";
import { markets } from "../db/markets_schema";

/**
 * Repository layer: only knows how to talk to the database.
 * No business rules live here — that's the service's job.
 * Isolating this makes it trivial to swap the DB client or
 * mock queries in unit tests.
 */
export const marketsRepository = {
  findAll: () => db.select().from(markets),

  findById: (id: number) =>
    db.select().from(markets).where(eq(markets.id, id)).then((rows : any[]) => rows[0]),

}
