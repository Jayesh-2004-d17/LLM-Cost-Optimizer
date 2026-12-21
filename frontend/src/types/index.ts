export type ProviderName =
  | 'OpenAI'
  | 'Anthropic'
  | 'Google Gemini'
  | 'Mistral'
  | 'DeepSeek'
  | 'Groq / Together AI';

export type ModelTier = 'Flagship' | 'Mid-tier' | 'Small';

export type TaskType =
  | 'Chat'
  | 'Classification / Extraction'
  | 'Summarization'
  | 'Code Generation'
  | 'RAG / Q&A'
  | 'Agentic / Multi-step';

export type QualityRequirement =
  | 'Must Stay Frontier'
  | 'Good Enough Is Fine'
  | 'Cheapest That Works';

export interface LLMModelOption {
  id: string;
  name: string;
  provider: ProviderName;
  tier: ModelTier;
  samplePriceLabel: string;
}

export interface WorkloadItem {
  id: string;
  provider: ProviderName;
  model: string;
  requestsPerMonth: number | '';
  avgInputTokens: number | '';
  avgOutputTokens: number | '';
  taskType: TaskType;
  qualityRequirement: QualityRequirement;
  repeatedPrefixPercent: number;
  batchWaitPercent: number;
}

export interface WorkloadBreakdownRow {
  id: string;
  workloadLabel: string;
  currentModel: string;
  currentMonthlyCost: number;
  recommendedModel: string;
  optimizedCost: number;
  monthlySavings: number;
  recommendationReason: string;
}

export interface RecommendedModelCard {
  name: string;
  provider: ProviderName;
  price: string;
  qualityTier: string;
  tradeOff: string;
}

export interface SavingsBreakdownPoint {
  strategy: string;
  savings: number;
}

export interface DemoReportSummary {
  reportId: string;
  currentMonthlySpend: number;
  optimizedMonthlySpend: number;
  monthlySavings: number;
  annualSavings: number;
  meterlineDiscountPercent: number;
  meterlineAdditionalMonthlySavings: number;
  meterlineEffectiveMonthlySpend: number;
  workloads: WorkloadBreakdownRow[];
  topRecommendedModels: RecommendedModelCard[];
  savingsByStrategy: SavingsBreakdownPoint[];
}

export interface SaveReportPayload {
  email: string;
  companyName?: string;
  role?: string;
  monthlySpendRange?: string;
}
