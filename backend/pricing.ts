
import type { ModelPricing } from "./costEngine";

export const modelPricing: Record<string, ModelPricing> = {
  "GPT-4o (Flagship)": {
    inputPrice: 2.5,
    outputPrice: 10,
    cacheReadPrice: 1.25,
    supportsPromptCaching: true,
  },

  "o3-mini (Mid-tier)": {
    inputPrice: 1.1,
    outputPrice: 4.4,
    cacheReadPrice: 0.55,
    supportsPromptCaching: false,
  },

  "GPT-4o mini (Small)": {
    inputPrice: 0.15,
    outputPrice: 0.6,
    cacheReadPrice: 0.075,
    supportsPromptCaching: true,
  },

  "Claude 3.7 Sonnet (Flagship)": {
    inputPrice: 3,
    outputPrice: 15,
    cacheReadPrice: 0.3,
    supportsPromptCaching: true,
  },
};
