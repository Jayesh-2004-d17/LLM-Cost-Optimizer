
import {
  calculateBatchSavings,
  calculateRoutingSavings,
  calculateCommittedCapacitySavings,
  calculateWorkloadCost,
  calculateCurrentCost,
  calculateCachingSavings,
} from "./costEngine";

import { modelPricing } from "./pricing";
import { recommendModel } from "./recommendation";
import { WorkloadItem } from "./types";

// Optimization assumptions
const BATCH_DISCOUNT_PERCENT = 50;
const ROUTING_EASY_REQUEST_PERCENT = 70;
const ROUTING_CHEAPER_MODEL_COST_RATIO = 0.4;

export function optimizeWorkload(
  currentCost: number,
  batchWaitPercent: number,
  cachingSavings: number,
  hasCheaperModel: boolean
){
  if (
    !Number.isFinite(currentCost) ||
    currentCost < 0 ||
    !Number.isFinite(cachingSavings) ||
    cachingSavings < 0 ||
    cachingSavings > currentCost
  ) {
    throw new Error("Invalid optimization values");
  }

  let remainingCost = currentCost;

  // Step 1: Prompt caching savings
  remainingCost -= cachingSavings;

  // Step 2: Batch savings
  const batchSavings = calculateBatchSavings(
    remainingCost,
    batchWaitPercent,
    BATCH_DISCOUNT_PERCENT
  );

  remainingCost -= batchSavings;

  // Step 3: Model routing savings
  const routingSavings = hasCheaperModel
  ? calculateRoutingSavings(
      remainingCost,
      ROUTING_EASY_REQUEST_PERCENT,
      ROUTING_CHEAPER_MODEL_COST_RATIO
    )
  : 0;

  remainingCost -= routingSavings;

  // Step 4: Meterline committed capacity discount
  const meterlineSavings =
    calculateCommittedCapacitySavings(remainingCost);

  remainingCost -= meterlineSavings;

  return {
    cachingSavings: Number(cachingSavings.toFixed(2)),
    batchSavings,
    routingSavings,
    meterlineSavings,
    optimizedCost: Number(remainingCost.toFixed(2)),
  };
}

export function optimizeMultipleWorkloads(
  workloads: WorkloadItem[]
) {
  if (!Array.isArray(workloads) || workloads.length === 0) {
    throw new Error("At least one workload is required");
  }

  const results = workloads.map((workload) => {
    // Step 1: Calculate current workload cost
    const currentCost = calculateWorkloadCost(workload);

    // Step 2: Recommend a cheaper model
    const recommendedModel = recommendModel(
      workload.provider,
      workload.qualityRequirement,
      workload.model,
      Number(workload.avgInputTokens),
      Number(workload.avgOutputTokens)
    );

    // Step 3: Calculate recommended model cost
    const recommendedCost = calculateCurrentCost(
      workload,
      recommendedModel
    );

    const modelDowngradeSavings = Math.max(
      0,
      currentCost - recommendedCost
    );

    // Step 4: Calculate prompt caching savings
    const recommendedPricing = modelPricing[recommendedModel.name];

    if (!recommendedPricing) {
      throw new Error(
        `Pricing not found for ${recommendedModel.name}`
      );
    }

    const cachingSavings = calculateCachingSavings(
      workload,
      recommendedPricing,
      recommendedPricing.cacheReadPrice
    );

    // Step 5: Apply remaining optimization strategies
   const hasCheaperModel = recommendedModel.name !== workload.model;

    const optimization = optimizeWorkload(
      recommendedCost,
      workload.batchWaitPercent,
      cachingSavings,
      hasCheaperModel
    );

    return {
      workloadId: workload.id,
      model: workload.model,
      recommendedModel: recommendedModel.name,
      currentCost: Number(currentCost.toFixed(2)),
      recommendedCost: Number(recommendedCost.toFixed(2)),
      modelDowngradeSavings: Number(
        modelDowngradeSavings.toFixed(2)
      ),
      ...optimization,
      totalSavings: Number(
        (currentCost - optimization.optimizedCost).toFixed(2)
      ),
    };
  });

  const totalCurrentCost = results.reduce(
    (sum, item) => sum + item.currentCost,
    0
  );

  const totalOptimizedCost = results.reduce(
    (sum, item) => sum + item.optimizedCost,
    0
  );

  return {
    results,
    totalCurrentCost: Number(totalCurrentCost.toFixed(2)),
    totalOptimizedCost: Number(totalOptimizedCost.toFixed(2)),
    totalSavings: Number(
      (totalCurrentCost - totalOptimizedCost).toFixed(2)
    ),
  };
}
