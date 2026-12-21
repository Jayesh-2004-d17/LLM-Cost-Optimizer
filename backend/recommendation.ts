
import { QualityRequirement, ProviderName } from "./types";

export interface ModelOption {
  name: string;
  provider: ProviderName;
  tier: "Flagship" | "Mid-tier" | "Small";
  inputPrice: number;
  outputPrice: number;
}

const modelOptions: ModelOption[] = [
  {
    name: "GPT-4o (Flagship)",
    provider: "OpenAI",
    tier: "Flagship",
    inputPrice: 2.5,
    outputPrice: 10,
  },
  {
    name: "o3-mini (Mid-tier)",
    provider: "OpenAI",
    tier: "Mid-tier",
    inputPrice: 1.1,
    outputPrice: 4.4,
  },
  {
    name: "GPT-4o mini (Small)",
    provider: "OpenAI",
    tier: "Small",
    inputPrice: 0.15,
    outputPrice: 0.6,
  },
  {
    name: "Claude 3.7 Sonnet (Flagship)",
    provider: "Anthropic",
    tier: "Flagship",
    inputPrice: 3,
    outputPrice: 15,
  },
];

const allowedTiers: Record<QualityRequirement, string[]> = {
  "Must Stay Frontier": ["Flagship"],
  "Good Enough Is Fine": ["Flagship", "Mid-tier"],
  "Cheapest That Works": ["Flagship", "Mid-tier", "Small"],
};

function calculateModelCost(
  model: ModelOption,
  inputTokens: number,
  outputTokens: number
): number {
  return (
    (inputTokens / 1_000_000) * model.inputPrice +
    (outputTokens / 1_000_000) * model.outputPrice
  );
}

export function recommendModel(
  provider: ProviderName,
  quality: QualityRequirement,
  currentModel: string,
  inputTokens: number,
  outputTokens: number
): ModelOption {
  const current = modelOptions.find(
    (model) =>
      model.name === currentModel &&
      model.provider === provider
  );

  if (!current) {
    throw new Error(`Model not found for provider: ${currentModel}`);
  }

  if (
    !Number.isFinite(inputTokens) ||
    !Number.isFinite(outputTokens) ||
    inputTokens < 0 ||
    outputTokens < 0
  ) {
    throw new Error("Invalid token values");
  }

  const currentCost = calculateModelCost(
    current,
    inputTokens,
    outputTokens
  );

  const candidates = modelOptions.filter((model) => {
    const sameProvider = model.provider === provider;
    const isAllowed = allowedTiers[quality].includes(model.tier);
    const isDifferentModel = model.name !== current.name;

    const candidateCost = calculateModelCost(
      model,
      inputTokens,
      outputTokens
    );

    return (
      sameProvider &&
      isAllowed &&
      isDifferentModel &&
      candidateCost < currentCost
    );
  });

  if (candidates.length === 0) {
    return current;
  }

  return candidates.reduce((cheapest, model) => {
    return calculateModelCost(model, inputTokens, outputTokens) <
      calculateModelCost(cheapest, inputTokens, outputTokens)
      ? model
      : cheapest;
  });
}
