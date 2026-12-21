import { DemoReportSummary, WorkloadItem } from '../types';

export const WORKLOAD_STORAGE_KEY = 'llm_cost_optimizer_workloads_v1';

export const DEFAULT_WORKLOADS: WorkloadItem[] = [
  {
    id: 'wl-1',
    provider: 'OpenAI',
    model: 'GPT-4o (Flagship)',
    requestsPerMonth: 40000,
    avgInputTokens: 1800,
    avgOutputTokens: 450,
    taskType: 'Chat',
    qualityRequirement: 'Good Enough Is Fine',
    repeatedPrefixPercent: 65,
    batchWaitPercent: 10,
  },
  {
    id: 'wl-2',
    provider: 'Anthropic',
    model: 'Claude 3.7 Sonnet (Flagship)',
    requestsPerMonth: 200000,
    avgInputTokens: 900,
    avgOutputTokens: 120,
    taskType: 'Classification / Extraction',
    qualityRequirement: 'Cheapest That Works',
    repeatedPrefixPercent: 80,
    batchWaitPercent: 90,
  },
];

export const AI_EXTRACTED_DEMO_WORKLOADS: WorkloadItem[] = [
  {
    id: 'ai-wl-1',
    provider: 'OpenAI',
    model: 'GPT-4o (Flagship)',
    requestsPerMonth: 40000,
    avgInputTokens: 2200,
    avgOutputTokens: 400,
    taskType: 'Chat',
    qualityRequirement: 'Good Enough Is Fine',
    repeatedPrefixPercent: 75,
    batchWaitPercent: 0,
  },
  {
    id: 'ai-wl-2',
    provider: 'OpenAI',
    model: 'GPT-4o (Flagship)',
    requestsPerMonth: 200000,
    avgInputTokens: 850,
    avgOutputTokens: 80,
    taskType: 'Classification / Extraction',
    qualityRequirement: 'Cheapest That Works',
    repeatedPrefixPercent: 60,
    batchWaitPercent: 100,
  },
];

export const SAMPLE_DEMO_REPORT: DemoReportSummary = {
  reportId: 'RPT-8492-DEMO',
  currentMonthlySpend: 4820,
  optimizedMonthlySpend: 1390,
  monthlySavings: 3430,
  annualSavings: 41160,
  meterlineDiscountPercent: 20,
  meterlineAdditionalMonthlySavings: 278,
  meterlineEffectiveMonthlySpend: 1112,
  workloads: [
    {
      id: 'sample-1',
      workloadLabel: 'Customer Support Chat',
      currentModel: 'GPT-4o (Flagship)',
      currentMonthlyCost: 1940,
      recommendedModel: 'Gemini 2.5 Flash (Mid-tier)',
      optimizedCost: 580,
      monthlySavings: 1360,
      recommendationReason:
        'Mid-tier model handles standard support dialogue with 65% repeated system prompt caching.',
    },
    {
      id: 'sample-2',
      workloadLabel: 'Nightly Ticket Classification',
      currentModel: 'Claude 3.7 Sonnet (Flagship)',
      currentMonthlyCost: 1850,
      recommendedModel: 'GPT-4o mini (Small)',
      optimizedCost: 340,
      monthlySavings: 1510,
      recommendationReason:
        'Structured extraction fits small-tier models and 90% of volume qualifies for 24-hour batch pricing.',
    },
    {
      id: 'sample-3',
      workloadLabel: 'Internal RAG Knowledge Search',
      currentModel: 'Mistral Large (Flagship)',
      currentMonthlyCost: 1030,
      recommendedModel: 'DeepSeek V3 (Mid-tier)',
      optimizedCost: 470,
      monthlySavings: 560,
      recommendationReason:
        'Smart routing sends complex queries to frontier models while routing routine Q&A to mid-tier.',
    },
  ],
  topRecommendedModels: [
    {
      name: 'Gemini 2.5 Flash',
      provider: 'Google Gemini',
      price: '$0.15 / 1M input · $0.60 / 1M output (sample)',
      qualityTier: 'Mid-tier · Balanced Speed & Accuracy',
      tradeOff: 'Slightly lower nuance on multi-step legal or deeply ambiguous reasoning.',
    },
    {
      name: 'GPT-4o mini',
      provider: 'OpenAI',
      price: '$0.15 / 1M input · $0.60 / 1M output (sample)',
      qualityTier: 'Small · High-Volume Extraction',
      tradeOff: 'Best suited for classification, JSON extraction, and short templates rather than open-ended coding.',
    },
    {
      name: 'DeepSeek V3',
      provider: 'DeepSeek',
      price: '$0.27 / 1M input · $1.10 / 1M output (sample)',
      qualityTier: 'Mid-tier · Cost-Efficient Reasoning',
      tradeOff: 'Requires verifying regional data-residency preferences before production routing.',
    },
  ],
  savingsByStrategy: [
    { strategy: 'Model Downgrade', savings: 1620 },
    { strategy: 'Prompt Caching', savings: 780 },
    { strategy: 'Batch Pricing', savings: 610 },
    { strategy: 'Smart Routing', savings: 420 },
  ],
};

export const MONTHLY_SPEND_OPTIONS = [
  'Under $500 / month',
  '$500 – $2,000 / month',
  '$2,000 – $10,000 / month',
  '$10,000 – $50,000 / month',
  '$50,000+ / month',
];

export const ROLE_OPTIONS = [
  'Software Engineer',
  'Engineering Manager',
  'Founder / CTO',
  'Product Manager',
  'Data / ML Engineer',
  'Other',
];
