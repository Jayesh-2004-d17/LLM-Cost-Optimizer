
import { describe, it, expect } from "vitest";

import {
  calculateCurrentCost,
  calculateBatchSavings,
  calculateRoutingSavings,
  calculateCommittedCapacitySavings,
  calculateCachingSavings,
} from "./costEngine";

import type { WorkloadItem } from "./types";
import type { ModelPricing } from "./costEngine";

const workload: WorkloadItem = {
  id: "test-1",
  provider: "OpenAI",
  model: "GPT-4o (Flagship)",
  requestsPerMonth: 1000,
  avgInputTokens: 1000,
  avgOutputTokens: 500,
  taskType: "Chat",
  qualityRequirement: "Good Enough Is Fine",
  repeatedPrefixPercent: 0,
  batchWaitPercent: 0,
};

const pricing: ModelPricing = {
  inputPrice: 2.5,
  outputPrice: 10,
  cacheReadPrice: 1.25,
  supportsPromptCaching: true,
};

describe("Cost Engine Tests", () => {
  it("calculates current workload cost correctly", () => {
    const result = calculateCurrentCost(workload, pricing);

    expect(result).toBe(7.5);
  });

  it("calculates batch processing savings correctly", () => {
    const result = calculateBatchSavings(100, 50, 50);

    expect(result).toBe(25);
  });

  it("calculates model routing savings correctly", () => {
    const result = calculateRoutingSavings(100, 70, 0.4);

    expect(result).toBe(42);
  });

  it("calculates committed capacity savings correctly", () => {
    const result = calculateCommittedCapacitySavings(100);

    expect(result).toBe(20);
  });

  it("calculates prompt caching savings for eligible workload", () => {
    const testWorkload = {
      ...workload,
      requestsPerMonth: 10000,
      avgInputTokens: 3000,
      repeatedPrefixPercent: 50,
    };

    const result = calculateCachingSavings(
      testWorkload,
      pricing,
      pricing.cacheReadPrice
    );

    expect(result).toBe(18.75);
  });

  it("returns zero caching savings below minimum prefix length", () => {
    const testWorkload = {
      ...workload,
      avgInputTokens: 1000,
      repeatedPrefixPercent: 50,
    };

    const result = calculateCachingSavings(
      testWorkload,
      pricing,
      pricing.cacheReadPrice
    );

    expect(result).toBe(0);
  });

  it("returns zero caching savings for unsupported models", () => {
    const unsupportedPricing = {
      ...pricing,
      supportsPromptCaching: false,
    };

    const testWorkload = {
      ...workload,
      avgInputTokens: 3000,
      repeatedPrefixPercent: 50,
    };

    const result = calculateCachingSavings(
      testWorkload,
      unsupportedPricing,
      unsupportedPricing.cacheReadPrice
    );

    expect(result).toBe(0);
  });

  it("rejects negative current cost", () => {
  expect(() =>
    calculateBatchSavings(-100, 50, 50)
  ).toThrow();
  });

    it("rejects batch wait percentage above 100", () => {
    expect(() =>
        calculateBatchSavings(100, 150, 50)
    ).toThrow();
    });

});
