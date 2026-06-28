import { Elysia, NotFoundError } from "elysia";
import { tradesService } from "./trades.service";
import { tradeParams, tradesQuery } from "./trades.model";

/**
 * Controller: the only layer that knows about HTTP. Translates
 * requests into service calls and service errors into responses.
 * Note this is its own Elysia instance — composable via `.use()`.
 */
export const trades = new Elysia({ prefix: "/trades", tags: ["Trades"] })
  .get(
    "/:contractId",
    async ({ params, query }) => {
      try {
        return await tradesService.findAllByContractId(params.contractId, query.start_time, query.end_time);
      } catch {
        throw new NotFoundError();
      }
    },
    { params: tradeParams, query: tradesQuery }
  )
