
import { describe, it, expect } from "vitest";
import { optimizeWorkload } from "./optimizer";

describe("Optimizer Tests", () => {
  it("does not double count optimization savings", () => {
    const currentCost = 100;

    const result = optimizeWorkload(
      currentCost,
      50,
      10,
      true
    );

    const totalIndividualSavings =
      result.cachingSavings +
      result.batchSavings +
      result.routingSavings +
      result.meterlineSavings;

    expect(result.optimizedCost).toBe(31.32);

    expect(totalIndividualSavings).toBeCloseTo(
      currentCost - result.optimizedCost,
      2
    );
  });

  it("does not apply routing savings without a cheaper model", () => {
    const result = optimizeWorkload(
      100,
      50,
      10,
      false
    );

    expect(result.routingSavings).toBe(0);
    expect(result.optimizedCost).toBe(54);
  });
});
