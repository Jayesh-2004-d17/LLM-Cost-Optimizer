import { modelPricing } from "./pricing";
import { WorkloadItem } from "./types";

// Model pricing per 1 million tokens
export interface ModelPricing {
  inputPrice: number;
  outputPrice: number;
  cacheReadPrice: number;
  supportsPromptCaching: boolean;
}

// Calculate current monthly cost
export function calculateCurrentCost(
  workload: WorkloadItem,
  pricing: ModelPricing
): number {
  const requests = Number(workload.requestsPerMonth);
  const inputTokens = Number(workload.avgInputTokens);
  const outputTokens = Number(workload.avgOutputTokens);

  if (
    !Number.isFinite(requests) ||
    !Number.isFinite(inputTokens) ||
    !Number.isFinite(outputTokens) ||
    requests < 0 ||
    inputTokens < 0 ||
    outputTokens < 0 ||
    pricing.inputPrice < 0 ||
    pricing.outputPrice < 0
  ) {
    throw new Error("Invalid workload or pricing values");
  }

  const totalInputTokens = requests * inputTokens;
  const totalOutputTokens = requests * outputTokens;

  const inputCost =
    (totalInputTokens / 1_000_000) * pricing.inputPrice;

  const outputCost =
    (totalOutputTokens / 1_000_000) * pricing.outputPrice;

  return Number((inputCost + outputCost).toFixed(6));
}


export function calculateRoutingSavings(
  currentCost: number,
  easyRequestPercent: number,
  cheaperModelCostRatio: number
): number {
  if (
    !Number.isFinite(currentCost) ||
    !Number.isFinite(easyRequestPercent) ||
    !Number.isFinite(cheaperModelCostRatio) ||
    currentCost < 0 ||
    easyRequestPercent < 0 ||
    easyRequestPercent > 100 ||
    cheaperModelCostRatio < 0 ||
    cheaperModelCostRatio > 1
  ) {
    throw new Error("Invalid routing values");
  }

  const easyRequestsCost =
    currentCost * (easyRequestPercent / 100);

  const savings =
    easyRequestsCost * (1 - cheaperModelCostRatio);

  return Number(savings.toFixed(6));
}


export function calculateCommittedCapacitySavings(
  optimizedCost: number
): number {
  if (!Number.isFinite(optimizedCost) || optimizedCost < 0) {
    throw new Error("Invalid optimized cost");
  }

  const discountPercent = 20;

  const savings =
    optimizedCost * (discountPercent / 100);

  return Number(savings.toFixed(6));
}




export function calculateCachingSavings(
  workload: WorkloadItem,
  pricing: ModelPricing,
  cacheReadPrice: number
): number {
  const requests = Number(workload.requestsPerMonth);
  const inputTokens = Number(workload.avgInputTokens);
  const repeatedPercent = workload.repeatedPrefixPercent;

  const MIN_CACHEABLE_PREFIX_TOKENS = 1024;

  if (
    !Number.isFinite(requests) ||
    !Number.isFinite(inputTokens) ||
    !Number.isFinite(repeatedPercent) ||
    !Number.isFinite(cacheReadPrice) ||
    !Number.isFinite(pricing.inputPrice) ||
    requests < 0 ||
    inputTokens < 0 ||
    repeatedPercent < 0 ||
    repeatedPercent > 100 ||
    cacheReadPrice < 0 ||
    cacheReadPrice > pricing.inputPrice ||
    pricing.inputPrice < 0
  ) {
    throw new Error("Invalid caching calculation values");
  }

  // Skip caching for unsupported models
    if (!pricing.supportsPromptCaching) {
      return 0;
    }

  // Calculate repeated prefix tokens per request
  const repeatedTokensPerRequest =
    inputTokens * (repeatedPercent / 100);

  // Prefix must meet the minimum cacheable length
  if (repeatedTokensPerRequest < MIN_CACHEABLE_PREFIX_TOKENS) {
    return 0;
  }

  // Calculate total repeated tokens per month
  const totalRepeatedTokens =
    requests * repeatedTokensPerRequest;

  // Calculate savings from cached input pricing
  const savings =
    (totalRepeatedTokens / 1_000_000) *
    (pricing.inputPrice - cacheReadPrice);

  return Number(savings.toFixed(6));
}




export function calculateBatchSavings(
  currentCost: number,
  batchWaitPercent: number,
  batchDiscountPercent: number
): number {
  if (
    !Number.isFinite(currentCost) ||
    !Number.isFinite(batchWaitPercent) ||
    !Number.isFinite(batchDiscountPercent) ||
    currentCost < 0 ||
    batchWaitPercent < 0 ||
    batchWaitPercent > 100 ||
    batchDiscountPercent < 0 ||
    batchDiscountPercent > 100
  ) {
    throw new Error("Invalid batch calculation values");
  }

  const eligibleCost =
    currentCost * (batchWaitPercent / 100);

  const savings =
    eligibleCost * (batchDiscountPercent / 100);

  return Number(savings.toFixed(6));
}



export function calculateWorkloadCost(
  workload: WorkloadItem
): number {
  const pricing = modelPricing[workload.model];

  if (!pricing) {
    throw new Error(
      `Pricing not found for model: ${workload.model}`
    );
  }

  return calculateCurrentCost(workload, pricing);
}