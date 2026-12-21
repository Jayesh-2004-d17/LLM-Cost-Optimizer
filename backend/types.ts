
export type QualityRequirement =
  | "Must Stay Frontier"
  | "Good Enough Is Fine"
  | "Cheapest That Works";

export interface WorkloadItem {
  id: string;
  provider: string;
  model: string;
  requestsPerMonth: number | "";
  avgInputTokens: number | "";
  avgOutputTokens: number | "";
  taskType: string;
  qualityRequirement: QualityRequirement;
  repeatedPrefixPercent: number;
  batchWaitPercent: number;
}
