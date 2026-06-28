import { t } from "elysia";

// Shared schemas — used for both route validation AND as a source
// of truth for types. Reusing these is what gives Eden Treaty
// end-to-end type safety on a frontend consuming this API.

export const marketParams = t.Object({
  id: t.Numeric(),
});
