import { tradesRepository } from "./trades.repository";

/**
 * Service layer: business rules + orchestration. This is what
 * you'd unit test without spinning up HTTP — call `userService.create(...)`
 * directly with a fake repository.
 */
export const tradesService = {

  async findAllByContractId(contractId: number, startTime?: number, endTime?: number) {
    const trades = await tradesRepository.findAllByContractId(contractId, startTime, endTime);
    if (!trades) throw new Error("NOT_FOUND");
    return trades;
  }

};
