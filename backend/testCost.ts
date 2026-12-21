
import { calculateWorkloadCost } from "./costEngine";
import { WorkloadItem } from "./types";

const workload: WorkloadItem = {
  id: "1",
  provider: "OpenAI",
  model: "GPT-4",
  requestsPerMonth: 10000,
  avgInputTokens: 1000,
  avgOutputTokens: 500,
  taskType: "Chat",
  qualityRequirement: "Good Enough Is Fine",
  repeatedPrefixPercent: 0,
  batchWaitPercent: 0,
};

const pricing = {
  inputPrice: 2,
  outputPrice: 8,
};

const result = calculateWorkloadCost(workload);

console.log("Current Monthly Cost: $" + result);
