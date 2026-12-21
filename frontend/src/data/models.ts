import { LLMModelOption, ProviderName, QualityRequirement, TaskType } from '../types';

export const PROVIDERS: ProviderName[] = [
  'OpenAI',
  'Anthropic',
  'Google Gemini',
  'Mistral',
  'DeepSeek',
  'Groq / Together AI',
];

export const TASK_TYPES: TaskType[] = [
  'Chat',
  'Classification / Extraction',
  'Summarization',
  'Code Generation',
  'RAG / Q&A',
  'Agentic / Multi-step',
];

export const QUALITY_REQUIREMENTS: QualityRequirement[] = [
  'Must Stay Frontier',
  'Good Enough Is Fine',
  'Cheapest That Works',
];

export const MODELS_BY_PROVIDER: Record<ProviderName, LLMModelOption[]> = {
  OpenAI: [
    { id: 'gpt-4o', name: 'GPT-4o (Flagship)', provider: 'OpenAI', tier: 'Flagship', samplePriceLabel: '$2.50 / 1M in · $10.00 / 1M out' },
    { id: 'o3-mini', name: 'o3-mini (Mid-tier)', provider: 'OpenAI', tier: 'Mid-tier', samplePriceLabel: '$1.10 / 1M in · $4.40 / 1M out' },
    { id: 'gpt-4o-mini', name: 'GPT-4o mini (Small)', provider: 'OpenAI', tier: 'Small', samplePriceLabel: '$0.15 / 1M in · $0.60 / 1M out' },
  ],
  Anthropic: [
    { id: 'claude-3-7-sonnet', name: 'Claude 3.7 Sonnet (Flagship)', provider: 'Anthropic', tier: 'Flagship', samplePriceLabel: '$3.00 / 1M in · $15.00 / 1M out' },
    { id: 'claude-3-5-sonnet', name: 'Claude 3.5 Sonnet (Mid-tier)', provider: 'Anthropic', tier: 'Mid-tier', samplePriceLabel: '$2.50 / 1M in · $12.00 / 1M out' },
    { id: 'claude-3-5-haiku', name: 'Claude 3.5 Haiku (Small)', provider: 'Anthropic', tier: 'Small', samplePriceLabel: '$0.80 / 1M in · $4.00 / 1M out' },
  ],
  'Google Gemini': [
    { id: 'gemini-2-5-pro', name: 'Gemini 2.5 Pro (Flagship)', provider: 'Google Gemini', tier: 'Flagship', samplePriceLabel: '$1.25 / 1M in · $10.00 / 1M out' },
    { id: 'gemini-2-5-flash', name: 'Gemini 2.5 Flash (Mid-tier)', provider: 'Google Gemini', tier: 'Mid-tier', samplePriceLabel: '$0.15 / 1M in · $0.60 / 1M out' },
    { id: 'gemini-2-0-flash-lite', name: 'Gemini 2.0 Flash-Lite (Small)', provider: 'Google Gemini', tier: 'Small', samplePriceLabel: '$0.075 / 1M in · $0.30 / 1M out' },
  ],
  Mistral: [
    { id: 'mistral-large', name: 'Mistral Large (Flagship)', provider: 'Mistral', tier: 'Flagship', samplePriceLabel: '$2.00 / 1M in · $6.00 / 1M out' },
    { id: 'mistral-medium', name: 'Mistral Medium (Mid-tier)', provider: 'Mistral', tier: 'Mid-tier', samplePriceLabel: '$0.40 / 1M in · $1.20 / 1M out' },
    { id: 'mistral-small', name: 'Mistral Small (Small)', provider: 'Mistral', tier: 'Small', samplePriceLabel: '$0.10 / 1M in · $0.30 / 1M out' },
  ],
  DeepSeek: [
    { id: 'deepseek-r1', name: 'DeepSeek R1 (Flagship)', provider: 'DeepSeek', tier: 'Flagship', samplePriceLabel: '$0.55 / 1M in · $2.19 / 1M out' },
    { id: 'deepseek-v3', name: 'DeepSeek V3 (Mid-tier)', provider: 'DeepSeek', tier: 'Mid-tier', samplePriceLabel: '$0.27 / 1M in · $1.10 / 1M out' },
    { id: 'deepseek-lite', name: 'DeepSeek Coder Lite (Small)', provider: 'DeepSeek', tier: 'Small', samplePriceLabel: '$0.14 / 1M in · $0.28 / 1M out' },
  ],
  'Groq / Together AI': [
    { id: 'llama-3-3-70b', name: 'Llama 3.3 70B (Flagship)', provider: 'Groq / Together AI', tier: 'Flagship', samplePriceLabel: '$0.59 / 1M in · $0.79 / 1M out' },
    { id: 'qwen-2-5-32b', name: 'Qwen 2.5 32B (Mid-tier)', provider: 'Groq / Together AI', tier: 'Mid-tier', samplePriceLabel: '$0.29 / 1M in · $0.39 / 1M out' },
    { id: 'llama-3-1-8b', name: 'Llama 3.1 8B Instant (Small)', provider: 'Groq / Together AI', tier: 'Small', samplePriceLabel: '$0.05 / 1M in · $0.08 / 1M out' },
  ],
};
