import { t } from "elysia";

// Shared schemas — used for both route validation AND as a source
// of truth for types. Reusing these is what gives Eden Treaty
// end-to-end type safety on a frontend consuming this API.

export const tradeParams = t.Object({
  contractId: t.Numeric(),
});

export const tradesQuery = t.Object({
  start_time: t.Optional(t.Numeric()),
  end_time: t.Optional(t.Numeric()),
});
