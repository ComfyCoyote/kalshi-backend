import { marketsRepository } from "./markets.repository";

/**
 * Service layer: business rules + orchestration. This is what
 * you'd unit test without spinning up HTTP — call `userService.create(...)`
 * directly with a fake repository.
 */
export const marketsService = {
  async findAll() {
    return marketsRepository.findAll();
  },

  async findById(id: number) {
    const market = await marketsRepository.findById(id);
    if (!market) throw new Error("NOT_FOUND");
    return market;
  }

};
